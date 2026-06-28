import { MenuItem, Review } from './types';

export const menuItems: MenuItem[] = [
  {
    id: '4',
    name: 'Shahi Paneer',
    description: 'Cottage cheese in a thick gravy made of cream, tomatoes and Indian spices.',
    price: 280,
    category: 'North Indian',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/ec/Day_96_Melting_Pot.jpg/960px-Day_96_Melting_Pot.jpg',
    rating: 4.8,
    isSignature: true,
    isVeg: true
  },
  {
    id: '8',
    name: 'Gulab Jamun',
    description: 'Deep-fried milk dumplings soaked in cardamom and rose water syrup.',
    price: 60,
    category: 'Desserts',
    image: 'https://upload.wikimedia.org/wikipedia/commons/c/c1/Gulab-jamun-wallpaper-1.jpg',
    rating: 4.9,
    isSignature: true,
    isVeg: true
  },
  {
    id: '1',
    name: 'Amritsari Kulcha',
    description: 'Crispy, flaky bread stuffed with spiced potatoes and served with tangy chole.',
    price: 120,
    category: 'Punjabi Specials',
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&q=80&w=800',
    rating: 4.9,
    isSignature: true,
    isVeg: true
  },
  {
    id: '2',
    name: 'Butter Chicken',
    description: 'Tender chicken simmered in a rich, creamy tomato and butter gravy.',
    price: 380,
    category: 'North Indian',
    image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&q=80&w=800',
    rating: 4.8,
    isSignature: true,
    isVeg: false
  },
  {
    id: '3',
    name: 'Chole Bhature',
    description: 'Spicy chickpea curry served with fluffy, deep-fried bread.',
    price: 150,
    category: 'Punjabi Specials',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9e/Chole_Bhature_from_Nagpur.JPG/960px-Chole_Bhature_from_Nagpur.JPG',
    rating: 4.7,
    isSignature: true,
    isVeg: true
  },
  {
    id: '5',
    name: 'Dal Makhani',
    description: 'Black lentils slowly cooked overnight with butter and cream.',
    price: 220,
    category: 'North Indian',
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&q=80&w=800',
    rating: 4.9,
    isSignature: true,
    isVeg: true
  },
  {
    id: '6',
    name: 'Masala Dosa',
    description: 'Crispy rice crepe filled with spiced potato masala, served with sambar and chutney.',
    price: 140,
    category: 'South Indian',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/Rameshwaram_Cafe_Dosa.jpg/960px-Rameshwaram_Cafe_Dosa.jpg',
    rating: 4.7,
    isSignature: true,
    isVeg: true
  },
  {
    id: '7',
    name: 'Idli Sambhar',
    description: 'Steamed rice cakes served with a flavorful lentil and vegetable stew.',
    price: 90,
    category: 'South Indian',
    image: 'https://upload.wikimedia.org/wikipedia/commons/1/11/Idli_Sambar.JPG',
    rating: 4.6,
    isSignature: true,
    isVeg: true
  },
  {
    id: '9',
    name: 'Tandoori Roti',
    description: 'Whole wheat flatbread baked in a traditional clay oven.',
    price: 25,
    category: 'North Indian',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/df/Az_Tandoor_e-citizen.jpg/960px-Az_Tandoor_e-citizen.jpg',
    rating: 4.5,
    isSignature: true,
    isVeg: true
  },
  {
    id: '10',
    name: 'Paneer Butter Masala',
    description: 'Rich and creamy curry made with paneer, spices, onions, tomatoes, cashews and butter.',
    price: 290,
    category: 'North Indian',
    image: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&q=80&w=800',
    rating: 4.8,
    isSignature: true,
    isVeg: true
  },
  {
    id: '11',
    name: 'Rasmalai',
    description: 'Soft cottage cheese patties immersed in chilled creamy milk flavored with cardamom.',
    price: 90,
    category: 'Sweets',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/ae/Ras_Malai_2.JPG/960px-Ras_Malai_2.JPG',
    rating: 4.9,
    isSignature: true,
    isVeg: true
  },
  {
    id: '12',
    name: 'Sweet Lassi',
    description: 'Traditional yogurt-based drink, sweetened and flavored with cardamom.',
    price: 70,
    category: 'Beverages',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f1/Salt_lassi.jpg/960px-Salt_lassi.jpg',
    rating: 4.8,
    isSignature: true,
    isVeg: true
  }
];

export const reviews: Review[] = [
  {
    id: '1',
    name: 'Rajesh Kumar',
    rating: 5,
    text: 'One of the best restaurants in Raebareli. Their Amritsari Kulcha and Butter Chicken are amazing. The authentic Punjabi taste reminds me of home.'
  },
  {
    id: '2',
    name: 'Priya Sharma',
    rating: 5,
    text: 'The sweets are absolutely delicious. Excellent service and a very welcoming atmosphere for family dinners. Highly recommend the Shahi Paneer.'
  },
  {
    id: '3',
    name: 'Amit Singh',
    rating: 5,
    text: 'Our family\'s favorite restaurant for celebrations. The quality of ingredients is top-notch, and the staff makes you feel like royalty.'
  },
  {
    id: '4',
    name: 'Neha Verma',
    rating: 4,
    text: 'Great food and lovely ambiance. The Dal Makhani is a must-try! Gets a bit crowded on weekends, but totally worth the wait.'
  }
];

export const galleryImages = [
  'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=800', // Dining area
  'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80&w=800', // Restaurant interior
  'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/%22Hyderabadi_Dum_Biryani%22.jpg/960px-%22Hyderabadi_Dum_Biryani%22.jpg', // Biryani
  'https://upload.wikimedia.org/wikipedia/commons/thumb/6/69/Punjabi_style_Dal_Makhani.jpg/960px-Punjabi_style_Dal_Makhani.jpg', // Dal Makhani
  'https://upload.wikimedia.org/wikipedia/commons/thumb/9/96/Basavanagudi_Kadalekai_Parishe_%282025%29_Bangalore_%2886%29.jpg/960px-Basavanagudi_Kadalekai_Parishe_%282025%29_Bangalore_%2886%29.jpg', // Jalebi
  'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&q=80&w=800', // Food
];
