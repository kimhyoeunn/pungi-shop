import React, { useState, useEffect, useRef } from 'react';
import { ShoppingCart, User, Heart, Home, ShoppingBag, ChevronRight, X, CreditCard, CheckCircle, Star, Settings, Bell, Package, ChevronLeft, MapPin, ShieldCheck, Share2, Info, ArrowUpRight, Sparkles, MessageCircle, Gift, CreditCard as PaymentIcon, Trash2, Bone, Dog, Candy } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// --- Paw Icon Component ---
const PawIcon = ({ className }) => (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path d="M12 12c.55 0 1-.45 1-1s-.45-1-1-1-1 .45-1 1 .45 1 1 1zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zM4.5 9.5c.83 0 1.5-.67 1.5-1.5S5.33 6.5 4.5 6.5s-1.5.67-1.5 1.5.67 1.5 1.5 1.5zm15 0c.83 0 1.5-.67 1.5-1.5S20.33 6.5 19.5 6.5s-1.5.67-1.5 1.5.67 1.5 1.5 1.5zM12 4c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z" />
    </svg>
);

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
                    initial={{ opacity: 0, scale: 0.8, y: 50 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.8, y: 50 }}
                    className="fixed bottom-32 left-1/2 -translate-x-1/2 z-[5000] bg-white border-2 border-pink-100 text-pink-500 px-8 py-4 rounded-[32px] shadow-xl font-black flex items-center gap-3"
                >
                    <div className="w-8 h-8 bg-pink-50 rounded-full flex items-center justify-center text-pink-500">
                        <Heart size={18} fill="currentColor" />
                    </div>
                    {message}
                </motion.div>
            )}
        </AnimatePresence>
    );
};

// --- Optimized Image Component (Direct & Fast) ---
const SmartImage = ({ src, alt, className }) => {
    const [isError, setIsError] = useState(false);

    return (
        <div className={`relative overflow-hidden bg-white flex items-center justify-center ${className}`}>
            {!isError ? (
                <img
                    src={src}
                    alt={alt}
                    className="w-full h-full object-contain p-2"
                    onError={() => setIsError(true)}
                />
            ) : (
                <div className="w-full h-full bg-gradient-to-br from-pink-50 to-orange-50 flex flex-col items-center justify-center p-6 text-center">
                    <Dog className="w-12 h-12 text-pink-200 mb-2" />
                </div>
            )}
        </div>
    );
};

