import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

import { X, Trash2, Plus, Minus, Tag, Check, AlertCircle, ShoppingBag } from 'lucide-react';
import { useCartStore, VALID_COUPONS } from '../../store/cartStore';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({ isOpen, onClose }) => {
  const navigate = useNavigate();
  const { 
    items, updateQuantity, removeItem, appliedCoupon, 
    couponError, applyCoupon, removeCoupon,
    getCartSubtotal, getCartDiscount, getDeliveryFee, 
    getServiceFeeAndTax, getCartTotal 
  } = useCartStore();

  const [couponCode, setCouponCode] = useState('');
  const [isShaking, setIsShaking] = useState(false);
  const [showCouponList, setShowCouponList] = useState(false);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponCode.trim()) return;

    const success = applyCoupon(couponCode);
    if (success) {
      setCouponCode('');
      setShowCouponList(false);
    } else {
      setIsShaking(true);
      setTimeout(() => setIsShaking(false), 500);
    }
  };

  const handleApplySuggested = (code: string) => {
    const success = applyCoupon(code);
    if (success) {
      setShowCouponList(false);
    } else {
      setIsShaking(true);
      setTimeout(() => setIsShaking(false), 500);
    }
  };

  const handleCheckout = () => {
    onClose();
    navigate('/checkout');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Dark Backdrop Overlay */}
          <motion.div // wait, use framerMotion for import consistency
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
            onClick={onClose}
          />

          {/* Drawer glass panel */}
          <motion.div
            initial={{ x: '105%' }}
            animate={{ x: 0 }}
            exit={{ x: '105%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-white/95 dark:bg-neutral-950/95 border-l border-white/10 shadow-2xl backdrop-blur-xl z-50 flex flex-col justify-between"
          >
            {/* Header */}
            <div className="p-5 border-b border-slate-200 dark:border-white/5 flex justify-between items-center bg-slate-50/50 dark:bg-neutral-900/50">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-primary" />
                <span className="font-poppins font-black text-lg text-slate-800 dark:text-white">
                  Shopping Cart Drawer
                </span>
                <span className="text-[10px] bg-primary/20 text-primary font-bold px-2 py-0.5 rounded-full">
                  {items.reduce((sum, i) => sum + i.quantity, 0)} Items
                </span>
              </div>
              <button 
                onClick={onClose}
                className="p-1.5 hover:bg-slate-100 dark:hover:bg-neutral-800 rounded-full transition-colors cursor-pointer text-slate-400 hover:text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Cart Items list (Middle Scrollable) */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4 no-scrollbar">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-64 text-slate-400 space-y-3">
                  <span className="text-4xl">🥡</span>
                  <p className="text-xs font-bold uppercase tracking-wider">Your cart is currently empty</p>
                  <button 
                    onClick={() => { onClose(); navigate('/restaurants'); }}
                    className="px-4 py-2 bg-primary text-white text-xs font-bold rounded-full shadow-lg"
                  >
                    Expose Kitchens
                  </button>
                </div>
              ) : (
                items.map((item) => (
                  <div 
                    key={item.id} 
                    className="p-3 bg-slate-50/50 dark:bg-neutral-900/40 border border-slate-200 dark:border-white/5 rounded-2xl flex gap-3.5 items-center justify-between"
                  >
                    <div className="w-12 h-12 rounded-xl overflow-hidden shadow border border-white/10 flex-shrink-0">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </div>

                    <div className="flex-1 min-w-0">
                      <h4 className="font-bold text-xs text-slate-800 dark:text-white truncate">{item.name}</h4>
                      <p className="text-[9px] text-slate-400 truncate uppercase mt-0.5">{item.restaurantName}</p>
                      <span className="font-poppins font-black text-xs text-secondary mt-1 block">
                        ${(item.price * item.quantity).toFixed(2)}
                      </span>
                    </div>

                    {/* Quantity controls */}
                    <div className="flex items-center gap-1.5 bg-white dark:bg-neutral-900 border border-slate-200 dark:border-white/5 px-2 py-1 rounded-full shadow-sm">
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="p-0.5 hover:bg-slate-100 dark:hover:bg-neutral-800 rounded-full text-slate-500 hover:text-primary transition-colors cursor-pointer"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-xs font-bold font-poppins min-w-[14px] text-center">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="p-0.5 hover:bg-slate-100 dark:hover:bg-neutral-800 rounded-full text-slate-500 hover:text-primary transition-colors cursor-pointer"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    {/* Delete button */}
                    <button 
                      onClick={() => removeItem(item.id)}
                      className="p-2 bg-red-500/10 hover:bg-red-500/25 text-red-500 rounded-xl transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))
              )}
            </div>

            {/* Coupons & Calculation section (Bottom) */}
            {items.length > 0 && (
              <div className="p-5 border-t border-slate-200 dark:border-white/5 bg-slate-50/50 dark:bg-neutral-900/30 space-y-4">
                
                {/* Coupon submission */}
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-bold text-slate-400 uppercase tracking-wider">Corporate Coupon</span>
                    <button 
                      onClick={() => setShowCouponList(!showCouponList)}
                      className="text-[10px] font-bold text-primary hover:underline flex items-center gap-0.5"
                    >
                      <Tag className="w-3 h-3" />
                      {showCouponList ? 'Hide Coupons' : 'Show Coupons'}
                    </button>
                  </div>

                  {appliedCoupon ? (
                    <div className="flex justify-between items-center p-2.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 rounded-xl text-xs font-bold">
                      <span className="flex items-center gap-1.5">
                        <Check className="w-4 h-4 text-emerald-500" />
                        Code Applied: {appliedCoupon.code} (-${getCartDiscount().toFixed(2)})
                      </span>
                      <button 
                        onClick={removeCoupon}
                        className="text-[10px] text-emerald-500/70 hover:text-emerald-500 underline uppercase"
                      >
                        Remove
                      </button>
                    </div>
                  ) : (
                    <motion.form 
                      onSubmit={handleApplyCoupon}
                      animate={isShaking ? { x: [-10, 10, -10, 10, -5, 5, 0] } : {}}
                      transition={{ duration: 0.4 }}
                      className="flex gap-2"
                    >
                      <input 
                        type="text" 
                        placeholder="JONOFIRST, NEOFREE..." 
                        value={couponCode}
                        onChange={(e) => setCouponCode(e.target.value)}
                        className="bg-white dark:bg-neutral-900 border border-slate-200 dark:border-white/5 rounded-xl px-3 py-2 text-xs w-full outline-none text-slate-800 dark:text-white"
                      />
                      <button 
                        type="submit"
                        className="px-4 py-2 bg-slate-900 dark:bg-white text-white dark:text-neutral-950 text-xs font-bold rounded-xl cursor-pointer"
                      >
                        Apply
                      </button>
                    </motion.form>
                  )}

                  {couponError && (
                    <div className="flex items-center gap-1 text-[10px] font-bold text-accent">
                      <AlertCircle className="w-3.5 h-3.5 text-accent" />
                      <span>{couponError}</span>
                    </div>
                  )}

                  {/* Coupon List suggestions overlay */}
                  <AnimatePresence>
                    {showCouponList && !appliedCoupon && (
                      <motion.div 
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="space-y-2 bg-white dark:bg-neutral-900 border border-slate-200 dark:border-white/5 p-3 rounded-2xl overflow-hidden"
                      >
                        {VALID_COUPONS.map((c) => (
                          <div 
                            key={c.code}
                            onClick={() => handleApplySuggested(c.code)}
                            className="p-2 rounded-xl bg-slate-50 dark:bg-white/5 border border-white/5 hover:border-primary/30 transition-all cursor-pointer flex justify-between items-center"
                          >
                            <div>
                              <span className="text-xs font-black text-primary font-poppins">{c.code}</span>
                              <p className="text-[9px] text-slate-400 leading-normal">{c.description}</p>
                            </div>
                            <span className="text-[9px] font-bold text-slate-400">Min spend: ${c.minSpend}</span>
                          </div>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Pricing calculations */}
                <div className="border-t border-slate-200 dark:border-white/5 pt-3 space-y-2 text-xs">
                  <div className="flex justify-between items-center text-slate-500 dark:text-slate-400">
                    <span>Menu Subtotal</span>
                    <span className="font-semibold text-slate-700 dark:text-slate-300 font-poppins">${getCartSubtotal().toFixed(2)}</span>
                  </div>

                  {getCartDiscount() > 0 && (
                    <div className="flex justify-between items-center text-emerald-500 font-bold">
                      <span>Applied Promo Discount</span>
                      <span className="font-poppins">-${getCartDiscount().toFixed(2)}</span>
                    </div>
                  )}

                  <div className="flex justify-between items-center text-slate-500 dark:text-slate-400">
                    <span>Telemetric Delivery fee</span>
                    <span className="font-semibold text-slate-700 dark:text-slate-300 font-poppins">
                      {getDeliveryFee() === 0 ? 'FREE' : `$${getDeliveryFee().toFixed(2)}`}
                    </span>
                  </div>

                  <div className="flex justify-between items-center text-slate-500 dark:text-slate-400">
                    <span>Tax & Regulatory service</span>
                    <span className="font-semibold text-slate-700 dark:text-slate-300 font-poppins">${getServiceFeeAndTax().toFixed(2)}</span>
                  </div>

                  <div className="flex justify-between items-center text-sm font-black border-t border-slate-200 dark:border-white/5 pt-3 text-slate-800 dark:text-white">
                    <span>Grand Total</span>
                    <span className="font-poppins text-lg text-primary">${getCartTotal().toFixed(2)}</span>
                  </div>
                </div>

                {/* Checkout Trigger */}
                <button
                  onClick={handleCheckout}
                  className="w-full py-4 bg-gradient-to-r from-primary to-accent hover:from-primary-hover hover:to-primary text-white text-xs font-bold rounded-2xl flex items-center justify-center gap-2 shadow-lg shadow-primary/20 hover:scale-[1.01] transition-all cursor-pointer"
                >
                  Proceed to Secure Checkout
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartDrawer;
