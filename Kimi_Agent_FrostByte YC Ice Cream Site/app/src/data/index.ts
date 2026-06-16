export interface Product {
  id: string;
  name: string;
  description: string;
  sugar: string;
  protein: string;
  price: number;
  image: string;
}

export interface Flavor {
  id: string;
  name: string;
  description: string;
  image: string;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  rating: number;
  quote: string;
  photo: string;
}

export interface Benefit {
  id: string;
  icon: string;
  title: string;
  description: string;
}

export interface Stat {
  id: string;
  value: string;
  label: string;
  icon: string;
}

export const products: Product[] = [
  {
    id: 'vanilla',
    name: 'Vanilla Bean',
    description: 'Classic vanilla with real Madagascar beans',
    sugar: '5g',
    protein: '20g',
    price: 8.99,
    image: '/assets/product-vanilla.png',
  },
  {
    id: 'chocolate',
    name: 'Chocolate Fudge',
    description: 'Rich dark chocolate with fudge swirls',
    sugar: '6g',
    protein: '18g',
    price: 8.99,
    image: '/assets/product-chocolate.png',
  },
  {
    id: 'strawberry',
    name: 'Strawberry',
    description: 'Fresh strawberry with real fruit chunks',
    sugar: '4g',
    protein: '19g',
    price: 8.99,
    image: '/assets/product-strawberry.png',
  },
  {
    id: 'mint',
    name: 'Mint Chip',
    description: 'Refreshing mint with dark chocolate chips',
    sugar: '5g',
    protein: '20g',
    price: 8.99,
    image: '/assets/product-mint.png',
  },
  {
    id: 'caramel',
    name: 'Salted Caramel',
    description: 'Sweet caramel with sea salt flakes',
    sugar: '6g',
    protein: '17g',
    price: 9.99,
    image: '/assets/flavor-caramel.jpg',
  },
  {
    id: 'cookie',
    name: 'Cookie Dough',
    description: 'Vanilla base with chocolate chip cookie pieces',
    sugar: '7g',
    protein: '16g',
    price: 9.99,
    image: '/assets/flavor-cookie.jpg',
  },
];

export const flavors: Flavor[] = [
  {
    id: 'vanilla',
    name: 'Classic Vanilla',
    description: 'Pure Madagascar vanilla',
    image: '/assets/flavor-vanilla.jpg',
  },
  {
    id: 'chocolate',
    name: 'Dark Chocolate',
    description: '70% cacao Belgian chocolate',
    image: '/assets/flavor-chocolate.jpg',
  },
  {
    id: 'strawberry',
    name: 'Fresh Strawberry',
    description: 'Real California strawberries',
    image: '/assets/flavor-strawberry.jpg',
  },
  {
    id: 'mint',
    name: 'Mint Chocolate Chip',
    description: 'Fresh mint with dark chips',
    image: '/assets/flavor-mint.jpg',
  },
  {
    id: 'caramel',
    name: 'Salted Caramel',
    description: 'Hand-crafted caramel',
    image: '/assets/flavor-caramel.jpg',
  },
  {
    id: 'cookie',
    name: 'Cookie Dough',
    description: 'Homemade cookie pieces',
    image: '/assets/flavor-cookie.jpg',
  },
];

export const testimonials: Testimonial[] = [
  {
    id: 'sarah',
    name: 'Sarah M.',
    location: 'New York, NY',
    rating: 5,
    quote: "Finally, an ice cream I can enjoy without the guilt! The protein content is amazing and the flavors are incredible.",
    photo: '/assets/customer-sarah.jpg',
  },
  {
    id: 'james',
    name: 'James K.',
    location: 'Los Angeles, CA',
    rating: 5,
    quote: "As a fitness enthusiast, I've been waiting for something like this. Low sugar, high protein, and tastes amazing!",
    photo: '/assets/customer-james.jpg',
  },
  {
    id: 'emily',
    name: 'Emily R.',
    location: 'Chicago, IL',
    rating: 5,
    quote: "My whole family loves FrostByte. The kids can't tell it's low sugar, and I love the natural ingredients.",
    photo: '/assets/customer-emily.jpg',
  },
  {
    id: 'david',
    name: 'David L.',
    location: 'Miami, FL',
    rating: 5,
    quote: "The subscription service is perfect. Fresh ice cream delivered monthly, and the flavors keep getting better!",
    photo: '/assets/customer-david.jpg',
  },
];

export const benefits: Benefit[] = [
  {
    id: 'low-sugar',
    icon: 'leaf',
    title: 'Naturally Sweetened',
    description: 'We use all-natural sweeteners like stevia and monk fruit to keep sugar under 5g without sacrificing taste.',
  },
  {
    id: 'high-protein',
    icon: 'zap',
    title: 'Protein-Packed',
    description: 'Each serving delivers 20g of premium whey protein to fuel your active lifestyle.',
  },
  {
    id: 'natural',
    icon: 'check-circle',
    title: 'Clean Ingredients',
    description: 'No artificial flavors, colors, or preservatives. Just real, recognizable ingredients.',
  },
  {
    id: 'sustainable',
    icon: 'recycle',
    title: 'Eco-Friendly',
    description: 'Our packaging is 100% recyclable and made from post-consumer recycled materials.',
  },
];

export const stats: Stat[] = [
  { id: 'sugar', value: '< 5g', label: 'Sugar Per Serving', icon: 'leaf' },
  { id: 'protein', value: '20g', label: 'Protein Per Serving', icon: 'zap' },
  { id: 'natural', value: '100%', label: 'Natural Ingredients', icon: 'check-circle' },
  { id: 'calories', value: '150', label: 'Calories Per Serving', icon: 'droplet' },
];

export const sustainabilityStats = [
  { value: '100%', label: 'Carbon Neutral', description: 'Offset since 2024' },
  { value: 'Zero', label: 'Waste Packaging', description: 'Fully recyclable' },
  { value: 'Organic', label: 'Sourced', description: 'Sustainable ingredients' },
];
