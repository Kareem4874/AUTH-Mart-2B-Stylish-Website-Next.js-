import dynamic from "next/dynamic";
// Lazily load heavy components with code-splitting (no ssr:false in Server Components)
const MainSilder = dynamic(() => import("@/components/Silder-Comp/Main-silder"));
const Catsilder = dynamic(() => import("@/components/Silder-Comp/Catsilder"));
const ProductGridSystem = dynamic(() => import("@/components/Product-Comp/Productgridsystem"));
import { getProducts } from "@/app/actions/product.action";
import { ShoppingBag, Truck, Shield, CreditCard, Star, TrendingUp, Award, Users } from "lucide-react";

export default async function Home() {
  const response = await getProducts();
  const products = response?.data;

  return (
    <main className="min-h-screen">
      {/* Hero Section with Modern Design */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-white to-indigo-50">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzAwMDAwMCIgc3Ryb2tlLXdpZHRoPSIwLjEiIG9wYWNpdHk9IjAuMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIgLz48L3N2Zz4=')] opacity-30"></div>
        <MainSilder />
      </section>

      {/* Features Section */}
      <section className="py-8 sm:py-12 md:py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 md:gap-8">
            <div className="group hover-lift">
              <div className="flex flex-col items-center text-center p-3 sm:p-4 md:p-6 rounded-xl sm:rounded-2xl bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-100 transition-all duration-300 hover:shadow-premium">
                <div className="p-2 sm:p-3 md:p-4 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl sm:rounded-2xl mb-2 sm:mb-3 md:mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Truck className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 text-white" />
                </div>
                <h3 className="font-bold text-xs sm:text-sm md:text-lg mb-1 sm:mb-2 text-gray-800">Free Shipping</h3>
                <p className="text-xs sm:text-sm text-gray-600 hidden sm:block">On orders over $50</p>
              </div>
            </div>
            <div className="group hover-lift">
              <div className="flex flex-col items-center text-center p-3 sm:p-4 md:p-6 rounded-xl sm:rounded-2xl bg-gradient-to-br from-green-50 to-emerald-50 border border-green-100 transition-all duration-300 hover:shadow-premium">
                <div className="p-2 sm:p-3 md:p-4 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl sm:rounded-2xl mb-2 sm:mb-3 md:mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Shield className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 text-white" />
                </div>
                <h3 className="font-bold text-xs sm:text-sm md:text-lg mb-1 sm:mb-2 text-gray-800">Secure Payment</h3>
                <p className="text-xs sm:text-sm text-gray-600 hidden sm:block">100% secure transactions</p>
              </div>
            </div>
            <div className="group hover-lift">
              <div className="flex flex-col items-center text-center p-3 sm:p-4 md:p-6 rounded-xl sm:rounded-2xl bg-gradient-to-br from-purple-50 to-violet-50 border border-purple-100 transition-all duration-300 hover:shadow-premium">
                <div className="p-2 sm:p-3 md:p-4 bg-gradient-to-br from-purple-500 to-violet-600 rounded-xl sm:rounded-2xl mb-2 sm:mb-3 md:mb-4 group-hover:scale-110 transition-transform duration-300">
                  <CreditCard className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 text-white" />
                </div>
                <h3 className="font-bold text-xs sm:text-sm md:text-lg mb-1 sm:mb-2 text-gray-800">Easy Returns</h3>
                <p className="text-xs sm:text-sm text-gray-600 hidden sm:block">30-day return policy</p>
              </div>
            </div>
            <div className="group hover-lift">
              <div className="flex flex-col items-center text-center p-3 sm:p-4 md:p-6 rounded-xl sm:rounded-2xl bg-gradient-to-br from-orange-50 to-amber-50 border border-orange-100 transition-all duration-300 hover:shadow-premium">
                <div className="p-2 sm:p-3 md:p-4 bg-gradient-to-br from-orange-500 to-amber-600 rounded-xl sm:rounded-2xl mb-2 sm:mb-3 md:mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Star className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 text-white" />
                </div>
                <h3 className="font-bold text-xs sm:text-sm md:text-lg mb-1 sm:mb-2 text-gray-800">Premium Quality</h3>
                <p className="text-xs sm:text-sm text-gray-600 hidden sm:block">Carefully selected products</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section with Professional Style */}
      <section className="py-10 sm:py-16 md:py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-6 sm:mb-8 md:mb-12 animate-slideUp">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2 sm:mb-3 md:mb-4 gradient-text">Shop by Category</h2>
            <p className="text-gray-600 text-sm sm:text-base md:text-lg max-w-2xl mx-auto px-4">
              Explore our curated collections and find exactly what you&apos;re looking for
            </p>
          </div>
          <Catsilder />
        </div>
      </section>

      {/* Products Section with Enhanced Design */}
      <section className="py-10 sm:py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8 sm:mb-12 md:mb-16">
            <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 bg-gradient-to-r from-indigo-100 to-purple-100 rounded-full mb-3 sm:mb-4 md:mb-6">
              <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5 text-indigo-600" />
              <span className="text-xs sm:text-sm font-semibold text-indigo-700">Trending Now</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-2 sm:mb-3 md:mb-4 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              Featured Products
            </h2>
            <p className="text-gray-600 text-sm sm:text-base md:text-lg max-w-3xl mx-auto px-4">
              Discover our handpicked selection of premium products designed to elevate your lifestyle
            </p>
          </div>
          <ProductGridSystem products={products} />
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-10 sm:py-16 md:py-20 bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 md:gap-8">
            <div className="text-center">
              <div className="flex justify-center mb-2 sm:mb-3 md:mb-4">
                <Users className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10" />
              </div>
              <h3 className="text-xl sm:text-2xl md:text-3xl font-bold mb-1 sm:mb-2">50K+</h3>
              <p className="text-indigo-100 text-xs sm:text-sm md:text-base">Happy Customers</p>
            </div>
            <div className="text-center">
              <div className="flex justify-center mb-2 sm:mb-3 md:mb-4">
                <ShoppingBag className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10" />
              </div>
              <h3 className="text-xl sm:text-2xl md:text-3xl font-bold mb-1 sm:mb-2">100K+</h3>
              <p className="text-indigo-100 text-xs sm:text-sm md:text-base">Products Sold</p>
            </div>
            <div className="text-center">
              <div className="flex justify-center mb-2 sm:mb-3 md:mb-4">
                <Award className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10" />
              </div>
              <h3 className="text-xl sm:text-2xl md:text-3xl font-bold mb-1 sm:mb-2">500+</h3>
              <p className="text-indigo-100 text-xs sm:text-sm md:text-base">Premium Brands</p>
            </div>
            <div className="text-center">
              <div className="flex justify-center mb-2 sm:mb-3 md:mb-4">
                <Star className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10" />
              </div>
              <h3 className="text-xl sm:text-2xl md:text-3xl font-bold mb-1 sm:mb-2">4.9</h3>
              <p className="text-indigo-100 text-xs sm:text-sm md:text-base">Average Rating</p>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-10 sm:py-16 md:py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2 sm:mb-3 md:mb-4">Stay in the Loop</h2>
            <p className="text-gray-600 text-sm sm:text-base md:text-lg mb-6 sm:mb-8 px-4">
              Subscribe to our newsletter for exclusive deals and new product launches
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 sm:px-6 py-2.5 sm:py-3 text-sm sm:text-base border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-300"
              />
              <button className="px-6 sm:px-8 py-2.5 sm:py-3 text-sm sm:text-base bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-xl hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
