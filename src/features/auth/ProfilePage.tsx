import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { User, MapPin, Mail, Phone, Clock, Plus, Landmark, Award } from 'lucide-react';
import { useAuthStore } from '../../store/authStore';
import { useOrderStore } from '../../store/orderStore';

export const ProfilePage: React.FC = () => {
  const navigate = useNavigate();
  const { user, addAddress } = useAuthStore();
  const { pastOrders } = useOrderStore();

  const [showAddAddress, setShowAddAddress] = useState(false);
  const [newLabel, setNewLabel] = useState<'Home' | 'Work' | 'Other'>('Home');
  const [newAddrText, setNewAddrText] = useState('');

  const handleCreateAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAddrText.trim()) return;
    addAddress({
      label: newLabel,
      address: newAddrText,
    });
    setNewAddrText('');
    setShowAddAddress(false);
  };

  if (!user) {
    return (
      <div className="text-center py-20">
        <p className="text-sm text-slate-400">Authentication required.</p>
        <button onClick={() => navigate('/login')} className="mt-4 px-6 py-2 bg-primary text-white text-xs font-bold rounded-full">Sign In</button>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-6 py-8 space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-200 dark:border-white/5 pb-6">
        <div>
          <span className="text-xs text-primary font-bold uppercase tracking-wider block">Gourmet User Profile</span>
          <h2 className="font-poppins font-black text-3xl tracking-tight text-slate-800 dark:text-white">
            Palate Profile Hub
          </h2>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column - User Info & Address Manager */}
        <div className="col-span-1 lg:col-span-2 space-y-6">
          {/* User Info Details card */}
          <div className="p-6 glass-panel border border-white/10 rounded-3xl space-y-5">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-primary shadow-md flex-shrink-0">
                <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
              </div>
              <div>
                <h3 className="font-poppins font-black text-xl text-slate-800 dark:text-white leading-tight">{user.name}</h3>
                <p className="text-xs text-primary font-bold flex items-center gap-1 mt-0.5">
                  <Award className="w-3.5 h-3.5 fill-primary text-secondary" />
                  Jono Club Black Member
                </p>
              </div>
            </div>

            <div className="border-t border-slate-200 dark:border-white/5 pt-4 space-y-3 text-xs text-slate-500 dark:text-slate-400">
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-slate-400" />
                <span className="text-slate-800 dark:text-slate-200 font-semibold">{user.email}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-slate-400" />
                <span className="text-slate-800 dark:text-slate-200 font-semibold">{user.phone}</span>
              </div>
            </div>
          </div>

          {/* Saved Addresses card */}
          <div className="p-6 glass-panel border border-white/10 rounded-3xl space-y-4">
            <div className="flex justify-between items-center">
              <h4 className="font-poppins font-black text-sm tracking-wide text-slate-400 uppercase">Registered Coordinates</h4>
              <button 
                onClick={() => setShowAddAddress(!showAddAddress)}
                className="text-xs font-bold text-primary hover:underline flex items-center gap-0.5"
              >
                <Plus className="w-3.5 h-3.5" /> Add Address
              </button>
            </div>

            <div className="space-y-3">
              {user.addresses.map(addr => (
                <div key={addr.id} className="p-4 bg-slate-50/50 dark:bg-white/5 border border-slate-200 dark:border-white/5 rounded-2xl flex gap-3 items-start">
                  <MapPin className="w-4 h-4 text-primary mt-0.5" />
                  <div className="space-y-1">
                    <span className="text-xs font-black text-slate-800 dark:text-white flex items-center gap-2">
                      {addr.label}
                      {addr.isDefault && <span className="text-[8px] bg-primary/20 text-primary px-2 py-0.5 rounded-full font-bold">DEFAULT</span>}
                    </span>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-normal">{addr.address}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Add Address Form overlay */}
            {showAddAddress && (
              <form onSubmit={handleCreateAddress} className="p-4 bg-white dark:bg-neutral-900 border border-slate-200 dark:border-white/5 rounded-2xl space-y-3 animate-in fade-in slide-in-from-top-2 duration-200">
                <div className="grid grid-cols-3 gap-2">
                  {(['Home', 'Work', 'Other'] as const).map(lbl => (
                    <button
                      key={lbl}
                      type="button"
                      onClick={() => setNewLabel(lbl)}
                      className={`py-1.5 text-xs font-bold rounded-lg border transition-colors cursor-pointer text-center uppercase tracking-wider ${
                        newLabel === lbl 
                          ? 'bg-primary border-primary text-white' 
                          : 'bg-slate-50 dark:bg-neutral-800 border-slate-200 dark:border-white/5 text-slate-500'
                      }`}
                    >
                      {lbl}
                    </button>
                  ))}
                </div>
                <input 
                  type="text" 
                  placeholder="Street Address, Building, Cyber City..." 
                  required
                  value={newAddrText}
                  onChange={(e) => setNewAddrText(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-neutral-800 border border-slate-200 dark:border-white/5 rounded-xl px-3 py-2.5 text-xs text-slate-800 dark:text-white outline-none focus:border-primary"
                />
                <div className="flex gap-2 justify-end">
                  <button 
                    type="button" 
                    onClick={() => setShowAddAddress(false)}
                    className="px-4 py-1.5 bg-slate-100 dark:bg-neutral-800 text-slate-500 text-xs font-bold rounded-xl"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit" 
                    className="px-4 py-1.5 bg-primary text-white text-xs font-bold rounded-xl"
                  >
                    Save
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* Right Column - Past Orders history */}
        <div className="col-span-1 space-y-6">
          <div className="p-6 glass-panel border border-white/15 rounded-3xl space-y-4">
            <h4 className="font-poppins font-black text-sm tracking-wide text-slate-400 uppercase">Feast Ledger</h4>
            
            <div className="space-y-3.5 max-h-[350px] overflow-y-auto no-scrollbar">
              {pastOrders.map(order => (
                <div key={order.id} className="p-3.5 bg-slate-50/50 dark:bg-white/5 border border-slate-200 dark:border-white/5 rounded-2xl space-y-2">
                  <div className="flex justify-between items-center text-[10px] font-bold text-slate-400">
                    <span>{order.timestamp}</span>
                    <span className="text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded-full">{order.status}</span>
                  </div>
                  <div>
                    <h5 className="font-bold text-xs truncate text-slate-800 dark:text-white">{order.items[0]?.name}</h5>
                    {order.items.length > 1 && <span className="text-[9px] text-slate-400">+{order.items.length - 1} more items</span>}
                  </div>
                  <div className="flex justify-between items-center pt-2 border-t border-slate-200 dark:border-white/5 text-xs font-bold">
                    <span className="text-slate-400">Charge:</span>
                    <span className="font-poppins text-primary">${order.total.toFixed(2)}</span>
                  </div>
                </div>
              ))}

              {pastOrders.length === 0 && (
                <div className="text-center py-8 text-slate-400 text-xs">
                  No previous orders logged in ledger.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
