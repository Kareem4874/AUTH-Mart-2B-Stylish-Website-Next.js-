"use client"
import { SessionProvider } from "next-auth/react";
import CartContextProvider from "./CartContext";
import React, { useEffect, useMemo } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useSession } from "next-auth/react";



function RouteGuard({ children }: { children: React.ReactNode }) {
    const { status } = useSession();
    const pathname = usePathname();
    const router = useRouter();

    const isAuthPage = useMemo(() => {
        const p = (pathname || '').toLowerCase();
        return p === '/login' || p === '/register';
    }, [pathname]);

    useEffect(() => {
        if (status === 'unauthenticated' && !isAuthPage) {
            const cb = encodeURIComponent(pathname || '/');
            router.replace(`/Login?callbackUrl=${cb}`);
        }
    }, [status, isAuthPage, pathname, router]);

    // Prevent flash of protected content while checking
    if (status === 'loading' && !isAuthPage) {
        return null;
    }
    return <>{children}</>;
}

export function Authprovider({children}: {children: React.ReactNode})
{
    return(
        <SessionProvider>
            <CartContextProvider>
                <RouteGuard>
                    {children}
                </RouteGuard>
            </CartContextProvider>
        </SessionProvider>
    )
}