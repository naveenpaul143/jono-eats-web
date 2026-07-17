export interface FoodItem {
  id: string;
  name: string;
  price: number;
  rating: number;
  description: string;
  image: string;
  ingredients: string[];
  nutrition: {
    calories: number;
    protein: string;
    carbs: string;
    fat: string;
  };
  spiceLevel: 0 | 1 | 2 | 3; // 0 = None, 1 = Mild, 2 = Medium, 3 = Extreme
  isPopular: boolean;
  preparationTime: number; // minutes
}

export interface Restaurant {
  id: string;
  name: string;
  cuisine: string;
  rating: number;
  deliveryTime: number; // minutes
  priceRange: '$$' | '$$$' | '$$$$';
  image: string;
  bgGradient: string;
  promoOffer: string;
  tags: string[];
  featuredMenu: FoodItem[];
}

export const MOCK_RESTAURANTS: Restaurant[] = [
  {
    id: 'rest-1',
    name: 'Gourmet Truffle Bistro',
    cuisine: 'Modern French & European',
    rating: 4.9,
    deliveryTime: 22,
    priceRange: '$$$$',
    image: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?q=80&w=512&auto=format&fit=crop',
    bgGradient: 'from-amber-950 via-slate-900 to-bg-dark',
    promoOffer: '✨ COMPLIMENTARY TRUFFLE FRIES ON ORDERS ABOVE $40',
    tags: ['Michelin Guide', 'Fine Dining', 'Truffle Special', 'Steaks'],
    featuredMenu: [
      {
        id: 'food-1',
        name: 'Wagyu Ribeye Steak with Black Truffle Butter',
        price: 48.00,
        rating: 4.9,
        description: 'Pan-seared A5 Wagyu Ribeye cooked to perfect medium-rare, served with home-churned black truffle compound butter and roasted garlic sprigs.',
        image: 'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=512&auto=format&fit=crop',
        ingredients: ['A5 Wagyu Beef', 'Italian Black Truffle', 'French Butter', 'Sea Salt Flakes', 'Rosemary'],
        nutrition: { calories: 750, protein: '42g', carbs: '2g', fat: '58g' },
        spiceLevel: 0,
        isPopular: true,
        preparationTime: 20
      },
      {
        id: 'food-2',
        name: 'Smoked Salmon Carpaccio',
        price: 24.50,
        rating: 4.8,
        description: 'Slices of premium smoked wild salmon laid flat, topped with capers, red onions, organic arugula, and a drizzle of lemon-infused olive oil.',
        image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=512&auto=format&fit=crop',
        ingredients: ['Wild Salmon', 'Capers', 'Lemon Vinaigrette', 'Arugula', 'Shaved Parmesan'],
        nutrition: { calories: 310, protein: '22g', carbs: '4g', fat: '18g' },
        spiceLevel: 1,
        isPopular: false,
        preparationTime: 12
      },
      {
        id: 'food-3',
        name: 'Wild Mushroom Risotto',
        price: 28.00,
        rating: 4.7,
        description: 'Creamy Carnaroli rice slowly simmered in forest mushroom broth, loaded with chanterelles, porcini mushrooms, and freshly grated aged Parmigiano-Reggiano.',
        image: 'https://images.unsplash.com/photo-1476124369491-e7addf5db371?q=80&w=512&auto=format&fit=crop',
        ingredients: ['Carnaroli Rice', 'Porcini Mushrooms', 'Parmigiano-Reggiano', 'Truffle Oil', 'Shallots'],
        nutrition: { calories: 520, protein: '14g', carbs: '64g', fat: '20g' },
        spiceLevel: 0,
        isPopular: true,
        preparationTime: 18
      }
    ]
  },
  {
    id: 'rest-2',
    name: 'Neo Tokyo Sushi Lounge',
    cuisine: 'Contemporary Japanese',
    rating: 4.8,
    deliveryTime: 18,
    priceRange: '$$$',
    image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?q=80&w=512&auto=format&fit=crop',
    bgGradient: 'from-red-950 via-slate-900 to-bg-dark',
    promoOffer: '🍣 GET 2 FREE SAKE-INFUSED SUSHI ROLLS WITH ANY OMAKASE PLATTER',
    tags: ['Fresh Catch', 'Sushi & Sashimi', 'Tempura', 'Ramen'],
    featuredMenu: [
      {
        id: 'food-4',
        name: 'Signature Dragon Roll',
        price: 19.50,
        rating: 4.9,
        description: 'Shrimp tempura and cucumber wrapped in seasoned rice, blanketed with premium sliced avocado and barbecue eel, glazed with sweetened unagi sauce.',
        image: 'https://images.unsplash.com/photo-1611143669185-af224c5e3252?q=80&w=512&auto=format&fit=crop',
        ingredients: ['Shrimp Tempura', 'Barbecue Eel', 'Avocado', 'Kojihikari Rice', 'Nori Sheets', 'Unagi Glaze'],
        nutrition: { calories: 450, protein: '12g', carbs: '52g', fat: '15g' },
        spiceLevel: 1,
        isPopular: true,
        preparationTime: 10
      },
      {
        id: 'food-5',
        name: 'Cyber Spicy Tonkotsu Ramen',
        price: 22.00,
        rating: 4.8,
        description: '24-hour pork bone broth served with springy house-made noodles, grilled chashu pork belly, soft-boiled ajitama egg, bamboo shoots, and our signature red chili oil.',
        image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?q=80&w=512&auto=format&fit=crop',
        ingredients: ['Pork Broth', 'Ramen Noodles', 'Pork Belly Chashu', 'Ajitama Egg', 'Bamboo Shoots', 'Chili Rayu'],
        nutrition: { calories: 890, protein: '38g', carbs: '78g', fat: '42g' },
        spiceLevel: 3,
        isPopular: true,
        preparationTime: 15
      },
      {
        id: 'food-6',
        name: 'Miso Glazed Black Cod',
        price: 36.00,
        rating: 4.9,
        description: 'Sablefish marinated in sweet white miso paste and sake, broiled until caramelized and flaky, served with blanched bok choy.',
        image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?q=80&w=512&auto=format&fit=crop',
        ingredients: ['Black Cod', 'Saikyo Miso', 'Mirin', 'Sake', 'Baby Bok Choy'],
        nutrition: { calories: 410, protein: '28g', carbs: '15g', fat: '18g' },
        spiceLevel: 0,
        isPopular: false,
        preparationTime: 17
      }
    ]
  },
  {
    id: 'rest-3',
    name: 'Spicy Maharaja Taj',
    cuisine: 'Royal North Indian & Tandoor',
    rating: 4.7,
    deliveryTime: 25,
    priceRange: '$$',
    image: 'https://images.unsplash.com/photo-1585938338392-50a599d0217b?q=80&w=512&auto=format&fit=crop',
    bgGradient: 'from-orange-950 via-slate-900 to-bg-dark',
    promoOffer: '🔥 20% DISCOUNT ON ALL TANDOORI SIZZLERS TODAY',
    tags: ['Butter Chicken', 'Biryani Royal', 'Naan Basket', 'Spicy'],
    featuredMenu: [
      {
        id: 'food-7',
        name: 'Maharaja Butter Chicken',
        price: 18.99,
        rating: 4.9,
        description: 'Tandoor-grilled chicken tikka pieces simmered in a rich, buttery, velvety tomato sauce infused with fenugreek leaves and cardamom.',
        image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?q=80&w=512&auto=format&fit=crop',
        ingredients: ['Free-range Chicken', 'Amul Butter', 'Tomato Puree', 'Cashew Paste', 'Kasoori Methi'],
        nutrition: { calories: 620, protein: '34g', carbs: '12g', fat: '45g' },
        spiceLevel: 2,
        isPopular: true,
        preparationTime: 16
      },
      {
        id: 'food-8',
        name: 'Shahi Awadhi Mutton Biryani',
        price: 24.99,
        rating: 4.8,
        description: 'Long-grain Basmati rice and tender lamb shank slow-cooked (dum) in a sealed copper handi with rosewater, saffron, and a secret spice blend.',
        image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=512&auto=format&fit=crop',
        ingredients: ['Basmati Rice', 'Lamb Shank', 'Saffron Threads', 'Rose Water', 'Biryani Masala'],
        nutrition: { calories: 840, protein: '46g', carbs: '88g', fat: '32g' },
        spiceLevel: 2,
        isPopular: true,
        preparationTime: 25
      },
      {
        id: 'food-9',
        name: 'Garlic Butter Naan',
        price: 4.50,
        rating: 4.7,
        description: 'Traditional leavened flatbread baked in a clay tandoor oven, brushed generously with garlic butter and fresh coriander.',
        image: 'https://images.unsplash.com/photo-1601050690597-df056fb4ce78?q=80&w=512&auto=format&fit=crop',
        ingredients: ['Wheat Flour', 'Yogurt', 'Minced Garlic', 'Ghee', 'Coriander'],
        nutrition: { calories: 280, protein: '7g', carbs: '44g', fat: '9g' },
        spiceLevel: 0,
        isPopular: false,
        preparationTime: 8
      }
    ]
  },
  {
    id: 'rest-4',
    name: 'Bella Napoli Woodfired',
    cuisine: 'Authentic Italian & Neapolitan Pizza',
    rating: 4.7,
    deliveryTime: 20,
    priceRange: '$$',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=512&auto=format&fit=crop',
    bgGradient: 'from-amber-900 via-slate-900 to-bg-dark',
    promoOffer: '🍕 BUY ANY LARGE NEO-PIZZA AND GET A CHILLED TUSCAN LEMONADE FREE',
    tags: ['Sourdough Crust', 'Woodfired Oven', 'Burrata', 'Gelato'],
    featuredMenu: [
      {
        id: 'food-10',
        name: 'Burrata & Prosciutto Crudo Pizza',
        price: 22.50,
        rating: 4.9,
        description: 'Woodfired sourdough crust topped with San Marzano tomatoes, fresh mozzarella, topped with 24-month aged Prosciutto di Parma, a whole ball of creamy Burrata cheese, and balsamic glaze.',
        image: 'https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?q=80&w=512&auto=format&fit=crop',
        ingredients: ['Sourdough Pizza Dough', 'San Marzano Tomatoes', 'Prosciutto di Parma', 'Burrata Cheese', 'Basil', 'Balsamic Glaze'],
        nutrition: { calories: 860, protein: '38g', carbs: '92g', fat: '35g' },
        spiceLevel: 0,
        isPopular: true,
        preparationTime: 12
      },
      {
        id: 'food-11',
        name: 'Truffle Honey & Four Cheese Pizza',
        price: 21.00,
        rating: 4.7,
        description: 'White base pizza featuring Mozzarella, Gorgonzola, Parmigiano, and Ricotta cheeses, drizzled with premium truffle honey sauce.',
        image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?q=80&w=512&auto=format&fit=crop',
        ingredients: ['Mozzarella', 'Gorgonzola', 'Ricotta', 'Parmigiano', 'Truffle Honey'],
        nutrition: { calories: 920, protein: '42g', carbs: '88g', fat: '44g' },
        spiceLevel: 0,
        isPopular: false,
        preparationTime: 10
      }
    ]
  }
];
