import React, { useState, useEffect } from 'react';
import { Plus, Package, IndianRupee, Image as ImageIcon, CheckCircle, ArrowLeft, Trash2, Sparkles, MapPin, Database, Star } from 'lucide-react';
import { addProduct, getProducts, deleteProduct, updateProduct } from '../services/productService';
import { generateProductDescription } from '../services/geminiService';
import { useAuth } from '../hooks/useAuth';
import Header from '../components/Header';
import { motion, AnimatePresence } from 'motion/react';
import { Product } from '../types';
import { SEED_PRODUCTS } from '../data/mockProducts';

const CATEGORIES = ["Toys", "Textiles", "Home Decor", "Pottery", "Jewelry", "Food"];

export default function ArtisanDashboard() {
  const { profile } = useAuth();
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [additionalImages, setAdditionalImages] = useState('');
  const [location, setLocation] = useState('');
  const [isFeatured, setIsFeatured] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [myProducts, setMyProducts] = useState<Product[]>([]);
  const [view, setView] = useState<'list' | 'add'>('list');
  const [aiLoading, setAiLoading] = useState(false);
  const [seedLoading, setSeedLoading] = useState(false);
  const [seedProgress, setSeedProgress] = useState(0);

  const handleSeed = async () => {
    if (!profile) return;
    if (!window.confirm(`This will add ${SEED_PRODUCTS.length} curated handicraft products to the Santhe marketplace. Proceed?`)) return;
    
    setSeedLoading(true);
    let count = 0;
    try {
      for (const product of SEED_PRODUCTS) {
        // We add them as the current artisan for convenience
        await addProduct({
          ...product,
          artisanId: profile.uid,
          artisanName: profile.name,
          artisanLocation: product.artisanLocation || 'Traditional Village',
          isFeatured: Math.random() > 0.8, // Radomly feature some seed products
        });
        count++;
        setSeedProgress(Math.round((count / SEED_PRODUCTS.length) * 100));
      }
      alert(`Success! Added ${count} authentic products to the marketplace.`);
      loadMyProducts();
    } catch (err) {
      console.error(err);
      alert("Error seeding data. Check console for details.");
    } finally {
      setSeedLoading(false);
      setSeedProgress(0);
    }
  };

  const handleAiDescribe = async () => {
    if (!name || !category) {
      alert("Please enter product name and category first");
      return;
    }
    setAiLoading(true);
    try {
      const desc = await generateProductDescription(name, category);
      setDescription(desc);
    } catch (err) {
      console.error(err);
      alert("AI was unable to generate a description at this time.");
    } finally {
      setAiLoading(false);
    }
  };

  useEffect(() => {
    if (profile) loadMyProducts();
  }, [profile]);

  const loadMyProducts = async () => {
    const all = await getProducts();
    setMyProducts(all.filter(p => p.artisanId === profile?.uid));
  };

  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!profile) return;
    setLoading(true);
    try {
      const imagesArray = additionalImages.split(',')
        .map(url => url.trim())
        .filter(url => url !== '');
      
      await addProduct({
        name,
        price: Number(price),
        category,
        description,
        imageUrl: imageUrl || `https://placehold.co/400x400/F4F1DE/3D405B?text=${encodeURIComponent(name)}`,
        images: imagesArray.length > 0 ? imagesArray : undefined,
        artisanId: profile.uid,
        artisanName: profile.name,
        artisanLocation: location,
        isFeatured,
      });
      setSuccess(true);
      setTimeout(() => {
        setSuccess(false);
        setView('list');
        loadMyProducts();
        // Reset form
        setName('');
        setPrice('');
        setDescription('');
        setImageUrl('');
        setAdditionalImages('');
        setLocation('');
        setIsFeatured(false);
      }, 2000);
    } catch (error) {
      console.error("Error adding product:", error);
    } finally {
      setLoading(false);
    }
  };

  const toggleFeatured = async (product: Product) => {
    try {
      await updateProduct(product.id, { isFeatured: !product.isFeatured });
      loadMyProducts();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm("Are you sure you want to remove this product?")) {
      await deleteProduct(id);
      loadMyProducts();
    }
  };

  if (profile?.role !== 'artisan') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-cream p-6">
        <div className="bg-white p-12 rounded-[40px] text-center shadow-xl border-4 border-terracotta/10">
          <h2 className="text-3xl font-display font-black text-deep mb-4">Access Restricted</h2>
          <p className="text-deep/50 mb-8 max-w-sm mx-auto">This dashboard is only for registered artisans. Buyers can browse products on the home page.</p>
          <a href="/" className="bg-terracotta text-white px-8 py-3 rounded-full font-bold shadow-lg">Return to Market</a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
          <div>
            <h2 className="text-5xl font-display font-black text-henna leading-tight">
              Artisan <span className="text-ochre">Workbench</span>
            </h2>
            <p className="text-wood/60 font-bold uppercase tracking-widest text-xs mt-2">Manage your digital santhe storefront</p>
          </div>
          
          <button 
            onClick={() => setView(view === 'list' ? 'add' : 'list')}
            className={`flex items-center gap-3 px-10 py-5 rounded-3xl font-black text-sm uppercase tracking-widest transition-all ${
              view === 'list' 
                ? 'bg-ochre text-white santhe-button-shadow-orange hover:bg-burnt-orange' 
                : 'bg-henna text-white shadow-xl hover:bg-wood'
            }`}
          >
            {view === 'list' ? (
              <>
                <Plus className="w-6 h-6 stroke-[3]" />
                Add New Masterpiece
              </>
            ) : (
              <>
                <ArrowLeft className="w-6 h-6 stroke-[3]" />
                Back to My Catalog
              </>
            )}
          </button>
        </div>

        <AnimatePresence mode="wait">
          {view === 'add' ? (
            <motion.div 
              key="add-form"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-[40px] shadow-2xl p-8 md:p-12 border-8 border-gold max-w-4xl mx-auto"
            >
              {success ? (
                <div className="text-center py-20">
                  <div className="bg-santhe-green/10 text-santhe-green p-12 rounded-full w-fit mx-auto mb-8 animate-bounce">
                    <CheckCircle className="w-24 h-24" />
                  </div>
                  <h3 className="text-4xl font-display font-black text-henna mb-2">Product Live!</h3>
                  <p className="text-wood font-medium text-lg">Your magic is now visible to the world.</p>
                </div>
              ) : (
                <form onSubmit={handleAddProduct} className="grid md:grid-cols-2 gap-10">
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-[0.2em] text-henna pl-4">Craft Name</label>
                      <div className="relative">
                        <Package className="absolute left-5 top-1/2 -translate-y-1/2 text-ochre/30 w-5 h-5" />
                        <input 
                          type="text" 
                          placeholder="e.g. Channapatna Wooden Horse"
                          className="w-full pl-14 pr-4 py-5 bg-peach rounded-2xl border-2 border-border-light focus:border-ochre outline-none text-lg font-bold text-wood transition-all"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          required
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-[0.2em] text-henna pl-4">Price (₹)</label>
                        <div className="relative">
                          <IndianRupee className="absolute left-5 top-1/2 -translate-y-1/2 text-ochre/30 w-5 h-5" />
                          <input 
                            type="number" 
                            placeholder="0"
                            className="w-full pl-14 pr-4 py-5 bg-peach rounded-2xl border-2 border-border-light focus:border-ochre outline-none text-lg font-bold text-wood transition-all"
                            value={price}
                            onChange={(e) => setPrice(e.target.value)}
                            required
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-[0.2em] text-henna pl-4">Category</label>
                        <select 
                          className="w-full px-5 py-5 bg-peach rounded-2xl border-2 border-border-light focus:border-ochre outline-none text-lg font-bold text-wood appearance-none transition-all cursor-pointer"
                          value={category}
                          onChange={(e) => setCategory(e.target.value)}
                        >
                          {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                        </select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-[0.2em] text-henna pl-4">Photo URL (Show your craft)</label>
                      <div className="relative">
                        <ImageIcon className="absolute left-5 top-1/2 -translate-y-1/2 text-ochre/30 w-5 h-5" />
                        <input 
                          type="url" 
                          placeholder="Paste image link here"
                          className="w-full pl-14 pr-4 py-5 bg-peach rounded-2xl border-2 border-border-light focus:border-ochre outline-none text-lg font-bold text-wood transition-all"
                          value={imageUrl}
                          onChange={(e) => setImageUrl(e.target.value)}
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-[0.2em] text-henna pl-4">Additional Photos (Comma separated URLs)</label>
                      <div className="relative">
                        <ImageIcon className="absolute left-5 top-1/2 -translate-y-1/2 text-ochre/30 w-5 h-5" />
                        <input 
                          type="text" 
                          placeholder="Paste more links here..."
                          className="w-full pl-14 pr-4 py-5 bg-peach rounded-2xl border-2 border-border-light focus:border-ochre outline-none text-lg font-bold text-wood transition-all"
                          value={additionalImages}
                          onChange={(e) => setAdditionalImages(e.target.value)}
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-[0.2em] text-henna pl-4">Village / Artisan Location</label>
                      <div className="relative">
                        <MapPin className="absolute left-5 top-1/2 -translate-y-1/2 text-ochre/30 w-5 h-5" />
                        <input 
                          type="text" 
                          placeholder="e.g. Channapatna, Karnataka"
                          className="w-full pl-14 pr-4 py-5 bg-peach rounded-2xl border-2 border-border-light focus:border-ochre outline-none text-lg font-bold text-wood transition-all"
                          value={location}
                          onChange={(e) => setLocation(e.target.value)}
                          required
                        />
                      </div>
                    </div>

                    <div className="pt-2 px-2">
                      <label 
                        className={`flex items-center gap-4 p-5 rounded-3xl border-2 transition-all cursor-pointer ${isFeatured ? 'bg-ochre/5 border-ochre shadow-inner' : 'bg-peach border-border-light hover:border-ochre/50'}`}
                      >
                        <input 
                          type="checkbox" 
                          className="hidden"
                          checked={isFeatured}
                          onChange={(e) => setIsFeatured(e.target.checked)}
                        />
                        <div className={`w-8 h-8 rounded-xl flex items-center justify-center transition-all ${isFeatured ? 'bg-ochre text-white shadow-lg' : 'bg-white text-ochre/20 border-2 border-ochre/20'}`}>
                          <Star className={`w-5 h-5 ${isFeatured ? 'fill-current' : ''}`} />
                        </div>
                        <div>
                          <p className="text-sm font-black text-wood uppercase tracking-widest">Feature this Masterpiece</p>
                          <p className="text-[10px] text-wood/40 font-bold uppercase">Showcase this item on the marketplace home page</p>
                        </div>
                      </label>
                    </div>
                  </div>

                  <div className="flex flex-col h-full">
                    <div className="flex-1 space-y-2">
                      <div className="flex justify-between items-center pr-4">
                        <label className="text-[10px] font-black uppercase tracking-[0.2em] text-henna pl-4">Heritage & Story</label>
                        <button 
                          type="button"
                          onClick={handleAiDescribe}
                          disabled={aiLoading}
                          className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-ochre hover:text-burnt-orange disabled:opacity-50 transition-colors bg-white px-3 py-1 rounded-full border border-border-light shadow-sm"
                        >
                          {aiLoading ? <div className="w-3 h-3 border-2 border-ochre border-t-transparent rounded-full animate-spin" /> : <Sparkles className="w-3 h-3" />}
                          AI Assistant
                        </button>
                      </div>
                      <textarea 
                        placeholder="Tell the buyers about the history, materials, and the love poured into this piece..."
                        className="w-full px-8 py-8 bg-peach rounded-3xl border-2 border-border-light focus:border-ochre outline-none transition-all font-medium text-lg h-[280px] resize-none text-wood leading-relaxed"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        required
                      />
                    </div>
                    
                    <button 
                      type="submit"
                      disabled={loading}
                      className="mt-8 w-full bg-santhe-green hover:bg-[#1E8449] text-white font-black py-6 rounded-3xl text-xl santhe-button-shadow transition-all flex items-center justify-center gap-3 active:translate-y-1 active:shadow-none disabled:opacity-50"
                    >
                      {loading ? 'Publishing...' : 'Add to Santhe Catalog'}
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          ) : (
            <motion.div 
              key="list-view"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-6"
            >
              {myProducts.length === 0 ? (
                <div className="text-center py-32 bg-white rounded-[60px] border-8 border-dashed border-border-light shadow-xl">
                  <div className="text-7xl mb-6 opacity-20 rotate-12 inline-block">🏺</div>
                  <h3 className="text-3xl font-display font-black text-henna mb-4">Your workbench is empty</h3>
                  <p className="text-wood/50 max-w-sm mx-auto mb-10 font-bold">Bring your traditional crafts online and connect with urban buyers today.</p>
                  <button 
                    onClick={() => setView('add')}
                    className="bg-ochre text-white px-12 py-5 rounded-full font-black text-lg santhe-button-shadow-orange active:translate-y-1 active:shadow-none"
                  >
                    Add My First Creation
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {myProducts.map(product => (
                    <div key={product.id} className="bg-white p-8 rounded-[40px] shadow-lg flex gap-8 items-center border-2 border-border-light group santhe-card-shadow relative overflow-hidden">
                      <div className="w-32 h-32 rounded-3xl overflow-hidden bg-peach shrink-0 border-2 border-gold/20">
                        <img 
                          src={product.imageUrl} 
                          alt={product.name} 
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                          onError={(e) => {(e.target as HTMLImageElement).src = 'https://placehold.co/200x200?text=Craft';}}
                        />
                      </div>
                      <div className="flex-1">
                        <div className="bg-ochre/10 text-ochre px-3 py-0.5 rounded-lg text-[10px] font-black uppercase tracking-widest w-fit mb-2">
                          {product.category}
                        </div>
                        <h4 className="font-display font-black text-henna text-2xl mb-1">{product.name}</h4>
                        <p className="text-santhe-green font-display font-black text-xl">₹{product.price}</p>
                      </div>
                      <div className="flex gap-2">
                        <button 
                          onClick={() => toggleFeatured(product)}
                          className={`p-5 rounded-2xl transition-all shadow-[0_4px_0] active:translate-y-1 active:shadow-none ${
                            product.isFeatured 
                              ? 'bg-gold text-white shadow-[#B7950B] hover:bg-[#D4AC0D]' 
                              : 'bg-peach text-ochre/30 border-2 border-border-light shadow-none'
                          }`}
                        >
                          <Star className={`w-6 h-6 stroke-[3] ${product.isFeatured ? 'fill-current text-white' : ''}`} />
                        </button>
                        <button 
                          onClick={() => handleDelete(product.id)}
                          className="p-5 rounded-2xl bg-santhe-red text-white hover:bg-red-700 transition-all shadow-[0_4px_0_#943126] active:translate-y-1 active:shadow-none"
                        >
                          <Trash2 className="w-6 h-6 stroke-[3]" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-24 pt-12 border-t-4 border-border-light/30 flex flex-col items-center">
          <p className="text-[10px] font-black uppercase tracking-[0.3em] text-wood/30 mb-6">Marketplace Maintenance Tools</p>
          <button 
            onClick={handleSeed}
            disabled={seedLoading}
            className="flex items-center gap-3 px-8 py-4 bg-peach text-wood/40 hover:text-ochre hover:bg-white border-2 border-dashed border-border-light rounded-2xl transition-all font-bold text-xs uppercase tracking-widest disabled:opacity-50"
          >
            {seedLoading ? (
              <div className="flex items-center gap-4">
                <div className="w-4 h-4 border-2 border-ochre border-t-transparent rounded-full animate-spin" />
                Seeding Santhe... {seedProgress}%
              </div>
            ) : (
              <>
                <Database className="w-4 h-4" />
                Populate Marketplace (Add 120+ Products)
              </>
            )}
          </button>
          <p className="mt-4 text-[10px] text-wood/20 font-medium">This is a one-time utility to help visualize the marketplace scale.</p>
        </div>
      </main>
    </div>
  );
}
