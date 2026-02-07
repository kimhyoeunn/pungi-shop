import React, { useState, useEffect, useRef } from 'react';
import { ShoppingCart, User, Heart, Home, ShoppingBag, ChevronRight, X, CreditCard, CheckCircle, Star, Settings, Bell, Package, ChevronLeft, MapPin, ShieldCheck, Share2, Info, ArrowUpRight, Sparkles, MessageCircle, Gift, CreditCard as PaymentIcon, Trash2 } from 'lucide-react';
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
                    className="fixed bottom-32 left-1/2 -translate-x-1/2 z-[5000] bg-gray-900/95 backdrop-blur-xl text-white px-8 py-4 rounded-3xl shadow-2xl font-bold flex items-center gap-3 border border-white/10"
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

    // --- Ultra Reliable Fallback Patterns ---
    const reliableSrc = src || `https://source.unsplash.com/featured/?pet,luxury&sig=${Math.random()}`;

    return (
        <div className={`relative overflow-hidden bg-[#F1F5F9] flex items-center justify-center ${className}`}>
            {isLoading && (
                <div className="absolute inset-0 bg-[#F1F5F9] animate-pulse flex items-center justify-center">
                    <Star className="w-8 h-8 text-blue-200 animate-spin-slow" />
                </div>
            )}
            {!isError ? (
                <img
                    src={reliableSrc}
                    alt={alt}
                    className={`w-full h-full object-cover transition-all duration-700 ${isLoading ? 'scale-110 opacity-0' : 'scale-100 opacity-100'}`}
                    onLoad={() => setIsLoading(false)}
                    onError={() => { setIsError(true); setIsLoading(false); }}
                />
            ) : (
                <div className="w-full h-full bg-gradient-to-br from-[#2B8CEE]/10 to-[#F8FAFC] flex flex-col items-center justify-center p-6 text-center">
                    <Package className="w-10 h-10 text-blue-200 mb-3" />
                    <span className="text-[11px] text-blue-300 font-black leading-tight">{alt} <br />이미지 보호 모드</span>
                </div>
            )}
        </div>
    );
};

