'use client';
import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';

// ✅ Lazy load SplashCursor للأداء الأفضل
const SplashCursorComponent = dynamic(() => import('./SplashCursor'), {
    ssr: false,
    loading: () => null
});

/**
 * مكون محسّن لـ SplashCursor
 * يعمل فقط على الشاشات الكبيرة (Desktop) لتحسين الأداء على الموبايل
 */
export default function OptimizedSplashCursor() {
    const [isDesktop, setIsDesktop] = useState(false);

    useEffect(() => {
        // التحقق من حجم الشاشة
        const checkScreenSize = () => {
            setIsDesktop(window.innerWidth > 1024);
        };

        checkScreenSize();
        window.addEventListener('resize', checkScreenSize);

        return () => window.removeEventListener('resize', checkScreenSize);
    }, []);

    // عرض SplashCursor فقط على Desktop
    return isDesktop ? <SplashCursorComponent /> : null;
}
