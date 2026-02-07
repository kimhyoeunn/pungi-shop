import React, { useState, useEffect, useRef } from 'react';
import { ShoppingCart, User, Heart, Home, ShoppingBag, ChevronRight, X, CreditCard, CheckCircle, Star, Settings, Bell, Package, ChevronLeft, MapPin, ShieldCheck, Share2, Info, ArrowUpRight, Sparkles, MessageCircle, Gift, CreditCard as PaymentIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// --- Toast Component ---
const Toast = ({ message, isVisible, onClose }) => {
    useEffect(() => {
        if (isVisible) {
            const timer = setTimeout(onClose, 2000);
            return () => clearTimeout(timer);
        }
    }, [isVisible, onClose]);

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    initial={{ opacity: 0, y: 100 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 100 }}
                    className="fixed bottom-32 left-1/2 -translate-x-1/2 z-[5000] bg-gray-900/90 backdrop-blur-xl text-white px-8 py-4 rounded-3xl shadow-2xl font-bold flex items-center gap-3"
                >
                    <Sparkles className="w-5 h-5 text-blue-400" />
                    {message}
                </motion.div>
            )}
        </AnimatePresence>
    );
};

// --- Global Smart Image Component ---
const SmartImage = ({ src, alt, className }) => {
    const [isError, setIsError] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    return (
        <div className={`relative overflow-hidden bg-[#F1F5F9] flex items-center justify-center ${className}`}>
            {isLoading && (
                <div className="absolute inset-0 bg-[#F1F5F9] animate-pulse flex items-center justify-center">
                    <Star className="w-8 h-8 text-gray-200" />
                </div>
            )}
            {!isError ? (
                <img
                    src={src}
                    alt={alt}
                    className={`w-full h-full object-cover transition-all duration-700 ${isLoading ? 'scale-110 opacity-0' : 'scale-100 opacity-100'}`}
                    onLoad={() => setIsLoading(false)}
                    onError={() => { setIsError(true); setIsLoading(false); }}
                />
            ) : (
                <div className="w-full h-full bg-gradient-to-br from-[#2B8CEE]/5 to-[#F8FAFC] flex flex-col items-center justify-center p-6 text-center">
                    <Package className="w-10 h-10 text-gray-200 mb-2" />
                    <span className="text-[10px] text-gray-300 font-black leading-tight">{alt} <br />이미지 준비 중</span>
                </div>
            )}
        </div>
    );
};

