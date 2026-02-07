import React, { useState } from 'react';
import { ShoppingCart, User, Heart, Home, ShoppingBag, ChevronRight, X, CreditCard, CheckCircle, Star, Settings, Bell, Package, ChevronLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const PungiPremiumPetShop = () => {
    const [activeTab, setActiveTab] = useState('home');
    const [isPaymentProcessing, setIsPaymentProcessing] = useState(false);
    const [isPaymentSuccess, setIsPaymentSuccess] = useState(false);
    const [cartItems, setCartItems] = useState([
        { id: 1, name: "오가닉 로열 수제 사료", price: 89000, img: "/assets/korean_premium_pet_food_package.png" },
        { id: 2, name: "시그니처 아쿠아 가죽 목줄", price: 125000, img: "/assets/premium_pet_leather_collar.png" }
    ]);

    const handlePayment = () => {
        setIsPaymentProcessing(true);
        setTimeout(() => {
            setIsPaymentProcessing(false);
            setIsPaymentSuccess(true);
            setTimeout(() => {
                setIsPaymentSuccess(false);
                setActiveTab('home');
                setCartItems([]);
            }, 3000);
        }, 2500);
    };

    const navItems = [
        { id: 'home', icon: Home, label: '홈' },
        { id: 'cart', icon: ShoppingBag, label: '장바구니' },
        { id: 'heart', icon: Heart, label: '찜' },
        { id: 'user', icon: User, label: '내 정보' }
    ];

    // --- Screens ---

    const HomeScreen = () => (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="pb-32">
            {/* Top Bar */}
            <div className="px-8 py-6 flex justify-between items-center sticky top-0 bg-[#F8FAFC]/80 backdrop-blur-xl z-20">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-gradient-to-tr from-[#2B8CEE] to-[#0D7FF2] rounded-lg rotate-12 flex items-center justify-center">
                        <Star className="w-4 h-4 text-white fill-white" />
                    </div>
                    <h1 className="text-2xl font-black text-[#0D7FF2] tracking-tighter italic">PUNGI</h1>
                </div>
                <div className="flex gap-4">
                    <Bell className="w-6 h-6 text-gray-400" />
                </div>
            </div>

            {/* Hero Banner */}
            <div className="px-6 mb-12">
                <motion.div
                    whileHover={{ scale: 0.98 }}
                    className="relative h-[480px] rounded-[50px] overflow-hidden shadow-2xl bg-gradient-to-br from-[#2B8CEE] via-[#0D7FF2] to-[#0556A3]"
                >
                    <div className="absolute inset-0 bg-black/10 flex flex-col justify-end p-12">
                        <span className="text-white/80 font-bold tracking-[0.2em] mb-3 text-sm">2026 프리미엄 컬렉션</span>
                        <h2 className="text-5xl font-black text-white mb-6 leading-tight">우리 아이를 위한<br />오션 블루 럭셔리</h2>
                        <button className="bg-white text-[#0D7FF2] px-10 py-4 rounded-full font-black text-lg shadow-xl w-fit">지금 구경하기</button>
                    </div>
                </motion.div>
            </div>

            {/* Featured Items */}
            <section>
                <div className="px-8 flex justify-between items-center mb-8">
                    <h3 className="text-2xl font-black text-gray-900">풍이네 추천 큐레이션</h3>
                    <button className="text-[#2B8CEE] text-sm font-black flex items-center">전체보기 <ChevronRight className="w-4 h-4" /></button>
                </div>
                <div className="flex gap-6 overflow-x-auto px-8 pb-8 no-scrollbar">
                    {[
                        { name: "프리미엄 클라우드 베드", price: "245,000", tag: "EXTREME", img: "/assets/luxury_pet_bed_ocean_blue.png" },
                        { name: "오가닉 로열 수제 사료", price: "89,000", tag: "BEST", img: "/assets/korean_premium_pet_food_package.png" },
                        { name: "아쿠아 가죽 목줄", price: "125,000", tag: "NEW", img: "/assets/premium_pet_leather_collar.png" }
                    ].map((item, idx) => (
                        <motion.div key={idx} whileHover={{ y: -10 }} className="flex-shrink-0 w-64 group">
                            <div className="aspect-[4/5] rounded-[48px] bg-white p-6 shadow-sm border border-gray-100 mb-4 relative hover:shadow-2xl transition-all overflow-hidden">
                                <div className="absolute top-5 left-5 bg-[#2B8CEE] text-white text-[10px] font-black px-3 py-1 rounded-full z-10">{item.tag}</div>
                                <div className="w-full h-full bg-[#F1F5F9] rounded-[32px] overflow-hidden flex items-center justify-center">
                                    {/* Fallback pattern if image is missing */}
                                    <div className="w-full h-full bg-gradient-to-tr from-gray-100 to-white flex items-center justify-center font-bold text-gray-200">PHOTO</div>
                                </div>
                            </div>
                            <p className="font-black text-gray-800 px-2">{item.name}</p>
                            <p className="text-[#2B8CEE] font-extrabold px-2 italic">₩{item.price}</p>
                        </motion.div>
                    ))}
                </div>
            </section>
        </motion.div>
    );

    const CartScreen = () => (
        <motion.div initial={{ x: 50, opacity: 0 }} animate={{ x: 0, opacity: 1 }} className="p-8 pb-32">
            <h2 className="text-3xl font-black text-gray-900 mb-10">장바구니</h2>
            {cartItems.length > 0 ? (
                <div className="space-y-6">
                    {cartItems.map((item) => (
                        <div key={item.id} className="flex gap-5 items-center p-6 bg-white rounded-[40px] shadow-sm border border-gray-50">
                            <div className="w-24 h-24 bg-gray-100 rounded-3xl overflow-hidden shadow-inner">
                                <img src={item.img} alt={item.name} className="w-full h-full object-cover" />
                            </div>
                            <div className="flex-1">
                                <h4 className="font-black text-gray-800">{item.name}</h4>
                                <p className="text-[#2B8CEE] font-black italic">₩{item.price.toLocaleString()}</p>
                            </div>
                            <button className="p-3 text-gray-300 hover:text-red-500"><X /></button>
                        </div>
                    ))}
                    <div className="mt-12 bg-white rounded-[48px] p-8 shadow-2xl border border-gray-50">
                        <div className="flex justify-between items-center text-xl font-black mb-8">
                            <span>결제 예정 금액</span>
                            <span className="text-[#2B8CEE]">₩{(214000).toLocaleString()}</span>
                        </div>
                        <div className="space-y-4">
                            <p className="text-center text-[10px] text-gray-400 font-black tracking-widest uppercase">PayPal 안전 결제 지원</p>
                            <motion.button
                                whileTap={{ scale: 0.95 }}
                                onClick={handlePayment}
                                disabled={isPaymentProcessing}
                                className={`w-full py-6 rounded-full font-black text-xl flex items-center justify-center gap-3 shadow-lg ${isPaymentProcessing ? 'bg-gray-100 text-gray-400' : 'bg-[#FFC439] text-[#003087]'
                                    }`}
                            >
                                {isPaymentProcessing ? '신호 연결 중...' : <>Pay with <span className="italic font-extrabold">PayPal</span></>}
                            </motion.button>
                        </div>
                    </div>
                </div>
            ) : (
                <div className="h-[50vh] flex flex-col items-center justify-center text-gray-300">
                    <ShoppingBag className="w-20 h-20 mb-4 opacity-20" />
                    <p className="font-bold">장바구니가 비어 있습니다.</p>
                </div>
            )}
        </motion.div>
    );

    const HeartScreen = () => (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-8 h-[80vh] flex flex-col items-center justify-center text-gray-300">
            <Heart className="w-20 h-20 mb-4 opacity-20" />
            <h2 className="text-2xl font-black text-gray-400">찜한 상품</h2>
            <p className="font-bold mt-2">관심 있는 상품을 모아보세요!</p>
        </motion.div>
    );

    const UserScreen = () => (
        <motion.div initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="p-8 pb-32">
            <div className="flex justify-between items-center mb-10">
                <h2 className="text-3xl font-black text-gray-900">마이페이지</h2>
                <Settings className="text-gray-400" />
            </div>
            <div className="flex items-center gap-6 mb-12 p-8 bg-gradient-to-br from-[#2B8CEE] to-[#0D7FF2] rounded-[48px] shadow-xl text-white">
                <div className="w-20 h-20 rounded-full border-4 border-white/30 bg-white/20 flex items-center justify-center">
                    <User className="w-10 h-10" />
                </div>
                <div>
                    <h3 className="text-2xl font-black">대표님 👑</h3>
                    <p className="text-white/70 font-bold text-sm">프리미엄 오션 등급</p>
                </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
                {[
                    { icon: Package, label: "주문 배송", count: 2 },
                    { icon: Heart, label: "관심 목록", count: 12 },
                    { icon: ShoppingBag, label: "포인트", count: "5,000" },
                    { icon: Bell, label: "알림함", count: 0 }
                ].map((item, idx) => (
                    <div key={idx} className="bg-white p-6 rounded-[40px] shadow-sm border border-gray-50 flex flex-col items-center gap-2">
                        <item.icon className="text-[#2B8CEE] w-6 h-6" />
                        <p className="text-gray-400 font-bold text-xs">{item.label}</p>
                        <p className="text-xl font-black text-gray-800">{item.count}</p>
                    </div>
                ))}
            </div>
        </motion.div>
    );

    return (
        <div className="min-h-screen bg-[#F8FAFC] font-['Plus_Jakarta_Sans'] overflow-x-hidden select-none">

            {/* Dynamic Screen Content */}
            <div className="max-w-md mx-auto relative min-h-screen bg-transparent">
                {activeTab === 'home' && <HomeScreen />}
                {activeTab === 'cart' && <CartScreen />}
                {activeTab === 'heart' && <HeartScreen />}
                {activeTab === 'user' && <UserScreen />}
            </div>

            {/* Payment Success Overlay */}
            <AnimatePresence>
                {isPaymentSuccess && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="fixed inset-0 z-[200] bg-white flex items-center justify-center p-8 text-center">
                        <motion.div initial={{ scale: 0.8 }} animate={{ scale: 1 }}>
                            <CheckCircle className="w-24 h-24 text-green-500 mx-auto mb-8" />
                            <h2 className="text-4xl font-black text-gray-900 mb-4">결제 완료!</h2>
                            <p className="text-gray-500 font-bold text-lg mb-10">대표님의 고귀한 선택, <br />럭셔리하게 준비하여 배송하겠습니다. 🐾</p>
                            <button
                                onClick={() => setIsPaymentSuccess(false)}
                                className="bg-[#2B8CEE] text-white px-12 py-5 rounded-full font-black shadow-2xl"
                            >확인</button>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Premium Tab Bar */}
            <div className="fixed bottom-8 left-1/2 -translate-x-1/2 w-[90%] max-w-md h-22 bg-white/60 backdrop-blur-2xl rounded-[44px] border border-white/40 shadow-2xl flex justify-around items-center px-6 z-[100]">
                {navItems.map((item) => (
                    <motion.div
                        key={item.id}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => setActiveTab(item.id)}
                        className={`flex flex-col items-center gap-1 cursor-pointer transition-all ${activeTab === item.id ? 'text-[#2B8CEE]' : 'text-gray-300'}`}
                    >
                        <item.icon className={`w-6 h-6 ${activeTab === item.id ? 'fill-[#2B8CEE]/10' : ''}`} />
                        <span className="text-[10px] font-black">{item.label}</span>
                        {activeTab === item.id && <motion.div layoutId="bubble" className="w-1 h-1 bg-[#2B8CEE] rounded-full mt-1" />}
                    </motion.div>
                ))}
            </div>

            <style dangerouslySetInnerHTML={{
                __html: `
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}} />
        </div>
    );
};

export default PungiPremiumPetShop;
