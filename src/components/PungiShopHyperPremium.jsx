import React, { useState } from 'react';
import { ShoppingCart, User, Heart, Home, ShoppingBag, ChevronRight, X, CreditCard, CheckCircle, Star, Settings, Bell, Package, ChevronLeft, MapPin, ShieldCheck, Share2, Info, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const PungiShopHyperPremium = () => {
    const [activeTab, setActiveTab] = useState('home');
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [isPaymentProcessing, setIsPaymentProcessing] = useState(false);
    const [isPaymentSuccess, setIsPaymentSuccess] = useState(false);
    const [cartItems, setCartItems] = useState([
        {
            id: 1,
            name: "풍이네 오가닉 베리 프리미엄 사료",
            price: 89000,
            img: "https://images.unsplash.com/photo-1589924691995-400dc9ecc119?auto=format&fit=crop&q=80&w=600"
        }
    ]);

    const products = [
        {
            id: 1,
            name: "풍이네 오가닉 로열 수제 사료",
            price: "89,000",
            tag: "BEST",
            img: "https://images.unsplash.com/photo-1589924691995-400dc9ecc119?auto=format&fit=crop&q=80&w=800",
            images: [
                "https://images.unsplash.com/photo-1589924691995-400dc9ecc119?auto=format&fit=crop&q=80&w=800",
                "https://images.unsplash.com/photo-1531315630201-bb152f6372c2?auto=format&fit=crop&q=80&w=800",
                "https://images.unsplash.com/photo-1601758124277-f00d6d0ca0dc?auto=format&fit=crop&q=80&w=800"
            ],
            desc: "자연에서 온 순수함 그대로. 풍이네가 엄선한 유기농 재료로 만든 로열 수제 사료입니다.",
            story: [
                { title: "Point 01. 100% 홀리스틱 유기농", content: "부산물이 섞이지 않은 휴먼 그레이드 원재료만을 사용합니다. 신선한 육류와 슈퍼푸드로 영양의 격을 높였습니다.", img: "https://images.unsplash.com/photo-1531315630201-bb152f6372c2?auto=format&fit=crop&q=80&w=800" },
                { title: "Point 02. 장 건강을 위한 유산균 코팅", content: "특수 공법으로 코팅된 유산균이 반려견의 소화와 흡수를 돕습니다. 매일매일 건강한 활력을 선물하세요.", img: "https://images.unsplash.com/photo-1601758124277-f00d6d0ca0dc?auto=format&fit=crop&q=80&w=800" },
                { title: "Point 03. 까다로운 기호성 테스트 통과", content: "수천 마리의 반려견들과 함께한 테스트에서 99% 만족도를 기록했습니다. 입맛이 까다로운 아이들도 풍이네는 다릅니다." }
            ]
        },
        {
            id: 2,
            name: "프리미엄 벨벳 클라우드 베드",
            price: "245,000",
            tag: "LUXURY",
            img: "https://images.unsplash.com/photo-1541599540903-21b1576d8683?auto=format&fit=crop&q=80&w=800",
            images: [
                "https://images.unsplash.com/photo-1541599540903-21b1576d8683?auto=format&fit=crop&q=80&w=800",
                "https://images.unsplash.com/photo-1631333100208-c7dbff9b8691?auto=format&fit=crop&q=80&w=800",
                "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&q=80&w=800"
            ],
            desc: "구름 위를 걷는 듯한 포근함. 이탈리아산 벨벳 소재와 최고급 메모리폼의 완벽한 조화.",
            story: [
                { title: "Point 01. 안락함의 정점, 메모리폼", content: "반려견의 체형을 기억하여 체압을 분산시킵니다. 관절이 약한 노령견에게도 최고의 선택입니다.", img: "https://images.unsplash.com/photo-1631333100208-c7dbff9b8691?auto=format&fit=crop&q=80&w=800" },
                { title: "Point 02. 이탈리아 프리미엄 벨벳", content: "오염에 강하면서도 부드러움의 극치를 달리는 특수 벨벳 원단입니다. 세련된 인테리어 오브제가 됩니다.", img: "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&q=80&w=800" },
                { title: "Point 03. 완벽한 분리 세탁 가능", content: "커버링 시스템으로 오염 시 간편하게 분리하여 세탁할 수 있습니다. 언제나 청결한 휴식을 유지하세요." }
            ]
        },
        {
            id: 3,
            name: "핸드메이드 헤리티지 가죽 목줄",
            price: "125,000",
            tag: "NEW",
            img: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80&w=800",
            images: [
                "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80&w=800",
                "https://images.unsplash.com/photo-1544567471-5f65349e5d7a?auto=format&fit=crop&q=80&w=800",
                "https://images.unsplash.com/photo-1623944889288-cd147dbb517c?auto=format&fit=crop&q=80&w=800"
            ],
            desc: "클래식한 멋과 내구성의 상징. 장인이 한 땀 한 땀 정성을 들여 만든 가죽 목줄입니다.",
            story: [
                { title: "Point 01. 최고급 풀그레인 레더", content: "시간이 흐를수록 멋이 깊어지는 베지터블 태닝 천연 가죽만을 사용합니다. 자연스러운 에이징을 즐겨보세요.", img: "https://images.unsplash.com/photo-1544567471-5f65349e5d7a?auto=format&fit=crop&q=80&w=800" },
                { title: "Point 02. 장인의 핸드스티치링", content: "기계 작업으로는 낼 수 없는 견고함과 정교함을 선사합니다. 반려견의 하이엔드 라이프스타일을 완성하세요.", img: "https://images.unsplash.com/photo-1623944889288-cd147dbb517c?auto=format&fit=crop&q=80&w=800" },
                { title: "Point 03. 세이버 하드웨어 적용", content: "항공기 소재의 경량화 합금을 사용하여 무게 부담은 줄이고 안정성은 최고 수준으로 끌어올렸습니다." }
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
        { id: 'user', icon: User, label: '마이페이지' }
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
                <div className="flex gap-4">
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm border border-gray-100">
                        <Bell className="w-6 h-6 text-gray-400" />
                    </div>
                </div>
            </nav>

            {/* Main Banner */}
            <div className="px-6 mb-16">
                <motion.div
                    whileHover={{ scale: 0.98 }}
                    className="relative h-[600px] rounded-[64px] overflow-hidden shadow-2xl group"
                >
                    <img src="https://images.unsplash.com/photo-1541599540903-21b1576d8683?auto=format&fit=crop&q=80&w=1200" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-black/30 bg-gradient-to-t from-black/70 to-transparent flex flex-col justify-end p-14">
                        <motion.span initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="text-white/60 font-black tracking-[0.4em] mb-4 text-xs">PUNGI EXCLUSIVE</motion.span>
                        <h2 className="text-5xl font-black text-white mb-8 leading-[1.15]">반려견을 위한<br />위대한 선물, <span className="text-blue-400">풍이샵</span></h2>
                        <button className="bg-white text-gray-900 px-12 py-5 rounded-full font-black text-xl shadow-2xl hover:bg-blue-50 w-fit transition-all flex items-center gap-3">
                            지금 알아보기 <ArrowUpRight className="w-6 h-6" />
                        </button>
                    </div>
                </motion.div>
            </div>

            {/* Recommended Items */}
            <section>
                <div className="px-10 flex justify-between items-end mb-12">
                    <div>
                        <h3 className="text-3xl font-black text-gray-900 mb-2">프리미엄 정량 추천</h3>
                        <p className="text-gray-400 font-bold text-sm tracking-tight">엄선된 하이엔드 아이템들을 만나보세요</p>
                    </div>
                    <button className="text-gray-400 text-sm font-black flex items-center gap-1">모두보기 <ChevronRight className="w-4 h-4" /></button>
                </div>

                <div className="px-6 grid grid-cols-1 gap-14">
                    {products.map((item) => (
                        <motion.div
                            key={item.id}
                            whileTap={{ scale: 0.96 }}
                            onClick={() => setSelectedProduct(item)}
                            className="group cursor-pointer"
                        >
                            <div className="relative aspect-[4/5] rounded-[70px] overflow-hidden shadow-xl mb-8 bg-white border border-gray-50 flex items-center justify-center p-4">
                                <div className="absolute top-10 left-10 bg-white/80 backdrop-blur-md text-gray-900 text-[10px] font-black px-4 py-2 rounded-full z-10 shadow-xl border border-white/50">{item.tag}</div>
                                <div className="w-full h-full rounded-[60px] overflow-hidden">
                                    <img src={item.img} alt={item.name} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
                                </div>
                            </div>
                            <div className="px-8 mb-4">
                                <h4 className="text-3xl font-black text-gray-800 mb-3 tracking-tighter leading-tight">{item.name}</h4>
                                <div className="flex items-center justify-between">
                                    <p className="text-[#0D7FF2] font-black text-3xl italic">₩{item.price}</p>
                                    <div className="w-14 h-14 rounded-full bg-blue-50 flex items-center justify-center text-[#0D7FF2]">
                                        <ArrowUpRight className="w-6 h-6" />
                                    </div>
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
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 200 }}
            className="fixed inset-0 z-[1000] bg-white overflow-y-auto overflow-x-hidden no-scrollbar pb-40"
        >
            {/* Detail Header Buttons */}
            <div className="fixed top-8 left-0 right-0 px-8 flex justify-between items-center z-[1100] pointer-events-none">
                <button onClick={() => setSelectedProduct(null)} className="p-5 bg-white/90 backdrop-blur-xl rounded-[24px] shadow-2xl border border-gray-100 pointer-events-auto active:scale-90 transition-transform">
                    <ChevronLeft className="w-6 h-6 text-gray-900" />
                </button>
                <button className="p-5 bg-white/90 backdrop-blur-xl rounded-[24px] shadow-2xl border border-gray-100 pointer-events-auto active:scale-90 transition-transform">
                    <Share2 className="w-6 h-6 text-gray-400" />
                </button>
            </div>

            {/* Image Gallery (Horizontal Drag) */}
            <div className="relative h-[70vh] w-full bg-gray-50">
                <div className="flex overflow-x-auto snap-x snap-mandatory h-full no-scrollbar">
                    {product.images.map((img, idx) => (
                        <div key={idx} className="flex-shrink-0 w-full h-full snap-center">
                            <img src={img} className="w-full h-full object-cover" />
                        </div>
                    ))}
                </div>
                <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex gap-2">
                    {product.images.map((_, i) => (
                        <div key={i} className={`w-2 h-2 rounded-full ${i === 0 ? 'bg-white w-6 shadow-lg' : 'bg-white/40'}`} />
                    ))}
                </div>
            </div>

            {/* Product Information Overlay */}
            <div className="relative -mt-20 bg-white rounded-t-[70px] p-12 min-h-screen">
                <div className="w-12 h-1.5 bg-gray-100 rounded-full mx-auto mb-10" />

                <div className="flex items-center gap-2 mb-4">
                    <span className="text-blue-500 font-black text-xs tracking-widest uppercase">Luxury Heritage</span>
                    <div className="flex gap-0.5 text-[#FFC439]">
                        {[1, 2, 3, 4, 5].map(i => <Star key={i} className="w-3 h-3 fill-current" />)}
                    </div>
                </div>

                <h2 className="text-5xl font-black text-gray-900 mb-8 leading-[1.15] tracking-tighter">{product.name}</h2>
                <div className="flex items-end justify-between mb-16 pb-12 border-b border-gray-50">
                    <div>
                        <p className="text-gray-400 font-bold text-sm mb-1 line-through opacity-50">₩{parseInt(product.price.replace(/,/g, '')) * 1.2}</p>
                        <span className="text-4xl font-black text-gray-900 italic">₩{product.price}</span>
                    </div>
                    <div className="bg-gray-50 px-6 py-3 rounded-full font-black text-blue-500 text-sm">신규가입 10% 혜택</div>
                </div>

                {/* Storytelling Sections */}
                <div className="space-y-32 mb-40">
                    {/* Section 0: Main Desc */}
                    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                        <h4 className="text-2xl font-black text-gray-900 mb-6">About this item</h4>
                        <p className="text-gray-500 text-xl font-medium leading-relaxed mb-10">{product.desc}</p>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="bg-blue-50 p-6 rounded-[32px] flex flex-col gap-2">
                                <ShieldCheck className="text-blue-500 w-6 h-6" />
                                <span className="text-gray-900 font-black text-sm">브랜드 정품</span>
                            </div>
                            <div className="bg-gray-50 p-6 rounded-[32px] flex flex-col gap-2">
                                <Package className="text-gray-400 w-6 h-6" />
                                <span className="text-gray-900 font-black text-sm">무료 특급 배송</span>
                            </div>
                        </div>
                    </motion.div>

                    {/* Story Points */}
                    {product.story.map((item, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            className="space-y-8"
                        >
                            <h3 className="text-3xl font-black text-gray-900 leading-tight tracking-tight pr-10">{item.title}</h3>
                            {item.img && (
                                <div className="rounded-[50px] overflow-hidden shadow-2xl aspect-[4/5] bg-gray-100">
                                    <img src={item.img} className="w-full h-full object-cover" />
                                </div>
                            )}
                            <p className="text-gray-500 text-xl font-medium leading-[1.7]">{item.content}</p>
                        </motion.div>
                    ))}

                    {/* Specification Section */}
                    <div className="pt-10 space-y-8">
                        <h4 className="text-2xl font-black text-gray-900 flex items-center gap-2">
                            <Info className="w-6 h-6" /> 상품 상세 제원
                        </h4>
                        <div className="divide-y divide-gray-100 border-y border-gray-100">
                            {[
                                { k: "소재", v: "천연 베지터블 레더, 항공 합금" },
                                { k: "사이즈", v: "S / M / L / XL" },
                                { k: "색상", v: "오션 블루, 클래식 탄" },
                                { k: "제조국", v: "대한민국 (풍이샵 핸드메이드)" }
                            ].map((v, i) => (
                                <div key={i} className="py-6 flex justify-between px-2">
                                    <span className="text-gray-400 font-black text-sm">{v.k}</span>
                                    <span className="text-gray-900 font-bold">{v.v}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Floating Action Bar */}
                <div className="fixed bottom-10 left-0 right-0 px-8 z-[1100]">
                    <div className="max-w-md mx-auto flex gap-4">
                        <button className="w-20 h-20 bg-white rounded-[32px] shadow-2xl border border-gray-100 flex items-center justify-center text-gray-300 hover:text-red-500 active:scale-95 transition-all">
                            <Heart className="w-7 h-7" />
                        </button>
                        <button
                            onClick={() => {
                                setCartItems([...cartItems, { ...product, id: Date.now() }]);
                                setSelectedProduct(null);
                                setActiveTab('cart');
                            }}
                            className="flex-1 bg-gray-900 text-white rounded-[32px] font-black text-xl shadow-2xl active:scale-[0.98] transition-all"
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
            <h2 className="text-4xl font-black text-gray-900 mb-14 tracking-tighter">쇼핑백</h2>
            {cartItems.length > 0 ? (
                <div className="space-y-8">
                    {cartItems.map((item) => (
                        <div key={item.id} className="flex gap-6 items-center p-6 bg-white rounded-[44px] shadow-sm border border-gray-50 group">
                            <div className="w-28 h-28 bg-gray-50 rounded-[32px] overflow-hidden shadow-inner">
                                <img src={item.img} alt={item.name} className="w-full h-full object-cover" />
                            </div>
                            <div className="flex-1">
                                <h4 className="font-black text-gray-800 text-lg mb-1 leading-tight">{item.name}</h4>
                                <p className="text-blue-500 font-black italic">₩{item.price.toLocaleString()}</p>
                            </div>
                            <button
                                onClick={() => setCartItems(cartItems.filter(i => i.id !== item.id))}
                                className="p-4 text-gray-200 hover:text-red-500"
                            >
                                <X />
                            </button>
                        </div>
                    ))}
                    <div className="mt-20 bg-white rounded-[60px] p-10 shadow-2xl border border-gray-50">
                        <div className="flex justify-between items-center text-3xl font-black mb-12">
                            <span className="text-gray-400 text-sm">최종 결제 금액</span>
                            <span className="text-gray-900 italic">₩{cartItems.reduce((acc, item) => acc + item.price, 0).toLocaleString()}</span>
                        </div>
                        <motion.button
                            whileTap={{ scale: 0.95 }}
                            onClick={handlePayment}
                            disabled={isPaymentProcessing}
                            className={`w-full py-7 rounded-[36px] font-black text-2xl flex items-center justify-center gap-4 shadow-2xl transition-all ${isPaymentProcessing ? 'bg-gray-100 text-gray-400' : 'bg-[#FFC439] text-[#003087]'
                                }`}
                        >
                            {isPaymentProcessing ? 'Security Connection...' : <>Pay with <span className="italic font-black text-3xl tracking-tighter">PayPal</span></>}
                        </motion.button>
                    </div>
                </div>
            ) : (
                <div className="h-[60vh] flex flex-col items-center justify-center text-gray-200">
                    <ShoppingBag className="w-36 h-36 mb-8 opacity-10" />
                    <p className="font-black text-2xl">쇼핑백이 비어 있습니다.</p>
                    <button onClick={() => setActiveTab('home')} className="mt-8 text-blue-500 font-extrabold text-lg flex items-center gap-2">쇼핑하러 가기 <ChevronRight /></button>
                </div>
            )}
        </motion.div>
    );

    const UserScreen = () => (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-10 pb-40">
            <div className="flex justify-between items-center mb-14">
                <h2 className="text-4xl font-black text-gray-900">MY 풍이</h2>
                <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-lg border border-gray-50">
                    <Settings className="w-6 h-6 text-gray-400" />
                </div>
            </div>
            <div className="bg-gray-900 rounded-[64px] p-12 mb-16 shadow-2xl relative overflow-hidden">
                <div className="relative z-10 flex flex-col gap-6">
                    <div className="w-24 h-24 rounded-full border-4 border-white/20 bg-white/10 flex items-center justify-center shadow-xl">
                        <User className="w-12 h-12 text-white" />
                    </div>
                    <div>
                        <h3 className="text-4xl font-black text-white mb-2">대표님 👑</h3>
                        <span className="bg-blue-500 text-white text-[10px] font-black px-4 py-1.5 rounded-full tracking-tighter italic uppercase">Master Ocean Tier</span>
                    </div>
                </div>
                <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/20 rounded-full -mr-20 -mt-20 blur-3xl" />
            </div>
            <div className="grid grid-cols-2 gap-8">
                {[
                    { label: "주문 현황", count: 2, icon: Package },
                    { label: "찜한 상품", count: 12, icon: Heart },
                    { label: "포인트", count: "5,500", icon: ShoppingBag },
                    { label: "쿠폰함", count: 3, icon: Star }
                ].map((v, i) => (
                    <div key={i} className="bg-white p-10 rounded-[48px] shadow-sm border border-gray-50 flex flex-col items-center gap-3">
                        <v.icon className={`w-8 h-8 ${i === 0 ? 'text-blue-500' : 'text-gray-300'}`} />
                        <p className="text-gray-400 font-black text-[10px] uppercase tracking-widest">{v.label}</p>
                        <p className="text-3xl font-black text-gray-800 italic">{v.count}</p>
                    </div>
                ))}
            </div>
        </motion.div>
    );

    return (
        <div className="min-h-screen bg-[#F8FAFC] font-['Plus_Jakarta_Sans'] selection:bg-blue-100">

            {/* Detail View Layer */}
            <AnimatePresence>
                {selectedProduct && <ProductDetail product={selectedProduct} />}
            </AnimatePresence>

            {/* Main Pages */}
            <div className="max-w-md mx-auto min-h-screen relative no-scrollbar">
                {activeTab === 'home' && <HomeScreen />}
                {activeTab === 'cart' && <CartScreen />}
                {activeTab === 'heart' && (
                    <div className="h-[80vh] flex flex-col items-center justify-center text-gray-200 p-8">
                        <Heart className="w-32 h-32 mb-10 opacity-10 text-blue-500" />
                        <h3 className="text-3xl font-black text-gray-300">내 관심 상품</h3>
                        <p className="mt-4 font-bold text-center">특별한 취향을 담은<br />아이템들을 보관하세요.</p>
                    </div>
                )}
                {activeTab === 'user' && <UserScreen />}
            </div>

            {/* Payment Success Overlay */}
            <AnimatePresence>
                {isPaymentSuccess && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="fixed inset-0 z-[5000] bg-white flex items-center justify-center p-12 text-center pointer-events-auto">
                        <motion.div initial={{ scale: 0.6 }} animate={{ scale: 1 }} transition={{ type: 'spring' }}>
                            <div className="w-36 h-36 bg-green-50 rounded-[48px] flex items-center justify-center mx-auto mb-12 shadow-inner">
                                <CheckCircle className="w-20 h-20 text-green-500" />
                            </div>
                            <h2 className="text-6xl font-black text-gray-900 mb-8 tracking-tighter">Order Success</h2>
                            <p className="text-gray-500 font-bold text-2xl leading-relaxed italic mb-16">대표님의 안목,<br />그 가치에 걸맞는 배송을 시작합니다. 🐾✨</p>
                            <button onClick={() => setIsPaymentSuccess(false)} className="w-full bg-gray-900 text-white py-7 rounded-[32px] font-black text-2xl shadow-2xl">홈으로 돌아가기</button>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Hyper-Premium Bottom Navigation */}
            <div className="fixed bottom-12 left-1/2 -translate-x-1/2 w-[94%] max-w-md h-24 bg-white/70 backdrop-blur-3xl rounded-[48px] border border-white/50 shadow-2xl flex justify-around items-center px-8 z-[900]">
                {navItems.map((item) => (
                    <motion.div
                        key={item.id}
                        whileTap={{ scale: 0.8 }}
                        onClick={() => { setActiveTab(item.id); setSelectedProduct(null); }}
                        className={`flex flex-col items-center gap-1.5 cursor-pointer relative ${activeTab === item.id ? 'text-[#0D7FF2]' : 'text-gray-300'}`}
                    >
                        <item.icon className="w-7 h-7" />
                        <span className="text-[11px] font-black">{item.label}</span>
                        {activeTab === item.id && (
                            <motion.div layoutId="nav_dot" className="absolute -bottom-3 w-2 h-2 bg-[#0D7FF2] rounded-full shadow-lg shadow-blue-300" />
                        )}
                    </motion.div>
                ))}
            </div>

            <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        * { -webkit-tap-highlight-color: transparent; outline: none; }
      `}</style>
        </div>
    );
};

export default PungiShopHyperPremium;
