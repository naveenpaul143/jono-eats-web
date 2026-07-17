import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, MapPin, ChevronRight, Clock, Star, Flame, ShoppingBag } from 'lucide-react';
import { MOCK_RESTAURANTS, FoodItem } from '../../data/mockData';
import { useCartStore } from '../../store/cartStore';

interface RestaurantDetailsProps {
  onOpenCart: () => void;
}

export const RestaurantDetails: React.FC<RestaurantDetailsProps> = ({ onOpenCart }) => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addItem, items } = useCartStore();
  const [searchQuery, setSearchQuery] = useState('');

  const restaurant = MOCK_RESTAURANTS.find(r => r.id === id) || MOCK_RESTAURANTS[0];

  const handleAddFoodItem = (food: FoodItem) => {
    addItem({
      id: food.id,
      name: food.name,
      price: food.price,
      image: food.image,
      restaurantId: restaurant.id,
      restaurantName: restaurant.name
    });
  };

  const filteredMenu = restaurant.featuredMenu.filter(item => 
    item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const cartTotalItems = items.reduce((sum, i) => sum + i.quantity, 0);
  const cartSubtotal = items.reduce((sum, i) => sum + (i.price * i.quantity), 0);

  return (
    <div className="relative min-h-[90vh]">
      {/* Hero Banner with background cover image and gradient overlay */}
      <div className="relative h-64 md:h-80 w-full overflow-hidden">
        <img 
          src={restaurant.image} 
          alt={restaurant.name} 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
        
        {/* Banner Details Overlay */}
        <div className="absolute bottom-6 left-6 right-6 max-w-7xl mx-auto text-white space-y-3">
          <div className="flex flex-wrap gap-2">
            <span className="bg-primary px-3 py-1 rounded-full text-[9px] font-black tracking-wider uppercase">
              {restaurant.cuisine}
            </span>
            <span className="bg-white/10 backdrop-blur-md px-3 py-1 rounded-full text-[9px] font-bold tracking-wider uppercase border border-white/10">
              {restaurant.priceRange} Premium
            </span>
          </div>

          <h1 className="font-poppins font-black text-3xl md:text-5xl tracking-tight leading-none text-white drop-shadow-md">
            {restaurant.name}
          </h1>

          <div className="flex flex-wrap items-center gap-4 text-xs font-bold text-slate-200">
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 fill-secondary text-secondary" />
              <span>{restaurant.rating} Rating</span>
            </div>
            <span>•</span>
            <div className="flex items-center gap-1">
              <Clock className="w-4 h-4 text-primary" />
              <span>{restaurant.deliveryTime} mins Delivery Time</span>
            </div>
            <span>•</span>
            <span className="text-secondary">{restaurant.promoOffer}</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Menu navigation sidebar */}
        <div className="hidden lg:block space-y-2 col-span-1">
          <div className="sticky top-28 p-5 glass-panel border border-white/15 rounded-3xl space-y-4">
            <h3 className="font-poppins font-extrabold text-sm tracking-wide text-slate-400 uppercase">Menu Navigation</h3>
            <div className="space-y-1">
              <button className="w-full text-left px-3.5 py-2.5 bg-primary/10 text-primary font-bold text-xs rounded-xl flex justify-between items-center">
                <span>Featured Dishes</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
              <button className="w-full text-left px-3.5 py-2.5 text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200 text-xs font-bold rounded-xl flex justify-between items-center hover:bg-slate-50 dark:hover:bg-white/5 transition-colors">
                <span>Starters</span>
              </button>
              <button className="w-full text-left px-3.5 py-2.5 text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200 text-xs font-bold rounded-xl flex justify-between items-center hover:bg-slate-50 dark:hover:bg-white/5 transition-colors">
                <span>Mains</span>
              </button>
              <button className="w-full text-left px-3.5 py-2.5 text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200 text-xs font-bold rounded-xl flex justify-between items-center hover:bg-slate-50 dark:hover:bg-white/5 transition-colors">
                <span>Beverages</span>
              </button>
            </div>
          </div>
        </div>

        {/* Menu list area */}
        <div className="col-span-1 lg:col-span-3 space-y-6">
          {/* Menu Search Bar */}
          <div className="flex items-center gap-3 bg-slate-50 dark:bg-neutral-900 border border-slate-200 dark:border-white/5 rounded-2xl px-4 py-3 group focus-within:border-primary/50 transition-colors">
            <Search className="w-4 h-4 text-slate-400 group-hover:text-primary transition-colors" />
            <input 
              type="text" 
              placeholder="Search inside restaurant menu..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-transparent text-sm w-full outline-none text-slate-800 dark:text-white font-medium"
            />
          </div>

          {/* Dishes list */}
          <div className="space-y-4">
            <h2 className="font-poppins font-black text-xl text-slate-800 dark:text-white">Featured Dishes</h2>
            <div className="space-y-4">
              {filteredMenu.map(food => (
                <motion.div
                  key={food.id}
                  whileHover={{ scale: 1.005 }}
                  className="p-5 glass-panel border border-white/10 rounded-3xl flex flex-col md:flex-row gap-5 items-center justify-between shadow-lg relative overflow-hidden"
                >
                  <div className="flex flex-col md:flex-row gap-5 items-center md:items-start flex-1">
                    {/* Food Image */}
                    <div 
                      onClick={() => navigate(`/food/${food.id}`)}
                      className="w-24 h-24 rounded-2xl overflow-hidden shadow-md border border-white/10 flex-shrink-0 cursor-pointer group"
                    >
                      <img 
                        src={food.image} 
                        alt={food.name} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>

                    {/* Food Details */}
                    <div className="space-y-1 text-center md:text-left">
                      <div className="flex items-center justify-center md:justify-start gap-1.5">
                        <h3 
                          onClick={() => navigate(`/food/${food.id}`)}
                          className="font-poppins font-black text-lg text-slate-800 dark:text-white cursor-pointer hover:text-primary transition-colors"
                        >
                          {food.name}
                        </h3>
                        {food.isPopular && (
                          <span className="inline-flex items-center gap-0.5 bg-accent/10 border border-accent/20 px-2 py-0.5 rounded-full text-[8px] font-black text-accent uppercase">
                            <Flame className="w-2.5 h-2.5 fill-accent" /> Popular
                          </span>
                        )}
                      </div>
                      
                      <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed max-w-xl">
                        {food.description}
                      </p>
                      
                      <div className="flex items-center justify-center md:justify-start gap-2 pt-1.5 text-[10px] font-bold text-slate-400">
                        <span>⏱ {food.preparationTime} min prep</span>
                        <span>•</span>
                        <span className="text-secondary">★ {food.rating}</span>
                        {food.spiceLevel > 0 && (
                          <>
                            <span>•</span>
                            <span className="text-accent">{'🔥'.repeat(food.spiceLevel)} Spicy</span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Pricing and Action */}
                  <div className="flex flex-row md:flex-col items-center justify-between md:justify-center gap-4 w-full md:w-auto border-t md:border-t-0 border-slate-200 dark:border-white/5 pt-3 md:pt-0">
                    <span className="font-poppins font-extrabold text-lg text-slate-800 dark:text-white">
                      ${food.price.toFixed(2)}
                    </span>
                    <button
                      onClick={() => handleAddFoodItem(food)}
                      className="px-5 py-2.5 bg-primary hover:bg-primary-hover text-white text-xs font-bold rounded-full shadow-lg shadow-primary/20 hover:scale-105 transition-all cursor-pointer"
                    >
                      Add To Cart
                    </button>
                  </div>
                </motion.div>
              ))}

              {filteredMenu.length === 0 && (
                <div className="text-center py-12 text-slate-400">
                  No delicacies match your search parameters.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Floating Bottom Cart Bar */}
      {cartTotalItems > 0 && (
        <motion.div 
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="fixed bottom-6 left-6 right-6 md:left-auto md:right-6 md:w-[350px] z-30 p-4 bg-gradient-to-r from-primary to-accent rounded-2xl text-white shadow-2xl flex items-center justify-between border border-white/20 cursor-pointer"
          onClick={onOpenCart}
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
              <ShoppingBag className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider block opacity-85">{cartTotalItems} ITEMS ADDED</span>
              <span className="font-poppins font-black text-base">${cartSubtotal.toFixed(2)} Subtotal</span>
            </div>
          </div>
          <button className="flex items-center gap-1 text-xs font-bold bg-white text-primary px-4 py-2 rounded-full shadow-lg">
            Review Cart
            <ChevronRight className="w-4 h-4" />
          </button>
        </motion.div>
      )}
    </div>
  );
};

export default RestaurantDetails;
