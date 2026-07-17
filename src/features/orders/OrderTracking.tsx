import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Bike, Check, MapPin, Clock, Phone, 
  Star, RefreshCw, AlertTriangle, ChevronRight, Home 
} from 'lucide-react';
import { useOrderStore, DeliveryStatus } from '../../store/orderStore';

export const OrderTracking: React.FC = () => {
  const navigate = useNavigate();
  const { activeOrder, updateOrderStatus, advanceStatus, cancelActiveOrder } = useOrderStore();
  const [autoSimulation, setAutoSimulation] = useState(false);

  // Auto-advance simulation timer
  useEffect(() => {
    if (!autoSimulation || !activeOrder) return;
    
    const timer = setInterval(() => {
      advanceStatus();
    }, 8000); // advance status every 8 seconds for fast-paced demo

    return () => clearInterval(timer);
  }, [autoSimulation, activeOrder]);

  if (!activeOrder) {
    return (
      <div className="max-w-md mx-auto text-center py-20 px-6 space-y-6">
        <span className="text-5xl block animate-bounce">🛵</span>
        <h2 className="font-poppins font-black text-2xl text-slate-800 dark:text-white">
          No active telemetry stream
        </h2>
        <p className="text-xs text-slate-400 max-w-sm mx-auto leading-relaxed">
          Palate coordinates are currently inactive. Order delicacies from our premium menu to initiate tracking.
        </p>
        <div className="flex gap-3 justify-center">
          <button 
            onClick={() => navigate('/restaurants')}
            className="px-6 py-2.5 bg-primary text-white text-xs font-bold rounded-full shadow-lg"
          >
            Expose Catalog
          </button>
          <button 
            onClick={() => navigate('/home')}
            className="px-6 py-2.5 bg-slate-100 dark:bg-neutral-900 border border-white/5 text-slate-600 dark:text-slate-300 text-xs font-bold rounded-full"
          >
            Palate Dashboard
          </button>
        </div>
      </div>
    );
  }

  const statuses: DeliveryStatus[] = ['Preparing', 'Cooking', 'Packed', 'Picked Up', 'Near You', 'Delivered'];
  const currentIndex = statuses.indexOf(activeOrder.status);

  // Coordinates of the rider based on active index
  // path coordinates: (50, 150) -> (150, 50) -> (250, 120) -> (350, 40)
  const riderCoordinates = [
    { x: 50, y: 150 },   // Preparing
    { x: 100, y: 100 },  // Cooking
    { x: 150, y: 50 },   // Packed
    { x: 200, y: 85 },   // Picked Up
    { x: 280, y: 100 },  // Near You
    { x: 350, y: 40 }    // Delivered
  ];

  const currentRiderPos = riderCoordinates[currentIndex] || riderCoordinates[0];

  return (
    <div className="max-w-4xl mx-auto px-6 py-8 space-y-8">
      {/* Top Banner */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-200 dark:border-white/5 pb-6">
        <div>
          <span className="text-xs text-primary font-bold uppercase tracking-wider block">Real-time Telemetry Portal</span>
          <h2 className="font-poppins font-black text-3xl tracking-tight text-slate-800 dark:text-white">
            Order Telemetry: {activeOrder.id}
          </h2>
        </div>

        {/* Manual/Auto Simulation Control */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setAutoSimulation(!autoSimulation)}
            className={`px-4 py-2 rounded-full text-xs font-bold border transition-colors cursor-pointer flex items-center gap-1.5 ${
              autoSimulation 
                ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-500' 
                : 'bg-white dark:bg-neutral-900 border-slate-200 dark:border-white/5 text-slate-500 dark:text-slate-400'
            }`}
          >
            <RefreshCw className={`w-3.5 h-3.5 ${autoSimulation ? 'animate-spin' : ''}`} />
            {autoSimulation ? 'Telemetry Auto-Simulation: Active' : 'Enable Auto-Simulation'}
          </button>
          
          <button
            onClick={advanceStatus}
            disabled={activeOrder.status === 'Delivered'}
            className="px-4 py-2 bg-primary hover:bg-primary-hover text-white text-xs font-bold rounded-full disabled:opacity-40 cursor-pointer"
          >
            Next Phase
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Columns - Map & Rider Card */}
        <div className="col-span-1 lg:col-span-2 space-y-6">
          
          {/* Map Canvas Card */}
          <div className="p-6 glass-panel border border-white/10 rounded-3xl space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="font-poppins font-black text-sm tracking-wide text-slate-400 uppercase">Interactive Delivery Vector</h3>
              <div className="flex items-center gap-1.5 text-xs font-bold text-slate-500">
                <Clock className="w-3.5 h-3.5 text-primary" />
                <span>ETA: {activeOrder.eta} mins remaining</span>
              </div>
            </div>

            {/* Simulated route SVG map */}
            <div className="h-64 w-full bg-slate-950 rounded-2xl border border-white/5 relative overflow-hidden flex items-center justify-center">
              <svg className="absolute inset-0 w-full h-full text-white/5" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <pattern id="grid-large" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#grid-large)" />
              </svg>

              {/* Dynamic Path tracking */}
              <svg className="w-full h-full absolute inset-0 z-10" viewBox="0 0 400 200">
                <path 
                  d="M 50 150 Q 150 50, 250 120 T 350 40" 
                  fill="none" 
                  stroke="rgba(255, 255, 255, 0.08)" 
                  strokeWidth="3"
                />
                <path 
                  d="M 50 150 Q 150 50, 250 120 T 350 40" 
                  fill="none" 
                  stroke="#FF6B00" 
                  strokeWidth="2.5" 
                  strokeDasharray="6, 6"
                  className="animate-[dash_8s_linear_infinite]"
                  style={{ strokeDashoffset: 100 }}
                />

                {/* Restaurant Hub */}
                <g transform="translate(50, 150)">
                  <circle r="8" fill="rgba(255, 184, 0, 0.2)" className="animate-ping" />
                  <circle r="5" fill="#FFB800" />
                  <text y="-10" textAnchor="middle" fill="#FFB800" fontSize="8" fontWeight="bold" fontFamily="Poppins">KITCHEN</text>
                </g>

                {/* User Residence */}
                <g transform="translate(350, 40)">
                  <circle r="8" fill="rgba(255, 61, 0, 0.2)" className="animate-ping" />
                  <circle r="5" fill="#FF3D00" />
                  <text y="-10" textAnchor="middle" fill="#FF3D00" fontSize="8" fontWeight="bold" fontFamily="Poppins">RESIDENCE</text>
                </g>

                {/* Moving Bicycle Rider Icon */}
                <motion.g 
                  animate={{ x: currentRiderPos.x, y: currentRiderPos.y }}
                  transition={{ type: 'spring', damping: 20, stiffness: 80 }}
                >
                  <circle r="14" fill="rgba(255, 107, 0, 0.2)" className="animate-pulse" />
                  <circle r="10" fill="#FF6B00" stroke="#fff" strokeWidth="1.5" />
                  <g transform="translate(-5, -5) scale(0.4)">
                    <path d="M19 17a2 2 0 1 1-4 0 2 2 0 0 1 4 0zM7 17a2 2 0 1 1-4 0 2 2 0 0 1 4 0zm11.5-6.5L15 6h-3v1.5h2.2l2.3 3H10.5L8.2 6.5C8 6.2 7.6 6 7.2 6H3v1.5h3.6l1.8 3H5a2 2 0 0 0-2 2v2h1.5v-2H17v2h1.5v-3.5c0-.6-.2-1.2-.5-1.5z" fill="#fff"/>
                  </g>
                </motion.g>
              </svg>

              <div className="absolute bottom-3 left-3 bg-black/60 backdrop-blur-md border border-white/10 rounded-lg px-2.5 py-1 text-[9px] font-bold text-slate-300 z-20">
                Palate: {activeOrder.items[0]?.restaurantName || 'Jono Kitchen'}
              </div>
            </div>
          </div>

          {/* Rider Card Profile */}
          {activeOrder.rider && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className="p-5 glass-panel border border-white/10 rounded-3xl flex items-center justify-between gap-4 shadow-lg"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-primary shadow-md flex-shrink-0">
                  <img src={activeOrder.rider.avatar} alt={activeOrder.rider.name} className="w-full h-full object-cover" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <h4 className="font-bold text-sm text-slate-800 dark:text-white">{activeOrder.rider.name}</h4>
                    <span className="text-[10px] text-slate-400 font-bold">🛵 {activeOrder.rider.vehicle}</span>
                  </div>
                  <p className="text-[10px] text-secondary font-bold flex items-center gap-1 mt-0.5">
                    ★ {activeOrder.rider.rating} Rating • Jono Elite Rider
                  </p>
                </div>
              </div>

              <a 
                href={`tel:${activeOrder.rider.phone}`}
                className="px-4 py-2.5 bg-primary/10 hover:bg-primary/20 text-primary text-xs font-bold rounded-full transition-colors cursor-pointer flex items-center gap-1"
              >
                <Phone className="w-3.5 h-3.5" />
                Call Partner
              </a>
            </motion.div>
          )}

        </div>

        {/* Right Column - Statuses timeline */}
        <div className="col-span-1 space-y-6">
          <div className="p-6 glass-panel border border-white/15 rounded-3xl space-y-5">
            <h3 className="font-poppins font-black text-sm tracking-wide text-slate-400 uppercase">Delivery Progress</h3>
            
            <div className="relative pl-6 space-y-6 border-l border-slate-200 dark:border-white/5">
              {statuses.map((status, idx) => {
                const isCompleted = idx <= currentIndex;
                const isCurrent = idx === currentIndex;

                return (
                  <div key={status} className="relative text-xs">
                    {/* Circle Indicator on line */}
                    <div className={`absolute -left-[31px] w-4.5 h-4.5 rounded-full border-2 flex items-center justify-center transition-colors ${
                      isCompleted 
                        ? 'bg-primary border-primary text-white' 
                        : 'bg-white dark:bg-neutral-900 border-slate-200 dark:border-white/5 text-slate-400'
                    }`}>
                      {isCompleted ? (
                        <Check className="w-3 h-3 text-white" />
                      ) : (
                        <div className="w-1.5 h-1.5 rounded-full bg-slate-300 dark:bg-neutral-800" />
                      )}
                    </div>

                    <div className="space-y-0.5">
                      <span className={`font-bold block ${
                        isCurrent ? 'text-primary text-sm' : isCompleted ? 'text-slate-800 dark:text-slate-200' : 'text-slate-400'
                      }`}>
                        {status}
                      </span>
                      <p className="text-[10px] text-slate-400 leading-normal">
                        {status === 'Preparing' && ' Palate instructions loading.'}
                        {status === 'Cooking' && ' Chef flame sealing the flavors.'}
                        {status === 'Packed' && ' Temperature locking the box.'}
                        {status === 'Picked Up' && ' Scoot transit initialized.'}
                        {status === 'Near You' && ' Bike range within 500 meters.'}
                        {status === 'Delivered' && ' Feast delivered. Enjoy premium.'}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <button
              onClick={cancelActiveOrder}
              className="w-full py-3 bg-red-500/10 hover:bg-red-500/20 text-red-500 text-xs font-bold rounded-2xl transition-colors cursor-pointer text-center"
            >
              Cancel Delivery
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderTracking;
