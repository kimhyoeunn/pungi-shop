import React, { useState } from 'react';
import { ShoppingCart, User, Heart, Home, ShoppingBag, ChevronRight, X, CreditCard, CheckCircle, Star, Settings, Bell, Package, ChevronLeft, MapPin, ShieldCheck, Share2, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const PungiShopFinal = () => {
    const [activeTab, setActiveTab] = useState('home');
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [isPaymentProcessing, setIsPaymentProcessing] = useState(false);
    const [isPaymentSuccess, setIsPaymentSuccess] = useState(false);
    const [cartItems, setCartItems] = useState([]);
    const [likedItems, setLikedItems] = useState([]);

    const products = [
        {
            id: 1,
            name: "로얄캐닌 미디움 어덜트 10kg 중형견 면역증진",
            price: 89000,
            tag: "BEST",
            img: "https://img.funnc.com/mobile/dogpre/product/45/44729_detailView_01956605.png",
            desc: "전 세계 수의사들이 추천하는 No.1 사료! 11개월부터 7세까지의 중형견을 위한 완벽한 영양 설계와 독자적인 항산화 복합체로 면역력을 빈틈없이 지켜줍니다. 기호성이 뛰어나 입 짧은 아이들도 밥그릇을 싹싹 비워요."
        },
        {
            id: 2,
            name: "흡수혁명 배변패드 소형 50매 3묶음 베드",
            price: 20900,
            tag: "LUXURY",
            img: "https://img.funnc.com/mobile/dogpre/product/27/26150_detailView_02010736.png",
            desc: "단 한 방울도 남기지 않는 강력한 흡수력! 고분자 흡수체(SAP) 함량을 높여 발도장 방지는 물론, 냄새까지 꽉 잡아줍니다. 50매 3묶음의 넉넉한 구성으로 집사님의 경제적 부담까지 덜어드리는 실속형 프리미엄 패드입니다."
        },
        {
            id: 3,
            name: "로열 아쿠아 반려양품 귀 세정제 베이비파우더향 120ml",
            price: 1800,
            tag: "NEW",
            img: "https://img.funnc.com/mobile/dogpre/product/104/103248_detailView_03749711.png",
            desc: "자극 없이 순하게, 은은한 베이비파우더 향으로 상쾌하게! 반려견의 예민한 귓속을 청결하게 유지해주는 저자극 세정제입니다. 끈적임 없는 워터 타입으로 사용이 간편하며 외이염 예방에 도움을 줍니다."
        }
    ];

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
            <div className="px-8 py-6 flex justify-between items-center sticky top-0 bg-[#F8FAFC]/90 backdrop-blur-xl z-20 transition-all">
                <div className="flex items-center gap-2">
                    <div className="w-10 h-10 bg-gradient-to-tr from-[#2B8CEE] to-[#0D7FF2] rounded-xl rotate-12 flex items-center justify-center shadow-lg shadow-blue-200">
                        <Star className="w-5 h-5 text-white fill-white" />
                    </div>
                    <h1 className="text-2xl font-black text-[#0D7FF2] tracking-tighter">풍이샵</h1>
                </div>
                <div className="flex gap-4">
                    <div className="relative">
                        <Bell className="w-6 h-6 text-gray-400" />
                        <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full border-2 border-[#F8FAFC]"></span>
                    </div>
                </div>
            </div>

            {/* Hero Banner */}
            <div className="px-6 mb-12">
                <motion.div
                    whileHover={{ scale: 0.98 }}
                    transition={{ duration: 0.5 }}
                    className="relative h-[520px] rounded-[60px] overflow-hidden shadow-2xl bg-gradient-to-br from-[#2B8CEE] via-[#0D7FF2] to-[#0556A3]"
                >
                    <img src="https://images.unsplash.com/photo-1541599540903-21b1576d8683?auto=format&fit=crop&q=80&w=800" className="absolute inset-0 w-full h-full object-cover opacity-60 mix-blend-overlay" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-12">
                        <motion.span initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} className="text-white/90 font-bold tracking-[0.3em] mb-4 text-sm">PUNGI SHOP EXCLUSIVE</motion.span>
                        <h2 className="text-5xl font-black text-white mb-8 leading-tight">진정한 프리미엄,<br /><span className="text-blue-300 italic">풍이샵</span>에서 시작하세요</h2>
                        <button className="bg-white text-[#0D7FF2] px-12 py-5 rounded-full font-black text-xl shadow-2xl hover:bg-blue-50 transition-colors w-fit">컬렉션 보기</button>
                    </div>
                </motion.div>
            </div>

            {/* Featured Items Grid */}
            <section>
                <div className="px-8 flex justify-between items-end mb-10">
                    <div>
                        <h3 className="text-3xl font-black text-gray-900 mb-2">실시간 인기 급상승</h3>
                        <p className="text-gray-400 font-bold text-sm">가장 많이 팔린 풍이네 베스트 셀러</p>
                    </div>
                    <button className="text-[#2B8CEE] text-sm font-black flex items-center gap-1 group">전체보기 <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" /></button>
                </div>

                <div className="px-8 grid grid-cols-1 gap-10">
                    {products.map((item) => (
                        <motion.div
                            key={item.id}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => setSelectedProduct(item)}
                            className="group cursor-pointer"
                        >
                            <div className="relative aspect-[4/3] rounded-[50px] overflow-hidden shadow-xl mb-6 bg-white border border-gray-100 p-2">
                                <div className="absolute top-8 left-8 bg-[#2B8CEE] text-white text-xs font-black px-4 py-2 rounded-full z-10 shadow-lg">{item.tag}</div>
                                <div className="w-full h-full rounded-[42px] overflow-hidden">
                                    <img src={item.img} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
                                </div>
                            </div>
                            <div className="px-4">
                                <h4 className="text-2xl font-black text-gray-800 mb-2">{item.name}</h4>
                                <div className="flex justify-between items-center">
                                    <p className="text-[#2B8CEE] font-black text-2xl italic">₩{item.price.toLocaleString()}</p>
                                    <Heart
                                        className={`w-6 h-6 ${likedItems.find(l => l.id === item.id) ? 'fill-red-500 text-red-500' : 'text-gray-300'}`}
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            if (!likedItems.find(l => l.id === item.id)) {
                                                setLikedItems([...likedItems, item]);
                                            }
                                            setActiveTab('heart');
                                        }}
                                    />
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>
        </motion.div>
    );

    const ProductDetail = ({ product }) => (
        <motion.div
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 100 }}
            className="fixed inset-0 z-[150] bg-white overflow-y-auto"
        >
            <div className="relative">
                <button
                    onClick={() => setSelectedProduct(null)}
                    className="fixed top-8 left-8 z-10 p-4 bg-white/80 backdrop-blur-xl rounded-full shadow-xl border border-gray-100"
                >
                    <ChevronLeft className="w-6 h-6 text-gray-900" />
                </button>
                <button className="fixed top-8 right-8 z-10 p-4 bg-white/80 backdrop-blur-xl rounded-full shadow-xl border border-gray-100">
                    <Share2 className="w-6 h-6 text-gray-400" />
                </button>

                <div className="h-[60vh] relative">
                    <img src={product.img} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                </div>

                <div className="relative -mt-20 bg-[#F8FAFC] rounded-t-[60px] p-10 min-h-[50vh]">
                    <div className="flex items-center gap-2 mb-4">
                        <span className="text-[#2B8CEE] font-black text-sm tracking-widest uppercase">Premium Pungi Shop</span>
                        <div className="flex gap-0.5 text-[#FFC439]">
                            {[1, 2, 3, 4, 5].map(i => <Star key={i} className="w-3 h-3 fill-current" />)}
                        </div>
                    </div>
                    <h2 className="text-4xl font-black text-gray-900 mb-6 leading-tight">{product.name}</h2>
                    <div className="flex items-center justify-between mb-10">
                        <span className="text-3xl font-black text-[#2B8CEE] italic">₩{product.price.toLocaleString()}</span>
                        <div className="flex items-center gap-3 bg-gray-100 p-2 rounded-full">
                            <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center font-black shadow-sm">-</button>
                            <span className="font-black px-2">1</span>
                            <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center font-black shadow-sm">+</button>
                        </div>
                    </div>

                    <div className="space-y-4 mb-10">
                        <div className="flex items-center gap-3 text-gray-500 font-bold">
                            <ShieldCheck className="w-5 h-5 text-green-500" /> <span>정식 브랜드 인증 완료</span>
                        </div>
                        <div className="flex items-center gap-3 text-gray-500 font-bold">
                            <MapPin className="w-5 h-5 text-[#2B8CEE]" /> <span>전국 무료 배송 서비스 (도서 산간 제외)</span>
                        </div>
                    </div>

                    <p className="text-gray-500 font-medium leading-relaxed mb-12 text-lg">
                        {product.desc}
                    </p>

                    <footer className="fixed bottom-10 left-0 right-0 px-8 z-20">
                        <div className="max-w-md mx-auto flex gap-4">
                            <button
                                onClick={() => {
                                    if (!likedItems.find(l => l.id === product.id)) {
                                        setLikedItems([...likedItems, product]);
                                    }
                                    setSelectedProduct(null);
                                    setActiveTab('heart');
                                }}
                                className="p-6 bg-white rounded-full shadow-2xl border border-gray-100 text-gray-400 hover:text-red-500 transition-colors"
                            >
                                <Heart className={`w-6 h-6 ${likedItems.find(l => l.id === product.id) ? 'fill-red-500 text-red-500' : ''}`} />
                            </button>
                            <button
                                onClick={() => {
                                    setCartItems([...cartItems, { ...product, id: Date.now() }]);
                                    setSelectedProduct(null);
                                    setActiveTab('cart');
                                }}
                                className="flex-1 bg-[#2B8CEE] text-white py-6 rounded-full font-black text-xl shadow-2xl shadow-blue-300 hover:bg-[#0D7FF2] transition-all"
                            >
                                장바구니 담기
                            </button>
                        </div>
                    </footer>
                </div>
            </div>
        </motion.div>
    );

    const CartScreen = () => (
        <motion.div initial={{ x: 50, opacity: 0 }} animate={{ x: 0, opacity: 1 }} className="p-8 pb-32">
            <h2 className="text-4xl font-black text-gray-900 mb-12">나의 장바구니</h2>
            {cartItems.length > 0 ? (
                <div className="space-y-8">
                    {cartItems.map((item) => (
                        <div key={item.id} className="flex gap-6 items-center p-6 bg-white rounded-[50px] shadow-sm border border-gray-50 group hover:shadow-xl transition-all">
                            <div className="w-24 h-24 bg-gray-100 rounded-[30px] overflow-hidden shadow-inner">
                                <img src={item.img} alt={item.name} className="w-full h-full object-cover" />
                            </div>
                            <div className="flex-1">
                                <h4 className="font-black text-gray-800 text-lg mb-1">{item.name}</h4>
                                <p className="text-[#2B8CEE] font-black italic">₩{item.price.toLocaleString()}</p>
                            </div>
                            <button
                                onClick={() => setCartItems(cartItems.filter(i => i.id !== item.id))}
                                className="p-4 text-gray-200 hover:text-red-500 group-hover:text-gray-300 transition-colors"
                            >
                                <X />
                            </button>
                        </div>
                    ))}
                    <div className="mt-16 bg-white rounded-[60px] p-10 shadow-2xl border border-gray-50">
                        <div className="flex justify-between items-center text-2xl font-black mb-10">
                            <span>최종 결제 금액</span>
                            <span className="text-[#2B8CEE]">₩{cartItems.reduce((acc, item) => acc + item.price, 0).toLocaleString()}</span>
                        </div>
                        <div className="space-y-4">
                            <p className="text-center text-xs text-gray-400 font-black tracking-widest uppercase">PayPal Secure Checkout Integration</p>
                            <motion.button
                                whileTap={{ scale: 0.95 }}
                                onClick={handlePayment}
                                disabled={isPaymentProcessing}
                                className={`w-full py-6 rounded-full font-black text-[22px] flex items-center justify-center gap-4 shadow-2xl shadow-yellow-100 transition-all ${isPaymentProcessing ? 'bg-gray-100 text-gray-400' : 'bg-[#FFC439] text-[#003087]'
                                    }`}
                            >
                                {isPaymentProcessing ? '결제 요청 전송 중...' : <>Pay with <span className="italic font-black text-2xl tracking-tighter">PayPal</span></>}
                            </motion.button>
                        </div>
                    </div>
                </div>
            ) : (
                <div className="h-[60vh] flex flex-col items-center justify-center text-gray-200">
                    <ShoppingBag className="w-32 h-32 mb-6 opacity-20" />
                    <p className="font-black text-xl">장바구니가 텅 비었어요.</p>
                    <button onClick={() => setActiveTab('home')} className="mt-6 text-[#2B8CEE] font-black text-lg underline">지금 쇼핑하러 가기</button>
                </div>
            )}
        </motion.div>
    );

    const HeartScreen = () => (
        <motion.div initial={{ x: 50, opacity: 0 }} animate={{ x: 0, opacity: 1 }} className="p-8 pb-32">
            <h2 className="text-4xl font-black text-gray-900 mb-12">나의 찜 목록</h2>
            {likedItems.length > 0 ? (
                <div className="space-y-8">
                    {likedItems.map((item) => (
                        <div key={item.id} className="flex gap-6 items-center p-6 bg-white rounded-[50px] shadow-sm border border-gray-50 group hover:shadow-xl transition-all" onClick={() => setSelectedProduct(item)}>
                            <div className="w-24 h-24 bg-gray-100 rounded-[30px] overflow-hidden shadow-inner">
                                <img src={item.img} alt={item.name} className="w-full h-full object-cover" />
                            </div>
                            <div className="flex-1 text-center">
                                <h4 className="font-black text-gray-800 text-lg mb-1">{item.name}</h4>
                                <p className="text-[#2B8CEE] font-black italic">₩{item.price.toLocaleString()}</p>
                            </div>
                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    setLikedItems(likedItems.filter(i => i.id !== item.id));
                                }}
                                className="p-4 text-gray-200 hover:text-red-500 group-hover:text-gray-300 transition-colors"
                            >
                                <Trash2 className="w-6 h-6" />
                            </button>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="h-[60vh] flex flex-col items-center justify-center text-gray-200">
                    <Heart className="w-32 h-32 mb-6 opacity-20" />
                    <p className="font-black text-xl text-center">아직 찜한 상품이 없어요.<br />맘에 드는 상품에 하트를 눌러주세요!</p>
                    <button onClick={() => setActiveTab('home')} className="mt-6 text-[#2B8CEE] font-black text-lg underline">지금 쇼핑하러 가기</button>
                </div>
            )}
        </motion.div>
    );

    const UserScreen = () => (
        <motion.div initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="p-8 pb-32">
            <div className="flex justify-between items-center mb-12">
                <h2 className="text-4xl font-black text-gray-900">내 정보</h2>
                <div className="p-4 bg-white rounded-full shadow-lg border border-gray-50">
                    <Settings className="text-gray-400" />
                </div>
            </div>
            <div className="flex items-center gap-8 mb-16 p-10 bg-gradient-to-br from-[#2B8CEE] to-[#0D7FF2] rounded-[60px] shadow-2xl relative overflow-hidden group">
                <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="w-24 h-24 rounded-[36px] border-4 border-white/40 bg-white/20 flex items-center justify-center shadow-xl">
                    <User className="w-12 h-12 text-white" />
                </div>
                <div className="relative z-10">
                    <h3 className="text-3xl font-black text-white mb-2 tracking-tight">대표님 👑</h3>
                    <div className="flex items-center gap-2 bg-black/10 px-4 py-1.5 rounded-full backdrop-blur-sm">
                        <span className="text-white font-black text-sm italic uppercase tracking-widest">Premium Ocean Member</span>
                    </div>
                </div>
            </div>
            <div className="grid grid-cols-2 gap-6">
                {[
                    { icon: Package, label: "주문 배송", count: 2, color: "blue" },
                    { icon: Heart, label: "관심 목록", count: likedItems.length, color: "red" },
                    { icon: ShoppingBag, label: "가용 포인트", count: "5,500", color: "yellow" },
                    { icon: Bell, label: "새 알람", count: 0, color: "gray" }
                ].map((item, idx) => (
                    <motion.div key={idx} whileHover={{ scale: 1.05 }} className="bg-white p-8 rounded-[48px] shadow-sm border border-gray-50 flex flex-col items-center gap-3">
                        <item.icon className={`w-8 h-8 ${item.color === 'blue' ? 'text-blue-500' : item.color === 'red' ? 'text-red-400' : 'text-gray-400'}`} />
                        <p className="text-gray-400 font-black text-xs uppercase tracking-tighter">{item.label}</p>
                        <p className="text-2xl font-black text-gray-800 italic">{item.count}</p>
                    </motion.div>
                ))}
            </div>
        </motion.div>
    );

    return (
        <div className="min-h-screen bg-[#F8FAFC] font-['Plus_Jakarta_Sans'] overflow-x-hidden selection:bg-blue-100">

            {/* Detail Page Overlay */}
            <AnimatePresence>
                {selectedProduct && <ProductDetail product={selectedProduct} />}
            </AnimatePresence>

            {/* Main Content Area */}
            <div className="max-w-md mx-auto relative min-h-screen">
                {activeTab === 'home' && <HomeScreen />}
                {activeTab === 'cart' && <CartScreen />}
                {activeTab === 'heart' && <HeartScreen />}
                {activeTab === 'user' && <UserScreen />}
            </div>

            {/* Payment Success Overlay */}
            <AnimatePresence>
                {isPaymentSuccess && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="fixed inset-0 z-[300] bg-white flex items-center justify-center p-12 text-center">
                        <motion.div initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: 'spring', damping: 20 }}>
                            <div className="w-32 h-32 bg-green-50 rounded-[44px] flex items-center justify-center mx-auto mb-10 shadow-lg">
                                <CheckCircle className="w-16 h-16 text-green-500" />
                            </div>
                            <h2 className="text-5xl font-black text-gray-900 mb-6 tracking-tighter">결제 성공!</h2>
                            <p className="text-gray-500 font-bold text-xl mb-12 leading-relaxed italic">대표님의 소중한 마음,<br />특별한 럭셔리 패키지로 배송하러 가요. 🐾✨</p>
                            <button
                                onClick={() => setIsPaymentSuccess(false)}
                                className="w-full bg-[#2B8CEE] text-white py-6 rounded-full font-black text-2xl shadow-2xl shadow-blue-200"
                            >풍이샵으로 돌아가기</button>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Premium Floating Bottom Tab Bar */}
            <div className="fixed bottom-10 left-1/2 -translate-x-1/2 w-[92%] max-w-md h-24 bg-white/80 backdrop-blur-2xl rounded-[50px] border border-white/50 shadow-2xl flex justify-around items-center px-10 z-[100] transition-transform">
                {navItems.map((item) => (
                    <motion.div
                        key={item.id}
                        whileTap={{ scale: 0.85 }}
                        onClick={() => setActiveTab(item.id)}
                        className={`flex flex-col items-center gap-1.5 cursor-pointer relative ${activeTab === item.id ? 'text-[#2B8CEE]' : 'text-gray-300'}`}
                    >
                        <item.icon className={`w-7 h-7 ${activeTab === item.id ? 'fill-[#2B8CEE]/10' : ''}`} />
                        <span className="text-[11px] font-black">{item.label}</span>
                        {activeTab === item.id && (
                            <motion.div
                                layoutId="nav_point"
                                className="absolute -bottom-2 w-1.5 h-1.5 bg-[#2B8CEE] rounded-full shadow-lg shadow-blue-300"
                            />
                        )}
                    </motion.div>
                ))}
            </div>

            <style dangerouslySetInnerHTML={{
                __html: `
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        body { -webkit-tap-highlight-color: transparent; }
      `}} />
        </div>
    );
};

export default PungiShopFinal;
