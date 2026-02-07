import React, { useState, useEffect } from 'react';
import { ShoppingCart, User, Heart, Home, ShoppingBag, ChevronRight, X, CreditCard, CheckCircle, Star, Settings, Bell, Package, ChevronLeft, MapPin, ShieldCheck, Share2, Info, ArrowUpRight, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// --- Global Smart Image Component ---
const SmartImage = ({ src, alt, className }) => {
    const [isError, setIsError] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    return (
        <div className={`relative overflow-hidden bg-[#F1F5F9] flex items-center justify-center ${className}`}>
            {isLoading && (
                <div className="absolute inset-0 bg-[#F1F5F9] animate-pulse flex items-center justify-center">
                    <div className="w-10 h-10 bg-white/50 rounded-full blur-xl" />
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
                    <div className="w-12 h-12 bg-white rounded-2xl shadow-sm flex items-center justify-center mb-3">
                        <Star className="w-6 h-6 text-[#2B8CEE]/20" />
                    </div>
                    <span className="text-[10px] text-gray-300 font-black leading-tight">{alt} <br />이미지 준비 중</span>
                </div>
            )}
        </div>
    );
};

const PungiShopTrueFinal = () => {
    const [activeTab, setActiveTab] = useState('home');
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [isPaymentProcessing, setIsPaymentProcessing] = useState(false);
    const [isPaymentSuccess, setIsPaymentSuccess] = useState(false);
    const [cartItems, setCartItems] = useState([]);

    // --- Real Content & Multi-Image Sync (1:1 Matching) ---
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
                { title: "01. 엄선된 오가닉 원료", content: "사진 속 신선함 그대로, 수확한 지 얼마 되지 않은 유기농 채소와 신선한 단백질을 배합했습니다.", img: "https://images.unsplash.com/photo-1548094891-c4ba474efd16?q=80&w=800" },
                { title: "02. 위생적인 세라믹 그린 볼", content: "박테리아 번식을 억제하는 고밀도 세라믹 소재를 사용하여 매일 기분 좋은 식사를 제공합니다.", img: "https://images.unsplash.com/photo-1628154388151-5364119d691b?q=80&w=800" }
            ]
        },
        {
            id: 2,
            name: "로열 하이백 벨벳 펫 체어",
            price: "245,000",
            tag: "LUXURY",
            mainImg: "https://images.unsplash.com/photo-1591584252241-4c311fac8f9f?q=80&w=800",
            images: [
                "https://images.unsplash.com/photo-1591584252241-4c311fac8f9f?q=80&w=800",
                "https://images.unsplash.com/photo-1567332205166-073ff91f9b33?q=80&w=800",
                "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?q=80&w=800"
            ],
            desc: "그레이쉬 블루의 우아함을 담은 하이백 디자인 펫 체어입니다. 최고급 벨벳 원단으로 반려견의 품격을 높여주세요.",
            story: [
                { title: "01. 감각적인 하이백 라운드 디자인", content: "안정감 있게 몸을 감싸는 라운드 형태의 등받이가 반려견에게 깊은 심리적 안정감을 선사합니다.", img: "https://images.unsplash.com/photo-1567332205166-073ff91f9b33?q=80&w=800" },
                { title: "02. 부드러운 하이엔드 벨벳 원단", content: "손끝에서 느껴지는 극강의 부드러움. 먼지가 잘 붙지 않는 특수 공정 벨벳 원단을 사용하여 관리가 쉽습니다.", img: "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?q=80&w=800" }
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
                { title: "01. 프리미엄 베지터블 태닝 레더", content: "이탈리아산 천연 소가죽을 사용하여 시간이 갈수록 자연스러운 에이징과 광택이 살아납니다.", img: "https://images.unsplash.com/photo-1623944889288-cd147dbb517c?q=80&w=800" },
                { title: "02. 견고한 하드웨어 디테일", content: "부식에 강한 골드 사틴 도금 하드웨어를 적용하여 명품 못지않은 우아함을 완성했습니다.", img: "https://images.unsplash.com/photo-1544567471-5f65349e5d7a?q=80&w=800" }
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
        { id: 'home', icon: Home, label: '풍이홈' },
        { id: 'cart', icon: ShoppingBag, label: '쇼핑백' },
        { id: 'heart', icon: Heart, label: '찜' },
        { id: 'user', icon: User, label: '마이' }
    ];

    // --- Screens ---

    const HomeScreen = () => (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="pb-44">
            {/* Top Header */}
            <nav className="px-8 py-10 flex justify-between items-center sticky top-0 bg-[#F8FAFC]/95 backdrop-blur-3xl z-50">
                <div className="flex items-center gap-2.5">
                    <div className="w-12 h-12 bg-[#0D7FF2] rounded-[18px] flex items-center justify-center shadow-xl shadow-blue-100 rotate-3 transition-transform hover:rotate-0">
                        <Star className="w-6 h-6 text-white fill-white" />
                    </div>
                    <h1 className="text-2xl font-black text-[#0D7FF2] tracking-tighter">풍이샵</h1>
                </div>
                <div className="flex gap-4">
                    <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-sm border border-gray-100 relative group cursor-pointer active:scale-95 transition-all">
                        <Bell className="w-6 h-6 text-gray-400 group-hover:text-[#0D7FF2]" />
                        <span className="absolute top-4 right-4 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
                    </div>
                </div>
            </nav>

            {/* Hero Banner */}
            <div className="px-6 mb-20">
                <motion.div
                    whileHover={{ scale: 0.98 }}
                    className="relative h-[640px] rounded-[72px] overflow-hidden shadow-2xl bg-gradient-to-br from-[#2B8CEE] to-[#0556A3]"
                >
                    <SmartImage src="https://images.unsplash.com/photo-1544175013-4533036e6512?q=80&w=1200" alt="풍이샵 시그니처 배너" className="absolute inset-0 w-full h-full opacity-60 mix-blend-overlay" />
                    <div className="absolute inset-0 flex flex-col justify-end p-16 bg-gradient-to-t from-black/70 via-black/20 to-transparent">
                        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="flex items-center gap-2 mb-4">
                            <Sparkles className="w-4 h-4 text-blue-300" />
                            <span className="text-white/60 font-black tracking-[0.5em] text-[10px] uppercase">Heritage Luxury</span>
                        </motion.div>
                        <h2 className="text-6xl font-black text-white mb-10 leading-[1.1] tracking-tighter">오직 그만을 위한<br /><span className="text-blue-400">명품의 시작,</span> 풍이</h2>
                        <button className="bg-white text-gray-950 px-14 py-6 rounded-full font-black text-2xl shadow-2xl flex items-center gap-4 w-fit active:scale-95 transition-all">
                            지금 입고 됨 <ArrowUpRight className="w-7 h-7" />
                        </button>
                    </div>
                </motion.div>
            </div>

            {/* Recommended Grid */}
            <section>
                <div className="px-12 flex justify-between items-end mb-14">
                    <div>
                        <h3 className="text-4xl font-black text-gray-950 mb-3 tracking-tighter">시그니처 컬렉션</h3>
                        <p className="text-gray-400 font-bold text-base">사진 속에 담긴 정성 그대로 전해드립니다.</p>
                    </div>
                </div>

                <div className="px-6 grid grid-cols-1 gap-20">
                    {products.map((item) => (
                        <motion.div
                            key={item.id}
                            whileTap={{ scale: 0.97 }}
                            onClick={() => setSelectedProduct(item)}
                            className="group cursor-pointer"
                        >
                            <div className="relative aspect-[4/5] rounded-[80px] overflow-hidden shadow-2xl mb-10 bg-white border border-gray-50 flex items-center justify-center p-3">
                                <div className="absolute top-12 left-12 bg-white/90 backdrop-blur-xl text-[#0D7FF2] text-[11px] font-black px-5 py-2.5 rounded-full z-10 shadow-xl border border-blue-50/50 uppercase tracking-widest">{item.tag}</div>
                                <SmartImage src={item.mainImg} alt={item.name} className="w-full h-full rounded-[70px]" />
                            </div>
                            <div className="px-10 flex justify-between items-center">
                                <div className="flex-1 pr-6">
                                    <h4 className="text-4xl font-black text-gray-900 mb-3 tracking-tighter leading-tight">{item.name}</h4>
                                    <p className="text-[#0D7FF2] font-black text-3xl italic">₩{item.price}</p>
                                </div>
                                <div className="w-16 h-16 rounded-full bg-blue-50 flex items-center justify-center text-[#0D7FF2] shadow-sm border border-blue-100/30 group-hover:scale-110 transition-transform">
                                    <ArrowUpRight className="w-7 h-7" />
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
            initial={{ opacity: 0, scale: 1.1 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 1.1 }}
            className="fixed inset-0 z-[1000] bg-white overflow-y-auto no-scrollbar pb-44"
        >
            {/* Detail Header */}
            <div className="fixed top-8 left-0 right-0 px-8 flex justify-between items-center z-[1100] pointer-events-none">
                <button onClick={() => setSelectedProduct(null)} className="p-5 bg-white/95 backdrop-blur-3xl rounded-[28px] shadow-2xl border border-gray-100 pointer-events-auto active:scale-90 transition-transform">
                    <ChevronLeft className="w-6 h-6 text-gray-900" />
                </button>
                <div className="p-5 bg-white/95 backdrop-blur-3xl rounded-[28px] shadow-2xl border border-gray-100 pointer-events-auto flex items-center gap-2">
                    <Heart className="w-6 h-6 text-gray-400" />
                    <Share2 className="w-6 h-6 text-gray-400" />
                </div>
            </div>

            {/* Full Width Image Gallery */}
            <div className="relative h-[75vh] w-full bg-gray-100 flex overflow-x-auto snap-x snap-mandatory no-scrollbar">
                {product.images.map((img, idx) => (
                    <div key={idx} className="flex-shrink-0 w-full h-full snap-center">
                        <SmartImage src={img} alt={`${product.name} 화보컷 ${idx + 1}`} className="w-full h-full" />
                    </div>
                ))}
                {/* Pagination Dots */}
                <div className="absolute bottom-14 left-1/2 -translate-x-1/2 flex gap-2.5">
                    {product.images.map((_, i) => (
                        <div key={i} className={`h-1.5 rounded-full transition-all duration-500 shadow-sm ${i === 0 ? 'w-10 bg-white' : 'w-1.5 bg-white/50'}`} />
                    ))}
                </div>
            </div>

            {/* Content Sheet */}
            <div className="relative -mt-24 bg-white rounded-t-[80px] p-14 min-h-screen">
                <div className="w-16 h-1.5 bg-gray-100 rounded-full mx-auto mb-12" />
                <div className="flex items-center gap-2 mb-6">
                    <span className="text-[#0D7FF2] font-black text-xs tracking-[0.2em] uppercase">Signature Story</span>
                    <div className="flex gap-1 text-yellow-400">
                        {[1, 2, 3, 4, 5].map(i => <Star key={i} className="w-3.5 h-3.5 fill-current" />)}
                    </div>
                </div>
                <h2 className="text-6xl font-black text-gray-950 mb-10 leading-[1.05] tracking-tighter">{product.name}</h2>
                <div className="flex items-center justify-between mb-20">
                    <span className="text-5xl font-black text-gray-900 italic">₩{product.price}</span>
                    <div className="bg-blue-50 px-8 py-4 rounded-3xl font-black text-[#0D7FF2] text-sm shadow-sm border border-blue-100/30">풍이 멤버 전용 무료배송</div>
                </div>

                {/* Hyper Story-telling Sections */}
                <div className="space-y-40 mb-52">
                    <section className="space-y-8">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-1 h-10 bg-blue-500 rounded-full"></div>
                            <h4 className="text-3xl font-black text-gray-900">Brand Manifesto</h4>
                        </div>
                        <p className="text-gray-500 text-2xl font-medium leading-[1.65] pr-4">{product.desc}</p>
                    </section>

                    {product.story.map((item, idx) => (
                        <motion.section
                            key={idx}
                            initial={{ opacity: 0, y: 60 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-150px" }}
                            className="space-y-12"
                        >
                            <h3 className="text-4xl font-black text-gray-950 leading-tight tracking-tight pr-6">{item.title}</h3>
                            {item.img && <SmartImage src={item.img} alt={item.title} className="rounded-[60px] aspect-[4/5] shadow-2xl" />}
                            <p className="text-gray-500 text-2xl font-medium leading-[1.7] pr-2">{item.content}</p>
                        </motion.section>
                    ))}

                    {/* Specifications Table */}
                    <section className="space-y-10 pt-20 border-t border-gray-100">
                        <h4 className="text-3xl font-black text-gray-950">Technical Specs</h4>
                        <div className="grid grid-cols-1 divide-y divide-gray-50">
                            {[
                                { k: "시그니처 소재", v: "천연 베지터블 태닝 레더, 초밀도 벨벳" },
                                { k: "컬러 에디션", v: "아쿠아 블루, 딥 화이트, 샌드 브라운" },
                                { k: "주요 특징", v: "장인 핸드메이드, 항균/무독성 소재" },
                                { k: "제조 공정", v: "대한민국 풍이 전용 공방 (100% 수공예)" }
                            ].map((v, i) => (
                                <div key={i} className="py-8 flex justify-between items-center group">
                                    <span className="text-gray-400 font-black text-base uppercase tracking-tighter transition-colors group-hover:text-blue-500">{v.k}</span>
                                    <span className="text-gray-950 font-extrabold text-lg text-right pl-10 leading-tight">{v.v}</span>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>

                {/* Bottom CTA */}
                <div className="fixed bottom-12 left-0 right-0 px-10 z-[1200]">
                    <button
                        onClick={() => {
                            setCartItems([...cartItems, { ...product, id: Date.now() }]);
                            setSelectedProduct(null);
                            setActiveTab('cart');
                        }}
                        className="w-full max-w-md mx-auto h-24 bg-gray-950 text-white rounded-[32px] font-black text-2xl shadow-2xl flex items-center justify-center gap-4 active:scale-[0.98] transition-all"
                    >
                        <ShoppingBag className="w-7 h-7" /> 지금 쇼핑백에 담기
                    </button>
                </div>
            </div>
        </motion.div>
    );

    const CartScreen = () => (
        <motion.div initial={{ x: 30, opacity: 0 }} animate={{ x: 0, opacity: 1 }} className="p-12 pb-48">
            <h2 className="text-5xl font-black text-gray-950 mb-16 tracking-tighter">My Shopping Bag</h2>
            {cartItems.length > 0 ? (
                <div className="space-y-10">
                    {cartItems.map((item) => (
                        <div key={item.id} className="flex gap-8 items-center p-8 bg-white rounded-[56px] shadow-sm border border-gray-50">
                            <SmartImage src={item.mainImg} alt={item.name} className="w-32 h-32 rounded-[36px] shadow-inner" />
                            <div className="flex-1">
                                <h4 className="font-black text-gray-950 text-xl mb-2 leading-tight">{item.name}</h4>
                                <p className="text-[#0D7FF2] font-black text-2xl italic tracking-tighter">₩{item.price.toLocaleString()}</p>
                            </div>
                            <button
                                onClick={() => setCartItems(cartItems.filter(i => i.id !== item.id))}
                                className="p-5 text-gray-200 hover:text-red-500 active:scale-90 transition-all"
                            >
                                <X className="w-7 h-7" />
                            </button>
                        </div>
                    ))}
                    <div className="mt-24 bg-white rounded-[64px] p-12 shadow-2xl border border-gray-50 flex flex-col gap-12">
                        <div className="flex justify-between items-end">
                            <span className="text-gray-400 font-black text-sm uppercase tracking-widest">Total Estimated</span>
                            <span className="text-gray-950 font-black text-5xl leading-none italic">₩{cartItems.reduce((acc, item) => acc + parseInt(item.price.replace(/,/g, '')), 0).toLocaleString()}</span>
                        </div>
                        <motion.button
                            whileTap={{ scale: 0.96 }}
                            onClick={handlePayment}
                            disabled={isPaymentProcessing}
                            className={`w-full py-8 rounded-[40px] font-black text-3xl flex items-center justify-center gap-5 transition-all ${isPaymentProcessing ? 'bg-gray-100 text-gray-400' : 'bg-[#FFC439] text-[#003087] shadow-2xl shadow-yellow-100'
                                }`}
                        >
                            {isPaymentProcessing ? 'Verifying...' : <>Pay with <span className="italic font-black text-4xl">PayPal</span></>}
                        </motion.button>
                    </div>
                </div>
            ) : (
                <div className="h-[60vh] flex flex-col items-center justify-center text-gray-100">
                    <ShoppingBag className="w-44 h-44 mb-10 opacity-30 text-[#0D7FF2]" />
                    <p className="font-black text-3xl text-gray-300">쇼핑백이 비어있습니다.</p>
                    <button onClick={() => setActiveTab('home')} className="mt-10 px-10 py-5 bg-white rounded-full text-[#0D7FF2] font-black shadow-lg border border-blue-50">풍이 상품 구경하기</button>
                </div>
            )}
        </motion.div>
    );

    return (
        <div className="min-h-screen bg-[#F8FAFC] font-['Plus_Jakarta_Sans'] select-none overflow-x-hidden">
            <AnimatePresence>{selectedProduct && <ProductDetail product={selectedProduct} />}</AnimatePresence>
            <div className="max-w-md mx-auto min-h-screen relative">{activeTab === 'home' && <HomeScreen />}{activeTab === 'cart' && <CartScreen />}{activeTab === 'heart' && <div className="h-screen flex flex-col items-center justify-center text-gray-200"><Heart className="w-40 h-40 mb-10 opacity-10 text-blue-500" /><h3 className="text-4xl font-black text-gray-300">내 컬렉션</h3></div>}{activeTab === 'user' && <div className="p-14"><h2 className="text-5xl font-black text-gray-950 mb-20 tracking-tighter">Account</h2><div className="bg-gray-950 rounded-[70px] p-14 mb-20 shadow-2xl text-white relative overflow-hidden"><div className="relative z-10"><h3 className="text-4xl font-black mb-3">대표님 👑</h3><div className="bg-blue-500/20 px-5 py-2 rounded-full inline-flex"><span className="text-blue-400 font-black text-[10px] uppercase tracking-widest italic">Pungi Master Tier</span></div></div><div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/10 rounded-full -mr-32 -mt-32 blur-3xl animate-pulse" /></div></div>}</div>

            {/* Success Modal */}
            <AnimatePresence>{isPaymentSuccess && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="fixed inset-0 z-[5000] bg-white flex items-center justify-center p-14 text-center">
                    <motion.div initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: 'spring', damping: 20 }}>
                        <div className="w-40 h-40 bg-green-50 rounded-[50px] flex items-center justify-center mx-auto mb-14 shadow-inner animate-bounce"><CheckCircle className="w-20 h-20 text-green-500" /></div>
                        <h2 className="text-6xl font-black text-gray-950 mb-10 tracking-tighter leading-none">Order Approved</h2>
                        <p className="text-gray-500 font-bold text-2xl leading-relaxed italic mb-20 pr-4">대표님만을 위한 럭셔리 라인업,<br />가장 안전하게 배송하겠습니다. 🐾✨</p>
                        <button onClick={() => setIsPaymentSuccess(false)} className="w-full h-24 bg-gray-950 text-white rounded-[32px] font-black text-2xl shadow-2xl hover:bg-gray-900 transition-colors">홈 화면으로 가기</button>
                    </motion.div>
                </motion.div>
            )}</AnimatePresence>

            {/* Floating Global Nav */}
            <div className="fixed bottom-12 left-1/2 -translate-x-1/2 w-[94%] max-w-md h-28 bg-white/80 backdrop-blur-3xl rounded-[56px] border border-white/50 shadow-2xl flex justify-around items-center px-10 z-[950] group hover:w-[96%] transition-all">
                {navItems.map((item) => (
                    <motion.div key={item.id} whileTap={{ scale: 0.8 }} onClick={() => { setActiveTab(item.id); setSelectedProduct(null); }} className={`flex flex-col items-center gap-2 cursor-pointer relative ${activeTab === item.id ? 'text-[#0D7FF2]' : 'text-gray-300'}`}>
                        <item.icon className={`w-8 h-8 transition-all ${activeTab === item.id ? 'fill-blue-500/10 scale-110' : ''}`} />
                        <span className="text-[11px] font-black uppercase tracking-tighter">{item.label}</span>
                        {activeTab === item.id && <motion.div layoutId="nav_id" className="absolute -bottom-4 w-2 h-2 bg-[#0D7FF2] rounded-full shadow-lg shadow-blue-400" />}
                    </motion.div>
                ))}
            </div>
            <style>{`.no-scrollbar::-webkit-scrollbar { display: none; } .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; } * { -webkit-tap-highlight-color: transparent; outline: none; }`}</style>
        </div>
    );
};

export default PungiShopTrueFinal;