const PungiShopCutePro = () => {
    const [activeTab, setActiveTab] = useState('home');
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [isPaymentSuccess, setIsPaymentSuccess] = useState(false);
    const [cartItems, setCartItems] = useState([]);
    const [likedItems, setLikedItems] = useState([]);
    const [toastMessage, setToastMessage] = useState("");
    const [isToastVisible, setIsToastVisible] = useState(false);

    const productRef = useRef(null);

    // --- Real Product Images (High Reliability) ---
    const products = [
        {
            id: 1,
            name: "로얄캐닌 미디움 어덜트 10kg",
            price: "89,000",
            tag: "Best Pick!",
            mainImg: "https://img.funnc.com/mobile/dogpre/product/45/44729_detailView_01956605.png",
            images: [
                "https://img.funnc.com/mobile/dogpre/product/45/44729_detailView_01956605.png",
                "https://img.funnc.com/mobile/dogpre/product/45/44729_detailView_26941865.png"
            ],
            desc: "중형견의 면역력을 증진시켜주는 완벽한 영양 밸런스! 기호성까지 최고예요.",
            story: [
                { title: "Point 01. 면역력 강화", content: "로얄캐닌만의 독자적인 항산화 복합체가 우리 아이의 건강을 지켜줍니다.", img: "https://img.funnc.com/mobile/dogpre/product/45/44729_detailView_01956605.png" }
            ]
        },
        {
            id: 2,
            name: "바스락바스락 닭다리 장난감",
            price: "12,000",
            tag: "Popular",
            mainImg: "https://img.funnc.com/mobile/dogpre/product/64/63065_detailView_22396131.png",
            images: [
                "https://img.funnc.com/mobile/dogpre/product/64/63065_detailView_22396131.png",
                "https://img.funnc.com/mobile/dogpre/product/64/63065_detailView_24116565.png"
            ],
            desc: "지루할 틈이 없는 바스락 소리! 우리 아이의 스트레스를 싹 날려줄 애착 장난감입니다.",
            story: [
                { title: "Point 01. 안심 소재 튼튼 장난감", content: "물고 뜯어도 안전한 소재로 만들어져 집사님도 안심!", img: "https://img.funnc.com/mobile/dogpre/product/64/63065_detailView_24116565.png" }
            ]
        },
        {
            id: 3,
            name: "럭셔리 핸드메이드 가죽 목줄",
            price: "45,000",
            tag: "Premium",
            mainImg: "https://img.funnc.com/mobile/dogpre/product/57/56616_detailView_15174406.png",
            images: [
                "https://img.funnc.com/mobile/dogpre/product/57/56616_detailView_15174406.png",
                "https://img.funnc.com/mobile/dogpre/product/57/56616_detailView_21350616.png"
            ],
            desc: "산책길 위의 주인공! 부드러운 가죽으로 착용감과 스타일을 동시에 잡았습니다.",
            story: [
                { title: "Point 01. 천연 가죽의 부드러움", content: "고급스러운 컬러감과 정교한 바느질로 우리 아이의 기품을 더해줍니다.", img: "https://img.funnc.com/mobile/dogpre/product/57/56616_detailView_21350616.png" }
            ]
        }
    ];

    const showToast = (msg) => {
        setToastMessage(msg);
        setIsToastVisible(true);
    };

    const toggleLike = (id) => {
        if (likedItems.includes(id)) {
            setLikedItems(likedItems.filter(i => i !== id));
            showToast("마음이 지워졌어요.. 😢");
        } else {
            setLikedItems([...likedItems, id]);
            showToast("풍이의 찜 목록에 쏙! ❤️");
        }
    };

    const handlePayment = () => {
        setTimeout(() => {
            setIsPaymentSuccess(true);
            setTimeout(() => {
                setIsPaymentSuccess(false);
                setActiveTab('home');
                setCartItems([]);
            }, 3500);
        }, 1500);
    };

    // --- Screens ---

    const HomeScreen = () => (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="pb-44 bg-[#FFFAF5]">
            <nav className="px-10 py-12 flex justify-between items-center sticky top-0 bg-[#FFFAF5]/90 backdrop-blur-3xl z-50">
                <div className="flex items-center gap-3">
                    <div className="w-14 h-14 bg-orange-400 rounded-[28px] flex items-center justify-center shadow-lg shadow-orange-100 animate-bounce-slow">
                        <PawIcon className="w-8 h-8 text-white" />
                    </div>
                    <h1 className="text-3xl font-black text-orange-500 tracking-tighter">풍이네 집</h1>
                </div>
                <div className="flex gap-4">
                    <div className="w-14 h-14 bg-white rounded-3xl flex items-center justify-center border-2 border-orange-50 relative cursor-pointer active:scale-90 transition-transform">
                        <Bell className="w-6 h-6 text-orange-300" />
                        <span className="absolute top-3 right-3 w-3 h-3 bg-pink-400 rounded-full border-2 border-white"></span>
                    </div>
                </div>
            </nav>

            <div className="px-6 mb-16">
                <motion.div
                    whileHover={{ scale: 0.98 }}
                    className="relative h-[650px] rounded-[80px] overflow-hidden shadow-2xl border-8 border-white group"
                >
                    {/* Main Banner Dog Image */}
                    <SmartImage src="https://images.unsplash.com/photo-1517849845537-4d257902454a?w=1200&q=80" alt="Super Happy Dog" className="absolute inset-0 w-full h-full" />
                    <div className="absolute inset-0 bg-gradient-to-t from-orange-400/90 via-transparent to-transparent flex flex-col justify-end p-14">
                        <motion.div initial={{ x: -30, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.3 }}>
                            <span className="bg-white/20 backdrop-blur-md text-white px-6 py-2 rounded-full font-black text-sm mb-6 inline-block uppercase tracking-widest">Today's Joy</span>
                            <h2 className="text-6xl font-black text-white mb-10 leading-[1.1] tracking-tighter">우리 강아지도<br /><span className="text-white underline decoration-8 decoration-yellow-300 underline-offset-8">행복해지는 순간</span></h2>
                            <button
                                onClick={() => setSelectedProduct(products[1])}
                                className="bg-yellow-400 text-orange-950 px-12 py-6 rounded-[36px] font-black text-2xl shadow-xl flex items-center gap-4 w-fit active:scale-95 transition-all hover:bg-yellow-300"
                            >
                                풍이와 같이 놀기 🦴
                            </button>
                        </motion.div>
                    </div>
                </motion.div>
            </div>

            <div className="px-10 mb-14 flex items-center justify-between">
                <h3 className="text-4xl font-black text-gray-800 tracking-tighter">사랑스러운 친구들 🐾</h3>
                <div className="w-14 h-14 rounded-full bg-orange-50 flex items-center justify-center text-orange-400 active:scale-90 transition-transform"><Star fill="currentColor" size={24} /></div>
            </div>

            <div className="px-6 grid grid-cols-1 gap-14">
                {products.map((item) => (
                    <motion.div key={item.id} whileTap={{ scale: 0.97 }} onClick={() => setSelectedProduct(item)} className="relative bg-white rounded-[70px] p-6 shadow-xl border-b-8 border-orange-50 overflow-hidden">
                        <div className="relative aspect-[16/10] rounded-[60px] overflow-hidden mb-8">
                            <div className="absolute top-8 left-8 bg-white/90 backdrop-blur-xl text-orange-500 text-[11px] font-black px-6 py-3 rounded-full z-10 shadow-lg border-2 border-orange-50">{item.tag}</div>
                            <button onClick={(e) => { e.stopPropagation(); toggleLike(item.id); }} className="absolute top-8 right-8 w-16 h-16 bg-white/90 backdrop-blur-xl rounded-full z-10 shadow-lg border-2 border-orange-50 flex items-center justify-center">
                                <Heart className={`w-8 h-8 ${likedItems.includes(item.id) ? 'text-pink-500 fill-pink-500' : 'text-gray-200'}`} />
                            </button>
                            <SmartImage src={item.mainImg} alt={item.name} className="w-full h-full" />
                        </div>
                        <div className="px-6 py-4 flex flex-col items-center text-center">
                            <h4 className="text-2xl font-black text-gray-800 mb-2 tracking-tighter line-clamp-1">{item.name}</h4>
                            <p className="text-orange-500 font-black text-3xl italic">₩{item.price}</p>
                        </div>
                    </motion.div>
                ))}
            </div>
        </motion.div>
    );

    const ProductDetail = ({ product }) => (
        <motion.div initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }} transition={{ type: 'spring', damping: 25 }} className="fixed inset-0 z-[1000] bg-[#FFFAF5] overflow-y-auto no-scrollbar pb-44">
            <div className="fixed top-8 left-0 right-0 px-8 flex justify-between items-center z-[1100] pointer-events-none">
                <button onClick={() => setSelectedProduct(null)} className="p-5 bg-white rounded-3xl shadow-xl border-4 border-orange-50 pointer-events-auto active:scale-90"><ChevronLeft className="w-8 h-8 text-orange-400" /></button>
                <div className="p-5 bg-white rounded-3xl shadow-xl border-4 border-orange-50 pointer-events-auto flex items-center gap-5">
                    <Heart
                        onClick={(e) => { e.stopPropagation(); toggleLike(product.id); }}
                        className={`w-8 h-8 cursor-pointer ${likedItems.includes(product.id) ? 'text-pink-500 fill-pink-500' : 'text-gray-200'}`}
                    />
                    <Share2
                        onClick={(e) => { e.stopPropagation(); showToast("친구들에게 행복 전파 중! 🎀"); }}
                        className="w-8 h-8 text-orange-300 cursor-pointer"
                    />
                </div>
            </div>

            <div className="relative h-[60vh] w-full flex overflow-x-auto snap-x snap-mandatory no-scrollbar border-b-[20px] border-white pt-24 bg-white">
                {product.images.map((img, idx) => (
                    <div key={idx} className="flex-shrink-0 w-full h-full snap-center"><SmartImage src={img} alt={`${product.name} 상세 ${idx}`} className="w-full h-full" /></div>
                ))}
            </div>

            <div className="relative -mt-12 bg-white rounded-t-[100px] p-16 min-h-screen shadow-2xl">
                <div className="w-20 h-2 bg-[#FFF4E6] rounded-full mx-auto mb-16" />
                <span className="text-pink-400 font-black text-sm mb-4 block bg-pink-50 w-fit px-6 py-2 rounded-full">Only at Pungi Shop</span>
                <h2 className="text-5xl font-black text-gray-800 mb-8 leading-[1.05] tracking-tighter">{product.name}</h2>
                <div className="flex items-center justify-between mb-24 bg-[#FFF9F2] p-10 rounded-[50px] border-2 border-orange-50">
                    <span className="text-5xl font-black text-orange-500 italic">₩{product.price}</span>
                    <div className="flex items-center gap-3 bg-white px-6 py-3 rounded-3xl shadow-sm text-sm font-black text-orange-300"><Sparkles size={18} /> 행복 보증 100%</div>
                </div>

                <div className="space-y-44 mb-60 text-center">
                    {product.story.map((item, idx) => (
                        <motion.section key={idx} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} className="space-y-14">
                            <h3 className="text-4xl font-black text-gray-800 leading-tight border-b-6 border-yellow-200 w-fit mx-auto pb-2">{item.title}</h3>
                            {item.img && <SmartImage src={item.img} alt={item.title} className="rounded-[80px] aspect-square shadow-2xl border-8 border-white" />}
                            <p className="text-gray-500 text-2xl font-bold px-4 leading-[1.8]">{item.content}</p>
                        </motion.section>
                    ))}
                </div>
                <div className="fixed bottom-12 left-0 right-0 px-10 z-[1200] max-w-md mx-auto">
                    <button
                        onClick={() => { setCartItems([...cartItems, { ...product, id: Date.now() }]); setSelectedProduct(null); setActiveTab('cart'); showToast("집사님 쇼핑백에 쏙! 👜"); }}
                        className="w-full h-26 bg-orange-400 text-white rounded-[44px] font-black text-3xl shadow-2xl flex items-center justify-center gap-5 active:scale-95 transition-all hover:bg-orange-500 shadow-orange-200"
                    >
                        장바구니 담기 🐾
                    </button>
                </div>
            </div>
        </motion.div>
    );

    const JjimScreen = () => {
        const likedProducts = products.filter(p => likedItems.includes(p.id));
        return (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-12 pb-48 bg-[#FFF9F2] min-h-screen">
                <h2 className="text-5xl font-black text-orange-500 mb-16 tracking-tighter italic text-center">나의 원픽! ❤️</h2>
                {likedProducts.length > 0 ? (
                    <div className="grid grid-cols-1 gap-12">
                        {likedProducts.map((item) => (
                            <motion.div
                                key={item.id}
                                initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }}
                                whileTap={{ scale: 0.98 }}
                                className="flex gap-8 items-center p-8 bg-white rounded-[60px] shadow-xl border-4 border-orange-50 transition-all cursor-pointer relative overflow-hidden"
                                onClick={() => setSelectedProduct(item)}
                            >
                                <SmartImage src={item.mainImg} alt={item.name} className="w-36 h-36 rounded-[44px] shadow-inner border-4 border-orange-50" />
                                <div className="flex-1 text-center">
                                    <h4 className="font-black text-gray-800 text-2xl mb-2 tracking-tighter">{item.name}</h4>
                                    <p className="text-orange-400 font-black text-xl">₩{item.price}</p>
                                </div>
                                <button
                                    onClick={(e) => { e.stopPropagation(); toggleLike(item.id); }}
                                    className="w-16 h-16 bg-pink-50 rounded-full flex items-center justify-center text-pink-400"
                                >
                                    <Trash2 size={24} />
                                </button>
                            </motion.div>
                        ))}
                    </div>
                ) : (
                    <div className="h-[65vh] flex flex-col items-center justify-center text-center p-12">
                        <div className="w-64 h-64 bg-white rounded-full flex items-center justify-center mb-14 shadow-2xl border-8 border-orange-50">
                            <Heart className="w-32 h-32 text-pink-100 fill-pink-100 animate-pulse" />
                        </div>
                        <h3 className="text-3xl font-black text-orange-200 mb-8 italic">"아직 찜꽁한 친구가 없어요.."</h3>
                        <button onClick={() => setActiveTab('home')} className="px-16 py-6 bg-orange-400 text-white rounded-full font-black text-2xl shadow-xl active:scale-95">예쁜 상품 보러가기 ✨</button>
                    </div>
                )}
            </motion.div>
        );
    };

    const UserScreen = () => (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-14 pb-48 bg-[#FFF9F2] min-h-screen text-center">
            <h2 className="text-5xl font-black text-orange-500 tracking-tighter italic mb-20">House Member</h2>
            <div className="bg-orange-400 rounded-[80px] p-16 mb-20 shadow-2xl shadow-orange-100 relative overflow-hidden text-white border-8 border-white">
                <div className="relative z-10 flex flex-col items-center gap-8">
                    <div className="w-36 h-36 rounded-full bg-white/30 backdrop-blur-sm border-6 border-white flex items-center justify-center shadow-xl mx-auto overflow-hidden">
                        <User className="w-20 h-20 text-white" />
                    </div>
                    <div>
                        <span className="text-orange-100 font-black text-xs bg-white/20 px-4 py-1 rounded-full mb-3 inline-block uppercase italic">Master Butler</span>
                        <h3 className="text-5xl font-black mb-2 tracking-tighter">대표 집사님 🐾</h3>
                        <p className="text-orange-100 font-bold text-lg">풍이 배를 문질러줄 시간이에요!</p>
                    </div>
                </div>
            </div>
            <div className="grid grid-cols-1 gap-12">
                {[
                    { label: "산책 같은 배송", value: "집 오는 중 🚕", icon: Package, color: "bg-blue-50 text-blue-400" },
                    { label: "간식 구매 포인트", value: "1,255,000", icon: Candy, color: "bg-pink-50 text-pink-400" },
                    { label: "나의 찜 컬렉션", value: likedItems.length + " 개", icon: Heart, color: "bg-orange-50 text-orange-400" }
                ].map((v, i) => (
                    <motion.div
                        key={i}
                        whileHover={{ y: -8 }}
                        onClick={() => i === 2 && setActiveTab('heart')}
                        className="bg-white p-12 rounded-[70px] shadow-xl border-4 border-orange-50 flex items-center gap-10 group transition-all cursor-pointer"
                    >
                        <div className={`w-24 h-24 rounded-[40px] flex items-center justify-center shadow-inner ${v.color}`}><v.icon className="w-10 h-10" /></div>
                        <div className="flex-1 text-left">
                            <p className="text-gray-300 font-black text-[12px] uppercase mb-1 tracking-widest">{v.label}</p>
                            <p className="text-3xl font-black text-gray-800 tracking-tighter">{v.value}</p>
                        </div>
                    </motion.div>
                ))}
            </div>
        </motion.div>
    );

    return (
        <div className="min-h-screen bg-[#FFFAF5] font-['Plus_Jakarta_Sans'] select-none overflow-x-hidden">
            <Toast message={toastMessage} isVisible={isToastVisible} onClose={() => setIsToastVisible(false)} />
            <AnimatePresence>{selectedProduct && <ProductDetail product={selectedProduct} />}</AnimatePresence>
            <div className="max-w-md mx-auto min-h-screen relative shadow-2xl bg-white lg:rounded-[60px] lg:my-10 lg:overflow-hidden border-x border-orange-50">
                {activeTab === 'home' && <HomeScreen />}
                {activeTab === 'cart' && <div className="p-12 pb-48 bg-[#FFF9F2] min-h-screen text-center"><h2 className="text-5xl font-black text-orange-500 mb-16 tracking-tighter italic">장바구니 👜</h2>{cartItems.length > 0 ? (<div className="space-y-12">{cartItems.map((item) => (<div key={item.id} className="flex gap-8 items-center p-10 bg-white rounded-[70px] shadow-xl border-4 border-orange-50 transition-all"><SmartImage src={item.mainImg} alt={item.name} className="w-36 h-36 rounded-[50px] shadow-inner border-4 border-orange-50" /><div className="flex-1 text-center"><h4 className="font-black text-gray-800 text-2xl mb-2 tracking-tighter">{item.name}</h4><p className="text-pink-500 font-black text-2xl">₩{item.price}</p></div><button onClick={() => setCartItems(cartItems.filter(i => i.id !== item.id))} className="w-16 h-16 bg-red-50 text-red-400 rounded-full flex items-center justify-center"><X size={28} /></button></div>))}<div className="mt-20 bg-white p-14 rounded-[80px] shadow-2xl border-8 border-[#FFF9F2]"><div className="flex justify-between items-end mb-12"><span className="text-gray-300 font-black text-sm">SUMMARY</span><span className="text-orange-500 font-black text-5xl tracking-tighter italic leading-none">₩{cartItems.reduce((acc, item) => acc + parseInt(item.price.replace(/,/g, '')), 0).toLocaleString()}</span></div><button onClick={handlePayment} className="w-full h-26 bg-orange-400 text-white rounded-[44px] font-black text-3xl shadow-xl shadow-orange-100 flex items-center justify-center gap-6 active:scale-95">결제하기 🍖</button></div></div>) : (<div className="h-[75vh] flex flex-col items-center justify-center text-center p-12"><div className="w-64 h-64 bg-white rounded-full flex items-center justify-center border-8 border-orange-50 shadow-2xl mb-12 animate-bounce-slow"><ShoppingBag className="w-32 h-32 text-orange-100" /></div><p className="font-black text-3xl tracking-tighter text-orange-200">배가 꼬르륵.. 맛난거 담아주세요 🦴</p></div>)}</div>}
                {activeTab === 'heart' && <JjimScreen />}
                {activeTab === 'user' && <UserScreen />}
            </div>

            <AnimatePresence>{isPaymentSuccess && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="fixed inset-0 z-[6000] bg-white flex items-center justify-center p-14 text-center">
                    <motion.div initial={{ scale: 0.5, rotate: -15 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: 'spring' }}>
                        <div className="w-64 h-64 bg-orange-50 rounded-[80px] flex items-center justify-center mx-auto mb-20 shadow-inner border-8 border-white">
                            <CheckCircle className="w-32 h-32 text-orange-400 animate-pulse" />
                        </div>
                        <h2 className="text-7xl font-black text-orange-500 mb-10 tracking-tighter italic font-serif">"Yummy!!"</h2>
                        <p className="text-gray-400 font-bold text-2xl italic mb-20 leading-relaxed max-w-sm mx-auto">집사님의 사랑이 배달되고 있어요!! 🦴🎁🚚</p>
                        <button onClick={() => setIsPaymentSuccess(false)} className="w-full h-26 bg-orange-400 shadow-2xl shadow-orange-100 text-white rounded-[44px] font-black text-3xl">다시 쇼핑 하러가기</button>
                    </motion.div>
                </motion.div>
            )}</AnimatePresence>

            <div className="fixed bottom-12 left-1/2 -translate-x-1/2 w-[94%] max-w-md h-32 bg-white/95 backdrop-blur-3xl rounded-[64px] border-4 border-orange-50 shadow-2xl flex justify-around items-center px-10 z-[950] shadow-orange-100/50">
                {[
                    { id: 'home', icon: Home, label: '풍이홈' },
                    { id: 'cart', icon: ShoppingBag, label: '쇼핑백' },
                    { id: 'heart', icon: Heart, label: '좋아요' },
                    { id: 'user', icon: User, label: '마이' }
                ].map((item) => (
                    <motion.div key={item.id} whileTap={{ scale: 0.7 }} onClick={() => { setActiveTab(item.id); setSelectedProduct(null); }} className={`flex flex-col items-center gap-2 cursor-pointer relative transition-all ${activeTab === item.id ? 'text-orange-500 scale-125 font-black' : 'text-orange-200'}`}>
                        <item.icon className={`w-9 h-9 ${activeTab === item.id ? 'fill-orange-400/20' : ''}`} />
                        {activeTab === item.id && <motion.div layoutId="nav_id" className="absolute -bottom-5 w-3 h-3 bg-orange-500 rounded-full shadow-lg shadow-orange-200" />}
                    </motion.div>
                ))}
            </div>
            <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        * { -webkit-tap-highlight-color: transparent; outline: none; }
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0) rotate(3deg); }
          50% { transform: translateY(-12px) rotate(-3deg); }
        }
        .animate-bounce-slow { animation: bounce-slow 3.5s infinite ease-in-out; }
        .animate-spin-slow { animation: spin 10s linear infinite; }
      `}</style>
        </div>
    );
};

export default PungiShopCutePro;
