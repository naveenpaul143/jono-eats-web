import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Sparkles, RotateCcw, Clock, ShieldAlert, 
  Flame, Award, TrendingUp, ChevronRight 
} from 'lucide-react';
import { MOCK_RESTAURANTS, Restaurant, FoodItem } from '../../data/mockData';
import { useCartStore } from '../../store/cartStore';
import { useAuthStore } from '../../store/authStore';

export const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const { addItem } = useCartStore();
  const { user } = useAuthStore();
  const [selectedCuisine, setSelectedCuisine] = useState('All');

  const cuisines = ['All', 'Japanese', 'French', 'Indian', 'Italian', 'Healthy'];

  // AI suggestions list
  const aiSuggestions = [
    {
      id: 'food-1',
      name: 'Wagyu Ribeye Steak',
      price: 48.00,
      image: 'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=256&auto=format&fit=crop',
      restaurantId: 'rest-1',
      restaurantName: 'Gourmet Truffle Bistro',
      reason: 'Pairs with your love for fine dining'
    },
    {
      id: 'food-5',
      name: 'Tonkotsu Ramen',
      price: 22.00,
      image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?q=80&w=256&auto=format&fit=crop',
      restaurantId: 'rest-2',
      restaurantName: 'Neo Tokyo Sushi Lounge',
      reason: 'Perfect warm bowl for late night study'
    },
    {
      id: 'food-7',
      name: 'Maharaja Butter Chicken',
      price: 18.99,
      image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?q=80&w=256&auto=format&fit=crop',
      restaurantId: 'rest-3',
      restaurantName: 'Spicy Maharaja Taj',
      reason: 'Popular in Cyber City right now'
    }
  ];

  const handleQuickReorder = (food: typeof aiSuggestions[0]) => {
    addItem({
      id: food.id,
      name: food.name,
      price: food.price,
      image: food.image,
      restaurantId: food.restaurantId,
      restaurantName: food.restaurantName
    });
    // Trigger floating alert or redirect
  };

  const filteredRestaurants = selectedCuisine === 'All' 
    ? MOCK_RESTAURANTS 
    : MOCK_RESTAURANTS.filter(r => r.cuisine.toLowerCase().includes(selectedCuisine.toLowerCase()));

  return (
    <div className="max-w-7xl mx-auto px-6 py-8 space-y-12">
      
      {/* Welcome Banner */}
      <motion.div 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-3xl p-8 bg-gradient-to-r from-slate-900 via-neutral-900 to-slate-950 text-white border border-white/5 shadow-2xl flex flex-col md:flex-row justify-between items-center gap-6"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_120%,rgba(255,107,0,0.15),transparent_50%)]" />
        
        <div className="space-y-3 z-10 text-center md:text-left">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/20 border border-primary/30 text-xs font-bold text-primary">
            <Sparkles className="w-3.5 h-3.5 text-secondary" />
            AI PERSONALIZED PORTAL ACTIVE
          </div>
          <h2 className="font-poppins font-black text-3xl md:text-4xl tracking-tight">
            Bonjour, {user?.name || 'Alex'}!
          </h2>
          <p className="text-sm text-slate-400 max-w-md">
            Our predictive engines recommend premium dining suggestions based on your palate settings.
          </p>
        </div>

        <div className="z-10 flex gap-4 w-full md:w-auto">
          {/* Quick Stats card */}
          <div className="flex-1 md:flex-initial p-4 rounded-2xl bg-white/5 border border-white/5 backdrop-blur-md text-center">
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Wallet Balance</span>
            <span className="text-xl font-bold font-poppins text-secondary">${user?.walletBalance.toFixed(2) || '0.00'}</span>
          </div>
          <div className="flex-1 md:flex-initial p-4 rounded-2xl bg-white/5 border border-white/5 backdrop-blur-md text-center">
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Total Orders</span>
            <span className="text-xl font-bold font-poppins text-primary">12 Orders</span>
          </div>
        </div>
      </motion.div>

      {/* Smart Quick Reorder */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <RotateCcw className="w-5 h-5 text-secondary" />
          <h3 className="font-poppins font-extrabold text-xl tracking-tight">Smart Quick Reorder</h3>
        </div>
        
        <motion.div 
          whileHover={{ scale: 1.01 }}
          className="p-5 rounded-2xl glass-card border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-xl overflow-hidden shadow-lg border border-white/10">
              <img src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=256&auto=format&fit=crop" alt="Salmon" className="w-full h-full object-cover" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-primary font-bold">PREVIOUS ORDER</span>
                <span className="text-[10px] text-slate-400">Order from Gourmet Truffle Bistro</span>
              </div>
              <h4 className="font-bold text-base text-slate-800 dark:text-white">Smoked Salmon Carpaccio</h4>
              <p className="text-xs text-slate-500">$24.50 • Delivered 2 hours ago</p>
            </div>
          </div>
          <button 
            onClick={() => handleQuickReorder(aiSuggestions[0])}
            className="px-5 py-2.5 bg-primary hover:bg-primary-hover text-white text-xs font-bold rounded-full shadow-lg shadow-primary/20 hover:scale-105 transition-all cursor-pointer flex items-center gap-1"
          >
            Reorder Instantly
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </motion.div>
      </div>

      {/* AI Palate Recommendations */}
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-primary" />
            <h3 className="font-poppins font-extrabold text-xl tracking-tight">AI Palate Recommendations</h3>
          </div>
          <span className="text-xs text-primary font-bold flex items-center gap-1 cursor-pointer hover:underline">
            Tweak Palate Profile <ChevronRight className="w-3 h-3" />
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {aiSuggestions.map((food, idx) => (
            <motion.div
              key={food.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -5 }}
              className="p-5 rounded-3xl glass-card border border-white/5 relative overflow-hidden flex flex-col justify-between h-64"
            >
              {/* Image background block */}
              <div className="absolute top-0 right-0 w-24 h-24 rounded-bl-3xl overflow-hidden border-l border-b border-white/10 z-0">
                <img src={food.image} alt={food.name} className="w-full h-full object-cover" />
              </div>

              {/* Tag logic */}
              <div className="z-10 bg-primary/10 border border-primary/20 text-[10px] font-bold text-primary px-2.5 py-1 rounded-full w-fit">
                {food.reason}
              </div>

              <div className="z-10 mt-12 space-y-1">
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">{food.restaurantName}</p>
                <h4 className="font-poppins font-black text-lg text-slate-800 dark:text-white leading-tight">{food.name}</h4>
                <p className="text-sm font-bold font-poppins text-secondary">${food.price.toFixed(2)}</p>
              </div>

              <div className="z-10 flex gap-2 mt-4 pt-4 border-t border-slate-200 dark:border-white/5">
                <button 
                  onClick={() => handleQuickReorder(food)}
                  className="flex-1 py-2 bg-primary/10 hover:bg-primary/20 text-primary text-xs font-bold rounded-xl transition-colors cursor-pointer text-center"
                >
                  Quick Add
                </button>
                <button 
                  onClick={() => navigate(`/food/${food.id}`)}
                  className="px-3 py-2 bg-slate-100 dark:bg-neutral-800 hover:bg-slate-200 dark:hover:bg-neutral-700 text-xs font-bold rounded-xl text-slate-600 dark:text-slate-200 transition-colors cursor-pointer text-center"
                >
                  Inspect
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Cuisine Quick Filter Chips */}
      <div className="flex items-center justify-between border-t border-slate-200 dark:border-white/5 pt-8">
        <h3 className="font-poppins font-extrabold text-xl tracking-tight">Explore Top Kitchens</h3>
        <div className="flex gap-2 overflow-x-auto pb-1 max-w-[70%] no-scrollbar">
          {cuisines.map(c => (
            <button
              key={c}
              onClick={() => setSelectedCuisine(c)}
              className={`px-4 py-1.5 rounded-full text-xs font-bold border transition-all cursor-pointer whitespace-nowrap ${
                selectedCuisine === c 
                  ? 'bg-primary border-primary text-white shadow-lg shadow-primary/20' 
                  : 'bg-white dark:bg-neutral-900 border-slate-200 dark:border-white/5 text-slate-600 dark:text-slate-400 hover:border-slate-300 dark:hover:border-white/20'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Restaurant Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredRestaurants.map((rest, idx) => (
          <motion.div
            key={rest.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: idx * 0.05 }}
            whileHover={{ y: -5 }}
            onClick={() => navigate(`/restaurant/${rest.id}`)}
            className="rounded-3xl overflow-hidden glass-card border border-white/5 cursor-pointer shadow-xl group flex flex-col h-full"
          >
            {/* Image section */}
            <div className="relative h-44 overflow-hidden">
              <img 
                src={rest.image} 
                alt={rest.name} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              
              {/* Promo offer badge */}
              <div className="absolute top-3 left-3 bg-gradient-to-r from-primary to-accent text-white text-[9px] font-black px-2.5 py-1 rounded-full shadow-lg">
                {rest.promoOffer.includes('COMPLIMENTARY') ? 'GIFT' : 'OFFER'}
              </div>

              {/* Cuisine Tag bottom left */}
              <div className="absolute bottom-3 left-3">
                <span className="text-[10px] text-white/90 font-bold uppercase tracking-wider block">{rest.cuisine}</span>
              </div>
            </div>

            {/* Restaurant Meta */}
            <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
              <div>
                <h4 className="font-poppins font-black text-lg text-slate-800 dark:text-white leading-tight group-hover:text-primary transition-colors">
                  {rest.name}
                </h4>
                <div className="flex items-center gap-3 mt-1.5 text-xs text-slate-500 dark:text-slate-400">
                  <span className="font-bold text-secondary">★ {rest.rating}</span>
                  <span>•</span>
                  <span>{rest.deliveryTime} mins</span>
                  <span>•</span>
                  <span className="font-bold text-slate-600 dark:text-slate-300">{rest.priceRange}</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-1">
                {rest.tags.slice(0, 2).map(t => (
                  <span key={t} className="text-[9px] font-bold bg-slate-100 dark:bg-white/5 border border-white/5 text-slate-500 dark:text-slate-400 px-2 py-0.5 rounded-full">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default HomePage;
