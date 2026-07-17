import React, { useState } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import LandingPage from './features/landing/LandingPage';
import HomePage from './features/landing/HomePage';
import LoginPage from './features/auth/LoginPage';
import SignupPage from './features/auth/SignupPage';
import RestaurantListing from './features/restaurants/RestaurantListing';
import RestaurantDetails from './features/restaurants/RestaurantDetails';
import FoodDetails from './features/food/FoodDetails';
import CartDrawer from './features/cart/CartDrawer';
import Checkout from './features/checkout/Checkout';
import OrderTracking from './features/orders/OrderTracking';
import ProfilePage from './features/auth/ProfilePage';
import WalletPage from './features/auth/WalletPage';
import OffersPage from './features/offers/OffersPage';
import AdminDashboard from './features/admin/AdminDashboard';
import DeliveryDashboard from './features/delivery/DeliveryDashboard';
import AIChatbot from './features/ai/AIChatbot';
import MouseTrailCanvas from './components/animation/MouseTrailCanvas';
import { useThemeStore } from './store/themeStore';

export const App: React.FC = () => {
  const { theme } = useThemeStore();
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Quick helper simulation triggers for voice/image search from navbar inputs
  const handleOpenVoice = () => {
    // Toggling voice simulation can trigger elements inside chatbot.
    // Since we have a floating launcher, we can trigger the global window elements
    const chatbotLaunchers = document.querySelectorAll('[title="Open AI Chatbot"]');
    if (chatbotLaunchers.length > 0) {
      (chatbotLaunchers[0] as HTMLButtonElement).click();
      setTimeout(() => {
        const voiceLaunchers = document.querySelectorAll('[title="Voice order search"]');
        if (voiceLaunchers.length > 0) {
          (voiceLaunchers[0] as HTMLButtonElement).click();
        }
      }, 500);
    }
  };

  const handleOpenImage = () => {
    const chatbotLaunchers = document.querySelectorAll('[title="Open AI Chatbot"]');
    if (chatbotLaunchers.length > 0) {
      (chatbotLaunchers[0] as HTMLButtonElement).click();
      setTimeout(() => {
        const imageLaunchers = document.querySelectorAll('[title="Visual image search"]');
        if (imageLaunchers.length > 0) {
          (imageLaunchers[0] as HTMLButtonElement).click();
        }
      }, 500);
    }
  };

  return (
    <Router>
      <div className={`min-h-screen transition-colors duration-300 ${theme === 'dark' ? 'dark bg-bg-dark text-slate-100' : 'bg-bg-light text-slate-900'}`}>
        
        {/* Dynamic Interactive Mouse Trail Canvas */}
        <MouseTrailCanvas />

        {/* Header Header */}
        <Navbar 
          onOpenCart={() => setIsCartOpen(true)}
          onOpenVoiceSearch={handleOpenVoice}
          onOpenImageSearch={handleOpenImage}
        />

        {/* Primary Page Content */}
        <main className="flex-1 w-full pb-20 relative z-10">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/home" element={<HomePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />
            <Route path="/restaurants" element={<RestaurantListing />} />
            <Route path="/restaurant/:id" element={<RestaurantDetails onOpenCart={() => setIsCartOpen(true)} />} />
            <Route path="/food/:id" element={<FoodDetails />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/track" element={<OrderTracking />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/wallet" element={<WalletPage />} />
            <Route path="/offers" element={<OffersPage />} />
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/delivery" element={<DeliveryDashboard />} />
            
            {/* Fallback route */}
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </main>

        {/* Global Cart Drawer Overlay */}
        <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />

        {/* Global Floating AI Chatbot Panel */}
        <AIChatbot />
        
        {/* Footer info details */}
        <footer className="w-full py-6 text-center text-[10px] text-slate-400 dark:text-slate-500 uppercase tracking-widest border-t border-slate-200 dark:border-white/5 bg-white/20 dark:bg-bg-dark/40 backdrop-blur-md relative z-10">
          © {new Date().getFullYear()} Jono Eats Technologies Inc. • Palate Node cryptographics.
        </footer>
      </div>
    </Router>
  );
};

export default App;
