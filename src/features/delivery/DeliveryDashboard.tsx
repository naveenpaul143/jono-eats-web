import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Bike, CheckCircle, MapPin, Clock, 
  DollarSign, Activity, Settings, User 
} from 'lucide-react';
import { useOrderStore } from '../../store/orderStore';

export const DeliveryDashboard: React.FC = () => {
  const navigate = useNavigate();
  const { activeOrder, updateOrderStatus, advanceStatus } = useOrderStore();

  const [online, setOnline] = useState(true);
  const [earnings, setEarnings] = useState(240.80);
  const [tripsCompleted, setTripsCompleted] = useState(14);

  const handleToggleOnline = () => {
    setOnline(!online);
  };

  const handleUpdateStatusDirect = (status: any) => {
    updateOrderStatus(status);
  };

  return (
    <div className="max-w-5xl mx-auto px-6 py-8 space-y-8">
      {/* Header with online switch */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-200 dark:border-white/5 pb-6">
        <div>
          <span className="text-xs text-primary font-bold uppercase tracking-wider block">Fleet Partner Portal</span>
          <h2 className="font-poppins font-black text-3xl tracking-tight text-slate-800 dark:text-white">
            Rider Operations Desk
          </h2>
        </div>

        {/* Online Status Toggle switch */}
        <div className="flex items-center gap-3">
          <span className="text-xs font-bold text-slate-400 uppercase">Duty status:</span>
          <button
            onClick={handleToggleOnline}
            className={`w-14 h-7 rounded-full p-1 transition-colors duration-300 cursor-pointer ${
              online ? 'bg-emerald-500' : 'bg-slate-350 dark:bg-neutral-800'
            }`}
          >
            <div className={`w-5 h-5 rounded-full bg-white transition-transform duration-300 ${
              online ? 'translate-x-7' : 'translate-x-0'
            }`} />
          </button>
          <span className={`text-xs font-bold ${online ? 'text-emerald-500' : 'text-slate-400'}`}>
            {online ? 'ONLINE' : 'OFFLINE'}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left column - earnings cards */}
        <div className="col-span-1 space-y-6">
          {/* Earnings summary */}
          <div className="p-6 glass-panel border border-white/10 rounded-3xl space-y-5">
            <h3 className="font-poppins font-black text-sm tracking-wide text-slate-400 uppercase">Today's Earnings ledger</h3>
            
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center">
                <DollarSign className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] text-slate-400 font-bold block uppercase">Net Earnings</span>
                <span className="text-2xl font-poppins font-black text-slate-800 dark:text-white">${earnings.toFixed(2)}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 border-t border-slate-200 dark:border-white/5 pt-4 text-xs font-bold">
              <div>
                <span className="text-[10px] text-slate-400 uppercase block">Completed Trips</span>
                <span className="text-slate-800 dark:text-white">{tripsCompleted}</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 uppercase block">Active duty hours</span>
                <span className="text-slate-800 dark:text-white">6.2 Hours</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Columns - active order delivery assignment */}
        <div className="col-span-1 lg:col-span-2 space-y-6">
          
          {activeOrder ? (
            <div className="p-6 glass-panel border border-white/10 rounded-3xl space-y-5">
              <div className="flex justify-between items-center">
                <h3 className="font-poppins font-black text-lg text-slate-800 dark:text-white flex items-center gap-2">
                  <Activity className="w-5 h-5 text-primary" />
                  Assigned Delivery Job
                </h3>
                <span className="bg-primary/20 text-primary px-2.5 py-0.5 rounded-full font-bold text-[9px] uppercase font-poppins">
                  ETA {activeOrder.eta} min
                </span>
              </div>

              {/* Job summary */}
              <div className="p-4 bg-slate-50/50 dark:bg-white/5 border border-slate-200 dark:border-white/5 rounded-2xl space-y-2">
                <div className="flex justify-between items-center text-xs font-bold">
                  <span className="text-slate-400">Order ID:</span>
                  <span className="text-primary font-poppins">{activeOrder.id}</span>
                </div>
                <div className="flex justify-between items-center text-xs font-bold">
                  <span className="text-slate-400">Palate Source:</span>
                  <span className="text-slate-800 dark:text-white">{activeOrder.items[0]?.restaurantName || 'Gourmet Kitchen'}</span>
                </div>
                <div className="flex justify-between items-center text-xs font-bold">
                  <span className="text-slate-400">Delivery Residence:</span>
                  <span className="text-slate-800 dark:text-white truncate max-w-[200px]">{activeOrder.deliveryAddress}</span>
                </div>
              </div>

              {/* Status advancement switches */}
              <div className="space-y-2 pt-3 border-t border-slate-200 dark:border-white/5">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Update Delivery Telemetry Status</h4>
                
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2 pt-1.5">
                  <button 
                    onClick={() => handleUpdateStatusDirect('Cooking')}
                    className={`py-2 text-[10px] font-bold rounded-lg border transition-colors cursor-pointer text-center uppercase tracking-wider ${
                      activeOrder.status === 'Cooking' ? 'bg-primary border-primary text-white' : 'bg-white dark:bg-neutral-900 border-slate-200 dark:border-white/5 text-slate-500'
                    }`}
                  >
                    Cooking
                  </button>
                  <button 
                    onClick={() => handleUpdateStatusDirect('Packed')}
                    className={`py-2 text-[10px] font-bold rounded-lg border transition-colors cursor-pointer text-center uppercase tracking-wider ${
                      activeOrder.status === 'Packed' ? 'bg-primary border-primary text-white' : 'bg-white dark:bg-neutral-900 border-slate-200 dark:border-white/5 text-slate-500'
                    }`}
                  >
                    Packed
                  </button>
                  <button 
                    onClick={() => handleUpdateStatusDirect('Picked Up')}
                    className={`py-2 text-[10px] font-bold rounded-lg border transition-colors cursor-pointer text-center uppercase tracking-wider ${
                      activeOrder.status === 'Picked Up' ? 'bg-primary border-primary text-white' : 'bg-white dark:bg-neutral-900 border-slate-200 dark:border-white/5 text-slate-500'
                    }`}
                  >
                    Picked Up
                  </button>
                  <button 
                    onClick={() => handleUpdateStatusDirect('Near You')}
                    className={`py-2 text-[10px] font-bold rounded-lg border transition-colors cursor-pointer text-center uppercase tracking-wider ${
                      activeOrder.status === 'Near You' ? 'bg-primary border-primary text-white' : 'bg-white dark:bg-neutral-900 border-slate-200 dark:border-white/5 text-slate-500'
                    }`}
                  >
                    Near You
                  </button>
                  <button 
                    onClick={() => handleUpdateStatusDirect('Delivered')}
                    className={`py-2 text-[10px] font-bold rounded-lg border transition-colors cursor-pointer text-center uppercase tracking-wider ${
                      activeOrder.status === 'Delivered' ? 'bg-primary border-primary text-white' : 'bg-white dark:bg-neutral-900 border-slate-200 dark:border-white/5 text-slate-500'
                    }`}
                  >
                    Delivered
                  </button>
                  
                  <button 
                    onClick={advanceStatus}
                    className="py-2 bg-slate-900 text-white text-[10px] font-bold rounded-lg cursor-pointer text-center uppercase tracking-wider"
                  >
                    Next Phase
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="p-12 glass-panel border border-white/10 rounded-3xl text-center text-slate-450 space-y-3.5">
              <span className="text-4xl block animate-pulse">📦</span>
              <p className="text-xs font-bold uppercase tracking-wider">No assigned active delivery jobs</p>
              <p className="text-[10px] text-slate-400 max-w-xs mx-auto">
                Duty status is online. You will receive assignments as orders are routed.
              </p>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default DeliveryDashboard;
