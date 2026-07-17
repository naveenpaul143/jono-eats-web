import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Search, Filter, ShieldCheck, Compass, SlidersHorizontal } from 'lucide-react';
import { MOCK_RESTAURANTS, Restaurant } from '../../data/mockData';

export const RestaurantListing: React.FC = () => {
  const navigate = useNavigate();
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [loading, setLoading] = useState(true);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSort, setSelectedSort] = useState<'rating' | 'time' | 'price'>('rating');
  const [showOnlyHighRated, setShowOnlyHighRated] = useState(false);
  const [visibleCount, setVisibleCount] = useState(4);

  useEffect(() => {
    const timer = setTimeout(() => {
      setRestaurants(MOCK_RESTAURANTS);
      setLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  const handleToggleFavorite = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setFavorites((prev) => 
      prev.includes(id) ? prev.filter((favId) => favId !== id) : [...prev, id]
    );
  };

  const handleLoadMore = () => {
    setLoading(true);
    setTimeout(() => {
      setVisibleCount((prev) => Math.min(prev + 4, restaurants.length));
      setLoading(false);
    }, 800);
  };

  const handleSortChange = (sort: 'rating' | 'time' | 'price') => {
    setSelectedSort(sort);
  };

  const processedRestaurants = restaurants
    .filter((r) => {
      const matchesSearch = r.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            r.cuisine.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesRating = !showOnlyHighRated || r.rating >= 4.8;
      return matchesSearch && matchesRating;
    })
    .sort((a, b) => {
      if (selectedSort === 'rating') return b.rating - a.rating;
      if (selectedSort === 'time') return a.deliveryTime - b.deliveryTime;
      if (selectedSort === 'price') return a.priceRange.length - b.priceRange.length;
      return 0;
    });

  const displayedRestaurants = processedRestaurants.slice(0, visibleCount);

  return (
    <div className="max-w-7xl mx-auto px-6 py-8 space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-200 dark:border-white/5 pb-6">
        <div>
          <h2 className="font-poppins font-black text-3xl tracking-tight text-slate-800 dark:text-white">
            Premium Dining Catalog
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Curated list of gourmet culinary venues with live tracking.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          <div className="flex items-center gap-2 bg-slate-100 dark:bg-neutral-900 border border-slate-200 dark:border-white/5 px-3 py-1.5 rounded-full w-full md:w-56 focus-within:border-primary/50 transition-colors">
            <Search className="w-3.5 h-3.5 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search catalog..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-transparent text-xs outline-none text-slate-800 dark:text-white w-full"
            />
          </div>

          <div className="flex items-center gap-1 bg-slate-100 dark:bg-neutral-900 border border-slate-200 dark:border-white/5 px-2.5 py-1.5 rounded-full text-xs font-bold text-slate-600 dark:text-slate-400">
            <SlidersHorizontal className="w-3 h-3 text-primary mr-1" />
            <button 
              onClick={() => handleSortChange('rating')} 
              className={`px-2 py-0.5 rounded-md ${selectedSort === 'rating' ? 'bg-primary text-white' : ''}`}
            >
              Rating
            </button>
            <button 
              onClick={() => handleSortChange('time')} 
              className={`px-2 py-0.5 rounded-md ${selectedSort === 'time' ? 'bg-primary text-white' : ''}`}
            >
              Speed
            </button>
            <button 
              onClick={() => handleSortChange('price')} 
              className={`px-2 py-0.5 rounded-md ${selectedSort === 'price' ? 'bg-primary text-white' : ''}`}
            >
              Price
            </button>
          </div>

          <button
            onClick={() => setShowOnlyHighRated(!showOnlyHighRated)}
            className={`px-4 py-2 rounded-full text-xs font-bold border transition-colors cursor-pointer flex items-center gap-1.5 ${
              showOnlyHighRated 
                ? 'bg-primary/10 border-primary/20 text-primary' 
                : 'bg-white dark:bg-neutral-900 border-slate-200 dark:border-white/5 text-slate-500 dark:text-slate-400'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            Super Rated (4.8+)
          </button>
        </div>
      </div>

      {loading && displayedRestaurants.length === 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="rounded-3xl border border-slate-200 dark:border-white/5 p-5 space-y-4 animate-pulse">
              <div className="h-44 bg-slate-200 dark:bg-neutral-800 rounded-2xl w-full" />
              <div className="h-4 bg-slate-200 dark:bg-neutral-800 rounded-md w-3/4" />
              <div className="h-3 bg-slate-200 dark:bg-neutral-800 rounded-md w-1/2" />
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <AnimatePresence>
            {displayedRestaurants.map((rest, idx) => (
              <motion.div
                key={rest.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: (idx % 4) * 0.05 }}
                whileHover={{ y: -6 }}
                onClick={() => navigate(`/restaurant/${rest.id}`)}
                className="rounded-3xl overflow-hidden glass-card border border-white/5 shadow-xl relative cursor-pointer group flex flex-col justify-between h-[360px]"
              >
                <div className="relative h-48 overflow-hidden z-0">
                  <img 
                    src={rest.image} 
                    alt={rest.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
                  
                  <div className="absolute top-3 left-3 px-3 py-1 bg-gradient-to-r from-primary to-accent rounded-full text-[9px] font-black text-white uppercase tracking-wider shadow-lg">
                    {rest.promoOffer.includes('FREE') ? 'PROMO' : 'DELUXE'}
                  </div>

                  <button
                    onClick={(e) => handleToggleFavorite(e, rest.id)}
                    className="absolute top-3 right-3 p-2 bg-white/10 backdrop-blur-md rounded-full border border-white/10 hover:bg-white/20 transition-colors z-10"
                  >
                    <motion.div
                      animate={favorites.includes(rest.id) ? { scale: [1, 1.4, 1] } : {}}
                      transition={{ duration: 0.3 }}
                    >
                      <Heart 
                        className={`w-4 h-4 transition-colors ${
                          favorites.includes(rest.id) ? 'fill-accent text-accent' : 'text-white'
                        }`} 
                      />
                    </motion.div>
                  </button>

                  <div className="absolute bottom-3 left-3">
                    <span className="text-[10px] text-white/90 font-bold uppercase tracking-wider block">
                      {rest.cuisine}
                    </span>
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between z-10 bg-white/90 dark:bg-neutral-950/90">
                  <div>
                    <h3 className="font-poppins font-black text-lg text-slate-800 dark:text-white leading-snug group-hover:text-primary transition-colors truncate">
                      {rest.name}
                    </h3>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-0.5 truncate">
                      {rest.promoOffer}
                    </p>
                  </div>

                  <div className="flex items-center justify-between border-t border-slate-100 dark:border-white/5 pt-3.5 mt-3">
                    <div className="flex items-center gap-1">
                      <span className="text-secondary font-black text-xs">★ {rest.rating}</span>
                      <span className="text-[10px] text-slate-400">({(rest.rating * 12).toFixed(0)})</span>
                    </div>
                    <div className="text-[10px] font-bold text-slate-500 dark:text-slate-400">
                      ⏱ {rest.deliveryTime} mins
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

      {displayedRestaurants.length < processedRestaurants.length && (
        <div className="flex justify-center pt-8">
          <button
            onClick={handleLoadMore}
            disabled={loading}
            className="px-6 py-3 bg-slate-100 dark:bg-neutral-900 border border-slate-200 dark:border-white/5 hover:border-primary/40 rounded-full text-xs font-bold text-slate-700 dark:text-slate-300 hover:text-primary transition-all cursor-pointer shadow-md flex items-center gap-2"
          >
            {loading ? (
              <span className="w-3.5 h-3.5 border-2 border-primary border-t-transparent rounded-full animate-spin" />
            ) : (
              <Compass className="w-3.5 h-3.5" />
            )}
            {loading ? 'Consulting Palate Engines...' : 'Expose More Kitchens'}
          </button>
        </div>
      )}
    </div>
  );
};

export default RestaurantListing;
