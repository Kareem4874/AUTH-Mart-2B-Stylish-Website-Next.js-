"use client"
import React from 'react'
import Link from 'next/link'
import { 
  Facebook, 
  Twitter, 
  Instagram, 
  Linkedin, 
  Youtube,
  Mail, 
  Phone, 
  MapPin, 
  Shield, 
  Truck, 
  RefreshCw,
  ShoppingBag,
  Heart,
  ChevronRight,
  Award,
  Sparkles,
  Crown,
  Zap,
  Gift,
  CreditCard,
  Headphones
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

export default function Footer() {
  const [email, setEmail] = React.useState('')
  const [isSubscribing, setIsSubscribing] = React.useState(false)
  const [subscribed, setSubscribed] = React.useState(false)

  const currentYear = new Date().getFullYear()

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return

    setIsSubscribing(true)
    // Simulate API call
    setTimeout(() => {
      setSubscribed(true)
      setIsSubscribing(false)
      setEmail('')
      // Reset after 3 seconds
      setTimeout(() => setSubscribed(false), 3000)
    }, 1000)
  }

  const footerLinks = {
    shop: [
      { name: 'All Products', href: '/Products' },
      { name: 'Categories', href: '/Categories' },
      { name: 'Brands', href: '/Brands' },
      { name: 'New Arrivals', href: '/Products' },
      { name: 'Best Sellers', href: '/Products' },
      { name: 'Sale', href: '/Products' }
    ],
    customer: [
      { name: 'My Account', href: '/account' },
      { name: 'Order Tracking', href: '/orders' },
      { name: 'Wishlist', href: '/Wishlist' },
      { name: 'Shopping Cart', href: '/Cart' },
      { name: 'Return Policy', href: '/returns' },
      { name: 'FAQ', href: '/faq' }
    ],
    company: [
      { name: 'About Us', href: '/about' },
      { name: 'Careers', href: '/careers' },
      { name: 'Press', href: '/press' },
      { name: 'Affiliates', href: '/affiliates' },
      { name: 'Contact Us', href: '/contact' },
      { name: 'Blog', href: '/blog' }
    ]
  }

  const socialLinks = [
    { icon: Facebook, href: 'https://facebook.com', name: 'Facebook', color: 'hover:bg-blue-600' },
    { icon: Twitter, href: 'https://twitter.com', name: 'Twitter', color: 'hover:bg-sky-500' },
    { icon: Instagram, href: 'https://instagram.com', name: 'Instagram', color: 'hover:bg-gradient-to-br hover:from-purple-600 hover:to-pink-600' },
    { icon: Linkedin, href: 'https://linkedin.com', name: 'LinkedIn', color: 'hover:bg-blue-700' },
    { icon: Youtube, href: 'https://youtube.com', name: 'YouTube', color: 'hover:bg-red-600' }
  ]

  const features = [
    { icon: Truck, title: 'Free Shipping', desc: 'On orders over 500 EGP', gradient: 'from-purple-600 to-pink-600' },
    { icon: RefreshCw, title: 'Easy Returns', desc: '30-day return policy', gradient: 'from-blue-600 to-cyan-600' },
    { icon: Shield, title: 'Secure Payment', desc: '100% secure transactions', gradient: 'from-green-600 to-emerald-600' },
    { icon: Award, title: 'Premium Quality', desc: 'Guaranteed satisfaction', gradient: 'from-orange-600 to-red-600' }
  ]

  const paymentMethods = [
    { name: 'Visa', icon: CreditCard, color: 'text-blue-400' },
    { name: 'Mastercard', icon: CreditCard, color: 'text-red-400' },
    { name: 'PayPal', icon: CreditCard, color: 'text-blue-500' },
    { name: 'Apple Pay', icon: CreditCard, color: 'text-gray-400' },
    { name: 'Google Pay', icon: CreditCard, color: 'text-green-400' }
  ]

  return (
    <footer className="relative mt-20 overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-purple-900 to-slate-900"></div>
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=%2260%22 height=%2260%22 viewBox=%220 0 60 60%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cg fill=%22none%22 fill-rule=%22evenodd%22%3E%3Cg fill=%22%239C92AC%22 fill-opacity=%220.05%22%3E%3Cpath d=%22M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-20"></div>
      
      {/* Features Section */}
      <div className="relative border-t border-purple-500/20">
        <div className="container mx-auto px-4 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="group relative"
              >
                <div className="absolute -inset-1 bg-gradient-to-r ${feature.gradient} rounded-2xl blur-lg group-hover:blur-xl opacity-0 group-hover:opacity-30 transition-all duration-500"></div>
                <div className="relative flex items-center gap-4 p-4 bg-white/5 backdrop-blur-lg rounded-2xl border border-purple-400/20 hover:border-purple-400/40 transition-all duration-300 cursor-pointer hover:transform hover:scale-105">
                  <div className={`p-3 bg-gradient-to-br ${feature.gradient} rounded-xl shadow-lg group-hover:shadow-xl transition-all group-hover:rotate-6`}>
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white">{feature.title}</h4>
                    <p className="text-sm text-purple-200">{feature.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Newsletter Section */}
      <div className="relative bg-gradient-to-r from-purple-800 via-pink-800 to-purple-800">
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
        <div className="container mx-auto px-4 py-20 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex justify-center mb-6">
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-3xl blur-2xl opacity-50 animate-pulse"></div>
                <div className="relative p-5 bg-gradient-to-br from-purple-600 to-pink-600 rounded-3xl shadow-2xl">
                  <Mail className="w-10 h-10 text-white" />
                  <Sparkles className="absolute -top-2 -right-2 w-5 h-5 text-yellow-400 animate-spin" />
                </div>
              </div>
            </div>
            <h3 className="text-4xl font-black mb-4 bg-gradient-to-r from-purple-200 via-pink-200 to-purple-200 bg-clip-text text-transparent">
              Join the 2B-Stylish Elite
            </h3>
            <p className="text-purple-100 mb-10 text-lg max-w-2xl mx-auto">
              Subscribe to unlock exclusive VIP deals, early access to new collections, and receive 15% off your first premium order!
            </p>
            
            <form onSubmit={handleSubscribe} className="max-w-lg mx-auto">
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 via-pink-600 to-purple-600 rounded-2xl blur-lg group-hover:blur-xl opacity-50 group-hover:opacity-70 transition-all duration-500 animate-gradient-x"></div>
                <div className="relative flex gap-0 bg-white/10 backdrop-blur-lg rounded-2xl overflow-hidden border border-purple-400/30">
                  <Input
                    type="email"
                    placeholder="Enter your VIP email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="flex-1 h-14 px-6 bg-transparent border-0 text-white placeholder:text-purple-200 focus:outline-none"
                    required
                  />
                  <Button
                    type="submit"
                    disabled={isSubscribing || subscribed}
                    className="h-14 px-8 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 border-0 text-white font-bold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all disabled:opacity-70 rounded-none"
                  >
                    {subscribed ? (
                      <>
                        <Crown className="w-5 h-5 mr-2" />
                        VIP Member!
                      </>
                    ) : isSubscribing ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                        Joining...
                      </>
                    ) : (
                      <>
                        <Zap className="w-5 h-5 mr-2" />
                        Join VIP
                      </>
                    )}
                  </Button>
                </div>
              </div>
              {subscribed && (
                <div className="mt-6 inline-flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-green-600/20 to-emerald-600/20 rounded-full border border-green-400/30 animate-pulse">
                  <Gift className="w-5 h-5 text-green-400" />
                  <p className="text-green-300 font-semibold">
                    Welcome to the 2B-Stylish VIP Club!
                  </p>
                  <Sparkles className="w-5 h-5 text-yellow-400" />
                </div>
              )}
            </form>

            {/* Social Media */}
            <div className="mt-12">
              <p className="text-purple-200 mb-6 font-semibold uppercase tracking-wider text-sm">Connect with us</p>
              <div className="flex justify-center gap-4">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative p-4 bg-white/10 backdrop-blur-lg rounded-2xl hover:bg-white/20 transition-all transform hover:scale-110 hover:rotate-6 border border-purple-400/20 hover:border-purple-400/40"
                    aria-label={social.name}
                  >
                    <social.icon className="w-6 h-6 text-purple-300 group-hover:text-white transition-colors" />
                    <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl blur-lg opacity-0 group-hover:opacity-50 transition-opacity -z-10"></div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="relative bg-gradient-to-b from-slate-900 via-purple-900/50 to-slate-900 text-slate-300">
        <div className="container mx-auto px-4 py-20">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-10 mb-12">
            {/* Brand Column */}
            <div className="lg:col-span-2">
              <div className="flex items-center gap-4 mb-8 group">
                <div className="relative">
                  <div className="absolute -inset-2 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl blur-lg opacity-50 group-hover:opacity-70 transition-opacity"></div>
                  <div className="relative p-3 bg-gradient-to-br from-purple-600 via-pink-600 to-indigo-600 rounded-2xl shadow-2xl">
                    <Crown className="w-10 h-10 text-white" />
                  </div>
                  <Sparkles className="absolute -top-2 -right-2 w-5 h-5 text-yellow-400 animate-spin" />
                </div>
                <div>
                  <h2 className="text-3xl font-black bg-gradient-to-r from-purple-200 via-pink-200 to-purple-200 bg-clip-text text-transparent">2B-Stylish</h2>
                  <p className="text-sm text-purple-300 font-semibold uppercase tracking-wider">Premium Fashion Empire</p>
                </div>
              </div>
              
              <p className="text-purple-200 mb-8 leading-relaxed">
                Experience luxury fashion like never before. We curate the finest collections 
                from world-renowned designers, bringing you exclusive styles and unmatched elegance.
              </p>

              {/* Contact Info */}
              <div className="space-y-4">
                <div className="flex items-center gap-3 group cursor-pointer p-3 rounded-xl hover:bg-white/5 transition-all">
                  <div className="p-2 bg-purple-600/20 rounded-lg group-hover:bg-purple-600/30 transition-colors">
                    <MapPin className="w-5 h-5 text-purple-400" />
                  </div>
                  <span className="text-purple-200 group-hover:text-white transition-colors">123 Fashion Avenue, Cairo, Egypt</span>
                </div>
                <div className="flex items-center gap-3 group cursor-pointer p-3 rounded-xl hover:bg-white/5 transition-all">
                  <div className="p-2 bg-purple-600/20 rounded-lg group-hover:bg-purple-600/30 transition-colors">
                    <Phone className="w-5 h-5 text-purple-400" />
                  </div>
                  <span className="text-purple-200 group-hover:text-white transition-colors">+20 123 456 7890</span>
                </div>
                <div className="flex items-center gap-3 group cursor-pointer p-3 rounded-xl hover:bg-white/5 transition-all">
                  <div className="p-2 bg-purple-600/20 rounded-lg group-hover:bg-purple-600/30 transition-colors">
                    <Mail className="w-5 h-5 text-purple-400" />
                  </div>
                  <span className="text-purple-200 group-hover:text-white transition-colors">vip@2bstylish.com</span>
                </div>
                <div className="flex items-center gap-3 group cursor-pointer p-3 rounded-xl hover:bg-white/5 transition-all">
                  <div className="p-2 bg-purple-600/20 rounded-lg group-hover:bg-purple-600/30 transition-colors">
                    <Headphones className="w-5 h-5 text-purple-400" />
                  </div>
                  <span className="text-purple-200 group-hover:text-white transition-colors">24/7 VIP Support</span>
                </div>
              </div>
            </div>

            {/* Shop Links */}
            <div>
              <h3 className="text-white font-bold text-lg mb-6 flex items-center gap-2">
                <div className="p-2 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg">
                  <ShoppingBag className="w-4 h-4 text-white" />
                </div>
                Shop
              </h3>
              <ul className="space-y-3">
                {footerLinks.shop.map((link, index) => (
                  <li key={index}>
                    <Link 
                      href={link.href}
                      className="flex items-center gap-2 text-purple-200 hover:text-white transition-all group hover:pl-2"
                    >
                      <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-all text-purple-400" />
                      <span className="group-hover:font-semibold transition-all">{link.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Customer Service */}
            <div>
              <h3 className="text-white font-bold text-lg mb-6 flex items-center gap-2">
                <div className="p-2 bg-gradient-to-r from-pink-600 to-red-600 rounded-lg">
                  <Heart className="w-4 h-4 text-white" />
                </div>
                VIP Care
              </h3>
              <ul className="space-y-3">
                {footerLinks.customer.map((link, index) => (
                  <li key={index}>
                    <Link 
                      href={link.href}
                      className="flex items-center gap-2 text-purple-200 hover:text-white transition-all group hover:pl-2"
                    >
                      <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-all text-purple-400" />
                      <span className="group-hover:font-semibold transition-all">{link.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company */}
            <div>
              <h3 className="text-white font-bold text-lg mb-6 flex items-center gap-2">
                <div className="p-2 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-lg">
                  <Award className="w-4 h-4 text-white" />
                </div>
                Empire
              </h3>
              <ul className="space-y-3">
                {footerLinks.company.map((link, index) => (
                  <li key={index}>
                    <Link 
                      href={link.href}
                      className="flex items-center gap-2 text-purple-200 hover:text-white transition-all group hover:pl-2"
                    >
                      <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-all text-purple-400" />
                      <span className="group-hover:font-semibold transition-all">{link.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Payment Methods */}
          <div className="border-t border-purple-500/20 pt-10 mb-10">
            <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-4 sm:gap-6">
              <span className="text-purple-300 font-bold uppercase tracking-wider text-xs sm:text-sm w-full sm:w-auto text-center">Secure Payments:</span>
              <div className="flex flex-wrap justify-center gap-2 sm:gap-4">
                {paymentMethods.map((method, index) => (
                  <div 
                    key={index}
                    className="group px-3 sm:px-5 py-2 sm:py-3 bg-white/5 backdrop-blur-lg rounded-xl flex items-center gap-2 sm:gap-3 hover:bg-white/10 transition-all cursor-pointer border border-purple-400/20 hover:border-purple-400/40 hover:scale-105"
                  >
                    <method.icon className={`w-4 h-4 sm:w-5 sm:h-5 ${method.color} group-hover:scale-110 transition-transform`} />
                    <span className="text-xs sm:text-sm text-purple-200 font-semibold">{method.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-purple-500/20 pt-10">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4 md:gap-6">
              <div className="text-center md:text-left">
                <p className="text-purple-200 font-semibold">
                  © {currentYear} <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">2B-Stylish</span>. All rights reserved.
                </p>
              </div>
              
              <div className="flex flex-wrap justify-center gap-4 sm:gap-6 md:gap-8 text-xs sm:text-sm">
                <Link href="/privacy" className="text-purple-300 hover:text-white transition-colors font-medium hover:underline underline-offset-4">
                  Privacy Policy
                </Link>
                <Link href="/terms" className="text-purple-300 hover:text-white transition-colors font-medium hover:underline underline-offset-4">
                  Terms of Service
                </Link>
                <Link href="/cookies" className="text-purple-300 hover:text-white transition-colors font-medium hover:underline underline-offset-4">
                  Cookie Policy
                </Link>
              </div>
            </div>
          </div>

          {/* Developer Credit */}
          <div className="mt-10 text-center">
            <div className="inline-flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-purple-600/10 to-pink-600/10 rounded-full border border-purple-400/20">
              <p className="text-purple-200 text-sm flex items-center gap-2">
                <span>Crafted with</span>
                <Heart className="w-4 h-4 text-pink-400 animate-pulse" />
                <span>by the</span>
                <span className="font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                  2B-Stylish Elite Team
                </span>
                <Sparkles className="w-4 h-4 text-yellow-400 animate-spin" />
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}