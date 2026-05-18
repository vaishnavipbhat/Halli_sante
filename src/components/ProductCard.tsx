import React from 'react';
import { ExternalLink, Tag, Star } from 'lucide-react';
import { Product } from '../types';
import { motion } from 'motion/react';

interface ProductCardProps {
  product: Product;
  onClick: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onClick }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -8 }}
      className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all border-2 border-border-light group cursor-pointer flex flex-col santhe-card-shadow"
      onClick={() => onClick(product)}
    >
      <div className="relative aspect-square overflow-hidden bg-peach flex items-center justify-center">
        <img 
          src={product.imageUrl} 
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          referrerPolicy="no-referrer"
          onError={(e) => {
            (e.target as HTMLImageElement).src = `https://placehold.co/400x400/FFF8E7/8B4513?text=${encodeURIComponent(product.name)}`;
          }}
        />
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          <span className="bg-ochre text-white px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest shadow-md">
            {product.category}
          </span>
          {product.isFeatured && (
            <span className="bg-gold text-white px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest shadow-md flex items-center gap-1">
              <Star className="w-3 h-3 fill-current" />
              Featured
            </span>
          )}
        </div>
      </div>
      
      <div className="p-5 flex-1 flex flex-col">
        <div className="flex justify-between items-start mb-1">
          <h3 className="font-display font-black text-wood group-hover:text-ochre transition-colors text-lg leading-tight">
            {product.name}
          </h3>
          <span className="text-santhe-green font-black text-lg">
            ₹{product.price}
          </span>
        </div>
        
        <p className="text-xs text-wood/50 mb-4 line-clamp-2 font-medium">
          {product.description || "Handcrafted with traditional techniques in rural India."}
        </p>

        <div className="mt-auto flex items-center gap-2 mb-4">
          <div className="w-6 h-6 rounded-full bg-burnt-orange flex items-center justify-center text-white text-[10px] font-bold shadow-sm">
            {product.artisanName.charAt(0)}
          </div>
          <span className="text-[10px] font-black uppercase tracking-tighter text-wood/70">{product.artisanName}</span>
        </div>
        
        <button className="w-full bg-yellow-bright text-henna font-black py-3 rounded-xl transition-all flex items-center justify-center gap-2 text-xs uppercase tracking-widest shadow-[0_4px_0_#D4AC0D] active:translate-y-1 active:shadow-none hover:bg-gold">
          View Details
          <ExternalLink className="w-4 h-4" />
        </button>
      </div>
    </motion.div>
  );
};

export default ProductCard;
