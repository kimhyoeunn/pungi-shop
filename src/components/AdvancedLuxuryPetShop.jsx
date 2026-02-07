import React, { useState } from 'react';
import { ShoppingCart, User, Heart, Home, ShoppingBag, ChevronRight, X, CreditCard, CheckCircle, Star } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const AdvancedLuxuryPetShop = () => {
    const [isCartOpen, setIsCartOpen] = useState(false);
    const [isPaymentProcessing, setIsPaymentProcessing] = useState(false);
    const [isPaymentSuccess, setIsPaymentSuccess] = useState(false);

    const handlePayment = () => {
        setIsPaymentProcessing(true);
        setTimeout(() => {
            setIsPaymentProcessing(false);
            setIsPaymentSuccess(true);
            setTimeout(() => {
                setIsPaymentSuccess(false);
                setIsCartOpen(false);
            }, 3000);
        }, 2500);
    };

    return (
        <div className="min-h-screen bg-[#F8FAFC] font-['Plus_Jakarta_Sans'] pb-20 overflow-x-hidden">
            {/* Premium Header */}
            <motion.nav
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                className="fixed top-0 left-0 right-0 bg-white/70 backdrop-blur-xl z-50 px-8 py-6 flex justify-between items-center border-b border-white/40 shadow-sm"
            >
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-gradient-to-tr from-[#2B8CEE] to-[#0D7FF2] rounded-lg rotate-12 flex items-center justify-center">
                        <Star className="w-4 h-4 text-white fill-white" />
                    </div>
                    <h1 className="text-2xl font-black text-[#0D7FF2] tracking-tighter">PUNGI LUXURY</h1>
                </div>
                <div className="flex gap-5 items-center">
                    <Heart className="w-6 h-6 text-gray-400 cursor-pointer hover:text-[#2B8CEE] transition-colors" />
                    <div className="relative cursor-pointer" onClick={() => setIsCartOpen(true)}>
                        <ShoppingBag className="w-6 h-6 text-[#2B8CEE]" />
                        <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">2</span>
                    </div>
                </div>
            </motion.nav>

            {/* Hero Section */}
            <section className="mt-28 px-8 group">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    className="relative h-[450px] rounded-[48px] overflow-hidden shadow-2xl"
                >
                    <div className="absolute inset-0 bg-gradient-to-br from-[#2B8CEE] via-[#0D7FF2] to-[#0556A3]">
                        {/* Mock image placeholder with nice pattern */}
                        <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '24px 24px' }}></div>
                    </div>
                    <div className="absolute inset-0 bg-black/10 flex flex-col justify-center p-12">
                        <motion.span
                            initial={{ x: -20, opacity: 0 }}
                            whileInView={{ x: 0, opacity: 1 }}
                            className="text-white/80 font-bold tracking-[0.2em] mb-4 text-sm"
                        >
                            SPRING COLLECTION 2026
                        </motion.span>
                        <motion.h2
                            initial={{ y: 20, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            className="text-5xl font-extrabold text-white mb-6 leading-tight"
                        >
                            Elevate Your Pet's<br />Lifestyle to Premium
                        </motion.h2>
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="bg-white text-[#0D7FF2] px-10 py-4 rounded-full font-bold text-lg shadow-xl w-fit transition-all hover:bg-[#F8FAFC]"
                        >
                            Explore Collection
                        </motion.button>
                    </div>
                </motion.div>
            </section>

            {/* Curated Collections */}
            <section className="mt-20">
                <div className="px-8 flex justify-between items-center mb-8">
                    <div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-1">Curated for Your Pet</h3>
                        <p className="text-gray-400 text-sm">Hand-picked premium selections for your best friend</p>
                    </div>
                    <button className="text-[#2B8CEE] text-sm font-bold flex items-center group">
                        See All <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                </div>
                <div className="flex gap-8 overflow-x-auto px-8 pb-8 no-scrollbar">
                    {[
                        { name: "Organic Royal Feast", price: "79.00", tag: "BESTSELLER" },
                        { name: "Azure Leather Collar", price: "125.00", tag: "NEW" },
                        { name: "Cloud-soft Luxury Bed", price: "240.00", tag: "PREMIUM" }
                    ].map((item, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            className="flex-shrink-0 w-64 group cursor-pointer"
                        >
                            <div className="aspect-[4/5] rounded-[40px] bg-white p-6 shadow-sm border border-gray-100 mb-5 relative group-hover:shadow-2xl transition-all group-hover:-translate-y-2">
                                <div className="absolute top-5 left-5 bg-[#2B8CEE]/10 text-[#2B8CEE] text-[10px] font-black px-3 py-1 rounded-full">
                                    {item.tag}
                                </div>
                                <div className="w-full h-full bg-[#F1F5F9] rounded-[28px] overflow-hidden">
                                    {/* Mock Product Visual */}
                                    <div className="w-full h-full bg-gradient-to-tr from-gray-200 to-white flex items-center justify-center">
                                        <ShoppingBag className="text-white w-12 h-12" />
                                    </div>
                                </div>
                            </div>
                            <h4 className="text-lg font-bold text-gray-800 mb-1 px-2">{item.name}</h4>
                            <p className="text-[#2B8CEE] font-black text-xl px-2">${item.price}</p>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* PayPal Integrated Cart Overlay */}
            <AnimatePresence>
                {isCartOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] bg-black/40 backdrop-blur-sm flex justify-end"
                    >
                        <motion.div
                            initial={{ x: '100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '100%' }}
                            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                            className="w-full max-w-md bg-white h-full shadow-2xl p-8 flex flex-col"
                        >
                            <div className="flex justify-between items-center mb-10">
                                <h2 className="text-2xl font-black text-gray-900">Your Luxury Cart</h2>
                                <button onClick={() => setIsCartOpen(false)} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                                    <X />
                                </button>
                            </div>

                            <div className="flex-1 space-y-6 overflow-y-auto pr-2 no-scrollbar">
                                {[
                                    { name: "Organic Royal Feast", price: 79 },
                                    { name: "Azure Leather Collar", price: 125 }
                                ].map((item, idx) => (
                                    <div key={idx} className="flex gap-4 items-center p-4 bg-gray-50 rounded-3xl border border-gray-100">
                                        <div className="w-20 h-20 bg-white rounded-2xl shadow-sm"></div>
                                        <div className="flex-1">
                                            <h4 className="font-bold text-gray-800">{item.name}</h4>
                                            <p className="text-[#2B8CEE] font-black">${item.price}.00</p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-8 border-t border-gray-100 pt-8 space-y-6">
                                <div className="flex justify-between items-center text-xl font-black">
                                    <span>Total Amount</span>
                                    <span className="text-[#2B8CEE]">$204.00</span>
                                </div>

                                {/* PayPal Payment Section */}
                                <div className="space-y-4">
                                    <p className="text-center text-xs text-gray-400 font-bold uppercase tracking-widest">Secure Checkout via PayPal</p>
                                    <motion.button
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                        onClick={handlePayment}
                                        disabled={isPaymentProcessing}
                                        className={`w-full py-5 rounded-full font-black text-lg flex items-center justify-center gap-3 shadow-lg transition-all ${isPaymentProcessing ? 'bg-gray-100 text-gray-400' : 'bg-[#FFC439] text-[#003087]'
                                            }`}
                                    >
                                        {isPaymentProcessing ? (
                                            <div className="flex items-center gap-2">
                                                <div className="w-5 h-5 border-4 border-gray-300 border-t-[#003087] rounded-full animate-spin"></div>
                                                Connecting...
                                            </div>
                                        ) : (
                                            <>
                                                <CreditCard className="w-6 h-6" />
                                                Pay with <span className="italic font-extrabold tracking-tighter">PayPal</span>
                                            </>
                                        )}
                                    </motion.button>
                                    <button className="w-full py-4 rounded-full border border-gray-200 text-gray-500 font-bold hover:bg-gray-50 transition-all text-sm">
                                        Other Payment Methods
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Payment Success Modal */}
            <AnimatePresence>
                {isPaymentSuccess && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="fixed inset-0 z-[200] bg-white flex items-center justify-center p-8 text-center"
                    >
                        <motion.div
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ type: 'spring', damping: 20 }}
                        >
                            <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-8">
                                <CheckCircle className="w-14 h-14 text-green-500" />
                            </div>
                            <h2 className="text-4xl font-black text-gray-900 mb-4">Payment Successful!</h2>
                            <p className="text-gray-500 text-lg mb-8 max-w-sm mx-auto">Your premium pet goods are being prepared with care and luxury. 🐾✨</p>
                            <button
                                onClick={() => setIsPaymentSuccess(false)}
                                className="bg-[#2B8CEE] text-white px-10 py-4 rounded-full font-black shadow-xl"
                            >
                                Continue Shopping
                            </button>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Persistence Bottom Navbar */}
            <div className="fixed bottom-8 left-1/2 -translate-x-1/2 w-[90%] max-w-md h-20 bg-white/50 backdrop-blur-2xl rounded-[40px] border border-white/40 shadow-2xl flex justify-around items-center px-10 z-[60]">
                <motion.div whileHover={{ y: -5 }} className="cursor-pointer text-[#2B8CEE]"><Home /></motion.div>
                <motion.div whileHover={{ y: -5 }} className="cursor-pointer text-gray-300"><ShoppingBag /></motion.div>
                <motion.div whileHover={{ y: -5 }} className="cursor-pointer text-gray-300"><Heart /></motion.div>
                <motion.div whileHover={{ y: -5 }} className="cursor-pointer text-gray-300"><User /></motion.div>
            </div>

            <style dangerouslySetInnerHTML={{
                __html: `
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}} />
        </div>
    );
};

export default AdvancedLuxuryPetShop;