const PungiShopFinalPro = () => {
    const [activeTab, setActiveTab] = useState('home');
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [isPaymentProcessing, setIsPaymentProcessing] = useState(false);
    const [isPaymentSuccess, setIsPaymentSuccess] = useState(false);
    const [cartItems, setCartItems] = useState([]);
    const [likedItems, setLikedItems] = useState([]); // IDs of liked products
    const [toastMessage, setToastMessage] = useState("");
    const [isToastVisible, setIsToastVisible] = useState(false);

    const productRef = useRef(null);

    // --- Ultra Stable Image Sources (Verified Unsplash IDs) ---
    const products = [
        {
            id: 1,
            name: "오가닉 다이닝 그린 세트",
            price: "89,000",
            tag: "BEST",
            mainImg: "https://images.unsplash.com/photo-1589924691995-400dc9ecc119?auto=format&fit=crop&w=800&q=80",
            images: [
                "https://images.unsplash.com/photo-1589924691995-400dc9ecc119?auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1548094891-c4ba474efd16?auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&w=800&q=80"
            ],
            desc: "자연의 싱그러움을 담은 민트 그린 볼과 유기농 사료의 만남. 반려견의 건강한 식사 시간을 위한 최고의 선물입니다.",
            story: [
                { title: "Point 01. 100% 휴먼 그레이드 원료", content: "사람이 먹을 수 있는 가장 신선한 재료만을 고집하여 풍이네 주방에서 직접 조리했습니다.", img: "https://images.unsplash.com/photo-1548094891-c4ba474efd16?auto=format&fit=crop&w=800&q=80" }
            ]
        },
        {
            id: 2,
            name: "로열 하이백 벨벳 펫 체어",
            price: "245,000",
            tag: "LUXURY",
            mainImg: "https://images.unsplash.com/photo-1541599540903-21b1576d8683?auto=format&fit=crop&w=800&q=80",
            images: [
                "https://images.unsplash.com/photo-1541599540903-21b1576d8683?auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1567332205166-073ff91f9b33?auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1554189097-ffe88e998a2b?auto=format&fit=crop&w=800&q=80"
            ],
            desc: "우아한 그레이쉬 블루 벨벳이 반려견에게 왕실의 품격을 선사합니다. 인체공학적 하이백 디자인으로 편안함을 극대화했습니다.",
            story: [
                { title: "Point 01. 최고급 하이엔드 벨벳", content: "이탈리아 직수입 항균 벨벳을 사용하여 부드러운 터치감은 물론 위생까지 완벽하게 잡았습니다.", img: "https://images.unsplash.com/photo-1567332205166-073ff91f9b33?auto=format&fit=crop&w=800&q=80" },
                { title: "Point 02. 안락한 서포팅 시스템", content: "반려견의 척추를 편안하게 받쳐주는 고밀도 메모리폼이 내장되어 있어 깊은 숙면을 유도합니다.", img: "https://images.unsplash.com/photo-1554189097-ffe88e998a2b?auto=format&fit=crop&w=800&q=80" }
            ]
        },
        {
            id: 3,
            name: "헤리티지 마제스티 가죽 목줄",
            price: "125,000",
            tag: "NEW",
            mainImg: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=800&q=80",
            images: [
                "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1623944889288-cd147dbb517c?auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1615678815958-5910c6811c25?auto=format&fit=crop&w=800&q=80"
            ],
            desc: "네이비 천연 가죽의 강인함과 장인의 섬세한 손길이 만나 탄생한 헤리티지 컬렉션입니다.",
            story: [
                { title: "Point 01. 이탈리아 미네르바 레더", content: "천연 베지터블 태닝 레더의 극치를 보여주는 미네르바 가죽은 세월이 갈수록 깊은 멋을 더합니다.", img: "https://images.unsplash.com/photo-1623944889288-cd147dbb517c?auto=format&fit=crop&w=800&q=80" }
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
            <nav className="px-8 py-10 flex justify-between items-center sticky top-0 bg-[#F8FAFC]/95 backdrop-blur-3xl z-50 border-b border-gray-100/50">
                <div className="flex items-center gap-2.5">
                    <div className="w-12 h-12 bg-[#0D7FF2] rounded-[18px] flex items-center justify-center shadow-xl rotate-3"><Star className="w-6 h-6 text-white fill-white" /></div>
                    <h1 className="text-2xl font-black text-[#0D7FF2] tracking-tighter">풍이샵</h1>
                </div>
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-sm border border-gray-100 relative cursor-pointer active:scale-95"><Bell className="w-6 h-6 text-gray-400" /><span className="absolute top-4 right-4 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span></div>
            </nav>

            <div className="px-6 mb-20 mt-4">
                <motion.div whileHover={{ scale: 0.98 }} className="relative h-[680px] rounded-[72px] overflow-hidden shadow-2xl bg-gradient-to-br from-[#2B8CEE] to-[#0556A3]">
                    <SmartImage src="https://images.unsplash.com/photo-1544175013-4533036e6512?auto=format&fit=crop&w=1200&q=80" alt="풍이샵 히어로 배너" className="absolute inset-0 w-full h-full opacity-60 mix-blend-overlay" />
                    <div className="absolute inset-0 flex flex-col justify-end p-16 bg-gradient-to-t from-black/80 via-black/20 to-transparent">
                        <h2 className="text-6xl font-black text-white mb-10 leading-[1.1] tracking-tighter">지금 이 순간,<br /><span className="text-blue-400">명품의 완성</span></h2>
                        <button
                            onClick={() => setSelectedProduct(products[2])}
                            className="bg-white text-gray-950 px-14 py-6 rounded-full font-black text-2xl shadow-2xl flex items-center gap-4 w-fit active:scale-95 transition-all"
                        >
                            지금 입고 됨 <ArrowUpRight className="w-7 h-7 text-blue-500" />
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
                                <div className="absolute top-12 left-12 bg-white/95 backdrop-blur-xl text-[#0D7FF2] text-[11px] font-black px-5 py-2.5 rounded-full z-10 shadow-xl border border-blue-50/50 uppercase tracking-widest">{item.tag}</div>
                                <button onClick={(e) => { e.stopPropagation(); toggleLike(item.id); }} className="absolute top-12 right-12 w-14 h-14 bg-white/95 backdrop-blur-xl rounded-full z-10 shadow-xl border border-gray-100 flex items-center justify-center active:scale-90 transition-all">
                                    <Heart className={`w-7 h-7 ${likedItems.includes(item.id) ? 'text-red-500 fill-red-500' : 'text-gray-300'}`} />
                                </button>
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

    const ProductDetail = ({ product }) => (
        <motion.div initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }} transition={{ type: 'spring', damping: 30 }} className="fixed inset-0 z-[1000] bg-white overflow-y-auto no-scrollbar pb-44">
            <div className="fixed top-8 left-0 right-0 px-8 flex justify-between items-center z-[1100] pointer-events-none">
                <button onClick={() => setSelectedProduct(null)} className="p-5 bg-white/95 backdrop-blur-3xl rounded-[28px] shadow-2xl border border-gray-100 pointer-events-auto active:scale-90 shadow-blue-100/50"><ChevronLeft className="w-7 h-7 text-gray-900" /></button>
                <div className="p-5 bg-white/95 backdrop-blur-3xl rounded-[28px] shadow-2xl border border-gray-100 pointer-events-auto flex items-center gap-5 shadow-blue-100/50">
                    <Heart
                        onClick={(e) => { e.stopPropagation(); toggleLike(product.id); }}
                        className={`w-7 h-7 cursor-pointer active:scale-125 transition-transform ${likedItems.includes(product.id) ? 'text-red-500 fill-red-500' : 'text-gray-300'}`}
                    />
                    <Share2
                        onClick={(e) => { e.stopPropagation(); handleShare(product.name); }}
                        className="w-7 h-7 text-gray-400 cursor-pointer hover:text-blue-500"
                    />
                </div>
            </div>

            <div className="relative h-[78vh] w-full flex overflow-x-auto snap-x snap-mandatory no-scrollbar">
                {product.images.map((img, idx) => (
                    <div key={idx} className="flex-shrink-0 w-full h-full snap-center"><SmartImage src={img} alt={`${product.name} 상세 ${idx}`} className="w-full h-full" /></div>
                ))}
                <div className="absolute bottom-16 left-1/2 -translate-x-1/2 flex gap-3">{product.images.map((_, i) => (<div key={i} className={`h-2 rounded-full transition-all duration-300 shadow-md ${i === 0 ? 'w-12 bg-white' : 'w-2 bg-white/40'}`} />))}</div>
            </div>

            <div className="relative -mt-24 bg-white rounded-t-[80px] p-14 min-h-screen shadow-[0_-40px_80px_rgba(0,0,0,0.05)]">
                <div className="w-16 h-1.5 bg-gray-100 rounded-full mx-auto mb-12" />
                <h2 className="text-6xl font-black text-gray-950 mb-10 leading-[1.05] tracking-tighter">{product.name}</h2>
                <div className="flex items-center justify-between mb-24 border-b border-gray-50 pb-16">
                    <span className="text-5xl font-black text-gray-900 italic">₩{product.price}</span>
                    <div className="flex items-center gap-2 text-blue-500 font-bold bg-blue-50 px-6 py-3 rounded-2xl"><Sparkles className="w-5 h-5" /> 프리미엄 케어 포함</div>
                </div>
                <div className="space-y-44 mb-64">
                    {product.story.map((item, idx) => (
                        <motion.section key={idx} initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="space-y-14">
                            <h3 className="text-4xl font-black text-gray-950 leading-tight tracking-tight border-l-8 border-blue-500 pl-8">{item.title}</h3>
                            {item.img && <SmartImage src={item.img} alt={item.title} className="rounded-[70px] aspect-[4/5] shadow-2xl border-4 border-white" />}
                            <p className="text-gray-500 text-2xl font-medium leading-[1.8] pl-2">{item.content}</p>
                        </motion.section>
                    ))}
                </div>
                <div className="fixed bottom-12 left-0 right-0 px-10 z-[1200]"><button onClick={() => { setCartItems([...cartItems, { ...product, id: Date.now() }]); setSelectedProduct(null); setActiveTab('cart'); showToast("장바구니에 담겼습니다! 👜"); }} className="w-full max-w-md mx-auto h-24 bg-gray-950 text-white rounded-[36px] font-black text-2xl shadow-2xl flex items-center justify-center gap-5 active:scale-95 transition-all shadow-[#00000033] hover:bg-gray-900"><ShoppingBag className="w-8 h-8" /> 쇼핑백에 담기</button></div>
            </div>
        </motion.div>
    );

    const JjimScreen = () => {
        const likedProducts = products.filter(p => likedItems.includes(p.id));

        return (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-12 pb-48 h-full">
                <h2 className="text-5xl font-black text-gray-950 mb-16 tracking-tighter">My Favorites</h2>
                {likedProducts.length > 0 ? (
                    <div className="grid grid-cols-1 gap-12">
                        {likedProducts.map((item) => (
                            <motion.div
                                key={item.id}
                                initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }}
                                className="flex gap-8 items-center p-8 bg-white rounded-[56px] shadow-sm border border-gray-50 group hover:shadow-xl transition-all cursor-pointer"
                                onClick={() => setSelectedProduct(item)}
                            >
                                <SmartImage src={item.mainImg} alt={item.name} className="w-36 h-36 rounded-[40px] shadow-inner" />
                                <div className="flex-1">
                                    <h4 className="font-black text-gray-950 text-2xl mb-2 tracking-tighter">{item.name}</h4>
                                    <p className="text-[#0D7FF2] font-black text-xl italic">₩{item.price}</p>
                                </div>
                                <button
                                    onClick={(e) => { e.stopPropagation(); toggleLike(item.id); }}
                                    className="p-6 text-red-100 hover:text-red-500 transition-colors"
                                >
                                    <Trash2 className="w-8 h-8" />
                                </button>
                            </motion.div>
                        ))}
                    </div>
                ) : (
                    <div className="h-[65vh] flex flex-col items-center justify-center text-center p-10">
                        <div className="w-56 h-56 bg-gray-50 rounded-full flex items-center justify-center mb-12 animate-pulse">
                            <Heart className="w-28 h-28 text-gray-100 fill-gray-100" />
                        </div>
                        <h3 className="text-3xl font-black text-gray-300 mb-6 tracking-tighter">아직 찜한 상품이 없네요.</h3>
                        <p className="text-gray-400 font-bold text-lg leading-relaxed mb-12">마음에 드는 상품에 하트를 눌러보세요!<br />풍이가 대표님의 취향을 기억할게요. ✨</p>
                        <button onClick={() => setActiveTab('home')} className="px-12 py-5 bg-[#0D7FF2] text-white rounded-full font-black text-xl shadow-xl shadow-blue-100 active:scale-95 transition-all">베스트 상품 보러가기</button>
                    </div>
                )}
            </motion.div>
        );
    };

    const UserScreen = () => (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-14 pb-48">
            <div className="flex justify-between items-center mb-20">
                <h2 className="text-5xl font-black text-gray-950 tracking-tighter">My Account</h2>
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-lg border border-gray-50 active:rotate-90 transition-transform"><Settings className="w-7 h-7 text-gray-400" /></div>
            </div>
            <div className="bg-gray-950 rounded-[70px] p-16 mb-20 shadow-2xl relative overflow-hidden text-white group">
                <div className="relative z-10 flex flex-col gap-8">
                    <div className="w-28 h-28 rounded-full border-4 border-white/20 bg-white/10 flex items-center justify-center shadow-xl group-hover:scale-105 transition-transform"><User className="w-14 h-14" /></div>
                    <div><h3 className="text-4xl font-black mb-3">대표님 👑</h3><div className="bg-blue-500/30 px-6 py-2 rounded-full inline-flex font-black text-[11px] italic tracking-widest uppercase border border-white/10">Pungi Ocean Master</div></div>
                </div>
                <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/20 rounded-full -mr-32 -mt-32 blur-[100px] animate-pulse" />
            </div>
            <div className="grid grid-cols-1 gap-8">
                {[
                    { label: "실시간 주문 배송", value: "3건 준비 중", icon: Package, detail: "가장 빠른 배송 : 오늘 오후 4시" },
                    { label: "풍이 등급 포인트", value: "155,000 P", icon: Sparkles, detail: "연간 실적 달성 시 보너스 지급" },
                    { label: "관리하는 찜 목록", value: likedItems.length + " 개", icon: Heart, detail: "대표님이 선택하신 취향" },
                    { label: "프라이빗 상담 센터", value: "VIP 전담팀", icon: MessageCircle, detail: "언제든 1:1 대화가 가능합니다." }
                ].map((v, i) => (
                    <motion.div
                        key={i}
                        whileHover={{ y: -5 }}
                        onClick={() => i === 2 && setActiveTab('heart')}
                        className="bg-white p-10 rounded-[56px] shadow-sm border border-gray-50 flex items-center gap-8 group hover:shadow-2xl hover:border-blue-100 transition-all cursor-pointer"
                    >
                        <div className={`w-22 h-22 rounded-[32px] flex items-center justify-center shadow-inner ${i === 0 || i === 2 ? 'bg-blue-50 text-[#0D7FF2]' : 'bg-gray-50 text-gray-300'}`}><v.icon className="w-9 h-9" /></div>
                        <div className="flex-1">
                            <p className="text-gray-400 font-black text-[11px] uppercase tracking-widest mb-1">{v.label}</p>
                            <p className="text-3xl font-black text-gray-800 tracking-tighter">{v.value}</p>
                            <p className="text-gray-400 font-bold text-sm mt-1">{v.detail}</p>
                        </div>
                        <ChevronRight className="w-8 h-8 text-gray-100 group-hover:text-blue-200" />
                    </motion.div>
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
                {activeTab === 'cart' && <div className="p-12 pb-48"><h2 className="text-5xl font-black text-gray-950 mb-16 tracking-tighter">Shopping Bag</h2>{cartItems.length > 0 ? (<div className="space-y-10">{cartItems.map((item) => (<div key={item.id} className="flex gap-8 items-center p-8 bg-white rounded-[56px] shadow-sm border border-gray-50"><SmartImage src={item.mainImg} alt={item.name} className="w-32 h-32 rounded-[36px] shadow-inner" /><div className="flex-1"><h4 className="font-black text-gray-950 text-xl mb-2">{item.name}</h4><p className="text-blue-500 font-black text-2xl italic">₩{item.price}</p></div><button onClick={() => setCartItems(cartItems.filter(i => i.id !== item.id))} className="p-5 text-gray-200 hover:text-red-500 transition-colors"><X className="w-7 h-7" /></button></div>))}<div className="mt-24 bg-white p-12 rounded-[56px] shadow-2xl border border-gray-50"><div className="flex justify-between items-end mb-10"><span className="text-gray-400 font-black text-[11px] uppercase tracking-widest">SUBTOTAL</span><span className="text-gray-950 font-black text-5xl italic tracking-tighter leading-none">₩{cartItems.reduce((acc, item) => acc + parseInt(item.price.replace(/,/g, '')), 0).toLocaleString()}</span></div><button onClick={handlePayment} className="w-full py-8 bg-[#FFC439] text-[#003087] rounded-[36px] font-black text-3xl shadow-xl shadow-yellow-100 flex items-center justify-center gap-5 active:scale-95">Pay with <span className="italic font-black text-4xl">PayPal</span></button></div></div>) : (<div className="h-[65vh] flex flex-col items-center justify-center opacity-10"><ShoppingBag className="w-56 h-56 text-[#0D7FF2]" /><p className="font-black text-3xl mt-12 tracking-tighter text-gray-500">쇼핑백이 비어있습니다.</p></div>)}</div>}
                {activeTab === 'heart' && <JjimScreen />}
                {activeTab === 'user' && <UserScreen />}
            </div>
            <AnimatePresence>{isPaymentSuccess && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="fixed inset-0 z-[5000] bg-white flex items-center justify-center p-14 text-center">
                    <motion.div initial={{ scale: 0.5 }} animate={{ scale: 1 }} transition={{ type: 'spring' }}><div className="w-48 h-48 bg-green-50 rounded-[60px] flex items-center justify-center mx-auto mb-16 shadow-inner"><CheckCircle className="w-24 h-24 text-green-500" /></div><h2 className="text-6xl font-black text-gray-950 mb-10 tracking-tighter leading-none">Ordered</h2><p className="text-gray-500 font-bold text-2xl italic mb-20 leading-relaxed max-w-xs mx-auto">대표님의 하이엔드 라이프를 위해,<br />최고의 컨디션으로 배송합니다. 🐾✨</p><button onClick={() => setIsPaymentSuccess(false)} className="w-full h-24 bg-gray-950 text-white rounded-[40px] font-black text-2xl shadow-2xl">홈 화면 보러가기</button></motion.div>
                </motion.div>
            )}</AnimatePresence>
            <div className="fixed bottom-12 left-1/2 -translate-x-1/2 w-[94%] max-w-md h-30 bg-white/80 backdrop-blur-3xl rounded-[64px] border border-white/50 shadow-2xl flex justify-around items-center px-10 z-[950] shadow-blue-100/30">
                {[
                    { id: 'home', icon: Home, label: '풍이홈' },
                    { id: 'cart', icon: ShoppingBag, label: '쇼핑백' },
                    { id: 'heart', icon: Heart, label: '찜하기' },
                    { id: 'user', icon: User, label: '마이' }
                ].map((item) => (
                    <motion.div key={item.id} whileTap={{ scale: 0.8 }} onClick={() => { setActiveTab(item.id); setSelectedProduct(null); }} className={`flex flex-col items-center gap-2.5 cursor-pointer relative transition-all ${activeTab === item.id ? 'text-[#0D7FF2] scale-110' : 'text-gray-300'}`}>
                        <item.icon className={`w-8 h-8 ${activeTab === item.id ? 'fill-blue-500/10' : ''}`} />
                        <span className="text-[10px] font-black uppercase tracking-tighter">{item.label}</span>
                        {activeTab === item.id && <motion.div layoutId="nav_id" className="absolute -bottom-5 w-2.5 h-2.5 bg-[#0D7FF2] rounded-full shadow-lg shadow-blue-400" />}
                    </motion.div>
                ))}
            </div>
            <style>{`.no-scrollbar::-webkit-scrollbar { display: none; } .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; } * { -webkit-tap-highlight-color: transparent; outline: none; }`}</style>
        </div>
    );
};

export default PungiShopFinalPro;
