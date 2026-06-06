import { MenuItem, Review, GalleryItem, StatCard, ExperienceFeature } from './types';

export const STATS: StatCard[] = [
  {
    id: 'rating',
    value: '4.3★',
    label: 'Google Rating',
    description: 'Highly rated by locals and travelers alike-for exceptional taste and hospitality',
    iconName: 'Star'
  },
  {
    id: 'reviews',
    value: '16+',
    label: 'Curated Reviews',
    description: 'Glowing testimonials celebrating our distinct flavor and welcoming space',
    iconName: 'MessageSquare'
  },
  {
    id: 'hours',
    value: 'Open Daily',
    label: '9 AM - 11 PM',
    description: 'Serving hot brews and delicious refreshments from morning till late night',
    iconName: 'Clock'
  },
  {
    id: 'visit-time',
    value: '15-90 Min',
    label: 'Average Visit',
    description: 'The sweet spot to check in, read, pause, or strike up rich conversations',
    iconName: 'Coffee'
  }
];

export const MENU_ITEMS: MenuItem[] = [
  // Tea Collection
  {
    id: 't1',
    name: 'Royal Masala Chai',
    description: 'Brewed with premium tea leaves, fresh whole milk, and a luxurious house aromatic spice blend of cardamom, cloves, ginger, and black pepper.',
    price: '₹49',
    isPopular: true,
    category: 'tea',
    tags: ['Signature', 'Spiced']
  },
  {
    id: 't2',
    name: 'Zesty Ginger Infusion Tea',
    description: 'Freshly crushed ginger root boiled directly into standard tea base, offering a powerful warm kick for immunity and stress-relief.',
    price: '₹39',
    category: 'tea',
    tags: ['Warmth', 'Immunity']
  },
  {
    id: 't3',
    name: 'Fragrant Elaichi Chai',
    description: 'Fresh green cardamom pods crushed gently to release sweet floral aromatic oils, simmered to sweet creamy perfection.',
    price: '₹45',
    isPopular: true,
    category: 'tea',
    tags: ['Floral', 'Sweet Aroma']
  },
  {
    id: 't4',
    name: 'Tangy Lemon Honey Tea',
    description: 'A light, refreshing black or green tea base infused with raw squeezed lemon juice and a touch of golden organic honey.',
    price: '₹49',
    category: 'tea',
    tags: ['Citrus', 'Light']
  },
  {
    id: 't5',
    name: 'Organic Himalayan Green Tea',
    description: 'Delicate high-altitude green tea leaves harvested from pristine Himalayan slopes, rich in antioxidants and smooth to the sip.',
    price: '₹59',
    category: 'tea',
    tags: ['Healthy', 'Antioxidant']
  },

  // Refreshing Beverages
  {
    id: 'b1',
    name: 'Signature Frothy Cold Coffee',
    description: 'Decadent brewed espresso whipped intensely with chilled creamy milk and artisanal vanilla cream, topped with fine cocoa dust.',
    price: '₹119',
    isPopular: true,
    category: 'beverage',
    tags: ['Best Seller', 'Chilled']
  },
  {
    id: 'b2',
    name: 'Peach & Mint Craft Iced Tea',
    description: 'Chilled signature black tea blend shaken vigorously with ripe peach sweet nectar, fresh wild mint leaves, and lime rounds.',
    price: '₹99',
    category: 'beverage',
    tags: ['Fruity', 'Extremely Refreshing']
  },
  {
    id: 'b3',
    name: 'Classic Mojito Royale',
    description: 'Fresh Key lime wedges muddled intensely with sugar cane crystals, cooling mint sprigs, sparkling soda, and crushed ice.',
    price: '₹129',
    category: 'beverage',
    tags: ['Fizz', 'Classic']
  },
  {
    id: 'b4',
    name: 'Heavenly Velvet Shakes',
    description: 'A luxurious thick shake available in Hazelnut, Oreo, or Rich Chocolate Cocoa, blended with premium house gelato scoop.',
    price: '₹149',
    isChefSpecial: true,
    category: 'beverage',
    tags: ['Indulgent', 'Rich Dessert']
  },

  // Quick Bites
  {
    id: 'bi1',
    name: 'Gourmet Club Sandwiches',
    description: 'Crisp sourdough or multi-grain bread layered with cottage cheese (paneer), grilled peppers, fresh greens, and house green chutney.',
    price: '₹119',
    isPopular: true,
    category: 'bite',
    tags: ['Crispy Grill', 'Satisfying']
  },
  {
    id: 'bi2',
    name: 'Loaded Fusion Maggi Veggie',
    description: 'The comfort noodle you love, amplified with colorful sweet corn, crunchy green capsicum, fine seasoning, and a high-end cheese blanket.',
    price: '₹89',
    category: 'bite',
    tags: ['Comfort Food', 'Spicy Cheesy']
  },
  {
    id: 'bi3',
    name: 'Spicy Paneer Crunch Burger',
    description: 'Crisp hand-breaded cottage cheese patty topped with pickled onions, garden-fresh tomato, and rich Tandoori house aioli in soft brioche bun.',
    price: '₹129',
    isPopular: false,
    isChefSpecial: true,
    category: 'bite',
    tags: ['Cheesy', 'Fiery Crunch']
  },
  {
    id: 'bi4',
    name: 'Premium Café Snacks platter',
    description: 'A beautiful warm selection of seasoned French fries, crispy potato wedges, and golden cheese pops served with smoky dip.',
    price: '₹109',
    category: 'bite',
    tags: ['Shareable', 'Crunchy']
  }
];

