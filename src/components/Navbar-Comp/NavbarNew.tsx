'use client'
import React, { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { useRouter } from "next/navigation"
import { useSession, signOut } from 'next-auth/react'
import Image from 'next/image'
import { 
  ShoppingCart, Store, Menu, X, Home, Package, 
  Grid3X3, Tag, Search, User, Heart, LogIn, 
  UserPlus, LogOut, Loader2
} from 'lucide-react'
import { Badge } from '../ui/badge'
import { useCart } from '@/app/context/CartContext'
import { useWishlist } from '@/app/context/WishlistContext'
import { ThemeToggle } from '@/app/context/ThemeContext'
import MiniCart from '@/components/cart-comps/MiniCart'
import MobileCartSheet from '@/components/cart-comps/MobileCartSheet'

const navItems = [
  { href: '/', label: 'Home', icon: Home },
  { href: '/Products', label: 'Products', icon: Package },
  { href: '/Categories', label: 'Categories', icon: Grid3X3 },
  { href: '/Brands', label: 'Brands', icon: Tag }
]

interface SearchResult {
  _id: string
  title: string
  imageCover: string
  price: number
  category: { name: string }
  brand: { name: string }
}

export default function NavbarNew() {
  const [mobileMenu, setMobileMenu] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [miniCart, setMiniCart] = useState(false)
  const [mobileSheet, setMobileSheet] = useState(false)
  const [userMenu, setUserMenu] = useState(false)
  const [searchFocused, setSearchFocused] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [searchResults, setSearchResults] = useState<SearchResult[]>([])
  const [isSearching, setIsSearching] = useState(false)
  const [showSearchResults, setShowSearchResults] = useState(false)
  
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
        setShowSearchResults(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  // Search functionality
  useEffect(() => {
    if (searchTimer.current) clearTimeout(searchTimer.current)
    
    if (searchQuery.trim().length > 2) {
      setIsSearching(true)
      searchTimer.current = setTimeout(async () => {
        try {
          const response = await fetch(`https://ecommerce.routemisr.com/api/v1/products?keyword=${searchQuery}`)
          const data = await response.json()
          setSearchResults(data.data.slice(0, 5)) // Show only first 5 results
          setShowSearchResults(true)
        } catch (error) {
          console.error('Search error:', error)
          setSearchResults([])
        } finally {
          setIsSearching(false)
        }
      }, 500) // Debounce search
    } else {
      setSearchResults([])
      setShowSearchResults(false)
      setIsSearching(false)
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

  return (
    <>
      <nav className={`fixed w-full top-0 z-50 transition-all duration-500 ${
        scrolled 
          ? 'bg-white dark:bg-gray-900 shadow-lg py-3' 
          : 'bg-white/95 dark:bg-gray-900/95 backdrop-blur-md py-4'
      } border-b border-gray-200 dark:border-gray-700`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group">
              <div className="relative">
                <div className="relative bg-gradient-to-br from-indigo-600 to-purple-600 p-3 rounded-xl group-hover:scale-105 transition-all duration-300 shadow-lg">
                  <Store className="w-6 h-6 text-white" />
                </div>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-bold text-gray-800 dark:text-white">
                  ElegantShop
                </span>
                <span className="text-xs font-medium text-gray-500 dark:text-gray-400">
                  Premium Collection
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group relative px-5 py-2.5 rounded-lg transition-all duration-300 hover:bg-gray-50 dark:hover:bg-gray-800"
                >
                  <div className="flex items-center gap-2">
                    <item.icon className="w-4 h-4 text-gray-600 dark:text-gray-300 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors duration-300" />
                    <span className="font-medium text-gray-700 dark:text-gray-200 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                      {item.label}
                    </span>
                  </div>
                  <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-indigo-600 group-hover:w-3/4 transition-all duration-300"></div>
                </Link>
              ))}
            </nav>

            {/* Search Bar */}
            <div className="hidden md:flex items-center flex-1 max-w-md mx-8" ref={searchRef}>
              <div className="relative w-full">
                <div className="relative">
                  <Search className={`absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 transition-colors duration-300 ${
                    searchFocused ? 'text-indigo-600' : 'text-gray-400'
                  } dark:text-gray-500`} />
                  <input
                    type="text"
                    placeholder="Search products..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onFocus={() => setSearchFocused(true)}
                    onBlur={() => setSearchFocused(false)}
                    className="w-full pl-12 pr-4 py-2.5 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600 focus:border-indigo-500 focus:bg-white dark:focus:bg-gray-900 rounded-lg transition-all duration-300 outline-none text-sm placeholder-gray-400 dark:placeholder-gray-500 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500/20"
                  />
                  {isSearching && (
                    <Loader2 className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-indigo-600 animate-spin" />
                  )}
                </div>
                
                {/* Search Results Dropdown */}
                {showSearchResults && searchResults.length > 0 && (
                  <div className="absolute top-full mt-2 w-full bg-white dark:bg-gray-900 rounded-lg shadow-xl border border-gray-200 dark:border-gray-700 overflow-hidden animate-fadeIn z-50">
                    <div className="py-2 max-h-96 overflow-y-auto">
                      {searchResults.map((product) => (
                        <button
                          key={product._id}
                          onClick={() => handleProductClick(product._id)}
                          className="w-full px-4 py-3 hover:bg-gray-50 dark:hover:bg-gray-800 flex items-center gap-3 transition-colors"
                        >
                          <div className="relative w-12 h-12 rounded-lg overflow-hidden bg-gray-100 dark:bg-gray-800">
                            <Image
                              src={product.imageCover}
                              alt={product.title}
                              fill
                              className="object-cover"
                            />
                          </div>
                          <div className="flex-1 text-left">
                            <p className="text-sm font-medium text-gray-900 dark:text-white line-clamp-1">
                              {product.title}
                            </p>
                            <p className="text-xs text-gray-500 dark:text-gray-400">
                              {product.brand?.name} • {product.category?.name}
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="text-sm font-semibold text-indigo-600 dark:text-indigo-400">
                              {product.price} EGP
                            </p>
                          </div>
                        </button>
                      ))}
                      {searchResults.length === 5 && (
                        <Link
                          href={`/Products?search=${searchQuery}`}
                          className="block px-4 py-2 text-center text-sm text-indigo-600 dark:text-indigo-400 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                        >
                          View all results
                        </Link>
                      )}
                    </div>
                  </div>
                )}
                
                {showSearchResults && searchResults.length === 0 && !isSearching && searchQuery.trim().length > 2 && (
                  <div className="absolute top-full mt-2 w-full bg-white dark:bg-gray-900 rounded-lg shadow-xl border border-gray-200 dark:border-gray-700 p-4 animate-fadeIn">
                    <p className="text-sm text-gray-500 dark:text-gray-400 text-center">
                      No products found for &quot;{searchQuery}&quot;
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-2">
              {/* Theme Toggle */}
              {session && <ThemeToggle />}
              
              {/* Wishlist */}
              <Link 
                href="/Wishlist" 
                className="relative p-2.5 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg transition-all duration-300 group hidden sm:block"
              >
                <Heart className="w-5 h-5 text-gray-600 dark:text-gray-300 group-hover:text-red-500 transition-colors duration-300" />
                {wishlist.count > 0 && (
                  <Badge className="absolute -top-1 -right-1 bg-red-500 border-0 text-white text-xs font-medium min-w-[18px] h-[18px] flex items-center justify-center p-0">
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
                  className="relative p-2.5 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg transition-all duration-300 group"
                >
                  <ShoppingCart className="w-5 h-5 text-gray-600 dark:text-gray-300 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors duration-300" />
                  {(cart?.numOfCartItems || 0) > 0 && (
                    <Badge className="absolute -top-1 -right-1 bg-indigo-600 border-0 text-white text-xs font-medium min-w-[18px] h-[18px] flex items-center justify-center p-0">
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
                  className="relative p-2.5 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg transition-all duration-300 group"
                >
                  <User className="w-5 h-5 text-gray-600 dark:text-gray-300 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors duration-300" />
                  {session && (
                    <div className="absolute top-0 right-0 w-2 h-2 bg-green-500 rounded-full border-2 border-white dark:border-gray-900"></div>
                  )}
                </button>
                
                {userMenu && (
                  <div className="absolute right-0 mt-2 w-56 bg-white dark:bg-gray-900 rounded-lg shadow-xl border border-gray-200 dark:border-gray-700 overflow-hidden animate-fadeIn">
                    <div className="py-2">
                      {session ? (
                        <>
                          <div className="px-4 py-3 border-b border-gray-100 dark:border-gray-800">
                            <p className="text-sm font-medium text-gray-900 dark:text-white">Account</p>
                            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{session.user?.email}</p>
                          </div>
                          <button
                            onClick={handleLogout}
                            className="w-full px-4 py-2.5 text-left hover:bg-gray-50 dark:hover:bg-gray-800 flex items-center gap-3 text-gray-700 dark:text-gray-200 hover:text-red-600 dark:hover:text-red-400 transition-colors duration-300"
                          >
                            <LogOut className="w-4 h-4" />
                            <span className="font-medium">Logout</span>
                          </button>
                        </>
                      ) : (
                        <>
                          <Link 
                            href="/Login" 
                            className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors group"
                          >
                            <LogIn className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                            <span className="font-medium text-gray-700 dark:text-gray-200">Sign In</span>
                          </Link>
                          <Link 
                            href="/Register" 
                            className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors group"
                          >
                            <UserPlus className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                            <span className="font-medium text-gray-700 dark:text-gray-200">Create Account</span>
                          </Link>
                        </>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setMobileMenu(!mobileMenu)}
                className="lg:hidden p-2.5 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg transition-all duration-300"
              >
                {mobileMenu ? (
                  <X className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                ) : (
                  <Menu className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {mobileMenu && (
            <div className="lg:hidden mt-4 py-4 border-t border-gray-200 dark:border-gray-700">
              {/* Mobile Search */}
              <div className="mb-4">
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm outline-none focus:border-indigo-500"
                />
              </div>
              
              {/* Mobile Navigation Links */}
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg transition-colors"
                  onClick={() => setMobileMenu(false)}
                >
                  <item.icon className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                  <span className="font-medium text-gray-700 dark:text-gray-200">{item.label}</span>
                </Link>
              ))}
              
              {/* Mobile User Actions */}
              {!session ? (
                <>
                  <Link
                    href="/Login"
                    className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg transition-colors mt-2"
                    onClick={() => setMobileMenu(false)}
                  >
                    <LogIn className="w-5 h-5 text-blue-600" />
                    <span className="font-medium text-gray-700 dark:text-gray-200">Sign In</span>
                  </Link>
                  <Link
                    href="/Register"
                    className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg transition-colors"
                    onClick={() => setMobileMenu(false)}
                  >
                    <UserPlus className="w-5 h-5 text-purple-600" />
                    <span className="font-medium text-gray-700 dark:text-gray-200">Create Account</span>
                  </Link>
                </>
              ) : (
                <button
                  onClick={() => {
                    handleLogout()
                    setMobileMenu(false)
                  }}
                  className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg transition-colors mt-2 w-full text-left"
                >
                  <LogOut className="w-5 h-5 text-red-600" />
                  <span className="font-medium text-gray-700 dark:text-gray-200">Logout</span>
                </button>
              )}
            </div>
          )}
        </div>
      </nav>

      {/* Mobile Cart Sheet */}
      {mobileSheet && <MobileCartSheet open={mobileSheet} onClose={() => setMobileSheet(false)} />}

      {/* Add spacing for fixed navbar */}
      <div className="h-16"></div>
    </>
  )
}