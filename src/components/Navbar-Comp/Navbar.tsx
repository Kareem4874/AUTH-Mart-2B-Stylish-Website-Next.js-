'use client'
import React, { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { useRouter } from "next/navigation"
import { useSession, signOut } from 'next-auth/react'
import Image from 'next/image'
import { 
  ShoppingCart, Menu, X, Home, Package, 
  Grid3X3, Tag, Search, User, Heart, LogIn, 
  UserPlus, LogOut, Star, Crown, Sparkles, ChevronDown, Zap, TrendingUp, ShoppingBag, Loader2
} from 'lucide-react'
import { Badge } from '../ui/badge'
import { useCart } from '@/app/context/CartContext'
import { useWishlist } from '@/app/context/WishlistContext'
import { ThemeToggle } from '@/app/context/ThemeContext'
import MiniCart from '@/components/cart-comps/MiniCart'
import MobileCartSheet from '@/components/cart-comps/MobileCartSheet'
import { Product } from '@/app/Type/Product.model'

const navItems = [
  { href: '/', label: 'Home', icon: Home, color: 'from-purple-500 to-pink-500' },
  { href: '/Products', label: 'Products', icon: Package, color: 'from-blue-500 to-cyan-500' },
  { href: '/Categories', label: 'Departments', icon: Grid3X3, color: 'from-green-500 to-teal-500' },
  { href: '/Brands', label: 'Brands', icon: Tag, color: 'from-orange-500 to-red-500' }
]

const departments = [
  'Electronics', 'Fashion', 'Home & Garden', 'Sports', 'Beauty',
  'Toys & Games', 'Books', 'Automotive', 'Health', 'Jewelry'
]

export default function Navbar() {
  const [mobileMenu, setMobileMenu] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [miniCart, setMiniCart] = useState(false)
  const [mobileSheet, setMobileSheet] = useState(false)
  const [userMenu, setUserMenu] = useState(false)
  const [searchFocused, setSearchFocused] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [searchResults, setSearchResults] = useState<Product[]>([])
  const [isSearching, setIsSearching] = useState(false)
  const [showSearchResults, setShowSearchResults] = useState(false)
  const [activeIndex, setActiveIndex] = useState<number>(-1)
  const [showDepartments, setShowDepartments] = useState(false)
  const [selectedDepartment, setSelectedDepartment] = useState('')
  const cartTimer = useRef<NodeJS.Timeout | null>(null)
  const searchTimer = useRef<NodeJS.Timeout | null>(null)
  const searchRef = useRef<HTMLDivElement>(null)
  
  const { cart, logout: clearCart } = useCart()
  const wishlist = useWishlist()
  const { data: session } = useSession()
  const router = useRouter()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowDepartments(false)
        setShowSearchResults(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  // Search functionality with proper error handling and timeout
  useEffect(() => {
    if (searchTimer.current) clearTimeout(searchTimer.current)
    
    if (searchQuery.trim().length > 2) {
      setIsSearching(true)
      searchTimer.current = setTimeout(async () => {
        try {
          const controller = new AbortController()
          const timeoutId = setTimeout(() => controller.abort(), 5000)
          
          const response = await fetch(
            `https://ecommerce.routemisr.com/api/v1/products?keyword=${encodeURIComponent(searchQuery)}`,
            { signal: controller.signal }
          )
          
          clearTimeout(timeoutId)
          
          if (!response.ok) {
            throw new Error('Search failed')
          }
          
          const data = await response.json()
          const results = data.data || []
          setSearchResults(results.slice(0, 5))
          setShowSearchResults(results.length > 0)
          setActiveIndex(results.length > 0 ? 0 : -1)
        } catch (error) {
          if (error instanceof Error && error.name === 'AbortError') {
            console.log('Search request timed out')
          } else {
            console.error('Search error:', error)
          }
          setSearchResults([])
          setShowSearchResults(false)
        } finally {
          setIsSearching(false)
        }
      }, 500)
    } else {
      setSearchResults([])
      setShowSearchResults(false)
      setIsSearching(false)
      setActiveIndex(-1)
    }
    
    return () => {
      if (searchTimer.current) clearTimeout(searchTimer.current)
    }
  }, [searchQuery])

  const handleLogout = async () => {
    clearCart()
    await signOut({ redirect: false })
    router.replace("/Login")
  }

  const handleProductClick = (productId: string) => {
    setSearchQuery('')
    setShowSearchResults(false)
    router.push(`/Products/${productId}`)
  }

  function highlightMatch(text: string, query: string) {
    const q = query.trim()
    if (!q) return text
    const idx = text.toLowerCase().indexOf(q.toLowerCase())
    if (idx === -1) return text
    const before = text.slice(0, idx)
    const match = text.slice(idx, idx + q.length)
    const after = text.slice(idx + q.length)
    return (
      <>
        {before}
        <span className="bg-yellow-400/30 text-yellow-200 px-0.5 rounded">{match}</span>
        {after}
      </>
    )
  }

  return (
    <>
      <nav className={`fixed w-full top-0 z-50 transition-all duration-500 ${
        scrolled 
          ? 'bg-gradient-to-r from-slate-900 via-purple-900 to-slate-900 shadow-2xl py-3' 
          : 'bg-gradient-to-r from-slate-800 via-purple-800 to-slate-800 py-4'
      } border-b border-purple-500/20`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Premium Logo */}
            <Link href="/" className="flex items-center gap-3 group relative">
              <div className="absolute -inset-2 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl blur-lg group-hover:blur-xl opacity-30 group-hover:opacity-50 transition-all duration-500"></div>
              <div className="relative">
                <div className="relative bg-gradient-to-br from-purple-600 via-pink-600 to-indigo-600 p-3 rounded-xl group-hover:scale-110 transition-all duration-500 shadow-2xl shadow-purple-500/50 group-hover:shadow-purple-500/70">
                  <Crown className="w-6 h-6 text-white animate-pulse" />
                </div>
                <Sparkles className="absolute -top-1 -right-1 w-4 h-4 text-yellow-400 animate-spin" />
              </div>
              <div className="flex flex-col relative">
                <span className="text-3xl font-black bg-gradient-to-r from-purple-200 via-pink-200 to-purple-200 bg-clip-text text-transparent animate-gradient-x">
                  2B-Stylish
                </span>
                <span className="text-xs font-bold text-purple-300 tracking-widest uppercase">
                  Premium Fashion
                </span>
              </div>
            </Link>

            {/* Desktop Navigation - Modern and Sleek */}
            <nav className="hidden lg:flex items-center gap-2">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group relative px-6 py-3 overflow-hidden rounded-xl transition-all duration-500 hover:scale-105"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-600/0 via-pink-600/20 to-purple-600/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="flex items-center gap-2 relative z-10">
                    <item.icon className="w-5 h-5 text-purple-300 group-hover:text-white transition-all duration-300 group-hover:rotate-12" />
                    <span className="font-semibold text-purple-200 group-hover:text-white transition-colors text-sm uppercase tracking-wide">
                      {item.label}
                    </span>
                  </div>
                  <div className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-purple-400 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
                </Link>
              ))}
            </nav>

            {/* Enhanced Search Bar with Department Selector */}
            <div className="hidden md:flex items-center flex-1 max-w-xl mx-8" ref={searchRef}>
              <div className="relative w-full">
                <div className="flex items-center bg-white/10 backdrop-blur-lg rounded-2xl border border-purple-400/30 hover:border-purple-400/50 transition-all duration-300 overflow-hidden group">
                  {/* Department Dropdown */}
                  <button
                    onClick={() => setShowDepartments(!showDepartments)}
                    className="flex items-center gap-2 px-4 py-3 border-r border-purple-400/20 hover:bg-white/5 transition-colors"
                  >
                    <Grid3X3 className="w-4 h-4 text-purple-300" />
                    <span className="text-sm font-medium text-purple-200 hidden lg:block">
                      {selectedDepartment || 'All Departments'}
                    </span>
                    <ChevronDown className={`w-4 h-4 text-purple-300 transition-transform duration-300 ${
                      showDepartments ? 'rotate-180' : ''
                    }`} />
                  </button>
                  
                  {/* Search Input */}
                  <div className="flex-1 relative">
                    <Search className={`absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 transition-colors duration-300 ${
                      searchFocused ? 'text-purple-200' : 'text-purple-400'
                    }`} />
                    <input
                      type="text"
                      placeholder="Search products, brands, categories..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      onFocus={() => setSearchFocused(true)}
                      onBlur={() => setSearchFocused(false)}
                      onKeyDown={(e) => {
                        if (e.key === 'ArrowDown') {
                          e.preventDefault()
                          setActiveIndex(prev => {
                            const next = prev + 1
                            return next >= searchResults.length ? 0 : next
                          })
                        } else if (e.key === 'ArrowUp') {
                          e.preventDefault()
                          setActiveIndex(prev => {
                            const next = prev - 1
                            return next < 0 ? Math.max(searchResults.length - 1, -1) : next
                          })
                        } else if (e.key === 'Enter') {
                          e.preventDefault()
                          setShowSearchResults(false)
                          const q = searchQuery.trim()
                          if (activeIndex >= 0 && searchResults[activeIndex]) {
                            handleProductClick(searchResults[activeIndex]._id)
                          } else if (q.length > 0) {
                            router.push(`/search?q=${encodeURIComponent(q)}`)
                          }
                        } else if (e.key === 'Escape') {
                          setShowSearchResults(false)
                        }
                      }}
                      className="w-full pl-12 pr-4 py-3 bg-transparent text-white placeholder-purple-300 outline-none text-sm"
                    />
                    {isSearching && (
                      <Loader2 className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-purple-300 animate-spin" />
                    )}
                  </div>
                  
                  {/* Search Button */}
                  <button onClick={() => {
                    setShowSearchResults(false)
                    router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`)
                  }} className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 transition-all duration-300 group-hover:shadow-lg group-hover:shadow-purple-500/30">
                    <Zap className="w-5 h-5 text-white" />
                  </button>
                </div>
                
                {/* Search Results Dropdown */}
                {showSearchResults && searchResults.length > 0 && (
                  <div className="absolute top-full mt-2 w-full bg-slate-800 backdrop-blur-xl rounded-xl shadow-2xl border border-purple-400/30 overflow-hidden z-50">
                    <div className="py-2 max-h-96 overflow-y-auto">
                      {searchResults.map((product, idx) => (
                        <button
                          key={product._id}
                          onClick={() => handleProductClick(product._id)}
                          onMouseEnter={() => setActiveIndex(idx)}
                          className={`w-full px-4 py-3 flex items-center gap-3 transition-colors ${idx === activeIndex ? 'bg-purple-600/25' : 'hover:bg-purple-600/20'}`}
                        >
                          <div className="relative w-12 h-12 rounded-lg overflow-hidden bg-white/10">
                            <Image
                              src={product.imageCover}
                              alt={product.title}
                              fill
                              className="object-cover"
                            />
                          </div>
                          <div className="flex-1 text-left">
                            <p className="text-sm font-medium text-white line-clamp-1">
                              {highlightMatch(product.title, searchQuery)}
                            </p>
                            <p className="text-xs text-purple-300">
                              {product.brand?.name} • {product.category?.name}
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="text-sm font-semibold text-purple-200">
                              {product.price} EGP
                            </p>
                          </div>
                        </button>
                      ))}
                    </div>
                    <button
                      onClick={() => {
                        setShowSearchResults(false)
                        router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`)
                      }}
                      className="w-full text-center px-4 py-3 bg-slate-900/60 hover:bg-slate-900/80 text-purple-200 text-sm font-medium border-t border-purple-400/30"
                    >
                      View all results
                    </button>
                  </div>
                )}
                
                {showSearchResults && searchResults.length === 0 && !isSearching && searchQuery.trim().length > 2 && (
                  <div className="absolute top-full mt-2 w-full bg-slate-800 backdrop-blur-xl rounded-xl shadow-2xl border border-purple-400/30 p-4">
                    <p className="text-sm text-purple-300 text-center">
                      No products found for &quot;{searchQuery}&quot;
                    </p>
                  </div>
                )}
                
                {/* Departments Dropdown */}
                {showDepartments && (
                  <div className="absolute top-full left-0 mt-2 w-64 bg-slate-800 backdrop-blur-xl rounded-xl shadow-2xl border border-purple-400/30 overflow-hidden animate-fadeIn z-50">
                    <div className="py-2">
                      <button
                        onClick={() => {
                          setSelectedDepartment('')
                          setShowDepartments(false)
                        }}
                        className="w-full px-4 py-2 text-left hover:bg-purple-600/20 text-purple-200 hover:text-white transition-colors"
                      >
                        All Departments
                      </button>
                      {departments.map((dept) => (
                        <button
                          key={dept}
                          onClick={() => {
                            setSelectedDepartment(dept)
                            setShowDepartments(false)
                          }}
                          className="w-full px-4 py-2 text-left hover:bg-purple-600/20 text-purple-200 hover:text-white transition-colors flex items-center gap-2 group"
                        >
                          <TrendingUp className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                          {dept}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Action Buttons - Premium Design */}
            <div className="flex items-center gap-3">
              {/* Theme Toggle */}
              <ThemeToggle />
              {/* Wishlist */}
              <Link 
                href="/Wishlist" 
                className="relative p-3 bg-white/10 backdrop-blur-lg rounded-xl hover:bg-white/20 transition-all duration-300 group hidden sm:block border border-purple-400/20 hover:border-purple-400/40"
              >
                <Heart className="w-5 h-5 text-purple-300 group-hover:text-pink-400 transition-colors duration-300 group-hover:scale-110" />
                {wishlist.count > 0 && (
                  <Badge className="absolute -top-2 -right-2 bg-gradient-to-r from-pink-500 to-red-500 border-0 text-white text-xs font-bold min-w-[20px] h-[20px] flex items-center justify-center p-0 shadow-lg shadow-pink-500/50">
                    {wishlist.count}
                  </Badge>
                )}
              </Link>

              {/* Cart */}
              <div 
                className="relative"
                onMouseEnter={() => {
                  if (cartTimer.current) clearTimeout(cartTimer.current)
                  setMiniCart(true)
                }}
                onMouseLeave={() => {
                  cartTimer.current = setTimeout(() => setMiniCart(false), 200)
                }}
              >
                <button 
                  onClick={() => window.innerWidth < 768 ? setMobileSheet(true) : router.push("/Cart")}
                  className="relative p-3 bg-white/10 backdrop-blur-lg rounded-xl hover:bg-white/20 transition-all duration-300 group border border-purple-400/20 hover:border-purple-400/40"
                >
                  <ShoppingBag className="w-5 h-5 text-purple-300 group-hover:text-purple-100 transition-colors duration-300 group-hover:scale-110" />
                  {(cart?.numOfCartItems || 0) > 0 && (
                    <Badge className="absolute -top-2 -right-2 bg-gradient-to-r from-purple-500 to-indigo-500 border-0 text-white text-xs font-bold min-w-[20px] h-[20px] flex items-center justify-center p-0 shadow-lg shadow-purple-500/50 animate-pulse">
                      {cart?.numOfCartItems}
                    </Badge>
                  )}
                </button>
                {miniCart && (
                  <div className="absolute right-0 mt-2 z-50 hidden md:block animate-fadeIn">
                    <MiniCart />
                  </div>
                )}
              </div>

              {/* User Menu */}
              <div className="relative hidden sm:block">
                <button
                  onClick={() => setUserMenu(!userMenu)}
                  className="relative p-3 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl hover:from-purple-700 hover:to-pink-700 transition-all duration-300 group shadow-lg shadow-purple-500/30 hover:shadow-purple-500/50"
                >
                  <User className="w-5 h-5 text-white transition-transform duration-300 group-hover:scale-110" />
                  {session && (
                    <div className="absolute top-0 right-0 w-3 h-3 bg-green-400 rounded-full border-2 border-slate-800 animate-pulse"></div>
                  )}
                </button>
                
                {userMenu && (
                  <div className="absolute right-0 mt-2 w-64 bg-slate-800 backdrop-blur-xl rounded-xl shadow-2xl border border-purple-400/30 overflow-hidden animate-slideDown">
                    <div className="bg-gradient-to-r from-purple-600 to-pink-600 p-1">
                      <div className="bg-slate-800 rounded-t-lg">
                        {session ? (
                          <>
                            <div className="px-4 py-4 border-b border-purple-400/20">
                              <p className="text-sm font-semibold text-purple-200">Welcome Back!</p>
                              <p className="text-xs text-purple-300 mt-1">{session.user?.email}</p>
                              <div className="flex items-center gap-1 mt-2">
                                {[...Array(5)].map((_, i) => (
                                  <Star key={i} className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                                ))}
                                <span className="text-xs text-purple-300 ml-1">VIP Member</span>
                              </div>
                            </div>
                            <button
                              onClick={handleLogout}
                              className="w-full px-4 py-3 text-left hover:bg-red-600/20 flex items-center gap-3 text-red-400 hover:text-red-300 transition-all duration-300 group"
                            >
                              <LogOut className="w-4 h-4 group-hover:rotate-12 transition-transform" />
                              <span className="font-semibold">Sign Out</span>
                            </button>
                          </>
                        ) : (
                          <div className="p-2 space-y-2">
                            <Link 
                              href="/Login" 
                              onClick={() => setUserMenu(false)}
                              className="flex items-center gap-3 px-4 py-3 bg-gradient-to-r from-purple-600/20 to-pink-600/20 hover:from-purple-600/30 hover:to-pink-600/30 rounded-lg transition-all duration-300 group border border-purple-400/20 hover:border-purple-400/40"
                            >
                              <LogIn className="w-4 h-4 text-purple-300 group-hover:translate-x-1 transition-transform" />
                              <span className="font-semibold text-purple-200">Sign In</span>
                            </Link>
                            <Link 
                              href="/Register" 
                              onClick={() => setUserMenu(false)}
                              className="flex items-center gap-3 px-4 py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 rounded-lg transition-all duration-300 group shadow-lg"
                            >
                              <UserPlus className="w-4 h-4 text-white group-hover:scale-110 transition-transform" />
                              <span className="font-semibold text-white">Create Account</span>
                              <Sparkles className="w-3 h-3 text-yellow-300 ml-auto animate-pulse" />
                            </Link>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Mobile Menu Toggle */}
              <button
                onClick={() => setMobileMenu(!mobileMenu)}
                className="lg:hidden relative p-3 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl hover:from-purple-700 hover:to-pink-700 transition-all duration-500 group shadow-lg shadow-purple-500/30"
              >
                <div className="relative w-5 h-5">
                  <Menu className={`absolute inset-0 w-5 h-5 text-white transition-all duration-500 ${mobileMenu ? 'rotate-180 opacity-0' : 'rotate-0 opacity-100'}`} />
                  <X className={`absolute inset-0 w-5 h-5 text-white transition-all duration-500 ${mobileMenu ? 'rotate-0 opacity-100' : '-rotate-180 opacity-0'}`} />
                </div>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu - Slide Panel */}
      <div className={`fixed inset-0 z-40 lg:hidden transition-all duration-500 ${
        mobileMenu ? 'visible' : 'invisible'
      }`}>
        <div 
          className={`absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-500 ${
            mobileMenu ? 'opacity-100' : 'opacity-0'
          }`}
          onClick={() => setMobileMenu(false)}
        />
        
        <div className={`absolute left-0 top-0 h-full w-80 bg-white/95 backdrop-blur-2xl shadow-2xl transform transition-all duration-700 ${
          mobileMenu ? 'translate-x-0' : '-translate-x-full'
        }`}>
          {/* Mobile Header */}
          <div className="p-6 border-b border-purple-400/20 bg-gradient-to-r from-purple-900 to-pink-900">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Crown className="w-7 h-7 text-yellow-400 animate-pulse" />
                <span className="text-2xl font-black bg-gradient-to-r from-purple-200 to-pink-200 bg-clip-text text-transparent">
                  2B-Stylish
                </span>
              </div>
              <button
                onClick={() => setMobileMenu(false)}
                className="p-2 bg-white/10 hover:bg-white/20 rounded-xl transition-colors"
              >
                <X className="w-5 h-5 text-white" />
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          <div className="p-6 space-y-2">
            {navItems.map((item, index) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenu(false)}
                className="flex items-center gap-3 px-4 py-3 hover:bg-gradient-to-r hover:from-gray-50 hover:to-white rounded-2xl transition-all duration-300 group"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className={`p-2 bg-gradient-to-br ${item.color} rounded-xl group-hover:scale-110 transition-transform`}>
                  <item.icon className="w-4 h-4 text-white" />
                </div>
                <span className="font-semibold text-gray-700">{item.label}</span>
              </Link>
            ))}
            
            <div className="h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent my-4" />
            
            <Link 
              href="/Wishlist" 
              onClick={() => setMobileMenu(false)} 
              className="flex items-center justify-between px-4 py-3 hover:bg-gradient-to-r hover:from-pink-50 hover:to-red-50 rounded-2xl transition-all"
            >
              <div className="flex items-center gap-3">
                <Heart className="w-5 h-5 text-red-500" />
                <span className="font-semibold">Wishlist</span>
              </div>
              {wishlist.count > 0 && <Badge className="bg-red-500">{wishlist.count}</Badge>}
            </Link>
            
            <Link 
              href="/Cart" 
              onClick={() => setMobileMenu(false)} 
              className="flex items-center justify-between px-4 py-3 hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 rounded-2xl transition-all"
            >
              <div className="flex items-center gap-3">
                <ShoppingCart className="w-5 h-5 text-blue-600" />
                <span className="font-semibold">Cart</span>
              </div>
              {(cart?.numOfCartItems || 0) > 0 && <Badge className="bg-blue-500">{cart?.numOfCartItems}</Badge>}
            </Link>

            <div className="h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent my-4" />

            {session ? (
              <button
                onClick={() => { setMobileMenu(false); handleLogout() }}
                className="w-full flex items-center gap-3 px-4 py-3 bg-gradient-to-r from-red-500 to-pink-500 text-white rounded-2xl font-semibold hover:shadow-lg transition-all"
              >
                <LogOut className="w-5 h-5" />
                Logout
              </button>
            ) : (
              <div className="space-y-2">
                <Link 
                  href="/Login" 
                  onClick={() => setMobileMenu(false)} 
                  className="flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-2xl font-semibold hover:shadow-lg transition-all"
                >
                  <LogIn className="w-5 h-5" />
                  Sign In
                </Link>
                <Link 
                  href="/Register" 
                  onClick={() => setMobileMenu(false)} 
                  className="flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-2xl font-semibold hover:shadow-lg transition-all"
                >
                  <UserPlus className="w-5 h-5" />
                  Create Account
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Footer */}
          <div className="absolute bottom-0 left-0 right-0 p-6">
            <div className="bg-gradient-to-r from-violet-100 to-purple-100 rounded-2xl p-4 text-center">
              <div className="flex items-center justify-center gap-1 mb-2">
                <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
              </div>
              <p className="text-xs text-gray-600">Premium Shopping Experience</p>
            </div>
          </div>
        </div>
      </div>

      <MobileCartSheet open={mobileSheet} onClose={() => setMobileSheet(false)} />
      
      {/* Spacer */}
      <div className={`${scrolled ? 'h-16' : 'h-20'} transition-all duration-500`} />

      {/* Add CSS for custom animations */}
      <style jsx global>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideDown {
          from { opacity: 0; transform: translateY(-20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes gradient-x {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
        .animate-slideDown {
          animation: slideDown 0.3s ease-out;
        }
        .animate-gradient-x {
          background-size: 200% 200%;
          animation: gradient-x 3s ease infinite;
        }
      `}</style>
    </>
  )
}