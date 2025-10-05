import { cookies  } from "next/headers";
import { decode } from "next-auth/jwt";

export async function getUserToken(){
    try {
        const cookiesdata = await cookies();
        
        // Check for both development and production cookie names
        const cookieName = process.env.NODE_ENV === 'production' 
            ? '__Secure-next-auth.session-token'
            : 'next-auth.session-token';
            
        const encryptToken = cookiesdata.get(cookieName)?.value;
        
        if (!encryptToken) {
            console.error('No auth token found in cookies');
            return null;
        }

        // Prefer NEXTAUTH_SECRET to match NextAuth config; fallback to AUTH_SECRET for safety
        const secret = process.env.NEXTAUTH_SECRET || process.env.AUTH_SECRET;
        
        if (!secret) {
            console.error('No auth secret found in environment variables');
            return null;
        }

        const data = await decode({ 
            token: encryptToken, 
            secret: secret 
        });
        
        return data?.token || data?.accessToken;
    } catch (error) {
        console.error('Error decoding token:', error);
        return null;
    }
}
