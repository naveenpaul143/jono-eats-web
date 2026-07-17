import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { 
  ShoppingBag, User, Wallet, Bell, Sun, Moon, MapPin, Search, 
  Mic, Image, Sparkles, LogOut, Compass, ChevronDown, CheckCircle,
  Settings, Bike
} from 'lucide-react';
import { useThemeStore } from '../../store/themeStore';
import { useAuthStore } from '../../store/authStore';
import { useCartStore } from '../../store/cartStore';
import { useOrderStore } from '../../store/orderStore';
import jonoLogo from '../../assets/jono-logo.jpg';

interface NavbarProps {
  onOpenCart: () => void;
  onOpenVoiceSearch: () => void;
  onOpenImageSearch: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ 
  onOpenCart, 
  onOpenVoiceSearch, 
  onOpenImageSearch 
}) => {
  const { theme, toggleTheme } = useThemeStore();
  const { user, isAuthenticated, logout } = useAuthStore();
  const { items } = useCartStore();
  const { activeOrder } = useOrderStore();
  const navigate = useNavigate();
  const location = useLocation();

  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);

  const cartItemsCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const notifications = [
    { id: 1, text: '🎉 JONOFIRST applied! 50% discount active.', time: '2 mins ago' },
    { id: 2, text: '🚴 Rider Marcus Vance is cooking your order.', time: '10 mins ago' },
    { id: 3, text: '🔥 AI Suggestion: Spicy Paneer Tikka fits your mood.', time: '1 hour ago' }
  ];

  const handleNavClick = (path: string) => {
    navigate(path);
  };

  const isActive = (path: string) => {
    return location.pathname === path ? 'text-primary' : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100';
  };

  return (
    <nav className="sticky top-0 z-40 w-full px-6 py-4 glass-panel border-b border-white/10 flex items-center justify-between">
      {/* Brand Logo */}
      <div className="flex items-center gap-8">
        <Link to="/" className="flex items-center gap-2.5 group">
          <img src={jonoLogo} alt="Jono Logo" className="w-10 h-10 rounded-xl object-cover shadow-lg shadow-primary/20 group-hover:scale-105 transition-transform" />
          <span className="font-poppins font-extrabold text-2xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-primary via-secondary to-accent group-hover:opacity-90 transition-opacity">
            JONO<span className="text-slate-800 dark:text-white">EATS</span>
          </span>
        </Link>

        {/* Location selector */}
        {isAuthenticated && user && (
          <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-100 dark:bg-neutral-900 text-xs border border-white/5 cursor-pointer hover:bg-slate-200 dark:hover:bg-neutral-800 transition-colors">
            <MapPin className="w-3.5 h-3.5 text-primary" />
            <span className="font-semibold text-slate-700 dark:text-slate-300">
              {user.addresses.find(a => a.isDefault)?.label || 'Deliver'}:
            </span>
            <span className="max-w-[180px] truncate text-slate-500 dark:text-slate-400">
              {user.addresses.find(a => a.isDefault)?.address || 'Select address'}
            </span>
            <ChevronDown className="w-3 h-3 text-slate-500" />
          </div>
        )}
      </div>

      {/* Global Search Bar */}
      <div className="hidden md:flex items-center flex-1 max-w-md mx-8 relative">
        <div className="w-full flex items-center gap-2 bg-slate-100 dark:bg-neutral-900/60 border border-slate-200 dark:border-white/10 rounded-full px-4 py-2 hover:border-primary/40 dark:hover:border-primary/40 transition-colors group">
          <Search className="w-4 h-4 text-slate-400 group-hover:text-primary transition-colors" />
          <input 
            type="text" 
            placeholder="Search premium meals, cuisines, restaurants..." 
            className="flex-1 bg-transparent border-none outline-none text-sm placeholder-slate-400 dark:text-white"
            onClick={() => navigate('/restaurants')}
          />
          <button 
            onClick={onOpenVoiceSearch} 
            className="p-1 text-slate-400 hover:text-primary transition-colors"
            title="Search by Voice"
          >
            <Mic className="w-4 h-4" />
          </button>
          <button 
            onClick={onOpenImageSearch} 
            className="p-1 text-slate-400 hover:text-primary transition-colors"
            title="Image food search"
          >
            <Image className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Right Side Buttons */}
      <div className="flex items-center gap-4">
        {/* Quick order status shortcut */}
        {activeOrder && (
          <button 
            onClick={() => navigate('/track')}
            className="flex items-center gap-2 px-3.5 py-1.5 bg-primary/10 hover:bg-primary/20 text-primary border border-primary/20 rounded-full text-xs font-bold animate-pulse"
          >
            <CheckCircle className="w-3.5 h-3.5" />
            <span>Track Order ({activeOrder.status})</span>
          </button>
        )}

        <button 
          onClick={() => handleNavClick('/restaurants')}
          className={`flex items-center gap-1 text-sm font-medium ${isActive('/restaurants')}`}
        >
          <Compass className="w-4 h-4" />
          <span className="hidden sm:inline">Explore</span>
        </button>

        <button 
          onClick={() => handleNavClick('/offers')}
          className={`flex items-center gap-1 text-sm font-medium ${isActive('/offers')}`}
        >
          <Sparkles className="w-4 h-4" />
          <span className="hidden sm:inline">Offers</span>
        </button>

        {/* Wallet Status */}
        {isAuthenticated && user && (
          <button 
            onClick={() => handleNavClick('/wallet')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/10 hover:bg-slate-100 dark:hover:bg-neutral-900 transition-colors ${isActive('/wallet')}`}
          >
            <Wallet className="w-4 h-4 text-secondary" />
            <span className="text-xs font-semibold font-poppins text-slate-800 dark:text-slate-200">
              ${user.walletBalance.toFixed(2)}
            </span>
          </button>
        )}

        {/* Notifications */}
        <div className="relative">
          <button 
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-2 text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100 relative"
          >
            <Bell className="w-5 h-5" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-accent animate-ping" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-accent" />
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-3 w-80 rounded-2xl glass-panel shadow-2xl border border-white/15 p-4 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
              <div className="flex justify-between items-center mb-3">
                <span className="font-bold text-sm">Notifications</span>
                <span className="text-[10px] text-primary cursor-pointer hover:underline">Mark all read</span>
              </div>
              <div className="space-y-3">
                {notifications.map(n => (
                  <div key={n.id} className="p-2.5 rounded-xl bg-slate-50 dark:bg-white/5 border border-white/5 hover:bg-slate-100 dark:hover:bg-white/10 transition-colors">
                    <p className="text-xs text-slate-800 dark:text-slate-200 leading-normal">{n.text}</p>
                    <span className="text-[10px] text-slate-400 mt-1 block">{n.time}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Theme Toggle */}
        <button 
          onClick={toggleTheme}
          className="p-2 text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100 rounded-full hover:bg-slate-100 dark:hover:bg-neutral-900 transition-colors"
        >
          {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
        </button>

        {/* Shopping Cart Button */}
        <button 
          onClick={onOpenCart}
          className="p-2 bg-primary hover:bg-primary-hover text-white rounded-full flex items-center justify-center shadow-lg shadow-primary/20 hover:scale-105 transition-all relative"
        >
          <ShoppingBag className="w-5 h-5" />
          {cartItemsCount > 0 && (
            <span className="absolute -top-1 -right-1.5 bg-accent text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-white dark:border-bg-dark animate-bounce">
              {cartItemsCount}
            </span>
          )}
        </button>

        {/* Profile Avatar & Dropdown */}
        {isAuthenticated && user ? (
          <div className="relative">
            <button 
              onClick={() => setShowProfileDropdown(!showProfileDropdown)}
              className="w-9 h-9 rounded-full border border-white/20 overflow-hidden shadow-md cursor-pointer hover:scale-105 transition-transform"
            >
              <img src={user.avatar} alt="Profile" className="w-full h-full object-cover" />
            </button>

            {showProfileDropdown && (
              <div className="absolute right-0 mt-3 w-52 rounded-2xl glass-panel shadow-2xl border border-white/15 p-2.5 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                <div className="px-3 py-2 border-b border-white/5 mb-1">
                  <p className="text-xs font-bold text-slate-900 dark:text-white truncate">{user.name}</p>
                  <p className="text-[10px] text-slate-400 truncate">{user.email}</p>
                </div>
                <button 
                  onClick={() => { navigate('/profile'); setShowProfileDropdown(false); }}
                  className="w-full text-left px-3 py-2 rounded-xl text-xs text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5 transition-colors flex items-center gap-2"
                >
                  <User className="w-3.5 h-3.5" />
                  My Profile
                </button>
                <button 
                  onClick={() => { navigate('/admin'); setShowProfileDropdown(false); }}
                  className="w-full text-left px-3 py-2 rounded-xl text-xs text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5 transition-colors flex items-center gap-2"
                >
                  <Settings className="w-3.5 h-3.5" />
                  Admin Dashboard
                </button>
                <button 
                  onClick={() => { navigate('/delivery'); setShowProfileDropdown(false); }}
                  className="w-full text-left px-3 py-2 rounded-xl text-xs text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5 transition-colors flex items-center gap-2"
                >
                  <Bike className="w-3.5 h-3.5" />
                  Rider Dashboard
                </button>
                <button 
                  onClick={() => { logout(); setShowProfileDropdown(false); navigate('/'); }}
                  className="w-full text-left px-3 py-2 rounded-xl text-xs text-accent hover:bg-accent/10 transition-colors flex items-center gap-2 border-t border-white/5 mt-1 pt-2"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  Log Out
                </button>
              </div>
            )}
          </div>
        ) : (
          <button 
            onClick={() => navigate('/login')}
            className="px-4 py-1.5 bg-slate-100 hover:bg-slate-200 dark:bg-neutral-900 dark:hover:bg-neutral-800 text-slate-700 dark:text-slate-300 text-xs font-semibold rounded-full border border-white/10"
          >
            Sign In
          </button>
        )}
      </div>
    </nav>
  );
};
export default Navbar;
