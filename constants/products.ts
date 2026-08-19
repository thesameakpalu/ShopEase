// constants/products.ts
export type Product = {
  id: string;
  name: string;
  price: number;
  rating: number;
  image: string;
  description: string;
};

export const products: Product[] = [
  {
    id: '1',
    name: 'Running Shoes',
    price: 59.99,
    rating: 4.5,
    image: 'https://loremflickr.com/400/400/running,shoes',
    description: 'Lightweight running shoes with breathable mesh upper and cushioned sole.',
  },
  {
    id: '2',
    name: 'Wireless Headphones',
    price: 89.99,
    rating: 4.2,
    image: 'https://loremflickr.com/400/400/wireless,headphones',
    description: 'Over-ear wireless headphones with noise cancellation and 20hr battery.',
  },
  {
    id: '3',
    name: 'Canvas Backpack',
    price: 45.0,
    rating: 4.6,
    image: 'https://loremflickr.com/400/400/canvas,backpack',
    description: 'Durable canvas backpack with padded laptop compartment and multiple pockets.',
  },
  {
    id: '4',
    name: 'Smart Watch',
    price: 129.99,
    rating: 4.3,
    image: 'https://loremflickr.com/400/400/smartwatch',
    description: 'Fitness tracking smart watch with heart rate monitor and 7-day battery life.',
  },
  {
    id: '5',
    name: 'Sunglasses',
    price: 24.99,
    rating: 4.0,
    image: 'https://loremflickr.com/400/400/sunglasses',
    description: 'Polarized UV400 sunglasses with lightweight acetate frame.',
  },
  {
    id: '6',
    name: 'Leather Wallet',
    price: 34.5,
    rating: 4.7,
    image: 'https://loremflickr.com/400/400/leather,wallet',
    description: 'Slim genuine leather wallet with RFID-blocking card slots.',
  },
  {
    id: '7',
    name: 'Yoga Mat',
    price: 29.99,
    rating: 4.4,
    image: 'https://loremflickr.com/400/400/yoga,mat',
    description: 'Non-slip extra-thick yoga mat with carrying strap included.',
  },
  {
    id: '8',
    name: 'Ceramic Mug Set',
    price: 19.99,
    rating: 4.8,
    image: 'https://loremflickr.com/400/400/ceramic,mug',
    description: 'Set of 4 handcrafted ceramic mugs, dishwasher and microwave safe.',
  },
  {
    id: '9',
    name: 'Bluetooth Speaker',
    price: 54.99,
    rating: 4.1,
    image: 'https://loremflickr.com/400/400/bluetooth,speaker',
    description: 'Portable waterproof Bluetooth speaker with 12-hour playtime.',
  },
  {
    id: '10',
    name: 'Denim Jacket',
    price: 69.99,
    rating: 4.5,
    image: 'https://loremflickr.com/400/400/denim,jacket',
    description: 'Classic fit denim jacket made from 100% cotton, machine washable.',
  },
];