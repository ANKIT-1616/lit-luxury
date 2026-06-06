export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: string;
  isPopular?: boolean;
  isChefSpecial?: boolean;
  category: 'tea' | 'beverage' | 'bite';
  tags?: string[];
}

export interface Review {
  id: string;
  author: string;
  text: string;
  rating: number;
  role?: string;
  date: string;
}

export interface GalleryItem {
  id: string;
  url: string;
  caption: string;
  category: 'interior' | 'beverage' | 'snacks' | 'atmosphere';
}

export interface StatCard {
  id: string;
  value: string;
  label: string;
  description: string;
  iconName: string;
}

export interface ExperienceFeature {
  id: string;
  title: string;
  description: string;
  iconName: string;
}
