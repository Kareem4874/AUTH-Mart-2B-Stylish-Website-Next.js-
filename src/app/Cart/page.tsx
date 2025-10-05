'use client'
import React from "react"
import Image from 'next/image'
import { useCart } from '@/app/context/CartContext'
import { Trash2, Plus, Minus, ShoppingBag, ShoppingCart, Package, Truck, Shield, CreditCard, Tag, Gift, ArrowRight, Info, X } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function CartPage() {
  const { cart, updateQty, remove, clear, isLoading } = useCart()
  const [couponCode, setCouponCode] = React.useState('')
  const [isApplyingCoupon, setIsApplyingCoupon] = React.useState(false)
  const [promoApplied, setPromoApplied] = React.useState(false)
    
  if (isLoading) return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-white flex justify-center items-center">
      <div className="relative">
        <div className="w-16 h-16 border-4 border-slate-200 rounded-full animate-pulse"/>
        <div className="absolute inset-0 w-16 h-16 border-4 border-transparent border-t-slate-800 rounded-full animate-spin"/>
        <ShoppingCart className="absolute inset-0 m-auto w-7 h-7 text-slate-600 animate-pulse" />
      </div>
    </div>
  )

  const isEmpty = !cart?.data?.products?.length
    
  if (isEmpty) return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-white flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="mb-8">
          <div className="w-32 h-32 mx-auto bg-gradient-to-br from-slate-100 to-slate-200 rounded-full flex items-center justify-center">
            <ShoppingBag className="w-16 h-16 text-slate-400"/>
          </div>
        </div>
        <h2 className="text-3xl font-bold text-slate-800 mb-3">Your cart is empty</h2>
        <p className="text-slate-500 mb-8">Looks like you haven&apos;t added any items yet</p>
        <Link href="/Products">
          <Button className="bg-gradient-to-r from-slate-800 to-slate-700 hover:from-slate-900 hover:to-slate-800 text-white px-8 py-6 text-lg rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all">
            <Package className="mr-2 w-5 h-5" />
            Start Shopping
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </Link>
      </div>
    </div>
  )

  const { products, totalCartPrice } = cart.data
  const shippingCost = totalCartPrice > 500 ? 0 : 50
  const discount = promoApplied ? totalCartPrice * 0.1 : 0
  const finalTotal = totalCartPrice - discount + shippingCost

  const handleApplyCoupon = () => {
    if (!couponCode.trim()) return
    
    setIsApplyingCoupon(true)
    setTimeout(() => {
      if (couponCode.toUpperCase() === 'SAVE10') {
        setPromoApplied(true)
      }
      setIsApplyingCoupon(false)
    }, 1000)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-white">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-slate-800 to-slate-700 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-white/20 rounded-full backdrop-blur-sm">
              <ShoppingCart className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-3xl font-bold">Shopping Cart</h1>
              <p className="text-slate-200 mt-1">{products.length} {products.length === 1 ? 'item' : 'items'} in your cart</p>
            </div>
          </div>
        </div>
      </div>

      {/* Trust Badges */}
      <div className="border-b bg-white">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-wrap justify-center gap-6 text-sm">
            <div className="flex items-center gap-2 text-slate-600">
              <Shield className="w-4 h-4 text-green-600" />
              <span>Secure Checkout</span>
            </div>
            <div className="flex items-center gap-2 text-slate-600">
              <Truck className="w-4 h-4 text-blue-600" />
              <span>Free Shipping over 500 EGP</span>
            </div>
            <div className="flex items-center gap-2 text-slate-600">
              <Gift className="w-4 h-4 text-purple-600" />
              <span>Gift Wrapping Available</span>
            </div>
            <div className="flex items-center gap-2 text-slate-600">
              <CreditCard className="w-4 h-4 text-orange-600" />
              <span>Multiple Payment Options</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="lg:grid lg:grid-cols-3 lg:gap-8">
          {/* Cart Items - 2 columns */}
          <div className="lg:col-span-2 space-y-4">
            {/* Desktop View */}
            <div className="hidden md:block bg-white rounded-2xl shadow-lg overflow-hidden">
              <div className="bg-gradient-to-r from-slate-50 to-slate-100 p-6 border-b">
                <div className="grid grid-cols-12 gap-4 font-semibold text-slate-700">
                  <div className="col-span-6">Product Details</div>
                  <div className="col-span-2 text-center">Price</div>
                  <div className="col-span-2 text-center">Quantity</div>
                  <div className="col-span-2 text-right">Total</div>
                </div>
              </div>
                
              <div className="divide-y divide-slate-100">
                {products.map((item, index) => (
                  <div 
                    key={item._id} 
                    className="grid grid-cols-12 gap-4 p-6 items-center hover:bg-slate-50 transition-all group"
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <div className="col-span-6 flex items-center gap-4">
                      <div className="relative group/img">
                        <div className="relative w-24 h-24 rounded-xl overflow-hidden bg-gradient-to-br from-slate-100 to-slate-50">
                          <Image 
                            src={item.product.imageCover} 
                            alt={item.product.title}
                            fill
                            className="object-cover group-hover/img:scale-110 transition-transform duration-300"
                          />
                        </div>
                        <button 
                          onClick={() => remove(item.product._id)}
                          className="absolute -top-2 -right-2 bg-red-500 text-white p-1.5 rounded-full opacity-0 group-hover/img:opacity-100 transition-all shadow-lg hover:bg-red-600 hover:scale-110"
                        >
                          <X className="w-3.5 h-3.5"/>
                        </button>
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-slate-800 line-clamp-2 group-hover:text-slate-900">
                          {item.product.title}
                        </h3>
                        <p className="text-sm text-slate-500 mt-1">SKU: #{item.product._id.slice(-6)}</p>
                      </div>
                    </div>
                    
                    <div className="col-span-2 text-center">
                      <span className="text-lg font-medium text-slate-700">
                        {item.price.toLocaleString()}
                      </span>
                      <span className="text-sm text-slate-500 ml-1">EGP</span>
                    </div>
                    
                    <div className="col-span-2 flex justify-center">
                      <div className="flex items-center gap-1 bg-slate-100 rounded-lg p-1">
                        <button 
                          onClick={() => updateQty(item.product._id, Math.max(1, item.count - 1))}
                          className="p-2 hover:bg-white rounded-md transition-all hover:shadow-md disabled:opacity-50"
                          disabled={item.count <= 1}
                        >
                          <Minus className="w-4 h-4"/>
                        </button>
                        <span className="w-10 text-center font-semibold text-slate-800">{item.count}</span>
                        <button 
                          onClick={() => updateQty(item.product._id, item.count + 1)}
                          className="p-2 hover:bg-white rounded-md transition-all hover:shadow-md"
                        >
                          <Plus className="w-4 h-4"/>
                        </button>
                      </div>
                    </div>
                    
                    <div className="col-span-2 text-right">
                      <span className="text-xl font-bold text-slate-800">
                        {(item.price * item.count).toLocaleString()}
                      </span>
                      <span className="text-sm text-slate-500 ml-1">EGP</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Mobile View */}
            <div className="md:hidden space-y-3">
              {products.map((item, index) => (
                <div 
                  key={item._id} 
                  className="bg-white rounded-xl p-4 shadow-md hover:shadow-lg transition-all"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <div className="flex gap-3 mb-3">
                    <div className="relative w-20 h-20 rounded-lg overflow-hidden bg-slate-100">
                      <Image 
                        src={item.product.imageCover} 
                        alt={item.product.title}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-sm font-semibold text-slate-800 line-clamp-2">
                        {item.product.title}
                      </h3>
                      <p className="text-sm text-slate-600 mt-1">
                        {item.price.toLocaleString()} EGP
                      </p>
                    </div>
                    <button 
                      onClick={() => remove(item.product._id)}
                      className="text-red-500 p-1 h-fit hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <Trash2 className="w-4 h-4"/>
                    </button>
                  </div>
                    
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-1 bg-slate-100 rounded-lg p-1">
                      <button 
                        onClick={() => updateQty(item.product._id, Math.max(1, item.count - 1))}
                        className="p-1.5 hover:bg-white rounded transition-colors"
                      >
                        <Minus className="w-3 h-3"/>
                      </button>
                      <span className="w-8 text-center text-sm font-medium">{item.count}</span>
                      <button 
                        onClick={() => updateQty(item.product._id, item.count + 1)}
                        className="p-1.5 hover:bg-white rounded transition-colors"
                      >
                        <Plus className="w-3 h-3"/>
                      </button>
                    </div>
                    <span className="font-bold text-slate-800">
                      {(item.price * item.count).toLocaleString()} EGP
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Clear Cart Button */}
            <div className="flex justify-end mt-4">
              <button 
                onClick={clear}
                className="flex items-center gap-2 px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors font-medium"
              >
                <Trash2 className="w-4 h-4" />
                Clear All Items
              </button>
            </div>
          </div>

          {/* Order Summary - 1 column */}
          <div className="lg:col-span-1 mt-8 lg:mt-0">
            <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-4">
              <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
                <Package className="w-5 h-5" />
                Order Summary
              </h2>

              {/* Promo Code */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  <Tag className="w-4 h-4 inline mr-1" />
                  Promo Code
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    placeholder="Enter code"
                    className="flex-1 px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent transition-all"
                  />
                  <Button
                    onClick={handleApplyCoupon}
                    disabled={isApplyingCoupon || !couponCode.trim()}
                    className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg transition-all disabled:opacity-50"
                  >
                    {isApplyingCoupon ? '...' : 'Apply'}
                  </Button>
                </div>
                {promoApplied && (
                  <p className="text-sm text-green-600 mt-2 flex items-center gap-1">
                    <Info className="w-3 h-3" />
                    Promo code applied successfully! 10% discount
                  </p>
                )}
              </div>

              {/* Price Breakdown */}
              <div className="space-y-3 pb-4 mb-4 border-b border-slate-200">
                <div className="flex justify-between text-slate-600">
                  <span>Subtotal</span>
                  <span className="font-medium">{totalCartPrice?.toLocaleString()} EGP</span>
                </div>
                {promoApplied && (
                  <div className="flex justify-between text-green-600">
                    <span>Discount (10%)</span>
                    <span className="font-medium">-{discount.toLocaleString()} EGP</span>
                  </div>
                )}
                <div className="flex justify-between text-slate-600">
                  <span className="flex items-center gap-1">
                    Shipping
                    {shippingCost === 0 && (
                      <span className="text-xs text-green-600 font-medium">(FREE)</span>
                    )}
                  </span>
                  <span className="font-medium">
                    {shippingCost === 0 ? 'FREE' : `${shippingCost} EGP`}
                  </span>
                </div>
              </div>

              {/* Total */}
              <div className="flex justify-between items-center mb-6">
                <span className="text-lg font-medium text-slate-700">Total Amount</span>
                <div className="text-right">
                  <span className="text-2xl font-bold text-slate-800">
                    {finalTotal.toLocaleString()}
                  </span>
                  <span className="text-sm text-slate-500 ml-1">EGP</span>
                </div>
              </div>

              {/* Checkout Button */}
              <Link href="/checkout">
                <Button className="w-full py-6 bg-gradient-to-r from-slate-800 to-slate-700 hover:from-slate-900 hover:to-slate-800 text-white font-semibold text-lg rounded-xl shadow-lg hover:shadow-xl transform hover:scale-[1.02] transition-all">
                  <CreditCard className="mr-2 w-5 h-5" />
                  Proceed to Checkout
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>

              {/* Continue Shopping */}
              <Link href="/Products" className="block text-center mt-4">
                <button className="text-slate-600 hover:text-slate-800 font-medium transition-colors">
                  ← Continue Shopping
                </button>
              </Link>

              {/* Security Badge */}
              <div className="mt-6 pt-6 border-t border-slate-200">
                <div className="flex items-center justify-center gap-2 text-sm text-slate-500">
                  <Shield className="w-4 h-4" />
                  <span>Secure checkout powered by SSL</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
