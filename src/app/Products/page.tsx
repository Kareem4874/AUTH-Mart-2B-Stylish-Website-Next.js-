import React, { Suspense } from 'react'
import ProductGridSystem from '@/components/Product-Comp/Productgridsystem'
import { getProducts } from '@/app/actions/product.action'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Products | 2B-Stylish',
  description: 'Explore our wide range of premium products',
}

// Add revalidation for ISR
export const revalidate = 3600 // revalidate every hour

export default async function ProductsPage() {
    const response = await getProducts()
    const products = response?.data || []
    
    return (
      <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 dark:from-gray-900 dark:to-gray-950">
        <div className="container mx-auto px-4 py-12">
          <div className="text-center mb-12 space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Our Premium Products
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Discover our handpicked collection of <span className="font-semibold text-purple-600 dark:text-purple-400">high-quality products</span> designed to elevate your style
            </p>
            <div className="flex justify-center gap-2 pt-4">
              <div className="h-1 w-20 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full"></div>
              <div className="h-1 w-20 bg-gradient-to-r from-pink-600 to-purple-600 rounded-full"></div>
            </div>
          </div>
          
          <Suspense fallback={
            <div className="flex justify-center items-center min-h-[400px]">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-purple-600"></div>
            </div>
          }>
            <ProductGridSystem products={products} />
          </Suspense>
        </div>
      </div>
    )
}
