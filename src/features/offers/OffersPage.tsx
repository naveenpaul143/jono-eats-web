import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Tag, Sparkles, Copy, Check, Gift } from 'lucide-react';
import { VALID_COUPONS } from '../../store/cartStore';

export const OffersPage: React.FC = () => {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-200 dark:border-white/5 pb-6">
        <div>
          <span className="text-xs text-primary font-bold uppercase tracking-wider block">Gourmet discounts hub</span>
          <h2 className="font-poppins font-black text-3xl tracking-tight text-slate-800 dark:text-white">
            Exclusive Jono Offers
          </h2>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {VALID_COUPONS.map((coupon, idx) => (
          <motion.div
            key={coupon.code}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="p-6 glass-panel border border-white/10 rounded-3xl relative overflow-hidden flex flex-col justify-between h-48"
          >
            {/* Ambient gold/orange gradient overlay */}
            <div className="absolute -top-10 -right-10 w-24 h-24 bg-gradient-to-br from-primary/20 to-secondary/10 rounded-full blur-xl" />

            <div className="flex justify-between items-start">
              <div className="space-y-1">
                <span className="inline-flex items-center gap-1 bg-primary/10 border border-primary/20 px-2.5 py-0.5 rounded-full text-[9px] font-bold text-primary uppercase">
                  <Sparkles className="w-2.5 h-2.5 text-secondary animate-pulse" />
                  {coupon.discountType === 'percentage' ? `${coupon.value}% DISCOUNT` : 'FREE DELIVERY'}
                </span>
                <h3 className="font-poppins font-black text-2xl text-slate-800 dark:text-white tracking-tight mt-2">
                  {coupon.code}
                </h3>
              </div>
              <div className="w-10 h-10 rounded-xl bg-slate-50 dark:bg-white/5 border border-white/5 flex items-center justify-center">
                <Tag className="w-4 h-4 text-primary" />
              </div>
            </div>

            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium leading-relaxed">
              {coupon.description}
            </p>

            <div className="flex justify-between items-center pt-3 border-t border-slate-200 dark:border-white/5">
              <span className="text-[10px] text-slate-400 font-bold uppercase">
                Min spend: ${coupon.minSpend}
              </span>
              
              <button
                onClick={() => handleCopyCode(coupon.code)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                  copiedCode === coupon.code 
                    ? 'bg-emerald-500 text-white' 
                    : 'bg-primary text-white hover:bg-primary-hover shadow-md shadow-primary/10'
                }`}
              >
                {copiedCode === coupon.code ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                {copiedCode === coupon.code ? 'Copied' : 'Copy Code'}
              </button>
            </div>
          </motion.div>
        ))}

        {/* Extra promotional block */}
        <div className="p-6 bg-gradient-to-r from-slate-950 via-neutral-900 to-slate-900 border border-white/5 text-white rounded-3xl relative overflow-hidden flex flex-col justify-between h-48 md:col-span-2">
          <div className="absolute top-1/2 left-3/4 -translate-y-1/2 w-44 h-44 bg-primary/20 rounded-full blur-[60px]" />
          
          <div className="z-10 space-y-1">
            <span className="text-[10px] text-secondary font-bold tracking-widest uppercase">JONO CLUB ELITE</span>
            <h3 className="font-poppins font-black text-2xl tracking-tight text-white leading-none">
              Palate VIP Level Rewards
            </h3>
            <p className="text-xs text-slate-400 mt-2 max-w-md">
              Check in weekly to unlock luxury brand dining gifts and free cross-city delivery tokens from our elite culinary fleet.
            </p>
          </div>

          <div className="z-10 flex gap-2 pt-4 border-t border-white/5 items-center justify-between">
            <span className="text-[9px] text-slate-500 font-bold uppercase">No invitation required</span>
            <button className="px-5 py-2 bg-white text-neutral-950 text-xs font-bold rounded-xl flex items-center gap-1">
              <Gift className="w-3.5 h-3.5 text-primary" /> View club catalog
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OffersPage;
