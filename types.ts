
export enum PageId {
  Home = 'home',
  Programs = 'programs',
  Method = 'method',
  Reviews = 'reviews',
  Pricing = 'pricing',
  Trial = 'trial',
  Quiz = 'quiz',
  FAQ = 'faq',
  Contacts = 'contacts',
  Legal = 'legal'
}

export interface Review {
  id: number;
  name: string;
  text: string;
  rating: number;
  date: string;
  image?: string;
}

export interface Program {
  id: string;
  title: string;
  target: string;
  description: string;
  price: string;
  features: string[];
}
