import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  TrendingUp, Users, ShoppingBag, Wallet, 
  Settings, CheckCircle, Clock, ShieldAlert, Sparkles 
} from 'lucide-react';
import { useOrderStore, ActiveOrder } from '../../store/orderStore';

interface LiveOrderFeed {
  id: string;
  item: string;
  restaurant: string;
  amount: number;
  time: string;
}

export const AdminDashboard: React.FC = () => {
  const { pastOrders, updateOrderStatus } = useOrderStore();
  const [revenue, setRevenue] = useState(1280.50);
  const [ordersCount, setOrdersCount] = useState(48);
  const [liveFeed, setLiveFeed] = useState<LiveOrderFeed[]>([
    { id: 'fd-102', item: 'Signature Dragon Roll', restaurant: 'Neo Tokyo Sushi Lounge', amount: 19.50, time: 'Just now' },
    { id: 'fd-101', item: 'Wild Mushroom Risotto', restaurant: 'Gourmet Truffle Bistro', amount: 28.00, time: '2 mins ago' }
  ]);

  // Simulate incremental stats updates to represent real-time dashboard analytics
  useEffect(() => {
    const timer = setInterval(() => {
      // Add fake order to feed
      const items = ['Wagyu Ribeye Steak', 'Maharaja Butter Chicken', 'Burrata Pizza', 'Tonkotsu Ramen'];
      const restaurants = ['Gourmet Truffle Bistro', 'Spicy Maharaja Taj', 'Bella Napoli Woodfired', 'Neo Tokyo Sushi Lounge'];
      const prices = [48.00, 18.99, 22.50, 22.00];
      const randomIdx = Math.floor(Math.random() * items.length);

      const newFeedItem: LiveOrderFeed = {
        id: `fd-${Math.floor(103 + Math.random() * 900)}`,
        item: items[randomIdx],
        restaurant: restaurants[randomIdx],
        amount: prices[randomIdx],
        time: 'Just now'
      };

      setLiveFeed(prev => [newFeedItem, ...prev.slice(0, 3)]);
      setRevenue(prev => prev + prices[randomIdx]);
      setOrdersCount(prev => prev + 1);
    }, 9000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-6 py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-200 dark:border-white/5 pb-6">
        <div>
          <span className="text-xs text-primary font-bold uppercase tracking-wider block">Enterprise Hub Dashboard</span>
          <h2 className="font-poppins font-black text-3xl tracking-tight text-slate-800 dark:text-white">
            Jono eats Admin HQ
          </h2>
        </div>
      </div>

      {/* Metric Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        
        {/* Metric 1 */}
        <div className="p-5 glass-panel border border-white/10 rounded-3xl space-y-3">
          <div className="flex justify-between items-center text-slate-400">
            <span className="text-[10px] font-bold uppercase tracking-wider">Gross Revenues</span>
            <TrendingUp className="w-4 h-4 text-emerald-500" />
          </div>
          <h3 className="font-poppins font-black text-2xl text-slate-800 dark:text-white">
            ${revenue.toFixed(2)}
          </h3>
          <p className="text-[10px] text-emerald-500 font-bold flex items-center gap-1">
            +18.2% from previous cycle
          </p>
        </div>

        {/* Metric 2 */}
        <div className="p-5 glass-panel border border-white/10 rounded-3xl space-y-3">
          <div className="flex justify-between items-center text-slate-400">
            <span className="text-[10px] font-bold uppercase tracking-wider">Active Transactions</span>
            <ShoppingBag className="w-4 h-4 text-primary" />
          </div>
          <h3 className="font-poppins font-black text-2xl text-slate-800 dark:text-white">
            {ordersCount} Orders
          </h3>
          <p className="text-[10px] text-primary font-bold flex items-center gap-1">
            +4.5% peak hour delta
          </p>
        </div>

        {/* Metric 3 */}
        <div className="p-5 glass-panel border border-white/10 rounded-3xl space-y-3">
          <div className="flex justify-between items-center text-slate-400">
            <span className="text-[10px] font-bold uppercase tracking-wider">Active Users</span>
            <Users className="w-4 h-4 text-secondary" />
          </div>
          <h3 className="font-poppins font-black text-2xl text-slate-800 dark:text-white">
            1,482 Active
          </h3>
          <p className="text-[10px] text-secondary font-bold flex items-center gap-1">
            98.5% user retention score
          </p>
        </div>

        {/* Metric 4 */}
        <div className="p-5 glass-panel border border-white/10 rounded-3xl space-y-3">
          <div className="flex justify-between items-center text-slate-400">
            <span className="text-[10px] font-bold uppercase tracking-wider">Fleet Partner status</span>
            <Settings className="w-4 h-4 text-slate-500" />
          </div>
          <h3 className="font-poppins font-black text-2xl text-slate-800 dark:text-white">
            32 Online
          </h3>
          <p className="text-[10px] text-slate-400 font-bold flex items-center gap-1">
            Average range time: 14m
          </p>
        </div>

      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Columns - Revenue chart & past orders list */}
        <div className="col-span-1 lg:col-span-2 space-y-6">
          
          {/* Revenue Chart Simulation Card */}
          <div className="p-6 glass-panel border border-white/10 rounded-3xl space-y-4">
            <h3 className="font-poppins font-black text-sm tracking-wide text-slate-400 uppercase">Hourly Revenue Peak Telemetry</h3>
            
            {/* SVG graph */}
            <div className="h-56 w-full bg-slate-900/60 rounded-2xl border border-white/5 relative overflow-hidden flex items-end p-2 justify-center">
              <svg className="absolute inset-0 w-full h-full text-white/5" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <pattern id="chart-grid" width="30" height="30" patternUnits="userSpaceOnUse">
                    <path d="M 30 0 L 0 0 0 30" fill="none" stroke="currentColor" strokeWidth="0.5" />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#chart-grid)" />
              </svg>

              <svg className="w-full h-44 absolute bottom-6 inset-x-0" viewBox="0 0 500 150" preserveAspectRatio="none">
                {/* Area under curve */}
                <path 
                  d="M 0 130 C 80 120, 150 40, 220 50 C 300 60, 380 120, 500 20 L 500 150 L 0 150 Z" 
                  fill="rgba(255, 107, 0, 0.1)" 
                />
                {/* Curve */}
                <path 
                  d="M 0 130 C 80 120, 150 40, 220 50 C 300 60, 380 120, 500 20" 
                  fill="none" 
                  stroke="#FF6B00" 
                  strokeWidth="3.5" 
                />
                
                {/* Nodes */}
                <circle cx="220" cy="50" r="5" fill="#FF6B00" />
                <circle cx="500" cy="20" r="5" fill="#FFB800" />
              </svg>

              <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-md border border-white/10 rounded-lg px-2.5 py-1 text-[9px] font-bold text-slate-300 z-20">
                Peak: $148.50/hr at 12:00 PM
              </div>
            </div>
          </div>

          {/* Past Orders Table */}
          <div className="p-6 glass-panel border border-white/10 rounded-3xl space-y-4">
            <h3 className="font-poppins font-black text-sm tracking-wide text-slate-400 uppercase">Recent System Ledger Entries</h3>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-white/5 text-slate-400 font-bold uppercase tracking-wider">
                    <th className="pb-3.5 pl-2">ID</th>
                    <th className="pb-3.5">Customer</th>
                    <th className="pb-3.5">Restaurant</th>
                    <th className="pb-3.5">Grand Total</th>
                    <th className="pb-3.5 pr-2">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-white/5">
                  {pastOrders.map(o => (
                    <tr key={o.id} className="hover:bg-slate-50 dark:hover:bg-white/5 transition-colors">
                      <td className="py-3 pl-2 font-bold font-poppins text-primary">{o.id}</td>
                      <td className="py-3 font-semibold">Alex Mercer</td>
                      <td className="py-3 text-slate-500 dark:text-slate-400 truncate max-w-[130px]">{o.items[0]?.restaurantName || 'Gourmet Kitchen'}</td>
                      <td className="py-3 font-poppins font-bold">${o.total.toFixed(2)}</td>
                      <td className="py-3 pr-2">
                        <span className="bg-emerald-500/10 text-emerald-500 border border-emerald-500/25 px-2 py-0.5 rounded-full font-bold">
                          {o.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>

        {/* Right Column - Live streaming orders feed */}
        <div className="col-span-1 space-y-6">
          <div className="p-6 glass-panel border border-white/15 rounded-3xl space-y-4">
            <div className="flex justify-between items-center">
              <h4 className="font-poppins font-black text-sm tracking-wide text-slate-400 uppercase">Live Transaction Stream</h4>
              <span className="w-2.5 h-2.5 bg-accent rounded-full animate-ping" />
            </div>

            <div className="space-y-4">
              <AnimatePresence>
                {liveFeed.map(feed => (
                  <motion.div
                    key={feed.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0 }}
                    className="p-3 bg-slate-50/50 dark:bg-white/5 border border-slate-200 dark:border-white/5 rounded-2xl flex justify-between items-start gap-3"
                  >
                    <div className="space-y-1 min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="text-[9px] text-primary font-bold font-poppins">{feed.id}</span>
                        <span className="text-[10px] text-slate-400">{feed.time}</span>
                      </div>
                      <h5 className="font-bold text-xs truncate text-slate-800 dark:text-white">{feed.item}</h5>
                      <p className="text-[9px] text-slate-400 truncate">{feed.restaurant}</p>
                    </div>
                    <span className="font-poppins font-bold text-xs text-secondary">
                      +${feed.amount.toFixed(2)}
                    </span>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default AdminDashboard;
