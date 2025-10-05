import NextAuth, { NextAuthOptions, User, Account, Session } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";
import FacebookProvider from "next-auth/providers/facebook";
import { JWT } from "next-auth/jwt";

interface UserData {
  _id: string;
  name: string;
  email: string;
  role?: string;
}

interface ExtendedUser extends User {
  token?: string;
  user?: UserData;
  accessToken?: string;
}

interface ExtendedToken extends JWT {
  user?: UserData;
  token?: string;
  accessToken?: string;
  error?: string;
}

interface ExtendedSession extends Session {
  error?: string;
  token?: string;
  accessToken?: string;
}

// Build providers conditionally to avoid runtime errors when env vars are missing
const builtProviders = [
  ...(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET
    ? [GoogleProvider({
        clientId: process.env.GOOGLE_CLIENT_ID as string,
        clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
        allowDangerousEmailAccountLinking: true,
        profile(profile: Record<string, unknown>) {
          const id = String((profile.sub as string | undefined) ?? (profile.id as string | undefined) ?? "");
          const name = String((profile.name as string | undefined) ?? "");
          const email = String((profile.email as string | undefined) ?? "");
          return { id, name, email } as User;
        },
      })]
    : []),
  ...(process.env.FACEBOOK_CLIENT_ID && process.env.FACEBOOK_CLIENT_SECRET
    ? [FacebookProvider({
        clientId: process.env.FACEBOOK_CLIENT_ID as string,
        clientSecret: process.env.FACEBOOK_CLIENT_SECRET as string,
        allowDangerousEmailAccountLinking: true,
        authorization: {
          params: { scope: 'public_profile,email' }
        },
        profile(profile: Record<string, unknown>) {
          const id = String((profile.id as string | undefined) ?? "");
          const name = String((profile.name as string | undefined) ?? "");
          const email = String((profile.email as string | undefined) ?? "");
          return { id, name, email } as User;
        },
      })]
    : []),
  CredentialsProvider({
      name: 'Credentials',
      credentials: {
        email: { 
          label: "Email", 
          type: "email",
          placeholder: "your-email@example.com" 
        },
        password: { 
          label: "Password", 
          type: "password",
          placeholder: "Enter your password" 
        }
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          throw new Error('Please provide both email and password');
        }

        try {
          const res = await fetch("https://ecommerce.routemisr.com/api/v1/auth/signin", {
            method: 'POST',
            body: JSON.stringify({
              email: credentials.email,
              password: credentials.password
            }),
            headers: { 
              "Content-Type": "application/json",
              "Accept": "application/json"
            }
          });

          const data = await res.json();

          // Handle different error responses
          if (!res.ok) {
            if (res.status === 401) {
              throw new Error('Invalid email or password');
            } else if (res.status === 404) {
              throw new Error('User not found');
            } else if (res.status === 400) {
              throw new Error(data.message || 'Invalid request');
            } else {
              throw new Error(data.message || 'Authentication failed');
            }
          }

          // Successful authentication
          if (data.token && data.user) {
            return {
              id: data.user._id || data.user.id,
              name: data.user.name,
              email: data.user.email,
              token: data.token,
              accessToken: data.token,
              user: data.user
            } as ExtendedUser;
          }
          
          return null;
        } catch (error: unknown) {
          console.error('Authentication error:', error);
          // Re-throw with a user-friendly message
          const message =
            typeof error === 'object' && error !== null && 'message' in error &&
            typeof (error as { message?: unknown }).message === 'string'
              ? (error as { message: string }).message
              : 'Failed to authenticate. Please try again.';
          throw new Error(message);
        }
      }
    })
];

export const options: NextAuthOptions = {
  providers: builtProviders,
  session: {
    strategy: "jwt",
    maxAge: 30 * 24 * 60 * 60, // 30 days
    updateAge: 24 * 60 * 60, // 24 hours
  },
  pages: {
    signIn: '/Login',
    signOut: '/Login',
    error: '/Login', // Error code passed in query string as ?error=
    verifyRequest: '/Login', // Used for check email page
    newUser: '/' // Redirect new users after sign up
  },
  callbacks: {
    async jwt({ token, user, account }: { token: JWT; user?: ExtendedUser | undefined; account?: Account | null | undefined }): Promise<ExtendedToken> {
      // Initial sign in
      if (user && account) {
        const base: ExtendedToken = {
          ...token,
          user: user.user || {
            _id: user.id,
            name: user.name ?? '',
            email: user.email ?? ''
          },
          accessToken: user.token || user.accessToken,
          token: user.token || user.accessToken
        };
        // OAuth providers (google/facebook) carry access_token on account
        if (account && (account.provider === 'google' || account.provider === 'facebook')) {
          const oauthAccess = (account as Account & { access_token?: string }).access_token;
          if (oauthAccess) {
            base.accessToken = oauthAccess;
            base.token = oauthAccess;
          }
        }
        return base;
      }
      
      // Return previous token if the access token has not expired yet
      const exp = typeof token.exp === 'number' ? token.exp : 0;
      if (Date.now() < exp * 1000) {
        return token as ExtendedToken;
      }
      
      // Access token has expired, return error
      return { ...token, error: "RefreshAccessTokenError" } as ExtendedToken;
    },
    
    async session({ session, token }) {
      // Add custom properties to session without mutating the original object
      const extendedToken = token as ExtendedToken;
      const result: ExtendedSession = {
        ...session,
        ...(extendedToken.error ? { error: extendedToken.error } : {}),
        token: extendedToken.token || extendedToken.accessToken,
        accessToken: extendedToken.accessToken,
      };
      return result;
    },
    
    async redirect({ url, baseUrl }) {
      // Allows relative callback URLs
      if (url.startsWith("/")) return `${baseUrl}${url}`;
      // Allows callback URLs on the same origin
      else if (new URL(url).origin === baseUrl) return url;
      return baseUrl;
    }
  },
  secret: process.env.NEXTAUTH_SECRET || 'your-secret-key-here-for-development',
  debug: process.env.NODE_ENV === 'development',
  jwt: {
    maxAge: 30 * 24 * 60 * 60, // 30 days
  },
  cookies: {
    sessionToken: {
      name: process.env.NODE_ENV === 'production' 
        ? '__Secure-next-auth.session-token'
        : 'next-auth.session-token',
      options: {
        httpOnly: true,
        sameSite: 'lax',
        path: '/',
        secure: process.env.NODE_ENV === 'production'
      }
    },
    callbackUrl: {
      name: process.env.NODE_ENV === 'production'
        ? '__Secure-next-auth.callback-url'
        : 'next-auth.callback-url',
      options: {
        sameSite: 'lax',
        path: '/',
        secure: process.env.NODE_ENV === 'production'
      }
    },
    csrfToken: {
      name: process.env.NODE_ENV === 'production'
        ? '__Host-next-auth.csrf-token'
        : 'next-auth.csrf-token',
      options: {
        httpOnly: true,
        sameSite: 'lax',
        path: '/',
        secure: process.env.NODE_ENV === 'production'
      }
    }
  }
};

const handler = NextAuth(options);

export { handler as GET, handler as POST };