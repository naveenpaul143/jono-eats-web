import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  MapPin, CreditCard, ShoppingBag, 
  ChevronRight, CheckCircle, ShieldCheck, Landmark 
} from 'lucide-react';
import { useCartStore } from '../../store/cartStore';
import { useAuthStore } from '../../store/authStore';
import { useOrderStore } from '../../store/orderStore';

export const Checkout: React.FC = () => {
  const navigate = useNavigate();
  const { items, getCartTotal, getCartSubtotal, clearCart } = useCartStore();
  const { user, deductWalletFunds } = useAuthStore();
  const { placeOrder } = useOrderStore();

  const [step, setStep] = useState<1 | 2 | 3>(1); // 1 = Address, 2 = Payment, 3 = Confirm
  const [selectedAddressId, setSelectedAddressId] = useState(user?.addresses[0]?.id || '');
  const [paymentMethod, setPaymentMethod] = useState<'wallet' | 'card'>('wallet');

  // Credit Card state for flip animation
  const [cardNo, setCardNo] = useState('');
  const [cardName, setCardName] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [isFlipped, setIsFlipped] = useState(false);

  const cartTotal = getCartTotal();

  const handlePlaceOrder = () => {
    if (!user) return;
    const addressText = user.addresses.find(a => a.id === selectedAddressId)?.address || 'Default Address';

    if (paymentMethod === 'wallet') {
      const success = deductWalletFunds(cartTotal);
      if (!success) {
        alert('Insufficient wallet balance. Please top up your wallet or select credit card.');
        return;
      }
    }

    // Place order
    placeOrder(items, cartTotal, getCartSubtotal(), addressText, paymentMethod === 'wallet' ? 'Jono Wallet' : 'Credit Card');
    clearCart();
    navigate('/track');
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-8 space-y-8">
      {/* Checkout Progress Tracker */}
      <div className="flex items-center justify-between max-w-md mx-auto py-4">
        <div className="flex flex-col items-center">
          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
            step >= 1 ? 'bg-primary text-white' : 'bg-slate-200 dark:bg-neutral-800 text-slate-400'
          }`}>
            1
          </div>
          <span className="text-[10px] font-bold text-slate-400 mt-1 uppercase tracking-wider">Address</span>
        </div>
        <div className="flex-1 h-[2px] bg-slate-200 dark:bg-neutral-800 mx-2 -mt-4" />
        <div className="flex flex-col items-center">
          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
            step >= 2 ? 'bg-primary text-white' : 'bg-slate-200 dark:bg-neutral-800 text-slate-400'
          }`}>
            2
          </div>
          <span className="text-[10px] font-bold text-slate-400 mt-1 uppercase tracking-wider">Payment</span>
        </div>
        <div className="flex-1 h-[2px] bg-slate-200 dark:bg-neutral-800 mx-2 -mt-4" />
        <div className="flex flex-col items-center">
          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
            step >= 3 ? 'bg-primary text-white' : 'bg-slate-200 dark:bg-neutral-800 text-slate-400'
          }`}>
            3
          </div>
          <span className="text-[10px] font-bold text-slate-400 mt-1 uppercase tracking-wider">Review</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Columns - Form Content */}
        <div className="col-span-1 lg:col-span-2 space-y-6">
          
          {/* STEP 1: Address Selection & Map simulation */}
          {step === 1 && (
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <div className="p-6 glass-panel border border-white/10 rounded-3xl space-y-4">
                <h3 className="font-poppins font-black text-xl text-slate-800 dark:text-white flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-primary" />
                  Select Delivery Coordinates
                </h3>

                <div className="space-y-3">
                  {user?.addresses.map((addr) => (
                    <div 
                      key={addr.id}
                      onClick={() => setSelectedAddressId(addr.id)}
                      className={`p-4 rounded-2xl border transition-all cursor-pointer flex justify-between items-start ${
                        selectedAddressId === addr.id 
                          ? 'bg-primary/5 border-primary' 
                          : 'bg-slate-50/50 dark:bg-white/5 border-slate-200 dark:border-white/5'
                      }`}
                    >
                      <div className="space-y-1">
                        <span className="text-xs font-black text-primary font-poppins">{addr.label}</span>
                        <p className="text-xs text-slate-600 dark:text-slate-300 leading-normal">{addr.address}</p>
                      </div>
                      <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                        selectedAddressId === addr.id ? 'border-primary' : 'border-slate-300'
                      }`}>
                        {selectedAddressId === addr.id && <div className="w-2.5 h-2.5 rounded-full bg-primary" />}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Vector path map simulation */}
              <div className="p-6 glass-panel border border-white/10 rounded-3xl space-y-3">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Telemetric Route Simulation</h4>
                <div className="h-44 w-full bg-slate-950 rounded-2xl border border-white/5 relative overflow-hidden flex items-center justify-center">
                  <svg className="absolute inset-0 w-full h-full text-white/5" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                      <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                        <path d="M 20 0 L 0 0 0 20" fill="none" stroke="currentColor" strokeWidth="0.5" />
                      </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#grid)" />
                  </svg>
                  
                  {/* Route line */}
                  <svg className="w-full h-full absolute inset-0 z-10" viewBox="0 0 400 200">
                    <path 
                      d="M 50 150 Q 150 50, 250 120 T 350 40" 
                      fill="none" 
                      stroke="#FF6B00" 
                      strokeWidth="2.5" 
                      strokeDasharray="6, 6"
                      className="animate-[dash_8s_linear_infinite]"
                      style={{ strokeDashoffset: 100 }}
                    />
                    {/* Restaurant Marker */}
                    <circle cx="50" cy="150" r="6" fill="#FFB800" className="animate-ping" />
                    <circle cx="50" cy="150" r="5" fill="#FFB800" />
                    
                    {/* User Marker */}
                    <circle cx="350" cy="40" r="6" fill="#FF3D00" className="animate-ping" />
                    <circle cx="350" cy="40" r="5" fill="#FF3D00" />
                  </svg>

                  <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-md border border-white/10 rounded-lg px-2.5 py-1 text-[9px] font-bold text-slate-300 z-20">
                    Palate-to-Hub Delivery Range
                  </div>
                </div>
              </div>

              <button 
                onClick={() => setStep(2)}
                className="w-full py-4 bg-primary hover:bg-primary-hover text-white text-xs font-bold rounded-2xl flex items-center justify-center gap-2 shadow-lg shadow-primary/20 cursor-pointer"
              >
                Proceed to Payment Methods
                <ChevronRight className="w-4 h-4" />
              </button>
            </motion.div>
          )}

          {/* STEP 2: Payment Mode & Card Flip */}
          {step === 2 && (
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <div className="p-6 glass-panel border border-white/10 rounded-3xl space-y-4">
                <h3 className="font-poppins font-black text-xl text-slate-800 dark:text-white flex items-center gap-2">
                  <CreditCard className="w-5 h-5 text-primary" />
                  Select Settlement Method
                </h3>

                <div className="grid grid-cols-2 gap-4">
                  <div 
                    onClick={() => setPaymentMethod('wallet')}
                    className={`p-4 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between h-28 ${
                      paymentMethod === 'wallet' 
                        ? 'bg-primary/5 border-primary' 
                        : 'bg-slate-50/50 dark:bg-white/5 border-slate-200 dark:border-white/5'
                    }`}
                  >
                    <div className="flex justify-between items-center">
                      <Landmark className="w-5 h-5 text-secondary" />
                      <div className={`w-3.5 h-3.5 rounded-full border ${paymentMethod === 'wallet' ? 'border-primary' : 'border-slate-300'}`} />
                    </div>
                    <div>
                      <span className="text-[10px] font-bold text-slate-400 block uppercase">Jono Wallet</span>
                      <span className="text-sm font-bold text-slate-800 dark:text-white">${user?.walletBalance.toFixed(2)} available</span>
                    </div>
                  </div>

                  <div 
                    onClick={() => setPaymentMethod('card')}
                    className={`p-4 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between h-28 ${
                      paymentMethod === 'card' 
                        ? 'bg-primary/5 border-primary' 
                        : 'bg-slate-50/50 dark:bg-white/5 border-slate-200 dark:border-white/5'
                    }`}
                  >
                    <div className="flex justify-between items-center">
                      <CreditCard className="w-5 h-5 text-primary" />
                      <div className={`w-3.5 h-3.5 rounded-full border ${paymentMethod === 'card' ? 'border-primary' : 'border-slate-300'}`} />
                    </div>
                    <div>
                      <span className="text-[10px] font-bold text-slate-400 block uppercase">Credit Card</span>
                      <span className="text-sm font-bold text-slate-800 dark:text-white">Visa, MasterCard, Amex</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Credit Card flip block */}
              {paymentMethod === 'card' && (
                <div className="space-y-6">
                  {/* Rotating Card */}
                  <div className="flex justify-center py-4">
                    <div className="w-80 h-48 [perspective:1000px] cursor-pointer">
                      <div 
                        className={`relative w-full h-full rounded-2xl shadow-2xl transition-transform duration-700 [transform-style:preserve-3d] ${
                          isFlipped ? '[transform:rotateY(180deg)]' : ''
                        }`}
                      >
                        {/* CARD FRONT */}
                        <div className="absolute inset-0 w-full h-full rounded-2xl p-5 bg-gradient-to-br from-slate-900 via-neutral-900 to-slate-950 text-white flex flex-col justify-between border border-white/10 [backface-visibility:hidden]">
                          <div className="flex justify-between items-start">
                            <span className="text-[10px] font-bold tracking-widest uppercase text-slate-400">JONO TELEMETRIC CARD</span>
                            <span className="text-lg font-black text-secondary">VISA</span>
                          </div>
                          
                          <div className="text-xl font-bold font-poppins tracking-widest text-slate-200 mt-6">
                            {cardNo || '•••• •••• •••• ••••'}
                          </div>

                          <div className="flex justify-between items-end mt-4">
                            <div>
                              <span className="text-[8px] font-bold text-slate-500 uppercase block">Card Holder</span>
                              <span className="text-xs font-bold text-slate-300">{cardName || 'ALEX MERCER'}</span>
                            </div>
                            <div className="text-right">
                              <span className="text-[8px] font-bold text-slate-500 uppercase block">Expiry</span>
                              <span className="text-xs font-bold text-slate-300">{cardExpiry || 'MM/YY'}</span>
                            </div>
                          </div>
                        </div>

                        {/* CARD BACK */}
                        <div className="absolute inset-0 w-full h-full rounded-2xl bg-gradient-to-br from-neutral-900 to-slate-950 text-white flex flex-col justify-between py-6 border border-white/10 [backface-visibility:hidden] [transform:rotateY(180deg)]">
                          <div className="w-full h-10 bg-black mt-2" />
                          <div className="px-5 flex items-center justify-end gap-2.5">
                            <div className="w-40 h-8 bg-slate-300 text-slate-800 text-right pr-2 py-1 text-xs font-bold italic rounded">
                              Authorized signature
                            </div>
                            <div className="w-12 h-8 bg-white text-black font-black text-sm flex items-center justify-center rounded">
                              {cardCvv || '•••'}
                            </div>
                          </div>
                          <div className="px-5 text-[8px] text-slate-500 font-bold uppercase text-center mt-2">
                            Secure cryptographic token block
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Card Form inputs */}
                  <div className="p-6 glass-panel border border-white/10 rounded-3xl space-y-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-400 uppercase">Card number</label>
                      <input 
                        type="text" 
                        maxLength={19}
                        placeholder="4111 2222 3333 4444"
                        value={cardNo}
                        onChange={(e) => setCardNo(e.target.value)}
                        className="w-full bg-slate-50 dark:bg-neutral-900 border border-slate-200 dark:border-white/5 rounded-xl px-3.5 py-2.5 text-xs text-slate-800 dark:text-white outline-none focus:border-primary"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase">Card Holder</label>
                        <input 
                          type="text" 
                          placeholder="Alex Mercer"
                          value={cardName}
                          onChange={(e) => setCardName(e.target.value)}
                          className="w-full bg-slate-50 dark:bg-neutral-900 border border-slate-200 dark:border-white/5 rounded-xl px-3.5 py-2.5 text-xs text-slate-800 dark:text-white outline-none focus:border-primary"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <div className="space-y-1">
                          <label className="text-[10px] font-bold text-slate-400 uppercase">Expiry</label>
                          <input 
                            type="text" 
                            maxLength={5}
                            placeholder="08/29"
                            value={cardExpiry}
                            onChange={(e) => setCardExpiry(e.target.value)}
                            className="w-full bg-slate-50 dark:bg-neutral-900 border border-slate-200 dark:border-white/5 rounded-xl px-3.5 py-2.5 text-xs text-slate-800 dark:text-white outline-none focus:border-primary"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="text-[10px] font-bold text-slate-400 uppercase">CVV</label>
                          <input 
                            type="text" 
                            maxLength={3}
                            placeholder="123"
                            value={cardCvv}
                            onFocus={() => setIsFlipped(true)}
                            onBlur={() => setIsFlipped(false)}
                            onChange={(e) => setCardCvv(e.target.value)}
                            className="w-full bg-slate-50 dark:bg-neutral-900 border border-slate-200 dark:border-white/5 rounded-xl px-3.5 py-2.5 text-xs text-slate-800 dark:text-white outline-none focus:border-primary"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <div className="flex gap-4">
                <button 
                  onClick={() => setStep(1)}
                  className="flex-1 py-4 bg-slate-100 dark:bg-neutral-900 border border-slate-200 dark:border-white/5 hover:border-primary/20 rounded-2xl text-xs font-bold text-slate-700 dark:text-slate-300 transition-all cursor-pointer text-center"
                >
                  Back to Coordinates
                </button>
                <button 
                  onClick={() => setStep(3)}
                  className="flex-1 py-4 bg-primary hover:bg-primary-hover text-white text-xs font-bold rounded-2xl flex items-center justify-center gap-2 shadow-lg shadow-primary/20 cursor-pointer"
                >
                  Confirm Order Details
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          )}

          {/* STEP 3: Confirm & Place Order */}
          {step === 3 && (
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <div className="p-6 glass-panel border border-white/10 rounded-3xl space-y-4 text-center">
                <div className="w-12 h-12 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 flex items-center justify-center mx-auto mb-2">
                  <CheckCircle className="w-6 h-6" />
                </div>
                <h3 className="font-poppins font-black text-xl text-slate-800 dark:text-white">
                  Verification Complete
                </h3>
                <p className="text-xs text-slate-400 max-w-sm mx-auto leading-relaxed">
                  Your coordinates and payment tokens are cryptographic checks. Tap below to launch delivery telemetry.
                </p>

                <div className="border-t border-slate-200 dark:border-white/5 pt-4 text-left space-y-3.5">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-slate-400 font-bold">Delivery Address:</span>
                    <span className="text-slate-800 dark:text-white font-semibold truncate max-w-[200px]">
                      {user?.addresses.find(a => a.id === selectedAddressId)?.address || 'Default Address'}
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-slate-400 font-bold">Settlement Via:</span>
                    <span className="text-slate-800 dark:text-white font-semibold capitalize">{paymentMethod}</span>
                  </div>
                </div>
              </div>

              <div className="flex gap-4">
                <button 
                  onClick={() => setStep(2)}
                  className="flex-1 py-4 bg-slate-100 dark:bg-neutral-900 border border-slate-200 dark:border-white/5 hover:border-primary/20 rounded-2xl text-xs font-bold text-slate-700 dark:text-slate-300 transition-all cursor-pointer text-center"
                >
                  Back to Payment
                </button>
                <button 
                  onClick={handlePlaceOrder}
                  className="flex-1 py-4 bg-gradient-to-r from-primary to-accent hover:from-primary-hover hover:to-primary text-white text-xs font-bold rounded-2xl flex items-center justify-center gap-2 shadow-lg shadow-primary/20 cursor-pointer"
                >
                  Launch Order & Track
                </button>
              </div>
            </motion.div>
          )}

        </div>

        {/* Right Column - Cart Summary Sidebar */}
        <div className="col-span-1 space-y-6">
          <div className="p-6 glass-panel border border-white/15 rounded-3xl space-y-4">
            <h4 className="font-poppins font-black text-sm tracking-wide text-slate-400 uppercase">Gourmet Cart Items</h4>
            
            <div className="space-y-3.5 max-h-56 overflow-y-auto no-scrollbar">
              {items.map(item => (
                <div key={item.id} className="flex justify-between items-center gap-3 text-xs">
                  <span className="text-slate-500 dark:text-slate-400 font-bold min-w-[20px]">{item.quantity}x</span>
                  <span className="text-slate-800 dark:text-white font-semibold truncate flex-1">{item.name}</span>
                  <span className="text-slate-600 dark:text-slate-300 font-bold">${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>

            <div className="border-t border-slate-200 dark:border-white/5 pt-4 space-y-2 text-xs">
              <div className="flex justify-between items-center text-slate-500">
                <span>Subtotal</span>
                <span className="font-semibold text-slate-700 dark:text-slate-300 font-poppins">${getCartSubtotal().toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center text-slate-800 dark:text-white font-black text-sm pt-2 border-t border-slate-200 dark:border-white/5">
                <span>Total Charge</span>
                <span className="font-poppins text-base text-primary">${cartTotal.toFixed(2)}</span>
              </div>
            </div>

            <div className="flex items-center justify-center gap-1.5 mt-4 text-[9px] text-slate-400 uppercase tracking-widest text-center border-t border-slate-200 dark:border-white/5 pt-4">
              <ShieldCheck className="w-3.5 h-3.5 text-secondary" />
              100% Cryptographic checkout
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
