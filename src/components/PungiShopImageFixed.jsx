import React, { useState } from 'react';
import { ShoppingCart, User, Heart, Home, ShoppingBag, ChevronRight, X, CreditCard, CheckCircle, Star, Settings, Bell, Package, ChevronLeft, MapPin, ShieldCheck, Share2, Info, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// --- Global Image Component with Fallback ---
const SmartImage = ({ src, alt, className }) => {
    const [isError, setIsError] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    return (
        <div className={`relative overflow-hidden bg-gray-50 flex items-center justify-center ${className}`}>
            {isLoading && (
                <div className="absolute inset-0 bg-gray-100 animate-pulse flex items-center justify-center">
                    <Star className="w-8 h-8 text-gray-200" />
                </div>
            )}
            {!isError ? (
                <img
                    src={src}
                    alt={alt}
                    className={`w-full h-full object-cover transition-opacity duration-500 ${isLoading ? 'opacity-0' : 'opacity-100'}`}
                    onLoad={() => setIsLoading(false)}
                    onError={() => { setIsError(true); setIsLoading(false); }}
                />
            ) : (
                <div className="w-full h-full bg-gradient-to-br from-blue-50 to-white flex flex-col items-center justify-center p-4">
                    <Package className="w-10 h-10 text-gray-200 mb-2" />
                    <span className="text-[10px] text-gray-300 font-black text-center">{alt}</span>
                </div>
            )}
        </div>
    );
};

const PungiShopImageFixed = () => {
    const [activeTab, setActiveTab] = useState('home');
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [isPaymentProcessing, setIsPaymentProcessing] = useState(false);
    const [isPaymentSuccess, setIsPaymentSuccess] = useState(false);
    const [cartItems, setCartItems] = useState([]);

    // --- Verified Image URLs (Unsplash) ---
    const products = [
        {
            id: 1,
            name: "풍이네 오가닉 프리미엄 수제 사료",
            price: "89,000",
            tag: "BEST",
            img: "https://images.unsplash.com/photo-1548094891-c4ba474efd16?q=80&w=800",
            images: [
                "https://images.unsplash.com/photo-1548094891-c4ba474efd16?q=80&w=800",
                "https://images.unsplash.com/photo-1505628346881-b72b27e84534?q=80&w=800",
                "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?q=80&w=800"
            ],
            desc: "자연의 영양을 그대로 담았습니다. 최고급 유기농 재료로 엄선하여 풍이네가 직접 만든 프리미엄 사료입니다.",
            story: [
                { title: "Point 01. 유기농 인증 원재료", content: "부산물을 전혀 섞지 않은 100% 휴먼 그레이드 원재료만을 사용하여 반려견의 건강을 생각했습니다.", img: "https://images.unsplash.com/photo-1505628346881-b72b27e84534?q=80&w=800" },
                { title: "Point 02. 영양을 살린 황금 배합", content: "전문 수의사와 함께 연구한 최적의 영양 밸런스로 모질 개선과 면역력 강화에 도움을 줍니다." }
            ]
        },
        {
            id: 2,
            name: "프리미엄 벨벳 클라우드 베드",
            price: "245,000",
            tag: "LUXURY",
            img: "https://images.unsplash.com/photo-1591584252241-4c311fac8f9f?q=80&w=800",
            images: [
                "https://images.unsplash.com/photo-1591584252241-4c311fac8f9f?q=80&w=800",
                "https://images.unsplash.com/photo-1544175013-4533036e6512?q=80&w=800",
                "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?q=80&w=800"
            ],
            desc: "구름 위에 떠 있는 듯한 안락함. 이탈리아산 벨벳 소재와 고성능 메모리폼이 반려견의 깊은 숙면을 보장합니다.",
            story: [
                { title: "Point 01. 초고밀도 메모리폼", content: "반려견의 체중을 효과적으로 분산하여 관절의 부담을 덜어주고 안정감 있는 지지력을 제공합니다.", img: "https://images.unsplash.com/photo-1544175013-4533036e6512?q=80&w=800" },
                { title: "Point 02. 안티박테리아 벨벳 원단", content: "피부가 예민한 반려견을 위해 항균 처리된 최고급 벨벳 원단을 사용하여 알러지 걱정을 줄였습니다.", img: "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?q=80&w=800" }
            ]
        },
        {
            id: 3,
            name: "헤리티지 핸드메이드 가죽 목줄",
            price: "125,000",
            tag: "NEW",
            img: "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?q=80&w=800",
            images: [
                "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?q=80&w=800",
                "https://images.unsplash.com/photo-1623944889288-cd147dbb517c?q=80&w=800",
                "https://images.unsplash.com/photo-1544567471-5f65349e5d7a?q=80&w=800"
            ],
            desc: "세월이 흐를수록 깊어지는 가치. 수십 년 경력의 장인이 한 땀 한 땀 정성을 들여 제작한 한정판 가죽 목줄입니다.",
            story: [
                { title: "Point 01. 최고급 베지터블 레더", content: "화학 성분을 최소화한 친환경 무두질 공법의 천연 가죽을 사용하여 피부 자극을 최소화했습니다.", img: "https://images.unsplash.com/photo-1623944889288-cd147dbb517c?q=80&w=800" },
                { title: "Point 02. 정교한 핸드 스티치링", content: "일반 기계 작업으로는 흉내 낼 수 없는 놀라운 견고함과 정교함을 디테일에서 느껴보세요.", img: "https://images.unsplash.com/photo-1544567471-5f65349e5d7a?q=80&w=800" }
            ]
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
        { id: 'heart', icon: Heart, label: '관심' },
        { id: 'user', icon: User, label: '내 정보' }
    ];

    // --- Screens ---

    const HomeScreen = () => (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="pb-40">
            {/* Top Bar */}
            <nav className="px-8 py-8 flex justify-between items-center sticky top-0 bg-[#F8FAFC]/95 backdrop-blur-2xl z-50">
                <div className="flex items-center gap-2">
                    <div className="w-10 h-10 bg-[#0D7FF2] rounded-[14px] flex items-center justify-center shadow-lg shadow-blue-200 rotate-3">
                        <Star className="w-5 h-5 text-white fill-white" />
                    </div>
                    <h1 className="text-2xl font-black text-[#0D7FF2] tracking-tighter">풍이샵</h1>
                </div>
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm border border-gray-100">
                    <Bell className="w-6 h-6 text-gray-400" />
                </div>
            </nav>

            {/* Hero Banner */}
            <div className="px-6 mb-16">
                <motion.div
                    whileHover={{ scale: 0.98 }}
                    className="relative h-[600px] rounded-[64px] overflow-hidden shadow-2xl bg-gradient-to-br from-[#2B8CEE] to-[#0556A3]"
                >
                    <SmartImage src="https://images.unsplash.com/photo-1544175013-4533036e6512?q=80&w=1200" alt="풍이샵 메인 베너" className="absolute inset-0 w-full h-full opacity-60 mix-blend-overlay" />
                    <div className="absolute inset-0 flex flex-col justify-end p-14 bg-gradient-to-t from-black/60 to-transparent">
                        <span className="text-white/70 font-black tracking-[0.4em] mb-4 text-xs">ONLY AT PUNGI SHOP</span>
                        <h2 className="text-5xl font-black text-white mb-8 leading-[1.15]">반려견을 위한<br />하이엔드 라이프</h2>
                        <button className="bg-white text-gray-900 px-12 py-5 rounded-full font-black text-xl shadow-2xl">신규 컬렉션 보기</button>
                    </div>
                </motion.div>
            </div>

            {/* Recommended Items */}
            <section>
                <div className="px-10 flex justify-between items-end mb-12">
                    <div>
                        <h3 className="text-3xl font-black text-gray-900 mb-2">프리미엄 큐레이션</h3>
                        <p className="text-gray-400 font-bold text-sm tracking-tight">절대 실패하지 않는 풍이네 베스트</p>
                    </div>
                </div>

                <div className="px-6 grid grid-cols-1 gap-14">
                    {products.map((item) => (
                        <motion.div
                            key={item.id}
                            whileTap={{ scale: 0.96 }}
                            onClick={() => setSelectedProduct(item)}
                            className="group cursor-pointer"
                        >
                            <div className="relative aspect-[4/5] rounded-[70px] overflow-hidden shadow-xl mb-8 bg-white border border-gray-50 p-2">
                                <div className="absolute top-10 left-10 bg-[#0D7FF2] text-white text-[10px] font-black px-4 py-2 rounded-full z-10 shadow-lg">{item.tag}</div>
                                <SmartImage src={item.img} alt={item.name} className="w-full h-full rounded-[60px]" />
                            </div>
                            <div className="px-8 flex justify-between items-center">
                                <div>
                                    <h4 className="text-2xl font-black text-gray-800 mb-2 tracking-tighter">{item.name}</h4>
                                    <p className="text-[#0D7FF2] font-black text-3xl italic">₩{item.price}</p>
                                </div>
                                <div className="w-14 h-14 rounded-full bg-blue-50 flex items-center justify-center text-[#0D7FF2]">
                                    <ArrowUpRight className="w-6 h-6" />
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
            initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }}
            className="fixed inset-0 z-[1000] bg-white overflow-y-auto no-scrollbar pb-40"
        >
            <div className="fixed top-8 left-0 right-0 px-8 flex justify-between items-center z-[1100] pointer-events-none">
                <button onClick={() => setSelectedProduct(null)} className="p-5 bg-white/95 backdrop-blur-xl rounded-[24px] shadow-2xl border border-gray-100 pointer-events-auto active:scale-90">
                    <ChevronLeft className="w-6 h-6 text-gray-900" />
                </button>
                <button className="p-5 bg-white/95 backdrop-blur-xl rounded-[24px] shadow-2xl border border-gray-100 pointer-events-auto active:scale-90">
                    <Share2 className="w-6 h-6 text-gray-400" />
                </button>
            </div>

            <div className="h-[70vh] w-full bg-gray-50 flex overflow-x-auto snap-x snap-mandatory no-scrollbar">
                {product.images.map((img, idx) => (
                    <div key={idx} className="flex-shrink-0 w-full h-full snap-center">
                        <SmartImage src={img} alt={`${product.name} 상세 이미지 ${idx + 1}`} className="w-full h-full" />
                    </div>
                ))}
            </div>

            <div className="relative -mt-20 bg-white rounded-t-[70px] p-12 min-h-screen">
                <div className="w-12 h-1.5 bg-gray-100 rounded-full mx-auto mb-10" />
                <span className="text-blue-500 font-black text-xs tracking-widest uppercase mb-4 block">Pungi Heritage</span>
                <h2 className="text-5xl font-black text-gray-900 mb-8 leading-[1.1] tracking-tighter">{product.name}</h2>
                <div className="flex items-end justify-between mb-16 pb-12 border-b border-gray-50">
                    <span className="text-4xl font-black text-gray-900 italic">₩{product.price}</span>
                </div>

                <div className="space-y-32 mb-40">
                    {product.story.map((item, idx) => (
                        <motion.div key={idx} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="space-y-8">
                            <h3 className="text-3xl font-black text-gray-900 leading-tight">{item.title}</h3>
                            {item.img && <SmartImage src={item.img} alt={item.title} className="rounded-[50px] aspect-[4/5] shadow-2xl" />}
                            <p className="text-gray-500 text-xl font-medium leading-[1.7]">{item.content}</p>
                        </motion.div>
                    ))}
                </div>

                <div className="fixed bottom-10 left-0 right-0 px-8 z-[1100]">
                    <div className="max-w-md mx-auto flex gap-4">
                        <button className="w-20 h-20 bg-white rounded-[32px] shadow-2xl border border-gray-100 flex items-center justify-center text-gray-300">
                            <Heart className="w-7 h-7" />
                        </button>
                        <button
                            onClick={() => {
                                setCartItems([...cartItems, { ...product, id: Date.now() }]);
                                setSelectedProduct(null);
                                setActiveTab('cart');
                            }}
                            className="flex-1 bg-gray-900 text-white rounded-[32px] font-black text-xl shadow-2xl active:scale-95 transition-all"
                        >
                            장바구니 담기
                        </button>
                    </div>
                </div>
            </div>
        </motion.div>
    );

    const CartScreen = () => (
        <motion.div initial={{ x: 50, opacity: 0 }} animate={{ x: 0, opacity: 1 }} className="p-10 pb-40">
            <h2 className="text-4xl font-black text-gray-900 mb-14 tracking-tighter">장바구니</h2>
            {cartItems.length > 0 ? (
                <div className="space-y-8">
                    {cartItems.map((item) => (
                        <div key={item.id} className="flex gap-6 items-center p-6 bg-white rounded-[44px] shadow-sm border border-gray-50">
                            <SmartImage src={item.img} alt={item.name} className="w-28 h-28 rounded-[32px] shadow-inner" />
                            <div className="flex-1">
                                <h4 className="font-black text-gray-800 text-lg mb-1 leading-tight">{item.name}</h4>
                                <p className="text-blue-500 font-black italic">₩{item.price.toLocaleString()}</p>
                            </div>
                            <button
                                onClick={() => setCartItems(cartItems.filter(i => i.id !== item.id))}
                                className="p-4 text-gray-200 hover:text-red-500 transition-colors"
                            >
                                <X />
                            </button>
                        </div>
                    ))}
                    <div className="mt-20 bg-white rounded-[60px] p-10 shadow-2xl border border-gray-50">
                        <div className="flex justify-between items-center text-3xl font-black mb-12">
                            <span className="text-gray-400 text-sm italic">Total to pay</span>
                            <span className="text-gray-900">₩{cartItems.reduce((acc, item) => acc + item.price, 0).toLocaleString()}</span>
                        </div>
                        <motion.button
                            whileTap={{ scale: 0.95 }}
                            onClick={handlePayment}
                            disabled={isPaymentProcessing}
                            className={`w-full py-7 rounded-[36px] font-black text-2xl flex items-center justify-center gap-4 transition-all ${isPaymentProcessing ? 'bg-gray-100 text-gray-400' : 'bg-[#FFC439] text-[#003087] shadow-2xl shadow-yellow-100'
                                }`}
                        >
                            {isPaymentProcessing ? 'Processing...' : <>Pay with <span className="italic font-black text-3xl">PayPal</span></>}
                        </motion.button>
                    </div>
                </div>
            ) : (
                <div className="h-[60vh] flex flex-col items-center justify-center text-gray-200">
                    <ShoppingBag className="w-36 h-36 mb-8 opacity-10" />
                    <p className="font-black text-2xl">장바구니가 텅~ 비었습니다.</p>
                </div>
            )}
        </motion.div>
    );

    return (
        <div className="min-h-screen bg-[#F8FAFC] font-['Plus_Jakarta_Sans'] select-none">
            <AnimatePresence>{selectedProduct && <ProductDetail product={selectedProduct} />}</AnimatePresence>
            <div className="max-w-md mx-auto min-h-screen relative">{activeTab === 'home' && <HomeScreen />}{activeTab === 'cart' && <CartScreen />}{activeTab === 'heart' && <div className="h-[80vh] flex flex-col items-center justify-center text-gray-200 p-8"><Heart className="w-32 h-32 mb-10 opacity-10 text-blue-500" /><h3 className="text-3xl font-black text-gray-300">위시리스트</h3></div>}{activeTab === 'user' && <div className="p-10"><h2 className="text-4xl font-black text-gray-900 mb-14">내 정보</h2><div className="bg-gray-900 rounded-[64px] p-12 mb-16 shadow-2xl text-white"><h3 className="text-3xl font-black">대표님 👑</h3><p className="opacity-50 mt-2 font-bold italic">Premium Master</p></div></div>}</div>
            <AnimatePresence>{isPaymentSuccess && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="fixed inset-0 z-[5000] bg-white flex items-center justify-center p-12 text-center">
                    <motion.div initial={{ scale: 0.8 }} animate={{ scale: 1 }}>
                        <div className="w-36 h-36 bg-green-50 rounded-[48px] flex items-center justify-center mx-auto mb-12 shadow-inner"><CheckCircle className="w-20 h-20 text-green-500" /></div>
                        <h2 className="text-6xl font-black text-gray-900 mb-8 tracking-tighter">결제 완료</h2>
                        <p className="text-gray-500 font-bold text-2xl leading-relaxed italic mb-16">대표님의 안목에 걸맛는<br />최고의 배송을 시작할게요! 🐾✨</p>
                        <button onClick={() => setIsPaymentSuccess(false)} className="w-full bg-gray-900 text-white py-7 rounded-[32px] font-black text-2xl shadow-2xl">확인</button>
                    </motion.div>
                </motion.div>
            )}</AnimatePresence>
            <div className="fixed bottom-12 left-1/2 -translate-x-1/2 w-[94%] max-w-md h-24 bg-white/70 backdrop-blur-3xl rounded-[48px] border border-white/50 shadow-2xl flex justify-around items-center px-8 z-[900]">
                {navItems.map((item) => (
                    <motion.div key={item.id} whileTap={{ scale: 0.8 }} onClick={() => { setActiveTab(item.id); setSelectedProduct(null); }} className={`flex flex-col items-center gap-1.5 cursor-pointer relative ${activeTab === item.id ? 'text-[#0D7FF2]' : 'text-gray-300'}`}><item.icon className="w-7 h-7" /><span className="text-[11px] font-black">{item.label}</span>{activeTab === item.id && <motion.div layoutId="nav_dot" className="absolute -bottom-3 w-2 h-2 bg-[#0D7FF2] rounded-full shadow-lg shadow-blue-300" />}</motion.div>
                ))}
            </div>
            <style>{`.no-scrollbar::-webkit-scrollbar { display: none; } .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; } * { -webkit-tap-highlight-color: transparent; }`}</style>
        </div>
    );
};

export default PungiShopImageFixed;
