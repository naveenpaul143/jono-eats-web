import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Lock, Mail, Sparkles, ArrowRight, ShieldCheck } from 'lucide-react';
import { useAuthStore } from '../../store/authStore';

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const { login } = useAuthStore();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      login(email || 'demo@jono.io', 'Alex Mercer');
      setLoading(false);
      navigate('/home');
    }, 1200);
  };

  const handleQuickDemoLogin = () => {
    setLoading(true);
    setTimeout(() => {
      login('alex.mercer@jono.io', 'Alex Mercer');
      setLoading(false);
      navigate('/home');
    }, 800);
  };

  return (
    <div className="relative min-h-[85vh] flex items-center justify-center px-4 py-8">
      {/* Background radial glow */}
      <div className="absolute w-[400px] h-[400px] rounded-full bg-primary/10 blur-[100px] top-1/4 left-1/3 -z-10" />

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md p-8 glass-panel border border-white/10 rounded-3xl shadow-2xl relative overflow-hidden"
      >
        {/* Glowing top line */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-secondary to-accent" />

        <div className="text-center mb-8">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold text-2xl mx-auto shadow-lg shadow-primary/20 mb-4">
            J
          </div>
          <h2 className="font-poppins font-black text-2xl tracking-tight text-slate-800 dark:text-white">
            Welcome to Jono Eats
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Access elite restaurants and predictive delivery tracking.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Email */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-400 dark:text-slate-400 uppercase tracking-wider block">
              Corporate Email
            </label>
            <div className="flex items-center gap-3 bg-slate-50 dark:bg-neutral-900 border border-slate-200 dark:border-white/5 rounded-2xl px-4 py-3 focus-within:border-primary/50 transition-colors">
              <Mail className="w-4 h-4 text-slate-400" />
              <input 
                type="email" 
                placeholder="you@company.com" 
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-transparent text-sm w-full outline-none text-slate-800 dark:text-white"
              />
            </div>
          </div>

          {/* Password */}
          <div className="space-y-1.5">
            <div className="flex justify-between items-center">
              <label className="text-xs font-bold text-slate-400 dark:text-slate-400 uppercase tracking-wider block">
                Security Password
              </label>
              <Link to="/signup" className="text-[10px] font-bold text-primary hover:underline">
                Forgot?
              </Link>
            </div>
            <div className="flex items-center gap-3 bg-slate-50 dark:bg-neutral-900 border border-slate-200 dark:border-white/5 rounded-2xl px-4 py-3 focus-within:border-primary/50 transition-colors">
              <Lock className="w-4 h-4 text-slate-400" />
              <input 
                type="password" 
                placeholder="••••••••••••" 
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="bg-transparent text-sm w-full outline-none text-slate-800 dark:text-white"
              />
            </div>
          </div>

          {/* Submit button */}
          <button 
            type="submit"
            disabled={loading}
            className="w-full py-3.5 bg-gradient-to-r from-primary to-accent hover:from-primary-hover hover:to-primary text-white text-sm font-bold rounded-2xl flex items-center justify-center gap-2 shadow-lg shadow-primary/20 hover:scale-[1.01] hover:shadow-primary/40 transition-all cursor-pointer disabled:opacity-50"
          >
            {loading ? 'Authenticating...' : 'Sign In'}
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="relative my-6 text-center">
          <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-200 dark:border-white/5" /></div>
          <span className="bg-white dark:bg-bg-dark px-3 text-[10px] font-bold text-slate-400 relative uppercase tracking-wider">
            Or Demo Account
          </span>
        </div>

        {/* Quick Demo Access */}
        <button 
          onClick={handleQuickDemoLogin}
          disabled={loading}
          className="w-full py-3 bg-slate-100 hover:bg-slate-200 dark:bg-neutral-900/60 dark:hover:bg-neutral-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-white/5 rounded-2xl text-xs font-bold flex items-center justify-center gap-2 hover:scale-[1.01] transition-all cursor-pointer"
        >
          <Sparkles className="w-4 h-4 text-secondary animate-bounce" />
          Quick Demo Bypass (Alex Mercer)
        </button>

        <p className="text-center text-xs text-slate-400 mt-6">
          Don't have a premium account?{' '}
          <Link to="/signup" className="text-primary font-bold hover:underline">
            Request Access
          </Link>
        </p>

        <div className="flex items-center justify-center gap-1.5 mt-8 text-[9px] text-slate-400 uppercase tracking-widest">
          <ShieldCheck className="w-3.5 h-3.5 text-secondary" />
          Bank-grade Encrypted Session
        </div>
      </motion.div>
    </div>
  );
};

export default LoginPage;
