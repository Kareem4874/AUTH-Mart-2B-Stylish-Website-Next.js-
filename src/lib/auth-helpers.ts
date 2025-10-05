import { getSession } from 'next-auth/react';

export interface AuthError {
  message: string;
  code?: string;
}

export const authErrors = {
  Signin: 'Try signing in with a different account.',
  OAuthSignin: 'Try signing in with a different account.',
  OAuthCallback: 'Try signing in with a different account.',
  OAuthCreateAccount: 'Try signing in with a different account.',
  EmailCreateAccount: 'Try signing in with a different account.',
  Callback: 'Try signing in with a different account.',
  OAuthAccountNotLinked:
    'To confirm your identity, sign in with the same account you used originally.',
  EmailSignin: 'Check your email address.',
  CredentialsSignin:
    'Sign in failed. Check the details you provided are correct.',
  SessionRequired: 'Please sign in to access this page.',
  default: 'Unable to sign in.',
};

export const getAuthErrorMessage = (error?: string): string => {
  return authErrors[error as keyof typeof authErrors] || authErrors.default;
};

export const checkAuthStatus = async () => {
  try {
    const session = await getSession();
    return {
      isAuthenticated: !!session,
      session,
      error: null,
    };
  } catch {
    return {
      isAuthenticated: false,
      session: null,
      error: 'Failed to check authentication status',
    };
  }
};

export const getTokenFromCookie = (): string | null => {
  if (typeof window === 'undefined') {
    return null;
  }
  
  const cookies = document.cookie.split(';');
  for (const cookie of cookies) {
    const [name, value] = cookie.trim().split('=');
    if (name === 'next-auth.session-token' || name === '__Secure-next-auth.session-token') {
      return decodeURIComponent(value);
    }
  }
  return null;
};

export const handleAuthError = (error: unknown): AuthError => {
  // Narrow unknown to a safe shape commonly produced by HTTP clients (e.g., Axios)
  const err = error as {
    response?: { status?: number; data?: { message?: string } };
    message?: string;
  };

  if (err?.response?.status === 401) {
    return {
      message: 'Invalid email or password. Please try again.',
      code: 'INVALID_CREDENTIALS',
    };
  }
  
  if (err?.response?.status === 404) {
    return {
      message: 'User not found. Please check your email or sign up.',
      code: 'USER_NOT_FOUND',
    };
  }
  
  if (err?.response?.status === 400) {
    return {
      message: err?.response?.data?.message || 'Invalid request. Please check your input.',
      code: 'BAD_REQUEST',
    };
  }
  
  if (typeof err?.message === 'string') {
    return {
      message: err.message,
      code: 'UNKNOWN_ERROR',
    };
  }
  
  return {
    message: 'An unexpected error occurred. Please try again.',
    code: 'UNEXPECTED_ERROR',
  };
};

export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validatePassword = (password: string): { isValid: boolean; errors: string[] } => {
  const errors: string[] = [];
  
  if (password.length < 6) {
    errors.push('Password must be at least 6 characters long');
  }
  
  // Add more password validation rules as needed
  // if (!/[A-Z]/.test(password)) {
  //   errors.push('Password must contain at least one uppercase letter');
  // }
  
  // if (!/[a-z]/.test(password)) {
  //   errors.push('Password must contain at least one lowercase letter');
  // }
  
  // if (!/[0-9]/.test(password)) {
  //   errors.push('Password must contain at least one number');
  // }
  
  return {
    isValid: errors.length === 0,
    errors,
  };
};