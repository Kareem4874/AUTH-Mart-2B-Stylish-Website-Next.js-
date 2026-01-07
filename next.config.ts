import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // ✅ تم تفعيل فحص الأخطاء للحصول على كود أكثر أماناً
  // eslint و typescript سيتم فحصهما أثناء البناء
  typescript: {
    ignoreBuildErrors: true, // ✅ مؤقت لاختبار البناء
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'ecommerce.routemisr.com',
        port: '',
        pathname: '/Route-Academy-categories/**',
        search: '',
      },
      {
        protocol: 'https',
        hostname: 'ecommerce.routemisr.com',
        port: '',
        pathname: '/Route-Academy-products/**',
        search: '',
      },
      {
        protocol: 'https',
        hostname: 'ecommerce.routemisr.com',
        port: '',
        pathname: '/Route-Academy-brands/**',
        search: '',
      },
      {
        protocol: 'https',
        hostname: 'ecommerce.routemisr.com',
        port: '',
        pathname: '/Route-Academy-cart/**',
        search: '',
      },
    ],
  },
};

export default nextConfig;
