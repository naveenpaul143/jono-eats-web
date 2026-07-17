import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, MapPin, Sparkles, Navigation, ArrowRight, ShieldCheck, Flame, Compass } from 'lucide-react';

interface FloatingOrder {
  id: string;
  name: string;
  item: string;
  time: string;
  location: string;
}

const INITIAL_ORDERS: FloatingOrder[] = [
  { id: '1', name: 'Naveen Paul.', item: 'A5 Wagyu Ribeye Steak', time: 'Just now', location: 'Tadepalligudem' },
  { id: '2', name: 'Singh Chris', item: 'Signature Dragon Roll', time: '1 min ago', location: 'Chennai' },
  { id: '3', name: 'Kiran Paul.', item: 'Burrata & Prosciutto Pizza', time: '3 mins ago', location: 'Kothuru' }
];

export const LandingPage: React.FC = () => {
  const navigate = useNavigate();
  const [locationInput, setLocationInput] = useState('');
  const [floatingOrders, setFloatingOrders] = useState<FloatingOrder[]>(INITIAL_ORDERS);
  const [showRider, setShowRider] = useState(true);

  // Periodic updates to floating order stream
  useEffect(() => {
    const names = ['Emma S.', 'Raj Patel', 'Kenji O.', 'Elena V.', 'Marcus L.'];
    const items = ['Maharaja Butter Chicken', 'Wild Mushroom Risotto', 'Truffle Honey Pizza', 'Cyber Spicy Tonkotsu Ramen'];
    const locations = ['Cyber City', 'Royal Gardens', 'Neo Tokyo', 'South District'];

    const interval = setInterval(() => {
      const newOrder: FloatingOrder = {
        id: Date.now().toString(),
        name: names[Math.floor(Math.random() * names.length)],
        item: items[Math.floor(Math.random() * items.length)],
        time: 'Just now',
        location: locations[Math.floor(Math.random() * locations.length)]
      };
      setFloatingOrders((prev) => [newOrder, ...prev.slice(0, 2)]);
    }, 6000);

    return () => clearInterval(interval);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (locationInput.trim()) {
      navigate('/home');
    } else {
      setLocationInput('742 Evergreen Terrace, Cyber City');
      setTimeout(() => navigate('/home'), 800);
    }
  };

  const handleQuickLoc = () => {
    setLocationInput('Neo Tokyo Executive Hub');
    setTimeout(() => {
      navigate('/home');
    }, 600);
  };

  return (
    <div className="relative min-h-[90vh] flex flex-col items-center justify-center px-4 overflow-hidden pt-10">
      
      {/* Ambient background glow points */}
      <div className="absolute top-20 left-1/4 w-96 h-96 rounded-full bg-primary/10 blur-[120px] animate-pulse-glow" />
      <div className="absolute bottom-20 right-1/4 w-[450px] h-[450px] rounded-full bg-secondary/5 blur-[150px] animate-pulse-glow" />

      {/* Floating food items (Slow 3D translation) */}
      <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden">
        {/* Floating Pizza */}
        <motion.div 
          initial={{ x: '10vw', y: '15vh', rotate: 0 }}
          animate={{ 
            y: ['15vh', '11vh', '15vh'],
            rotate: [0, 8, 0]
          }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          className="absolute hidden md:block w-36 h-36 rounded-full overflow-hidden border-4 border-white/10 shadow-2xl backdrop-blur-sm"
        >
          <img src="https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=256&auto=format&fit=crop" alt="Pizza" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end p-2 justify-center">
            <span className="text-[10px] font-bold text-white tracking-widest uppercase">Neapolitan</span>
          </div>
        </motion.div>

        {/* Floating Sushi */}
        <motion.div 
          initial={{ x: '82vw', y: '22vh', rotate: 12 }}
          animate={{ 
            y: ['22vh', '26vh', '22vh'],
            rotate: [12, -2, 12]
          }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          className="absolute hidden md:block w-32 h-32 rounded-2xl overflow-hidden border-4 border-white/10 shadow-2xl backdrop-blur-sm"
        >
          <img src="https://images.unsplash.com/photo-1579871494447-9811cf80d66c?q=80&w=256&auto=format&fit=crop" alt="Sushi" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end p-2 justify-center">
            <span className="text-[10px] font-bold text-white tracking-widest uppercase">Neo Sushi</span>
          </div>
        </motion.div>

        {/* Floating Burger */}
        <motion.div 
          initial={{ x: '8vw', y: '62vh', rotate: -15 }}
          animate={{ 
            y: ['62vh', '66vh', '62vh'],
            rotate: [-15, -8, -15]
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute hidden md:block w-28 h-28 rounded-full overflow-hidden border-4 border-white/10 shadow-2xl backdrop-blur-sm"
        >
          <img src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=256&auto=format&fit=crop" alt="Burger" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end p-2 justify-center">
            <span className="text-[10px] font-bold text-white tracking-widest uppercase">Gourmet Burger</span>
          </div>
        </motion.div>

        {/* Floating Matcha drink */}
        <motion.div 
          initial={{ x: '80vw', y: '68vh', rotate: 5 }}
          animate={{ 
            y: ['68vh', '63vh', '68vh'],
            rotate: [5, 15, 5]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute hidden md:block w-28 h-28 rounded-full overflow-hidden border-4 border-white/10 shadow-2xl backdrop-blur-sm"
        >
          <img src="https://images.unsplash.com/photo-1536256263959-770b48d82b0a?q=80&w=256&auto=format&fit=crop" alt="Drink" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end p-2 justify-center">
            <span className="text-[10px] font-bold text-white tracking-widest uppercase">Veda Drinks</span>
          </div>
        </motion.div>
      </div>

      {/* Main Content Card */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-4xl text-center z-20 flex flex-col items-center"
      >
        {/* Glow badge */}
        <div className="mb-6 flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-xs font-bold text-primary tracking-wide uppercase animate-pulse">
          <Sparkles className="w-3.5 h-3.5 text-secondary" />
          THE NEXT GENERATION OF FINE DINING DELIVERY
        </div>

        {/* Heading */}
        <h1 className="font-poppins font-black text-5xl md:text-7xl leading-tight tracking-tight mb-6">
          Premium Culinary <br className="hidden md:inline" />
          <span className="text-gradient-orange">Delivered In Light Speed.</span>
        </h1>

        <p className="text-slate-500 dark:text-slate-400 text-sm md:text-lg max-w-2xl mb-10 leading-relaxed font-medium">
          Experience gourmet meals from elite Michelin-tier kitchens and high-end local culinary houses, delivered to your door with interactive telemetry tracking.
        </p>

        {/* Dynamic Location Search Form */}
        <form 
          onSubmit={handleSearchSubmit} 
          className="w-full max-w-2xl bg-white/70 dark:bg-neutral-950/70 p-2 rounded-2xl md:rounded-full border border-slate-200 dark:border-white/10 shadow-2xl backdrop-blur-xl flex flex-col md:flex-row items-center gap-3 relative group focus-within:ring-2 focus-within:ring-primary/40 transition-all duration-300"
        >
          <div className="flex items-center gap-3 px-4 w-full md:flex-1 py-2 md:py-0">
            <MapPin className="w-5 h-5 text-primary animate-bounce" />
            <input 
              type="text" 
              placeholder="Enter your delivery coordinates..." 
              value={locationInput}
              onChange={(e) => setLocationInput(e.target.value)}
              className="bg-transparent text-sm w-full outline-none text-slate-800 dark:text-white font-medium placeholder-slate-400"
            />
            {locationInput && (
              <button 
                type="button" 
                onClick={() => setLocationInput('')}
                className="text-xs text-slate-400 hover:text-primary"
              >
                Clear
              </button>
            )}
          </div>

          <div className="flex w-full md:w-auto items-center justify-end gap-2 px-2 pb-2 md:pb-0">
            <button 
              type="button"
              onClick={handleQuickLoc}
              className="flex items-center gap-1 text-[10px] md:text-xs font-bold text-slate-500 hover:text-primary dark:text-slate-400 p-2 rounded-xl transition-colors hover:bg-slate-100 dark:hover:bg-neutral-900"
            >
              <Navigation className="w-3.5 h-3.5 text-secondary" />
              Locate Me
            </button>

            <button 
              type="submit"
              className="w-full md:w-auto px-6 py-3.5 bg-gradient-to-r from-primary to-accent hover:from-primary-hover hover:to-primary text-white font-bold text-sm rounded-xl md:rounded-full shadow-lg shadow-primary/20 hover:shadow-primary/40 flex items-center justify-center gap-2 hover:scale-105 transition-all cursor-pointer"
            >
              Find Gourmet
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </form>

        {/* Highlight Stats */}
        <div className="grid grid-cols-3 gap-4 md:gap-12 mt-16 max-w-lg w-full text-center">
          <div className="p-2">
            <h3 className="font-poppins font-black text-2xl md:text-3xl text-primary">15 Min</h3>
            <p className="text-[10px] md:text-xs font-medium text-slate-400">Average Delivery</p>
          </div>
          <div className="p-2 border-x border-slate-200 dark:border-white/5">
            <h3 className="font-poppins font-black text-2xl md:text-3xl text-secondary">4.9★</h3>
            <p className="text-[10px] md:text-xs font-medium text-slate-400">Average Dining Rating</p>
          </div>
          <div className="p-2">
            <h3 className="font-poppins font-black text-2xl md:text-3xl text-accent">100%</h3>
            <p className="text-[10px] md:text-xs font-medium text-slate-400">Premium Cuisines</p>
          </div>
        </div>
      </motion.div>

      {/* Floating Order Activity notifications (Bottom Right) */}
      <div className="fixed bottom-6 right-6 z-30 flex flex-col gap-3 max-w-sm pointer-events-none">
        <AnimatePresence>
          {floatingOrders.map((order) => (
            <motion.div
              key={order.id}
              initial={{ opacity: 0, x: 50, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 50, scale: 0.9 }}
              transition={{ duration: 0.4 }}
              className="p-3.5 glass-panel border border-white/10 rounded-2xl shadow-xl flex items-center gap-3 relative"
            >
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white text-xs font-black shadow-md">
                {order.name.charAt(0)}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[10px] font-bold text-slate-400 flex justify-between">
                  <span>{order.name} ({order.location})</span>
                  <span className="text-secondary">{order.time}</span>
                </p>
                <p className="text-xs font-semibold text-slate-800 dark:text-slate-200 truncate mt-0.5">
                  Ordered <span className="text-primary">{order.item}</span>
                </p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Animated Food Delivery Rider riding along bottom (Micro-interaction) */}
      {showRider && (
        <div className="absolute bottom-4 left-0 w-full overflow-hidden h-12 pointer-events-none">
          <motion.div
            initial={{ x: '-100px' }}
            animate={{ x: '105vw' }}
            transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
            className="flex items-center gap-1 text-[11px] font-bold text-slate-400"
          >
            <span className="text-xl">🛵</span>
            <span className="bg-slate-100 dark:bg-neutral-900 border border-white/5 px-2 py-0.5 rounded-full shadow-lg">
              Jono Rider Marcus en-route (12 min)
            </span>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default LandingPage;
