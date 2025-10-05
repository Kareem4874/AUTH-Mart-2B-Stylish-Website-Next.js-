# OAuth Setup Guide - Google & Facebook Authentication

## ✅ Current Implementation Status

Your application **already has** Google and Facebook authentication implemented! The following components are in place:

### 1. NextAuth Configuration ✓
- **File**: `src/app/api/auth/[...nextauth]/route.ts`
- Google Provider configured
- Facebook Provider configured
- Proper callbacks and session management

### 2. Login UI ✓
- **File**: `src/app/(auth)/Login/page.tsx`
- Social login buttons for Google and Facebook
- Beautiful UI with proper handlers

---

## 🔧 Setup Instructions

### Step 1: Google OAuth Setup

1. **Go to Google Cloud Console**
   - Visit: https://console.cloud.google.com/
   - Create a new project or select an existing one

2. **Enable Google+ API**
   - Go to "APIs & Services" → "Library"
   - Search for "Google+ API"
   - Click "Enable"

3. **Create OAuth 2.0 Credentials**
   - Go to "APIs & Services" → "Credentials"
   - Click "Create Credentials" → "OAuth client ID"
   - Choose "Web application"
   - Add authorized redirect URIs:
     - **Development**: `http://localhost:3000/api/auth/callback/google`
     - **Production**: `https://yourdomain.com/api/auth/callback/google`

4. **Copy Credentials**
   - Copy the **Client ID** and **Client Secret**

---

### Step 2: Facebook OAuth Setup

1. **Go to Facebook Developers**
   - Visit: https://developers.facebook.com/
   - Click "My Apps" → "Create App"

2. **Choose App Type**
   - Select "Consumer" or "Business"
   - Fill in app details

3. **Add Facebook Login Product**
   - In your app dashboard, click "Add Product"
   - Find "Facebook Login" and click "Set Up"

4. **Configure OAuth Redirect URIs**
   - Go to Facebook Login → Settings
   - Add Valid OAuth Redirect URIs:
     - **Development**: `http://localhost:3000/api/auth/callback/facebook`
     - **Production**: `https://yourdomain.com/api/auth/callback/facebook`

5. **Get App Credentials**
   - Go to Settings → Basic
   - Copy **App ID** (this is your Client ID)
   - Copy **App Secret** (this is your Client Secret)

6. **Make App Live**
   - Toggle the app from "Development" to "Live" mode in the top bar
   - This is required for production use

---

### Step 3: Configure Environment Variables

Add these variables to your `.env.local` file:

```env
# NextAuth Configuration
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-super-secret-key-here-min-32-chars

# Google OAuth
GOOGLE_CLIENT_ID=your-google-client-id.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=your-google-client-secret

# Facebook OAuth
FACEBOOK_CLIENT_ID=your-facebook-app-id
FACEBOOK_CLIENT_SECRET=your-facebook-app-secret
```

**Generate NEXTAUTH_SECRET:**
```bash
# Run this in your terminal
openssl rand -base64 32
```

Or use this online: https://generate-secret.vercel.app/32

---

### Step 4: Update Environment Variables for Production

When deploying to production, update:

```env
NEXTAUTH_URL=https://yourdomain.com
```

And add the production callback URLs to both Google and Facebook OAuth settings.

---

## 🧪 Testing the Implementation

### 1. Start Development Server
```bash
npm run dev
```

### 2. Test Login Flow
1. Navigate to: `http://localhost:3000/Login`
2. Click "Google" button → Should redirect to Google login
3. Click "Facebook" button → Should redirect to Facebook login
4. After successful authentication, you'll be redirected to the home page

### 3. Verify Session
The user session will contain:
- User email
- User name
- Access token (from OAuth provider)

---

## 🔍 Troubleshooting

### Common Issues:

**1. "Configuration Error" or Provider not found**
- ✅ Make sure environment variables are set in `.env.local`
- ✅ Restart the dev server after adding env variables

**2. "Redirect URI mismatch" (Google)**
- ✅ Verify the callback URL in Google Console matches exactly: `http://localhost:3000/api/auth/callback/google`
- ✅ Check for http vs https

**3. "URL Blocked: This redirect failed" (Facebook)**
- ✅ Add the callback URL to Facebook Login Settings: `http://localhost:3000/api/auth/callback/facebook`
- ✅ Make sure the app is in "Live" mode for production

**4. Provider buttons not showing**
- ✅ Check browser console for errors
- ✅ Verify `next-auth` is properly installed: `npm list next-auth`

**5. "Email already exists" errors**
- ✅ The configuration has `allowDangerousEmailAccountLinking: true` which allows linking accounts with same email
- ✅ Be aware this has security implications - users could hijack accounts if email isn't verified

---

## 📝 Important Notes

### Security Considerations:

1. **Never commit `.env.local` to git** ✓ (already in .gitignore)
2. **Use strong NEXTAUTH_SECRET** (minimum 32 characters)
3. **Use HTTPS in production** for secure cookie transmission
4. **Consider disabling `allowDangerousEmailAccountLinking`** for better security

### Features Included:

✅ Google OAuth 2.0 Login
✅ Facebook OAuth Login  
✅ Email/Password Login (Credentials)
✅ Session management with JWT
✅ Automatic account linking (same email)
✅ Beautiful, responsive UI
✅ Error handling
✅ Loading states

---

## 🚀 Next Steps

1. **Add Environment Variables** to `.env.local`
2. **Set up Google OAuth** credentials
3. **Set up Facebook OAuth** credentials
4. **Test the login flow**
5. **Deploy and configure production URLs**

---

## 📚 Additional Resources

- [NextAuth.js Documentation](https://next-auth.js.org/)
- [Google OAuth Setup Guide](https://next-auth.js.org/providers/google)
- [Facebook OAuth Setup Guide](https://next-auth.js.org/providers/facebook)
- [Environment Variables in Next.js](https://nextjs.org/docs/basic-features/environment-variables)

---

**Your implementation is complete! Just add the credentials and test. 🎉**
