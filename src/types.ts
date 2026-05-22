export interface Treatment {
  id: string;
  title: string;
  iconName: string;
  description: string;
  symptoms: string[];
  details: string;
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  text: string;
  date: string;
  verified: boolean;
  diseaseTreat?: string;
}

export interface Stat {
  id: string;
  value: string;
  label: string;
  iconName: string;
  description?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  imageUrl: string;
  category: 'exterior' | 'interior' | 'equipment' | 'consultation';
}

export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
}
