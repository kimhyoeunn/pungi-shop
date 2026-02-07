import React from 'react';
import { ShoppingCart, User, Heart, Home, ShoppingBag, ChevronRight } from 'lucide-react';

const LuxuryPetShopHome = () => {
    return (
        <div className="min-h-screen bg-[#F8FAFC] font-['Plus_Jakarta_Sans'] pb-20">
            {/* Top Navigation */}
            <nav className="fixed top-0 left-0 right-0 bg-white/70 backdrop-blur-md z-50 px-6 py-4 flex justify-between items-center border-b border-gray-100">
                <h1 className="text-xl font-bold text-[#0D7FF2]">PET SHOP</h1>
                <div className="flex gap-4">
                    <Heart className="w-6 h-6 text-gray-400" />
                    <ShoppingBag className="w-6 h-6 text-[#2B8CEE]" />
                </div>
            </nav>

            {/* Hero Carousel Section */}
            <section className="mt-20 px-6 pt-4">
                <div className="relative h-64 rounded-[40px] overflow-hidden shadow-2xl bg-gradient-to-br from-[#2B8CEE] to-[#0D7FF2]">
                    <div className="absolute inset-0 bg-black/10 flex flex-col justify-end p-8">
                        <h2 className="text-3xl font-bold text-white mb-2">Luxury for<br />Your Pets</h2>
                        <button className="bg-white text-[#0D7FF2] px-6 py-2 rounded-full font-semibold text-sm w-fit shadow-lg active:scale-95 transition-transform">
                            Shop New Arrivals
                        </button>
                    </div>
                </div>
            </section>

            {/* Curated for Your Pet */}
            <section className="mt-12">
                <div className="px-6 flex justify-between items-end mb-6">
                    <h3 className="text-xl font-bold text-gray-800">Curated for Your Pet</h3>
                    <span className="text-[#2B8CEE] text-sm font-semibold flex items-center">See All <ChevronRight className="w-4 h-4" /></span>
                </div>
                <div className="flex gap-6 overflow-x-auto px-6 pb-4 scrollbar-hide">
                    {[1, 2, 3].map((item) => (
                        <div key={item} className="flex-shrink-0 w-48 bg-white rounded-[32px] p-4 shadow-sm hover:shadow-xl transition-shadow border border-gray-50">
                            <div className="aspect-square rounded-[24px] bg-[#F1F5F9] mb-4 overflow-hidden relative">
                                <div className="absolute top-2 right-2 bg-white/80 backdrop-blur-sm p-1.5 rounded-full shadow-sm">
                                    <Heart className="w-4 h-4 text-[#2B8CEE]" />
                                </div>
                            </div>
                            <p className="text-xs text-gray-400 font-medium mb-1">PREMIUM BRAND</p>
                            <h4 className="text-sm font-bold text-gray-800 line-clamp-1">Luxury Organic Food Pack</h4>
                            <p className="text-[#2B8CEE] font-bold mt-2">$45.00</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Hot Deals Grid */}
            <section className="mt-8 px-6 mb-12">
                <h3 className="text-xl font-bold text-gray-800 mb-6 font-['Plus_Jakarta_Sans']">Hot Deals</h3>
                <div className="grid grid-cols-2 gap-4">
                    {[1, 2].map((item) => (
                        <div key={item} className="bg-white rounded-[32px] p-5 shadow-sm border border-gray-50 relative overflow-hidden">
                            <div className="absolute top-3 left-3 bg-[#2B8CEE] text-white text-[10px] font-bold px-2 py-0.5 rounded-full z-10">
                                -30% OFF
                            </div>
                            <div className="aspect-square rounded-[24px] bg-[#F1F5F9] mb-3"></div>
                            <h4 className="text-sm font-bold text-gray-800">Designer Collar</h4>
                            <div className="flex justify-between items-center mt-2">
                                <span className="text-[#2B8CEE] font-bold">$120.00</span>
                                <span className="text-gray-300 text-xs line-through">$170.00</span>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Bottom Navbar */}
            <div className="fixed bottom-6 left-6 right-6 h-16 bg-white/70 backdrop-blur-xl rounded-full border border-white/40 shadow-[0_8px_32px_rgba(0,0,0,0.08)] flex justify-around items-center px-6 z-50">
                <Home className="w-6 h-6 text-[#2B8CEE]" />
                <ShoppingBag className="w-6 h-6 text-gray-400" />
                <Heart className="w-6 h-6 text-gray-400" />
                <User className="w-6 h-6 text-gray-400" />
            </div>
        </div>
    );
};

export default LuxuryPetShopHome;
