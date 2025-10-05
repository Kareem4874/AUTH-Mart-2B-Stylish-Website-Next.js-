import React from 'react'
import Productdisplay from './Productdisplay'
import { Product } from '@/app/Type/Product.model'


export default async function ProductGridSystem({products}: {products: Product[]}) {
   
  return (
    <div className="bg-gray-50 dark:bg-gray-900 py-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product) => (
            <Productdisplay key={product?._id} product={product}/>
          ))}
        </div>
      </div>
    </div>
  )
}