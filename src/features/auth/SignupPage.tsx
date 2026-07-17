import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { User, Mail, Lock, ArrowRight, ShieldCheck } from 'lucide-react';
import { useAuthStore } from '../../store/authStore';

export const SignupPage: React.FC = () => {
  const navigate = useNavigate();
  const { login } = useAuthStore();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      login(email || 'demo@jono.io', name || 'New User');
      setLoading(false);
      navigate('/home');
    }, 1200);
  };

  return (
    <div className="relative min-h-[85vh] flex items-center justify-center px-4 py-8">
      <div className="absolute w-[400px] h-[400px] rounded-full bg-secondary/5 blur-[100px] top-1/4 right-1/3 -z-10" />

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md p-8 glass-panel border border-white/10 rounded-3xl shadow-2xl relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-secondary to-accent" />

        <div className="text-center mb-8">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold text-2xl mx-auto shadow-lg shadow-primary/20 mb-4">
            J
          </div>
          <h2 className="font-poppins font-black text-2xl tracking-tight text-slate-800 dark:text-white">
            Create Premium Account
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Join the elite circle of epicures and gourmet dining.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Full Name */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-400 dark:text-slate-400 uppercase tracking-wider block">
              Full Name
            </label>
            <div className="flex items-center gap-3 bg-slate-50 dark:bg-neutral-900 border border-slate-200 dark:border-white/5 rounded-2xl px-4 py-3 focus-within:border-primary/50 transition-colors">
              <User className="w-4 h-4 text-slate-400" />
              <input 
                type="text" 
                placeholder="Alex Mercer" 
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="bg-transparent text-sm w-full outline-none text-slate-800 dark:text-white"
              />
            </div>
          </div>

          {/* Email */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-400 dark:text-slate-400 uppercase tracking-wider block">
              Email Address
            </label>
            <div className="flex items-center gap-3 bg-slate-50 dark:bg-neutral-900 border border-slate-200 dark:border-white/5 rounded-2xl px-4 py-3 focus-within:border-primary/50 transition-colors">
              <Mail className="w-4 h-4 text-slate-400" />
              <input 
                type="email" 
                placeholder="alex.mercer@gmail.com" 
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-transparent text-sm w-full outline-none text-slate-800 dark:text-white"
              />
            </div>
          </div>

          {/* Password */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-400 dark:text-slate-400 uppercase tracking-wider block">
              Choose Password
            </label>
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

          {/* Submit */}
          <button 
            type="submit"
            disabled={loading}
            className="w-full py-3.5 bg-gradient-to-r from-primary to-accent hover:from-primary-hover hover:to-primary text-white text-sm font-bold rounded-2xl flex items-center justify-center gap-2 shadow-lg shadow-primary/20 hover:scale-[1.01] hover:shadow-primary/40 transition-all cursor-pointer disabled:opacity-50"
          >
            {loading ? 'Registering...' : 'Request Invitation'}
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <p className="text-center text-xs text-slate-400 mt-6">
          Already have an account?{' '}
          <Link to="/login" className="text-primary font-bold hover:underline">
            Sign In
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

export default SignupPage;
