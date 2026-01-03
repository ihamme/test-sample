
import React, { useState } from 'react';
import { Product, ProductVariant, CartItem } from '../types';
import { LineChart, Line, ResponsiveContainer, YAxis } from 'recharts';
import { Plus, ShieldCheck, Microscope, ChevronDown, ChevronUp } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onAddToCart: (item: CartItem) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  const [selectedVariantId, setSelectedVariantId] = useState(product.variants[0].id);
  const [isExpanded, setIsExpanded] = useState(false);

  const selectedVariant = product.variants.find(v => v.id === selectedVariantId) || product.variants[0];
  const chartData = product.hplcChart?.map((val, idx) => ({ name: idx, value: val })) || [];

  const handleAddToCart = () => {
    onAddToCart({
      id: `${product.id}-${selectedVariant.id}`,
      name: `${product.baseName} ${selectedVariant.name}`,
      chemicalName: product.chemicalName,
      purity: product.purity,
      size: selectedVariant.size,
      price: selectedVariant.price,
      image: product.image,
      quantity: 1
    });
  };

  return (
    <div className="glass rounded-sm overflow-hidden group hover:border-[#39FF14]/50 transition-all duration-500 bg-black/40 flex flex-col">
      <div className="relative h-64 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent z-10 opacity-60"></div>
        <img 
          src={product.image} 
          alt={product.baseName}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-70 group-hover:opacity-100"
        />
        <div className="absolute top-4 left-4 z-20">
           <div className="bg-[#39FF14] text-black text-[9px] font-black px-2 py-1 rounded-sm uppercase tracking-widest shadow-[0_0_15px_rgba(57,255,20,0.4)]">
             CERTIFIED SEQUENCE
           </div>
        </div>
        <div className="absolute bottom-4 right-4 z-20 bg-black/80 backdrop-blur px-3 py-1.5 rounded-sm border border-zinc-800">
          <span className="mono text-[10px] text-[#39FF14] font-black tracking-widest uppercase">PURITY: {product.purity}</span>
        </div>
      </div>

      <div className="p-8 flex-1 flex flex-col">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="text-3xl font-black text-white leading-none uppercase italic group-hover:text-[#39FF14] transition-colors">{product.baseName}</h3>
            <p className="text-[10px] mono text-zinc-600 uppercase tracking-[0.2em] mt-2 font-bold">{product.chemicalName}</p>
          </div>
          <span className="text-3xl font-black text-[#39FF14] italic tracking-tighter transition-all duration-300">
            ${selectedVariant.price.toFixed(2)}
          </span>
        </div>

        <div className="mb-6">
          <label className="block text-[10px] mono text-zinc-500 uppercase tracking-widest mb-2 font-black">Select Research Kit</label>
          <select 
            value={selectedVariantId}
            onChange={(e) => setSelectedVariantId(e.target.value)}
            className="w-full bg-zinc-900 border border-zinc-800 rounded-sm px-4 py-3 text-xs mono text-zinc-300 focus:outline-none focus:border-[#39FF14] appearance-none cursor-pointer"
          >
            {product.variants.map(variant => (
              <option key={variant.id} value={variant.id}>
                {variant.name} ({variant.size}) - ${variant.price}
              </option>
            ))}
          </select>
        </div>

        <div className="mb-6">
          <p className={`text-sm text-zinc-500 leading-relaxed font-medium transition-all duration-300 ${isExpanded ? '' : 'line-clamp-2'}`}>
            {product.description}
          </p>
          <button 
            onClick={() => setIsExpanded(!isExpanded)}
            className="mt-2 flex items-center gap-1 text-[10px] mono text-[#39FF14] font-black uppercase tracking-widest hover:opacity-80 transition-opacity"
          >
            {isExpanded ? (
              <>COLLAPSE DETAILS <ChevronUp className="w-3 h-3" /></>
            ) : (
              <>VIEW FULL DESCRIPTION <ChevronDown className="w-3 h-3" /></>
            )}
          </button>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-8">
          <div className="flex items-center gap-2 text-[10px] text-zinc-400 mono font-bold uppercase tracking-widest">
            <ShieldCheck className="w-3.5 h-3.5 text-[#39FF14]" />
            LAB VERIFIED
          </div>
          <div className="flex items-center gap-2 text-[10px] text-zinc-400 mono font-bold uppercase tracking-widest">
            <Microscope className="w-3.5 h-3.5 text-[#39FF14]" />
            10 VIAL KIT
          </div>
        </div>

        {/* HPLC Mini-Chart */}
        <div className="relative h-16 w-full mb-8 p-2 bg-black/40 rounded-sm border border-zinc-900 group-hover:border-[#39FF14]/20 transition-colors">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <YAxis hide domain={[95, 100]} />
              <Line 
                type="monotone" 
                dataKey="value" 
                stroke="#39FF14" 
                strokeWidth={2} 
                dot={false}
                animationDuration={2000}
              />
            </LineChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/60 backdrop-blur-sm">
             <span className="text-[9px] mono text-[#39FF14] font-black uppercase tracking-[0.3em]">ANALYTIC HPLC PASS</span>
          </div>
        </div>

        <button
          onClick={handleAddToCart}
          className="w-full mt-auto py-5 bg-[#39FF14] hover:bg-white text-black font-black uppercase tracking-tighter rounded-sm flex items-center justify-center gap-3 transition-all active:scale-95 group/btn shadow-[0_0_20px_rgba(57,255,20,0.2)]"
        >
          <Plus className="w-5 h-5 group-hover/btn:rotate-90 transition-transform" />
          RESERVE RESEARCH BATCH
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
