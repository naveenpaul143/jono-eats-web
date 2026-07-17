import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Wallet, Plus, ArrowUpRight, ArrowDownLeft, ShieldCheck, Landmark } from 'lucide-react';
import { useAuthStore } from '../../store/authStore';

export const WalletPage: React.FC = () => {
  const navigate = useNavigate();
  const { user, addWalletFunds } = useAuthStore();
  const [topUpAmount, setTopUpAmount] = useState('');
  const [successMsg, setSuccessMsg] = useState(false);

  const handleTopUpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = parseFloat(topUpAmount);
    if (isNaN(parsed) || parsed <= 0) return;

    addWalletFunds(parsed);
    setTopUpAmount('');
    setSuccessMsg(true);
    setTimeout(() => setSuccessMsg(false), 2000);
  };

  const handleQuickAdd = (amount: number) => {
    addWalletFunds(amount);
    setSuccessMsg(true);
    setTimeout(() => setSuccessMsg(false), 2000);
  };

  if (!user) {
    return (
      <div className="text-center py-20">
        <p className="text-sm text-slate-400">Authentication required.</p>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-6 py-8 space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-200 dark:border-white/5 pb-6">
        <div>
          <span className="text-xs text-primary font-bold uppercase tracking-wider block">Cryptographic wallet</span>
          <h2 className="font-poppins font-black text-3xl tracking-tight text-slate-800 dark:text-white">
            Jono Telemetric Wallet
          </h2>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Side: Balance & Quick Add */}
        <div className="col-span-1 lg:col-span-2 space-y-6">
          {/* Balance card */}
          <div className="relative overflow-hidden p-8 bg-gradient-to-br from-slate-900 via-neutral-900 to-slate-950 text-white border border-white/5 rounded-3xl shadow-2xl flex flex-col justify-between h-52">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_120%,rgba(255,184,0,0.15),transparent_50%)]" />
            
            <div className="flex justify-between items-start z-10">
              <span className="text-xs text-slate-400 font-bold uppercase tracking-wider block">Net Assets Balance</span>
              <Wallet className="w-5 h-5 text-secondary" />
            </div>

            <div className="z-10 py-4">
              <span className="text-sm text-slate-500 font-bold uppercase mr-1">$</span>
              <motion.span 
                key={user.walletBalance}
                initial={{ scale: 0.9, opacity: 0.8 }}
                animate={{ scale: 1, opacity: 1 }}
                className="font-poppins font-black text-4xl md:text-5xl text-white"
              >
                {user.walletBalance.toFixed(2)}
              </motion.span>
            </div>

            <div className="z-10 flex justify-between items-center text-[10px] text-slate-500 font-bold uppercase tracking-widest border-t border-white/5 pt-3">
              <span>ALEX MERCER</span>
              <span className="text-secondary">Jono encrypted node active</span>
            </div>
          </div>

          {/* Top Up Forms */}
          <div className="p-6 glass-panel border border-white/10 rounded-3xl space-y-4">
            <h3 className="font-poppins font-black text-sm tracking-wide text-slate-400 uppercase">Load Digital Assets</h3>

            <div className="grid grid-cols-4 gap-2">
              {[10, 25, 50, 100].map((amt) => (
                <button
                  key={amt}
                  onClick={() => handleQuickAdd(amt)}
                  className="py-2.5 bg-slate-100 hover:bg-slate-200 dark:bg-neutral-900 dark:hover:bg-neutral-850 text-slate-700 dark:text-slate-300 text-xs font-bold rounded-xl border border-slate-200 dark:border-white/5 cursor-pointer hover:border-primary transition-all text-center"
                >
                  +${amt}
                </button>
              ))}
            </div>

            <form onSubmit={handleTopUpSubmit} className="flex gap-2">
              <div className="flex items-center gap-2 bg-slate-50 dark:bg-neutral-900 border border-slate-200 dark:border-white/5 rounded-xl px-3 py-2.5 w-full">
                <span className="text-xs text-slate-400 font-bold font-poppins">$</span>
                <input 
                  type="number" 
                  step="any"
                  placeholder="Enter custom deposit..."
                  value={topUpAmount}
                  onChange={(e) => setTopUpAmount(e.target.value)}
                  className="bg-transparent text-xs text-slate-800 dark:text-white outline-none w-full font-bold"
                />
              </div>
              <button 
                type="submit" 
                className="px-6 py-2.5 bg-primary hover:bg-primary-hover text-white text-xs font-bold rounded-xl flex items-center gap-1 shadow-lg shadow-primary/10 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" /> Deposit
              </button>
            </form>

            <AnimatePresence>
              {successMsg && (
                <motion.div 
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="p-2.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 text-[10px] font-bold rounded-xl text-center"
                >
                  Deposit successfully settled! Balance refreshed.
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Right Side: Ledger Transactions */}
        <div className="col-span-1 space-y-6">
          <div className="p-6 glass-panel border border-white/15 rounded-3xl space-y-4 flex flex-col justify-between h-full">
            <div>
              <h4 className="font-poppins font-black text-sm tracking-wide text-slate-400 uppercase mb-4">Transaction Ledger</h4>
              
              <div className="space-y-3.5 max-h-[350px] overflow-y-auto no-scrollbar">
                {user.transactions.map((tx) => (
                  <div key={tx.id} className="p-3 bg-slate-50/50 dark:bg-white/5 border border-slate-200 dark:border-white/5 rounded-2xl flex justify-between items-center gap-3">
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        tx.type === 'credit' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-red-500/10 text-red-500'
                      }`}>
                        {tx.type === 'credit' ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownLeft className="w-4 h-4" />}
                      </div>
                      <div className="min-w-0">
                        <h5 className="font-bold text-xs text-slate-800 dark:text-white truncate max-w-[120px]">{tx.description}</h5>
                        <span className="text-[9px] text-slate-400">{tx.date}</span>
                      </div>
                    </div>
                    <span className={`font-poppins font-bold text-xs ${
                      tx.type === 'credit' ? 'text-emerald-500' : 'text-slate-800 dark:text-white'
                    }`}>
                      {tx.type === 'credit' ? '+' : '-'}${tx.amount.toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-center gap-1.5 text-[9px] text-slate-400 uppercase tracking-widest text-center border-t border-slate-200 dark:border-white/5 pt-4 mt-4">
              <ShieldCheck className="w-3.5 h-3.5 text-secondary" />
              cryptographically secured ledger
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WalletPage;
