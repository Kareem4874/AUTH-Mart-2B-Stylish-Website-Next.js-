import React from 'react'
import Productdisplay from './Productdisplay'
import { Product } from '@/app/Type/Product.model'


export default async function ProductGridSystem({ products }: { products: Product[] }) {

  return (
    <>
      {/* ✅ Optimized Background - تم تقليل العناصر المتحركة لتحسين الأداء */}
      <div className="relative min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-indigo-900 overflow-hidden">

        {/* Floating Animated Orbs - تم تقليلها من 5 إلى 2 */}
        <div className="absolute top-10 left-10 w-96 h-96 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-80 h-80 bg-gradient-to-r from-pink-500/15 to-rose-500/15 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>

        {/* Animated Grid Pattern */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,_rgba(255,255,255,0.1)_1px,_transparent_0)] bg-[size:50px_50px] opacity-20"></div>

        {/* Original Container with Enhanced Background */}
        <div className="container mx-auto relative z-10 backdrop-blur-sm py-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {products.map((product) => (
              <Productdisplay key={product?._id} product={product} />
            ))}
          </div>
        </div>
      </div>
    </>
  )
}