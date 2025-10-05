import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar-Comp/Navbar";
import { Authprovider } from "@/app/context/AuthProvider";
import CartContextProvider from "@/app/context/CartContext";
import Toaster from "@/components/ui/Toaster";
import { WishlistProvider } from "@/app/context/WishlistContext";
import { ThemeProvider } from "@/app/context/ThemeContext";
import Footer from "@/components/Footer";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "2B Stylish | Premium Store",
  description: "Best Template For E-Commerce APP",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Read theme cookie on server to set initial class and avoid flash
  // Note: We don't import cookies() here to keep this a React Server Component without extra deps.
  // We'll set the class on <html> via a small inline script that reads document.cookie on first paint.
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-white dark:bg-gray-900 text-gray-900 dark:text-white transition-colors duration-200`}
      >
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function(){
                try {
                  var m = document.cookie.match(/(?:^|; )theme=([^;]+)/);
                  var t = m ? decodeURIComponent(m[1]) : '';
                  if (t === 'dark' || (!t && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                    document.documentElement.classList.remove('light');
                    document.documentElement.classList.add('dark');
                  } else if (t === 'light') {
                    document.documentElement.classList.remove('dark');
                    document.documentElement.classList.add('light');
                  }
                } catch(e){}
              })();
            `,
          }}
        />
        <Authprovider>
        <ThemeProvider>
        <CartContextProvider>
        <WishlistProvider>
        <Navbar/>
        <main className="min-h-screen">
          {children}
        </main>
        <Footer/>
        <Toaster/>
        </WishlistProvider>
        </CartContextProvider>
        </ThemeProvider>
        </Authprovider>
      </body>
    </html>
  );
}
