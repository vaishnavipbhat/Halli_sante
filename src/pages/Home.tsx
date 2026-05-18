import React, { useState, useEffect } from 'react';
import { Search, SlidersHorizontal, PackageX, MessageCircle, X, CheckCircle2, MapPin, ChevronLeft, ChevronRight, Star, Sparkles } from 'lucide-react';
import { getProducts, sendMessage } from '../services/productService';
import { Product } from '../types';
import Header from '../components/Header';
import ProductCard from '../components/ProductCard';
import { useAuth } from '../hooks/useAuth';
import { motion, AnimatePresence } from 'motion/react';

const CATEGORIES = ["All", "Toys", "Textiles", "Home Decor", "Pottery", "Jewelry", "Food"];

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [messageSent, setMessageSent] = useState(false);
  const { user } = useAuth();

  const featuredProducts = products.filter(p => p.isFeatured);
  
  useEffect(() => {
    loadProducts();
  }, [selectedCategory]);

  useEffect(() => {
    if (selectedProduct) {
      setCurrentImageIndex(0);
    }
  }, [selectedProduct]);

  const loadProducts = async () => {
    setLoading(true);
    try {
      const data = await getProducts(selectedCategory === "All" ? undefined : selectedCategory);
      setProducts(data);
    } catch (error) {
      console.error("Error loading products:", error);
    } finally {
      setLoading(false);
    }
  };

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const productImages = selectedProduct ? [selectedProduct.imageUrl, ...(selectedProduct.images || [])] : [];

  const handleSendMessage = async () => {
    if (!user || !selectedProduct) return;
    try {
      await sendMessage(user.uid, selectedProduct.artisanId, selectedProduct.id, "I am interested in this product. Is it in stock?");
      setMessageSent(true);
      setTimeout(() => {
        setMessageSent(false);
        setSelectedProduct(null);
      }, 2000);
    } catch (error) {
      console.error("Error sending message:", error);
    }
  };

  return (
    <div className="min-h-screen bg-cream">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 py-8 flex flex-col md:flex-row gap-8">
        {/* Market Sections Sidebar */}
        <aside className="w-full md:w-64 flex flex-col gap-4">
          <h2 className="text-xs font-black uppercase tracking-[0.2em] text-burnt-orange mb-2 px-2">Market Sections</h2>
          <div className="flex md:flex-col gap-2 overflow-x-auto md:overflow-visible pb-4 md:pb-0 no-scrollbar">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`flex items-center gap-3 p-4 rounded-xl font-bold transition-all text-sm whitespace-nowrap min-w-fit ${
                  selectedCategory === cat 
                    ? 'bg-ochre text-white shadow-lg translate-x-2' 
                    : 'bg-white text-wood hover:bg-peach border border-border-light'
                }`}
              >
                <span className="text-lg">
                  {cat === "All" ? "🏢" : 
                   cat === "Toys" ? "🧸" : 
                   cat === "Pottery" ? "🏺" : 
                   cat === "Textiles" ? "🧶" :
                   cat === "Food" ? "🍯" : "✨"}
                </span>
                {cat}
              </button>
            ))}
          </div>

          <div className="hidden md:block mt-8 p-6 bg-burnt-orange rounded-[32px] text-white shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-20 h-20 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
            <p className="text-sm opacity-90 leading-relaxed mb-4 italic font-medium">
              "Bringing the heart of our villages to your digital doorstep."
            </p>
            <p className="text-sm font-black tracking-widest text-gold italic">#MakeInIndia</p>
          </div>
        </aside>

        {/* Main Content Area */}
        <div className="flex-1">
          {/* Search Header */}
          <div className="mb-8 relative max-w-2xl">
             <input 
              type="text" 
              placeholder="Search village crafts (e.g. Channapatna)..."
              className="w-full bg-peach border-2 border-ochre rounded-full py-4 px-8 focus:outline-none text-wood font-bold placeholder:text-wood/30 shadow-sm"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <div className="absolute right-6 top-1/2 -translate-y-1/2 text-ochre">
              <Search className="w-6 h-6 stroke-[3]" />
            </div>
          </div>

          {/* Featured Section */}
          {featuredProducts.length > 0 && selectedCategory === "All" && !searchQuery && (
            <div className="mb-12">
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-gold p-2 rounded-xl text-white shadow-lg">
                  <Star className="w-5 h-5 fill-current" />
                </div>
                <div>
                  <h3 className="text-2xl font-display font-black text-henna leading-none">Curated <span className="text-gold">Masterpieces</span></h3>
                  <p className="text-[10px] font-bold text-wood/40 uppercase tracking-widest mt-1">Exceptional heritage crafts selected by our artisans</p>
                </div>
              </div>
              
              <div className="flex gap-6 overflow-x-auto pb-6 no-scrollbar snap-x">
                {featuredProducts.map(product => (
                  <motion.div 
                    key={product.id}
                    whileHover={{ scale: 1.02 }}
                    onClick={() => setSelectedProduct(product)}
                    className="min-w-[280px] md:min-w-[400px] bg-white rounded-[40px] overflow-hidden border-4 border-gold/20 shadow-xl snap-start cursor-pointer group flex flex-col md:flex-row relative"
                  >
                    <div className="absolute top-4 right-4 z-10 bg-gold/90 backdrop-blur-sm text-white px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg flex items-center gap-1">
                      <Sparkles className="w-3 h-3" />
                      Featured
                    </div>
                    <div className="w-full md:w-48 h-48 md:h-full bg-peach overflow-hidden shrink-0">
                      <img 
                        src={product.imageUrl} 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="p-6 md:p-8 flex flex-col justify-center flex-1">
                      <p className="text-[10px] font-black text-ochre uppercase tracking-widest mb-1">{product.category}</p>
                      <h4 className="text-xl md:text-2xl font-display font-black text-henna mb-2 group-hover:text-gold transition-colors">{product.name}</h4>
                      <p className="text-xs text-wood/60 line-clamp-2 mb-4 font-medium italic">"{product.description}"</p>
                      <div className="flex items-center justify-between mt-auto">
                        <span className="text-2xl font-display font-black text-santhe-green">₹{product.price}</span>
                        <div className="flex items-center gap-2">
                          <div className="w-6 h-6 rounded-full bg-gold flex items-center justify-center text-white text-[10px] font-black uppercase">
                            {product.artisanName.charAt(0)}
                          </div>
                          <span className="text-[10px] font-black uppercase text-gold">{product.artisanName}</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {/* Grid Section */}
          {loading ? (
            <div className="flex flex-col items-center justify-center py-20 gap-4">
              <div className="w-12 h-12 border-4 border-ochre border-t-transparent rounded-full animate-spin"></div>
              <p className="font-display font-black text-ochre animate-pulse">Village Santhe is Loading...</p>
            </div>
          ) : filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProducts.map(product => (
                <ProductCard 
                  key={product.id} 
                  product={product} 
                  onClick={setSelectedProduct}
                />
              ))}
            </div>
          ) : (
            <div className="bg-white/50 rounded-[40px] border-4 border-dashed border-border-light flex flex-col items-center justify-center p-20 text-center">
              <span className="text-6xl opacity-30 mb-6 font-display">📦</span>
              <h3 className="text-2xl font-black text-wood mb-2">No more crafts here</h3>
              <p className="text-wood/50 max-w-sm font-medium">Check back tomorrow as more artisans join our digital santhe!</p>
            </div>
          )}
        </div>
      </main>

      {/* Product Detail Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProduct(null)}
              className="absolute inset-0 bg-henna/80 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="bg-white w-full max-w-4xl rounded-[40px] overflow-hidden shadow-2xl relative flex flex-col md:flex-row max-h-[90vh] border-8 border-gold"
            >
              <button 
                onClick={() => setSelectedProduct(null)}
                className="absolute top-6 right-6 z-10 bg-burnt-orange p-2 rounded-full text-white shadow-lg"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="md:w-1/2 bg-peach relative flex flex-col">
                <div className="flex-1 flex items-center justify-center overflow-hidden">
                  <motion.img 
                    key={currentImageIndex}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    src={productImages[currentImageIndex]} 
                    alt={selectedProduct.name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = `https://placehold.co/800x800/FFF8E7/8B4513?text=${encodeURIComponent(selectedProduct.name)}`;
                    }}
                  />
                </div>
                
                {productImages.length > 1 && (
                  <>
                    <button 
                      onClick={() => setCurrentImageIndex((prev) => (prev > 0 ? prev - 1 : productImages.length - 1))}
                      className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 backdrop-blur-sm p-2 rounded-full shadow-lg text-henna hover:bg-white transition-all"
                    >
                      <ChevronLeft className="w-6 h-6" />
                    </button>
                    <button 
                      onClick={() => setCurrentImageIndex((prev) => (prev < productImages.length - 1 ? prev + 1 : 0))}
                      className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 backdrop-blur-sm p-2 rounded-full shadow-lg text-henna hover:bg-white transition-all"
                    >
                      <ChevronRight className="w-6 h-6" />
                    </button>

                    <div className="flex justify-center gap-2 p-4 bg-white/20 backdrop-blur-sm">
                      {productImages.map((img, idx) => (
                        <button 
                          key={idx}
                          onClick={() => setCurrentImageIndex(idx)}
                          className={`w-12 h-12 rounded-lg overflow-hidden border-2 transition-all ${currentImageIndex === idx ? 'border-ochre scale-110 shadow-md' : 'border-white/50 opacity-60'}`}
                        >
                          <img src={img} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                        </button>
                      ))}
                    </div>
                  </>
                )}
              </div>

              <div className="p-8 md:p-12 md:w-1/2 overflow-y-auto">
                <div className="bg-ochre text-white px-4 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest inline-block mb-4 shadow-sm">
                  {selectedProduct.category}
                </div>
                <h2 className="text-4xl sm:text-5xl font-display font-black text-henna mb-2 leading-tight">
                  {selectedProduct.name}
                </h2>
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-10 h-10 rounded-full bg-burnt-orange flex items-center justify-center text-white font-black shadow-md">
                    {selectedProduct.artisanName.charAt(0)}
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-ochre uppercase tracking-widest">Master Artisan</p>
                    <p className="text-lg font-bold text-wood">{selectedProduct.artisanName}</p>
                    {selectedProduct.artisanLocation && (
                      <div className="flex items-center gap-1 text-wood/60 text-xs font-bold uppercase mt-0.5">
                        <MapPin className="w-3 h-3 text-burnt-orange" />
                        {selectedProduct.artisanLocation}
                      </div>
                    )}
                  </div>
                </div>

                <p className="text-wood/70 font-medium leading-relaxed mb-10 text-lg italic">
                  {selectedProduct.description || "A beautiful piece of traditional craftsmanship, made with heritage and skill."}
                </p>

                <div className="flex items-center justify-between mb-10 p-6 bg-peach rounded-3xl border-2 border-border-light">
                  <div>
                    <p className="text-[10px] font-black text-wood/40 uppercase tracking-widest mb-1">Exchange Price</p>
                    <p className="text-4xl font-display font-black text-santhe-green">₹{selectedProduct.price}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] font-black text-wood/40 uppercase tracking-widest mb-1">Status</p>
                    <div className="flex items-center gap-2 text-santhe-green font-black uppercase text-xs">
                      <div className="w-2 h-2 rounded-full bg-santhe-green animate-pulse" />
                      In Stock
                    </div>
                  </div>
                </div>

                {messageSent ? (
                  <div className="bg-santhe-green text-white p-6 rounded-2xl flex items-center justify-center gap-3 font-black text-lg santhe-button-shadow">
                    <CheckCircle2 className="w-6 h-6" />
                    Enquiry Sent!
                  </div>
                ) : (
                  <button 
                    onClick={handleSendMessage}
                    className="w-full bg-ochre text-white font-black py-5 rounded-2xl text-xl santhe-button-shadow-orange active:translate-y-1 active:shadow-none transition-all flex items-center justify-center gap-3"
                  >
                    <MessageCircle className="w-7 h-7" />
                    Connect with Artisan
                  </button>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <footer className="bg-henna text-white py-4 px-8 flex flex-col sm:flex-row justify-between items-center gap-4 border-t-4 border-gold mt-12">
        <p className="text-xs font-black uppercase tracking-widest">Digital Catalog for Indian Artisans © 2026</p>
        <div className="flex gap-6">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-santhe-green"></div>
            <span className="text-[10px] sm:text-xs font-black uppercase">Live Market</span>
          </div>
          <p className="text-[10px] sm:text-xs font-black uppercase tracking-tighter">Halli-Santhe Digital (Retail)</p>
        </div>
      </footer>
    </div>
  );
}
