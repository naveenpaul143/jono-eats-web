import React, { useState, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Stars } from '@react-three/drei';
import { Star, ChevronDown, Flame, Leaf, ShoppingBag, ArrowLeft, Trophy } from 'lucide-react';
import confetti from 'canvas-confetti';
import { MOCK_RESTAURANTS, FoodItem } from '../../data/mockData';
import { useCartStore } from '../../store/cartStore';

// Simple procedural 3D model representing the food item
const Food3DModel: React.FC<{ type: string }> = ({ type }) => {
  const meshRef = useRef<any>(null);

  // Slowly rotate the mesh
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.4;
      meshRef.current.rotation.x = Math.sin(state.clock.getElapsedTime() * 0.2) * 0.1;
    }
  });

  if (type.includes('Steak')) {
    // Render Wagyu Steak (brown slab with grill marks or gold borders)
    return (
      <group ref={meshRef}>
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[2.5, 0.6, 1.8]} />
          <meshStandardMaterial color="#3d1d13" roughness={0.7} metalness={0.1} />
        </mesh>
        {/* Butter pat */}
        <mesh position={[0.2, 0.35, 0.1]} rotation={[0, 0.4, 0]}>
          <boxGeometry args={[0.5, 0.2, 0.5]} />
          <meshStandardMaterial color="#ffe885" roughness={0.5} />
        </mesh>
      </group>
    );
  } else if (type.includes('Salmon')) {
    // Render Salmon slices (orange thin boxes stacked)
    return (
      <group ref={meshRef}>
        <mesh position={[0, -0.2, 0]}>
          <cylinderGeometry args={[1.5, 1.6, 0.1, 32]} />
          <meshStandardMaterial color="#16171d" roughness={0.9} />
        </mesh>
        <mesh position={[-0.4, -0.1, 0]} rotation={[0.2, 0.4, 0.1]}>
          <boxGeometry args={[1.2, 0.08, 0.6]} />
          <meshStandardMaterial color="#ff7a5c" roughness={0.3} />
        </mesh>
        <mesh position={[0.4, -0.1, 0.2]} rotation={[0.1, -0.3, -0.1]}>
          <boxGeometry args={[1.2, 0.08, 0.6]} />
          <meshStandardMaterial color="#ff7a5c" roughness={0.3} />
        </mesh>
      </group>
    );
  } else if (type.includes('Pizza')) {
    // Render Pizza slices (flat cylinder with cheese and toppings)
    return (
      <group ref={meshRef}>
        {/* Crust */}
        <mesh position={[0, -0.1, 0]}>
          <cylinderGeometry args={[2, 2.05, 0.2, 32]} />
          <meshStandardMaterial color="#d4a373" roughness={0.8} />
        </mesh>
        {/* Cheese */}
        <mesh position={[0, 0.02, 0]}>
          <cylinderGeometry args={[1.85, 1.85, 0.1, 32]} />
          <meshStandardMaterial color="#ffd166" roughness={0.6} />
        </mesh>
        {/* Pepperonis */}
        <mesh position={[0.5, 0.08, 0.5]}>
          <cylinderGeometry args={[0.25, 0.25, 0.02, 16]} />
          <meshStandardMaterial color="#ef476f" roughness={0.4} />
        </mesh>
        <mesh position={[-0.6, 0.08, -0.6]}>
          <cylinderGeometry args={[0.25, 0.25, 0.02, 16]} />
          <meshStandardMaterial color="#ef476f" roughness={0.4} />
        </mesh>
        <mesh position={[0.6, 0.08, -0.4]}>
          <cylinderGeometry args={[0.25, 0.25, 0.02, 16]} />
          <meshStandardMaterial color="#ef476f" roughness={0.4} />
        </mesh>
      </group>
    );
  } else {
    // Fallback: Gourmet Burger stack
    return (
      <group ref={meshRef}>
        {/* Bottom Bun */}
        <mesh position={[0, -0.6, 0]}>
          <cylinderGeometry args={[1.5, 1.5, 0.4, 32]} />
          <meshStandardMaterial color="#cc8e58" roughness={0.8} />
        </mesh>
        {/* Patty */}
        <mesh position={[0, -0.2, 0]}>
          <cylinderGeometry args={[1.52, 1.52, 0.35, 32]} />
          <meshStandardMaterial color="#4f2d1b" roughness={0.9} />
        </mesh>
        {/* Cheese */}
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[2.0, 0.06, 2.0]} />
          <meshStandardMaterial color="#ffd166" roughness={0.5} />
        </mesh>
        {/* Lettuce */}
        <mesh position={[0, 0.1, 0]} rotation={[0.1, 0.2, 0.1]}>
          <cylinderGeometry args={[1.6, 1.6, 0.1, 16]} />
          <meshStandardMaterial color="#70e000" roughness={0.8} />
        </mesh>
        {/* Top Bun */}
        <mesh position={[0, 0.5, 0]}>
          <cylinderGeometry args={[1.4, 1.5, 0.5, 32]} />
          <meshStandardMaterial color="#cc8e58" roughness={0.8} />
        </mesh>
      </group>
    );
  }
};