const PungiShopUltimateFixed = () => {
    const [activeTab, setActiveTab] = useState('home');
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [isPaymentProcessing, setIsPaymentProcessing] = useState(false);
    const [isPaymentSuccess, setIsPaymentSuccess] = useState(false);
    const [cartItems, setCartItems] = useState([]);
    const [likedItems, setLikedItems] = useState([]);
    const [toastMessage, setToastMessage] = useState("");
    const [isToastVisible, setIsToastVisible] = useState(false);

    const productRef = useRef(null);

    const products = [
        {
            id: 1,
            name: "오가닉 다이닝 그린 세트",
            price: "89,000",
            tag: "BEST",
            mainImg: "https://images.unsplash.com/photo-1589924691995-400dc9ecc119?q=80&w=800",
            images: [
                "https://images.unsplash.com/photo-1589924691995-400dc9ecc119?q=80&w=800",
                "https://images.unsplash.com/photo-1628154388151-5364119d691b?q=80&w=800",
                "https://images.unsplash.com/photo-1581442116035-7169f41b3af8?q=80&w=800"
            ],
            desc: "자연의 싱그러움을 담은 민트 그린 볼과 유기농 사료의 만남. 반려견의 건강한 식사 시간을 위한 최고의 선물입니다.",
            story: [
                { title: "01. 엄선된 오가닉 원료", content: "사진 속 신선함 그대로, 수확한 지 얼마 되지 않은 유기농 채소와 신선한 단백질을 배합했습니다.", img: "https://images.unsplash.com/photo-1548094891-c4ba474efd16?q=80&w=800" }
            ]
        },
        {
            id: 2,
            name: "로열 하이백 벨벳 펫 체어",
            price: "245,000",
            tag: "LUXURY",
            mainImg: "https://images.unsplash.com/photo-1541599540903-21b1576d8683?q=80&w=800",
            images: [
                "https://images.unsplash.com/photo-1541599540903-21b1576d8683?q=80&w=800",
                "https://images.unsplash.com/photo-1567332205166-073ff91f9b33?q=80&w=800",
                "https://images.unsplash.com/photo-1554189097-ffe88e998a2b?q=80&w=800"
            ],
            desc: "그레이쉬 블루의 우아함을 담은 하이백 디자인 펫 체어입니다. 최고급 벨벳 원단으로 반려견의 품격을 높여주세요.",
            story: [
                { title: "01. 감각적인 하이백 디자인", content: "안정감 있게 몸을 감싸는 라운드 형태의 등받이가 반려견에게 깊은 심리적 안정감을 선사합니다.", img: "https://images.unsplash.com/photo-1541599540903-21b1576d8683?q=80&w=800" }
            ]
        },
        {
            id: 3,
            name: "헤리티지 마제스티 가죽 목줄",
            price: "125,000",
            tag: "NEW",
            mainImg: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?q=80&w=800",
            images: [
                "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?q=80&w=800",
                "https://images.unsplash.com/photo-1623944889288-cd147dbb517c?q=80&w=800",
                "https://images.unsplash.com/photo-1544567471-5f65349e5d7a?q=80&w=800"
            ],
            desc: "깊은 바다를 닮은 네이비 블루와 천연 가죽의 강인함. 세월이 흐를수록 빛나는 수제 가죽 목줄입니다.",
            story: [
                { title: "01. 이탈리아 미네르바 가죽", content: "천연 식물성 무두질을 거친 미네르바 가죽은 사용자의 손길에 따라 세상에 단 하나뿐인 에이징을 완성합니다.", img: "https://images.unsplash.com/photo-1623944889288-cd147dbb517c?q=80&w=800" }
            ]
        }
    ];

    const showToast = (msg) => {
        setToastMessage(msg);
        setIsToastVisible(true);
    };

    const handleShare = (name) => {
        showToast(`${name} 공유 링크가 복사되었습니다! ✨`);
    };

    const toggleLike = (id) => {
        if (likedItems.includes(id)) {
            setLikedItems(likedItems.filter(i => i !== id));
            showToast("관심 목록에서 삭제되었습니다.");
        } else {
            setLikedItems([...likedItems, id]);
            showToast("관심 목록에 추가되었습니다! ❤️");
        }
    };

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

    // --- Screens ---

    const HomeScreen = () => (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="pb-44">
            <nav className="px-8 py-10 flex justify-between items-center sticky top-0 bg-[#F8FAFC]/95 backdrop-blur-3xl z-50">
                <div className="flex items-center gap-2.5">
                    <div className="w-12 h-12 bg-[#0D7FF2] rounded-[18px] flex items-center justify-center shadow-xl rotate-3"><Star className="w-6 h-6 text-white fill-white" /></div>
                    <h1 className="text-2xl font-black text-[#0D7FF2] tracking-tighter">풍이샵</h1>
                </div>
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-sm border border-gray-100 relative cursor-pointer active:scale-95"><Bell className="w-6 h-6 text-gray-400" /><span className="absolute top-4 right-4 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span></div>
            </nav>

            <div className="px-6 mb-20">
                <motion.div whileHover={{ scale: 0.98 }} className="relative h-[680px] rounded-[72px] overflow-hidden shadow-2xl bg-gradient-to-br from-[#2B8CEE] to-[#0556A3]">
                    <SmartImage src="https://images.unsplash.com/photo-1544175013-4533036e6512?q=80&w=1200" alt="풍이샵 히어로 배너" className="absolute inset-0 w-full h-full opacity-60 mix-blend-overlay" />
                    <div className="absolute inset-0 flex flex-col justify-end p-16 bg-gradient-to-t from-black/80 to-transparent">
                        <h2 className="text-6xl font-black text-white mb-10 leading-[1.1] tracking-tighter">지금 이 순간,<br /><span className="text-blue-400">명품의 완성</span></h2>
                        <button
                            onClick={() => productRef.current?.scrollIntoView({ behavior: 'smooth' })}
                            className="bg-white text-gray-950 px-14 py-6 rounded-full font-black text-2xl shadow-2xl flex items-center gap-4 w-fit active:scale-95 transition-all"
                        >
                            지금 입고 됨 <ArrowUpRight className="w-7 h-7" />
                        </button>
                    </div>
                </motion.div>
            </div>

            <section ref={productRef}>
                <div className="px-12 flex justify-between items-end mb-14">
                    <div><h3 className="text-4xl font-black text-gray-950 mb-3 tracking-tighter">명품 큐레이션</h3><p className="text-gray-400 font-bold text-base">선택에 한 치의 의심도 없도록.</p></div>
                </div>
                <div className="px-6 grid grid-cols-1 gap-20">
                    {products.map((item) => (
                        <motion.div key={item.id} whileTap={{ scale: 0.97 }} onClick={() => setSelectedProduct(item)} className="group cursor-pointer">
                            <div className="relative aspect-[4/5] rounded-[80px] overflow-hidden shadow-2xl mb-10 bg-white border border-gray-50 p-3">
                                <div className="absolute top-12 left-12 bg-white/90 backdrop-blur-xl text-[#0D7FF2] text-[11px] font-black px-5 py-2.5 rounded-full z-10 shadow-xl border border-blue-50/50 uppercase tracking-widest">{item.tag}</div>
                                <SmartImage src={item.mainImg} alt={item.name} className="w-full h-full rounded-[70px]" />
                            </div>
                            <div className="px-10 flex justify-between items-center">
                                <div className="flex-1 pr-6"><h4 className="text-4xl font-black text-gray-900 mb-2 tracking-tighter">{item.name}</h4><p className="text-[#0D7FF2] font-black text-3xl italic">₩{item.price}</p></div>
                                <div className="w-16 h-16 rounded-full bg-blue-50 flex items-center justify-center text-[#0D7FF2] shadow-sm"><ArrowUpRight className="w-7 h-7" /></div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>
        </motion.div>
    );

    const ProductDetail = ({ product }) => {
        if (!product) return null;
        return (
            <motion.div initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }} transition={{ type: 'spring', damping: 30 }} className="fixed inset-0 z-[1000] bg-white overflow-y-auto no-scrollbar pb-44">
                <div className="fixed top-8 left-0 right-0 px-8 flex justify-between items-center z-[1100] pointer-events-none">
                    <button onClick={() => setSelectedProduct(null)} className="p-5 bg-white/95 backdrop-blur-3xl rounded-[28px] shadow-2xl border border-gray-100 pointer-events-auto active:scale-90"><ChevronLeft className="w-6 h-6 text-gray-900" /></button>
                    <div className="p-5 bg-white/95 backdrop-blur-3xl rounded-[28px] shadow-2xl border border-gray-100 pointer-events-auto flex items-center gap-4">
                        <Heart
                            onClick={(e) => { e.stopPropagation(); toggleLike(product.id); }}
                            className={`w-6 h-6 cursor-pointer ${likedItems.includes(product.id) ? 'text-red-500 fill-red-500' : 'text-gray-400'}`}
                        />
                        <Share2
                            onClick={(e) => { e.stopPropagation(); handleShare(product.name); }}
                            className="w-6 h-6 text-gray-400 cursor-pointer hover:text-blue-500"
                        />
                    </div>
                </div>

                <div className="relative h-[75vh] w-full flex overflow-x-auto snap-x snap-mandatory no-scrollbar">
                    {(product.images || []).map((img, idx) => (
                        <div key={idx} className="flex-shrink-0 w-full h-full snap-center"><SmartImage src={img} alt={`${product.name} 상세 ${idx}`} className="w-full h-full" /></div>
                    ))}
                    <div className="absolute bottom-14 left-1/2 -translate-x-1/2 flex gap-2.5">{(product.images || []).map((_, i) => (<div key={i} className={`h-1.5 rounded-full ${i === 0 ? 'w-10 bg-white' : 'w-1.5 bg-white/50'}`} />))}</div>
                </div>

                <div className="relative -mt-24 bg-white rounded-t-[80px] p-14 min-h-screen">
                    <h2 className="text-6xl font-black text-gray-950 mb-10 leading-[1.05] tracking-tighter">{product.name}</h2>
                    <div className="flex items-center justify-between mb-20"><span className="text-5xl font-black text-gray-900 italic">₩{product.price}</span></div>
                    <div className="space-y-40 mb-52">
                        {(product.story || []).map((item, idx) => (
                            <motion.section key={idx} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="space-y-12">
                                <h3 className="text-4xl font-black text-gray-950 leading-tight tracking-tight">{item.title}</h3>
                                {item.img && <SmartImage src={item.img} alt={item.title} className="rounded-[60px] aspect-[4/5] shadow-2xl" />}
                                <p className="text-gray-500 text-2xl font-medium leading-[1.7]">{item.content}</p>
                            </motion.section>
                        ))}
                    </div>
                    <div className="fixed bottom-12 left-0 right-0 px-10 z-[1200]"><button onClick={() => { setCartItems([...cartItems, { ...product, id: Date.now() }]); setSelectedProduct(null); setActiveTab('cart'); showToast("장바구니에 담겼습니다! 👜"); }} className="w-full max-w-md mx-auto h-24 bg-gray-950 text-white rounded-[32px] font-black text-2xl shadow-2xl flex items-center justify-center gap-4 active:scale-95 transition-all"><ShoppingBag /> 쇼핑백에 담기</button></div>
                </div>
            </motion.div>
        );
    };

    const CartScreen = () => {
        const totalPrice = cartItems.reduce((acc, item) => {
            const priceVal = typeof item.price === 'string' ? parseInt(item.price.replace(/,/g, '')) : item.price;
            return acc + (isNaN(priceVal) ? 0 : priceVal);
        }, 0);

        return (
            <motion.div initial={{ x: 30, opacity: 0 }} animate={{ x: 0, opacity: 1 }} className="p-12 pb-48">
                <h2 className="text-5xl font-black text-gray-950 mb-16 tracking-tighter">Shopping Bag</h2>
                {cartItems.length > 0 ? (
                    <div className="space-y-10">
                        {cartItems.map((item) => (
                            <div key={item.id} className="flex gap-8 items-center p-8 bg-white rounded-[56px] shadow-sm border border-gray-50">
                                <SmartImage src={item.mainImg} alt={item.name} className="w-32 h-32 rounded-[36px] shadow-inner" />
                                <div className="flex-1">
                                    <h4 className="font-black text-gray-950 text-xl mb-2">{item.name}</h4>
                                    <p className="text-blue-500 font-black text-2xl italic">₩{item.price}</p>
                                </div>
                                <button onClick={() => setCartItems(cartItems.filter(i => i.id !== item.id))} className="p-5 text-gray-200 hover:text-red-500 transition-colors">
                                    <X className="w-7 h-7" />
                                </button>
                            </div>
                        ))}
                        <div className="mt-24 bg-white rounded-[64px] p-12 shadow-2xl border border-gray-50 flex flex-col gap-12">
                            <div className="flex justify-between items-end">
                                <span className="text-gray-400 font-black text-sm uppercase tracking-widest">Total Estimated</span>
                                <span className="text-gray-950 font-black text-5xl leading-none italic">₩{totalPrice.toLocaleString()}</span>
                            </div>
                            <button onClick={handlePayment} className="w-full py-8 bg-[#FFC439] text-[#003087] rounded-[40px] font-black text-3xl shadow-2xl flex items-center justify-center gap-4">
                                Pay with <span className="italic font-black text-4xl">PayPal</span>
                            </button>
                        </div>
                    </div>
                ) : (
                    <div className="h-[60vh] flex flex-col items-center justify-center opacity-10">
                        <ShoppingBag className="w-48 h-48" />
                        <p className="font-black text-2xl mt-8">쇼핑백이 비어있습니다.</p>
                    </div>
                )}
            </motion.div>
        );
    };

    const UserScreen = () => (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-14 pb-48">
            <div className="flex justify-between items-center mb-20">
                <h2 className="text-5xl font-black text-gray-950 tracking-tighter">My History</h2>
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-lg border border-gray-50"><Settings className="w-7 h-7 text-gray-400" /></div>
            </div>
            <div className="bg-gray-950 rounded-[70px] p-16 mb-20 shadow-2xl relative overflow-hidden text-white">
                <div className="relative z-10 flex flex-col gap-6">
                    <div className="w-24 h-24 rounded-full border-4 border-white/20 bg-white/10 flex items-center justify-center shadow-xl"><User className="w-12 h-12" /></div>
                    <div><h3 className="text-4xl font-black mb-2">대표님 👑</h3><div className="bg-blue-500/30 px-6 py-2 rounded-full inline-flex font-black text-[10px] italic tracking-widest uppercase">Pungi Ocean Master</div></div>
                </div>
                <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/10 rounded-full -mr-32 -mt-32 blur-3xl" />
            </div>
            <div className="grid grid-cols-1 gap-8">
                {[
                    { label: "실시간 주문 배송", value: "최종 준비 중", icon: Package, detail: "오늘 오후 4시 출고 예정" },
                    { label: "풍이 등급 포인트", value: "155,000 P", icon: Sparkles, detail: "이번 달 소멸 예정 : 0 P" },
                    { label: "나의 찜 목록", value: (likedItems ? likedItems.length : 0) + " 개", icon: Heart, detail: "관심 등록된 프리미엄 상품" },
                    { label: "고객 문의 센터", value: "1:1 채팅", icon: MessageCircle, detail: "전담 매니저가 대기 중입니다." }
                ].map((v, i) => (
                    <div key={i} className="bg-white p-10 rounded-[56px] shadow-sm border border-gray-50 flex items-center gap-8 group hover:shadow-xl transition-all">
                        <div className={`w-20 h-20 rounded-[30px] flex items-center justify-center shadow-inner ${i === 0 ? 'bg-blue-50 text-blue-500' : 'bg-gray-50 text-gray-300'}`}><v.icon className="w-8 h-8" /></div>
                        <div className="flex-1">
                            <p className="text-gray-400 font-black text-[10px] uppercase tracking-widest mb-1">{v.label}</p>
                            <p className="text-3xl font-black text-gray-800 tracking-tighter">{v.value}</p>
                            <p className="text-gray-400 font-bold text-xs mt-1">{v.detail}</p>
                        </div>
                    </div>
                ))}
            </div>
        </motion.div>
    );

    return (
        <div className="min-h-screen bg-[#F8FAFC] font-['Plus_Jakarta_Sans'] select-none overflow-x-hidden">
            <Toast message={toastMessage} isVisible={isToastVisible} onClose={() => setIsToastVisible(false)} />
            <AnimatePresence>{selectedProduct && <ProductDetail product={selectedProduct} />}</AnimatePresence>
            <div className="max-w-md mx-auto min-h-screen relative">
                {activeTab === 'home' && <HomeScreen />}
                {activeTab === 'cart' && <CartScreen />}
                {activeTab === 'heart' && (
                    <div className="h-screen flex flex-col items-center justify-center text-gray-200 p-10">
                        <Heart className="w-44 h-44 mb-10 opacity-10 text-blue-500 animate-pulse" />
                        <h3 className="text-4xl font-black text-gray-300">My Favorites</h3>
                        <p className="mt-4 font-bold text-center text-gray-400">관심 등록한 명품 아이템들을<br />한눈에 확인하세요.</p>
                    </div>
                )}
                {activeTab === 'user' && <UserScreen />}
            </div>

            <AnimatePresence>{isPaymentSuccess && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="fixed inset-0 z-[5000] bg-white flex items-center justify-center p-14 text-center">
                    <motion.div initial={{ scale: 0.5 }} animate={{ scale: 1 }} transition={{ type: 'spring' }}><div className="w-40 h-40 bg-green-50 rounded-[50px] flex items-center justify-center mx-auto mb-14 shadow-inner"><CheckCircle className="w-20 h-20 text-green-500" /></div><h2 className="text-6xl font-black text-gray-900 mb-8 tracking-tighter">Approved</h2><p className="text-gray-500 font-bold text-2xl italic mb-20 leading-relaxed pr-2">대표님의 안목을 존중하며,<br />오늘 최고의 선물을 보내드릴게요. 🐾✨</p><button onClick={() => setIsPaymentSuccess(false)} className="w-full h-24 bg-gray-950 text-white rounded-[40px] font-black text-2xl shadow-2xl">홈으로 가기</button></motion.div>
                </motion.div>
            )}</AnimatePresence>

            <div className="fixed bottom-12 left-1/2 -translate-x-1/2 w-[94%] max-w-md h-28 bg-white/80 backdrop-blur-3xl rounded-[60px] border border-white/50 shadow-2xl flex justify-around items-center px-10 z-[950]">
                {[
                    { id: 'home', icon: Home, label: '풍이홈' },
                    { id: 'cart', icon: ShoppingBag, label: '쇼핑백' },
                    { id: 'heart', icon: Heart, label: '찜' },
                    { id: 'user', icon: User, label: '마이' }
                ].map((item) => (
                    <motion.div key={item.id} whileTap={{ scale: 0.8 }} onClick={() => { setActiveTab(item.id); setSelectedProduct(null); }} className={`flex flex-col items-center gap-2 cursor-pointer relative ${activeTab === item.id ? 'text-[#0D7FF2]' : 'text-gray-300'}`}>
                        <item.icon className="w-8 h-8" />
                        <span className="text-[11px] font-black uppercase tracking-tighter">{item.label}</span>
                        {activeTab === item.id && <motion.div layoutId="nav_id" className="absolute -bottom-4 w-2 h-2 bg-[#0D7FF2] rounded-full shadow-lg shadow-blue-400" />}
                    </motion.div>
                ))}
            </div>
            <style>{`.no-scrollbar::-webkit-scrollbar { display: none; } .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; } * { -webkit-tap-highlight-color: transparent; }`}</style>
        </div>
    );
};

export default PungiShopUltimateFixed;