export const EXPERIENCE_FEATURES: ExperienceFeature[] = [
  {
    id: 'f1',
    title: 'Handcrafted Beverages',
    description: 'Every single cup is custom-brewed from select tea leaves and premium dairy ingredients to ensure pristine density and flavor profiles.',
    iconName: 'Coffee'
  },
  {
    id: 'f2',
    title: 'Relaxing Atmosphere',
    description: 'An oasis of calm with warm wood textures, gentle indoor plants, and comfortable seating designed to let you decompress.',
    iconName: 'Leaf'
  },
  {
    id: 'f3',
    title: 'Instagram-Worthy Corners',
    description: 'Striking copper accents, custom lighting arrays, and Rajasthani heritage craft elements create a beautiful, capture-ready cafe backdrop.',
    iconName: 'Camera'
  },
  {
    id: 'f4',
    title: 'Perfect For Conversations',
    description: 'A youth-focused communal layout where stories find their voice, friendships cement, and laughter is the default ambient sound.',
    iconName: 'Users'
  },
  {
    id: 'f5',
    title: 'Fast & Attentive Service',
    description: 'Our enthusiastic team is dedicated to getting your hot infusions and savory snacks to your table within minutes, hot and fresh.',
    iconName: 'Zap'
  },
  {
    id: 'f6',
    title: 'Made With Pure Passion',
    description: 'LIT is not just a commercial venture, it is a continuous love letter to the sacred Indian ritual of drinking tea in community.',
    iconName: 'Heart'
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g1',
    // Steaming tea being poured, glowing light
    url: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=1200&q=80',
    caption: 'Our golden-amber royal masala infusion poured fresh',
    category: 'beverage'
  },
  {
    id: 'g2',
    // Cozy modern cafe interior with beautiful wooden aesthetic
    url: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1200&q=80',
    caption: 'Cozy modern seating bathed in sunlight',
    category: 'interior'
  },
  {
    id: 'g3',
    // Freshly grilled panini/sandwiches on plate
    url: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=1200&q=80',
    caption: 'Grilled artisanal sandwiches crisping under the press',
    category: 'snacks'
  },
  {
    id: 'g4',
    // Warm friends talking in café
    url: 'https://images.unsplash.com/photo-1543007630-9710e4a00a20?auto=format&fit=crop&w=1200&q=80',
    caption: 'Laughter, shared stories, and deep cups of aromatic chai',
    category: 'atmosphere'
  },
  {
    id: 'g5',
    // Elegant ceramic teacup on a saucer
    url: 'https://images.unsplash.com/photo-1597481499750-3e6b22637e12?auto=format&fit=crop&w=1200&q=80',
    caption: 'Our signature handcrafted elaichi green tea',
    category: 'beverage'
  },
  {
    id: 'g6',
    // Moody evening cafe setting
    url: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=80',
    caption: 'Winding down the evening with warm streetscapes and hot brews',
    category: 'interior'
  },
  {
    id: 'g7',
    // Gorgeous burger on wooden platter
    url: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1200&q=80',
    caption: 'The crispy Paneer Crunch burger topped with rich spicy aioli',
    category: 'snacks'
  },
  {
    id: 'g8',
    // Glass mojito with fresh mint and lime
    url: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=1200&q=80',
    caption: 'Chilled Mojito Royale with muddled fresh lime and spearmint',
    category: 'beverage'
  }
];

export const REVIEWS: Review[] = [
  {
    id: 'r1',
    author: 'Aarav Sharma',
    text: 'Amazing place and atmosphere. The Royal Masala Chai is absolute heaven. It has exactly that balanced ginger-cardamom punch I look for. A must-visit place in Ajmer!',
    rating: 5,
    role: 'Local Guide',
    date: '1 week ago'
  },
  {
    id: 'r2',
    author: 'Priya Meena',
    text: 'Great experience about its services. Very polite staff and the ambience is very aesthetic and clean, perfect for posting pictures! Also try the loaded Maggi and Cold Coffee.',
    rating: 4.8,
    role: 'Regular Patron',
    date: '2 weeks ago'
  },
  {
    id: 'r3',
    author: 'Rohan Singhal',
    text: 'Perfect place to relax with friends. We sat for over an hour just chatting and enjoying our burgers and shakes. It’s warm, youth-friendly, and very budget friendly for college students.',
    rating: 5,
    role: 'Ajmer Foodie Community',
    date: '3 days ago'
  }
];