export const FoodDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addItem } = useCartStore();
  const [spiceLevel, setSpiceLevel] = useState<number>(1);
  const [expandNutrition, setExpandNutrition] = useState(false);
  const [isFlying, setIsFlying] = useState(false);

  // Find the food item in mockData
  let activeFood: FoodItem | null = null;
  let activeRestName = '';
  let activeRestId = '';

  for (const r of MOCK_RESTAURANTS) {
    const found = r.featuredMenu.find(f => f.id === id);
    if (found) {
      activeFood = found;
      activeRestName = r.name;
      activeRestId = r.id;
      break;
    }
  }

  // Fallback if not found
  const food = activeFood || MOCK_RESTAURANTS[0].featuredMenu[0];
  const restName = activeRestName || MOCK_RESTAURANTS[0].name;
  const restId = activeRestId || MOCK_RESTAURANTS[0].id;

  const handleAddToCart = (e: React.MouseEvent) => {
    // Confetti effect
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.8 }
    });

    // Add to cart
    addItem({
      id: food.id,
      name: food.name,
      price: food.price,
      image: food.image,
      restaurantId: restId,
      restaurantName: restName
    });

    // Cart fly animation trigger
    setIsFlying(true);
    setTimeout(() => {
      setIsFlying(false);
    }, 1000);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-8 space-y-12">
      {/* Back button */}
      <button 
        onClick={() => navigate(-1)}
        className="inline-flex items-center gap-2 text-xs font-bold text-slate-500 hover:text-primary transition-colors bg-slate-100 dark:bg-neutral-900 border border-white/5 px-4 py-2 rounded-full cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        Return to Kitchen
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* 3D Rotating Showcase (ThreeJS Canvas) */}
        <div className="relative h-[400px] w-full rounded-3xl overflow-hidden glass-panel border border-white/10 shadow-2xl flex flex-col justify-between p-6">
          <div className="absolute inset-0 bg-gradient-to-br from-slate-950/80 to-bg-dark z-0" />
          
          {/* Canvas */}
          <div className="absolute inset-0 z-10">
            <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
              <ambientLight intensity={1.5} />
              <pointLight position={[10, 10, 10]} intensity={2} />
              <directionalLight position={[-5, 5, 2]} intensity={1.5} />
              <Food3DModel type={food.name} />
              <Stars radius={100} depth={50} count={1000} factor={4} saturation={0} fade speed={1} />
              <OrbitControls enableZoom={false} enablePan={false} autoRotate={false} />
            </Canvas>
          </div>

          {/* Header over canvas */}
          <div className="z-20 flex justify-between items-start">
            <div className="bg-primary/20 border border-primary/30 px-3 py-1 rounded-full text-[10px] font-bold text-primary uppercase tracking-wide">
              3D Interactive Showcase
            </div>
            <span className="text-[10px] text-slate-400 font-bold uppercase">Drag to Rotate</span>
          </div>

          {/* Footer over canvas */}
          <div className="z-20 text-center">
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Palate Geometry V2</p>
          </div>
        </div>

        {/* Food Details Info Section */}
        <div className="space-y-6">
          <div className="space-y-2">
            <span className="text-xs text-primary font-bold uppercase tracking-wider block">{restName}</span>
            <h1 className="font-poppins font-black text-4xl md:text-5xl tracking-tight leading-none text-slate-800 dark:text-white">
              {food.name}
            </h1>
            
            <div className="flex items-center gap-4 text-xs font-bold text-slate-500 dark:text-slate-400 pt-1">
              <span className="text-secondary flex items-center gap-0.5">★ {food.rating} Rating</span>
              <span>•</span>
              <span>⏱ {food.preparationTime} mins Preparation Time</span>
            </div>
          </div>

          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
            {food.description}
          </p>

          {/* Dynamic Spice Level Indicator */}
          <div className="space-y-2 p-5 rounded-2xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/5">
            <div className="flex justify-between items-center text-xs font-bold">
              <span className="text-slate-600 dark:text-slate-400 uppercase tracking-wider">Palate Spice Level</span>
              <span className="text-accent flex items-center gap-1 font-poppins">
                <Flame className="w-4 h-4 fill-accent" />
                {spiceLevel === 0 ? 'Muted' : spiceLevel === 1 ? 'Mild' : spiceLevel === 2 ? 'Medium' : 'Extreme (Maharaja)'}
              </span>
            </div>
            
            <div className="flex gap-2.5 pt-2">
              {[0, 1, 2, 3].map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setSpiceLevel(lvl)}
                  className={`flex-1 py-2 text-[10px] font-bold rounded-lg border transition-colors cursor-pointer text-center uppercase tracking-wider ${
                    spiceLevel === lvl 
                      ? 'bg-accent border-accent text-white shadow-lg shadow-accent/20' 
                      : 'bg-white dark:bg-neutral-900 border-slate-200 dark:border-white/5 text-slate-500 hover:border-slate-300 dark:hover:border-white/20'
                  }`}
                >
                  {lvl === 0 ? 'None' : lvl === 1 ? 'Mild' : lvl === 2 ? 'Medium' : 'Hot'}
                </button>
              ))}
            </div>
          </div>

          {/* Ingredient Reveal tag chips */}
          <div className="space-y-2">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Master Ingredients</h3>
            <div className="flex flex-wrap gap-1.5">
              {food.ingredients.map((ing, i) => (
                <span key={i} className="inline-flex items-center gap-1 bg-primary/10 border border-primary/20 px-3 py-1 rounded-full text-xs font-semibold text-primary">
                  <Leaf className="w-3 h-3 text-secondary" />
                  {ing}
                </span>
              ))}
            </div>
          </div>

          {/* Collapsible Nutrition Card */}
          <div className="border border-slate-200 dark:border-white/5 rounded-2xl overflow-hidden bg-slate-50 dark:bg-white/5">
            <button
              onClick={() => setExpandNutrition(!expandNutrition)}
              className="w-full p-4 flex justify-between items-center text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider cursor-pointer hover:bg-slate-100 dark:hover:bg-white/5 transition-colors"
            >
              <span>Macronutrient Breakdown</span>
              <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${expandNutrition ? 'rotate-180' : ''}`} />
            </button>

            <AnimatePresence>
              {expandNutrition && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="px-5 pb-5 pt-1 grid grid-cols-4 gap-2 text-center"
                >
                  <div className="p-3 bg-white dark:bg-neutral-900 border border-slate-200 dark:border-white/5 rounded-xl">
                    <span className="text-[10px] text-slate-400 font-bold block">Calories</span>
                    <span className="text-sm font-black text-slate-800 dark:text-white">{food.nutrition.calories} kcal</span>
                  </div>
                  <div className="p-3 bg-white dark:bg-neutral-900 border border-slate-200 dark:border-white/5 rounded-xl">
                    <span className="text-[10px] text-slate-400 font-bold block">Proteins</span>
                    <span className="text-sm font-black text-slate-800 dark:text-white">{food.nutrition.protein}</span>
                  </div>
                  <div className="p-3 bg-white dark:bg-neutral-900 border border-slate-200 dark:border-white/5 rounded-xl">
                    <span className="text-[10px] text-slate-400 font-bold block">Carbs</span>
                    <span className="text-sm font-black text-slate-800 dark:text-white">{food.nutrition.carbs}</span>
                  </div>
                  <div className="p-3 bg-white dark:bg-neutral-900 border border-slate-200 dark:border-white/5 rounded-xl">
                    <span className="text-[10px] text-slate-400 font-bold block">Fats</span>
                    <span className="text-sm font-black text-slate-800 dark:text-white">{food.nutrition.fat}</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Pricing & Add To Cart Button */}
          <div className="flex items-center justify-between border-t border-slate-200 dark:border-white/5 pt-6 mt-8">
            <div className="space-y-0.5">
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">PREMIUM MEAL PRICE</span>
              <span className="font-poppins font-black text-3xl text-slate-800 dark:text-white">
                ${food.price.toFixed(2)}
              </span>
            </div>

            <button
              onClick={handleAddToCart}
              className="px-8 py-4 bg-gradient-to-r from-primary to-accent hover:from-primary-hover hover:to-primary text-white text-sm font-bold rounded-2xl flex items-center gap-2 shadow-lg shadow-primary/20 hover:scale-105 transition-all cursor-pointer relative"
            >
              <ShoppingBag className="w-5 h-5" />
              Add To Cart Order
            </button>
          </div>
        </div>
      </div>

      {/* Fly Animation overlay element */}
      <AnimatePresence>
        {isFlying && (
          <motion.div
            initial={{ opacity: 1, scale: 1, x: '25vw', y: '30vh' }}
            animate={{ 
              opacity: 0, 
              scale: 0.1, 
              x: '75vw', 
              y: '-65vh', 
              rotate: 360 
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease: 'easeInOut' }}
            className="fixed w-14 h-14 rounded-full overflow-hidden border-2 border-primary z-50 shadow-2xl pointer-events-none"
          >
            <img src={food.image} alt={food.name} className="w-full h-full object-cover" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Reviews Section */}
      <div className="space-y-6 pt-10 border-t border-slate-200 dark:border-white/5">
        <h3 className="font-poppins font-black text-xl text-slate-800 dark:text-white flex items-center gap-2">
          <Trophy className="w-5 h-5 text-secondary" />
          Critic Appraisals
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-5 glass-panel border border-white/5 rounded-2xl space-y-3">
            <div className="flex justify-between items-start">
              <div>
                <h4 className="font-bold text-xs">Elena V. (Michelin Critic)</h4>
                <p className="text-[10px] text-slate-400">Palate Match score: 98%</p>
              </div>
              <span className="text-secondary font-bold text-xs">★ 5.0</span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 italic">
              "The Wagyu cuts are exceptionally succulent, cooked with meticulous temperature precision. Truly raises the benchmark for fast-casual deliveries."
            </p>
          </div>

          <div className="p-5 glass-panel border border-white/5 rounded-2xl space-y-3">
            <div className="flex justify-between items-start">
              <div>
                <h4 className="font-bold text-xs">Kenji O.</h4>
                <p className="text-[10px] text-slate-400">Palate Match score: 94%</p>
              </div>
              <span className="text-secondary font-bold text-xs">★ 4.8</span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 italic">
              "The black truffle butter profile melts into the ribeye beautifully. Reordered this multiple times. Packaging retains warmth perfectly."
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FoodDetails;
