import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Sparkles, X, Send, Mic, Image, 
  MapPin, Check, ChevronRight, AlertCircle, Volume2 
} from 'lucide-react';
import { useCartStore } from '../../store/cartStore';
import { useOrderStore } from '../../store/orderStore';

interface Message {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  options?: string[];
  suggestions?: any[];
}

export const AIChatbot: React.FC = () => {
  const { addItem, applyCoupon } = useCartStore();
  const { activeOrder } = useOrderStore();
  
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      sender: 'ai',
      text: 'Greetings! I am the Jono Eats AI assistant. I can parse voice commands, inspect images, apply corporate discounts, or recommend delicacies based on your palate settings. How can I serve you?',
      options: ['Recommend spicy food', 'Status of my order', 'Upload meal image for visual search', 'Activate Voice ordering']
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [voiceActive, setVoiceActive] = useState(false);
  const [voiceText, setVoiceText] = useState('Listening to your voice command...');
  const [imageSearchActive, setImageSearchActive] = useState(false);
  const [analyzingImage, setAnalyzingImage] = useState(false);

  const endMsgRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    endMsgRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSendMessage = (text: string) => {
    if (!text.trim()) return;

    // Add user message
    const userMsg: Message = { id: Date.now().toString(), sender: 'user', text };
    setMessages(prev => [...prev, userMsg]);
    setInputValue('');
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      let aiText = "I parsed your query, but my palate models need more context. Try asking for 'spicy' options, 'first order' discounts, or 'rider status'.";
      let suggestions: any[] = [];
      let options: string[] = [];

      const clean = text.toLowerCase();

      if (clean.includes('spicy') || clean.includes('recommend')) {
        aiText = "Based on your spice preferences, I recommend the **Cyber Spicy Tonkotsu Ramen** from Neo Tokyo ($22.00) or **Maharaja Butter Chicken** ($18.99). Would you like me to add one of these to your cart?";
        options = ['Add Spicy Ramen to cart', 'Add Butter Chicken to cart'];
      } else if (clean.includes('coupon') || clean.includes('discount') || clean.includes('first')) {
        const success = applyCoupon('JONOFIRST');
        if (success) {
          aiText = "✅ Understood! I have cryptographically applied the coupon **JONOFIRST** to your cart, securing you a **50% discount** (up to $20)!";
        } else {
          aiText = "I couldn't apply JONOFIRST because your cart subtotal must be at least $20.00 first. Let's add more gourmet items first!";
        }
      } else if (clean.includes('status') || clean.includes('track') || clean.includes('order')) {
        if (activeOrder) {
          aiText = `🚴 Active order status: **${activeOrder.status}** en-route. Rider Marcus Vance is currently on course with an ETA of **${activeOrder.eta} minutes**.`;
          options = ['Track order on map'];
        } else {
          aiText = "You do not have any active delivery streams running right now. Order a delicacy first, and I will track it for you!";
        }
      } else if (clean.includes('ramen')) {
        addItem({
          id: 'food-5',
          name: 'Cyber Spicy Tonkotsu Ramen',
          price: 22.00,
          image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?q=80&w=256&auto=format&fit=crop',
          restaurantId: 'rest-2',
          restaurantName: 'Neo Tokyo Sushi Lounge'
        });
        aiText = "🍜 Cyber Spicy Tonkotsu Ramen added to your cart! Ready to checkout?";
        options = ['Open cart drawer', 'Browse more cuisines'];
      } else if (clean.includes('butter') || clean.includes('chicken')) {
        addItem({
          id: 'food-7',
          name: 'Maharaja Butter Chicken',
          price: 18.99,
          image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?q=80&w=256&auto=format&fit=crop',
          restaurantId: 'rest-3',
          restaurantName: 'Spicy Maharaja Taj'
        });
        aiText = "🔥 Maharaja Butter Chicken added to your cart! Ready to checkout?";
        options = ['Open cart drawer', 'Browse more cuisines'];
      }

      setMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: aiText,
        options,
        suggestions
      }]);
      setIsTyping(false);
    }, 1200);
  };

  const handleOptionClick = (option: string) => {
    if (option.includes('Spicy Ramen')) {
      handleSendMessage('Add ramen');
    } else if (option.includes('Butter Chicken')) {
      handleSendMessage('Add butter chicken');
    } else if (option.includes('Track order')) {
      setIsOpen(false);
      // Wait, let's navigate to track!
      // In this component, we can use window.location.hash or custom redirection
      window.location.hash = '#/track';
    } else if (option.includes('Upload meal')) {
      setImageSearchActive(true);
    } else if (option.includes('Voice ordering')) {
      setVoiceActive(true);
      simulateVoiceHearing();
    } else {
      handleSendMessage(option);
    }
  };

  const simulateVoiceHearing = () => {
    setVoiceText('Listening for your voice command...');
    setTimeout(() => {
      setVoiceText('Speech recognized: "Order spicy tonkotsu ramen from Neo Tokyo"');
      setTimeout(() => {
        setVoiceActive(false);
        handleSendMessage('Add ramen');
      }, 1500);
    }, 2000);
  };

  const simulateImageDrop = () => {
    setAnalyzingImage(true);
    setTimeout(() => {
      setAnalyzingImage(false);
      setImageSearchActive(false);
      
      // Found Signature Dragon Roll
      addItem({
        id: 'food-4',
        name: 'Signature Dragon Roll',
        price: 19.50,
        image: 'https://images.unsplash.com/photo-1611143669185-af224c5e3252?q=80&w=256&auto=format&fit=crop',
        restaurantId: 'rest-2',
        restaurantName: 'Neo Tokyo Sushi Lounge'
      });

      setMessages(prev => [...prev, {
        id: Date.now().toString(),
        sender: 'ai',
        text: "🔍 **Jono Vision Visual Recognition**: Identified 98.4% match for **Signature Dragon Roll** from Neo Tokyo Sushi Lounge. I have automatically added it to your cart!",
        options: ['Open cart drawer']
      }]);
    }, 2000);
  };

  return (
    <>
      {/* Floating Sparkles chat launcher button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-40 p-4 bg-gradient-to-r from-primary to-accent hover:from-primary-hover hover:to-primary text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-105 transition-transform cursor-pointer"
        title="Open AI Chatbot"
      >
        {isOpen ? <X className="w-5 h-5" /> : <Sparkles className="w-5 h-5 animate-pulse" />}
      </button>

      {/* Glassmorphic chat drawer panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.95 }}
            className="fixed bottom-24 right-6 w-96 h-[500px] glass-panel border border-white/15 rounded-3xl shadow-2xl z-45 flex flex-col justify-between overflow-hidden"
          >
            {/* Header */}
            <div className="p-4 border-b border-white/10 flex justify-between items-center bg-slate-950 text-white">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-secondary animate-pulse" />
                <span className="font-poppins font-black text-sm tracking-wide">JONO PALATE AI</span>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Chat Messages flow (Middle Scrollable) */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 no-scrollbar bg-slate-50/20 dark:bg-black/10">
              {messages.map(msg => (
                <div 
                  key={msg.id}
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`p-3.5 max-w-[85%] rounded-2xl text-xs space-y-2.5 ${
                    msg.sender === 'user' 
                      ? 'bg-primary text-white shadow-md' 
                      : 'bg-white dark:bg-neutral-900 border border-slate-200 dark:border-white/5 text-slate-800 dark:text-slate-200 shadow-sm leading-normal'
                  }`}>
                    {/* Render bold text helper */}
                    <div className="whitespace-pre-line" dangerouslySetInnerHTML={{ __html: msg.text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
                    
                    {/* Render Quick Chips options */}
                    {msg.options && (
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {msg.options.map(opt => (
                          <button
                            key={opt}
                            onClick={() => handleOptionClick(opt)}
                            className="bg-slate-100 hover:bg-slate-250 dark:bg-white/5 border border-white/5 px-2.5 py-1 rounded-full text-[10px] font-bold text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200 transition-colors cursor-pointer text-left"
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex justify-start">
                  <div className="p-3 bg-white dark:bg-neutral-900 border border-white/5 rounded-2xl text-slate-400 text-xs flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              )}
              <div ref={endMsgRef} />
            </div>

            {/* Input submission box (Bottom) */}
            <div className="p-3 border-t border-white/10 flex items-center gap-2 bg-white dark:bg-neutral-950">
              <button 
                onClick={() => setImageSearchActive(true)}
                className="p-2 text-slate-400 hover:text-primary transition-colors cursor-pointer"
                title="Visual image search"
              >
                <Image className="w-4 h-4" />
              </button>

              <button 
                onClick={() => { setVoiceActive(true); simulateVoiceHearing(); }}
                className="p-2 text-slate-400 hover:text-primary transition-colors cursor-pointer"
                title="Voice order search"
              >
                <Mic className="w-4 h-4" />
              </button>

              <input 
                type="text" 
                placeholder="Ask Jono Palate AI..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSendMessage(inputValue)}
                className="flex-1 bg-slate-100 dark:bg-neutral-900 border border-slate-200 dark:border-white/5 rounded-xl px-3 py-2 text-xs outline-none text-slate-800 dark:text-white"
              />

              <button 
                onClick={() => handleSendMessage(inputValue)}
                className="p-2 bg-primary text-white rounded-xl hover:scale-105 transition-transform cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Voice Recognition Simulated Overlay Dialog */}
      <AnimatePresence>
        {voiceActive && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center text-white"
          >
            <div className="text-center space-y-6 max-w-sm px-6">
              <div className="w-20 h-20 rounded-full bg-primary/20 border-2 border-primary flex items-center justify-center mx-auto relative">
                <Volume2 className="w-8 h-8 text-primary animate-pulse" />
                <span className="absolute inset-0 rounded-full border border-primary animate-ping" />
              </div>
              <h3 className="font-poppins font-black text-xl">Voice Telemetry Active</h3>
              <p className="text-xs text-slate-400 font-semibold leading-relaxed animate-pulse">
                {voiceText}
              </p>
              <button 
                onClick={() => setVoiceActive(false)}
                className="px-5 py-2 bg-white/10 hover:bg-white/20 border border-white/10 rounded-full text-xs font-bold"
              >
                Cancel Command
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Image Upload Simulated Search Overlay Dialog */}
      <AnimatePresence>
        {imageSearchActive && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center text-white"
          >
            <div className="p-8 glass-panel border border-white/10 rounded-3xl max-w-sm w-full text-center space-y-5 text-white">
              <h3 className="font-poppins font-black text-xl">Jono Vision Visual Search</h3>
              
              <div 
                onClick={simulateImageDrop}
                className="h-44 border-2 border-dashed border-white/20 rounded-2xl flex flex-col items-center justify-center p-4 cursor-pointer hover:border-primary/50 transition-colors bg-white/5"
              >
                {analyzingImage ? (
                  <div className="space-y-3">
                    <span className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin block mx-auto" />
                    <p className="text-[10px] font-bold uppercase tracking-wider text-primary">Cryptographic Palate Matching...</p>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <span className="text-3xl block">📸</span>
                    <p className="text-xs font-bold">Click here to simulate dragging sushi image file</p>
                    <p className="text-[9px] text-slate-500 uppercase">Simulates visual menu identification</p>
                  </div>
                )}
              </div>

              <button 
                onClick={() => setImageSearchActive(false)}
                className="w-full py-2.5 bg-white/15 hover:bg-white/20 border border-white/10 rounded-xl text-xs font-bold"
              >
                Close Visual Portal
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default AIChatbot;
