export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  rating: number;
  isSignature?: boolean;
  isVeg: boolean;
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  text: string;
}

export interface Feature {
  id: string;
  title: string;
  icon: string;
}
