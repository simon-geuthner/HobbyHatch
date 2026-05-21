export interface Product {
  id: number;
  name: string;
  price: string;
  numericPrice: number;
  category: string;
  description: string;
  longDescription: string;
  specs: { label: string; value: string }[];
  image: string;
  images: string[];
  status: 'In Stock' | 'Made-to-Order' | 'Coming Soon' | 'Limited Run';
  color: string;
  stock: number;
  seller: string;
}

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'Neural-Sync Audio Controller',
    price: 'R 2,499.00',
    numericPrice: 2499,
    category: 'Electronics',
    description: 'Ultra-low latency audio processing unit with custom-engineered PCB.',
    longDescription: 'The Neural-Sync Audio Controller is a professional-grade digital signal processing unit. Designed for musicians and engineers who demand zero-compromise performance. Features include isolated power rails, premium DACs, and a rugged aluminum enclosure.',
    specs: [
      { label: 'Processor', value: 'Dual-Core ESP32-S3' },
      { label: 'Resolution', value: '24-bit / 192kHz' },
      { label: 'Inputs', value: '2x XLR/TRS Combo' },
      { label: 'Latency', value: '< 5ms' }
    ],
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800',
    images: [
      'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800'
    ],
    status: 'In Stock',
    color: 'cyan',
    stock: 5,
    seller: 'TechForge Labs'
  },
  {
    id: 7,
    name: 'The "Captured Lightning" Jar',
    price: 'R 1,850.00',
    numericPrice: 1850,
    category: 'Oddities',
    description: 'A miniature Tesla coil housed in a vintage 1940s mason jar.',
    longDescription: 'Each jar is hand-blown and contains a custom-tuned resonant transformer that creates beautiful, safe plasma arcs that respond to your touch. A perfect piece for the mad scientist desk. Includes a solid mahogany base and USB-C power input.',
    specs: [
      { label: 'Power', value: '5V 2A USB-C' },
      { label: 'Base', value: 'Reclaimed Mahogany' },
      { label: 'Glass', value: 'Vintage Borosilicate' },
      { label: 'Safety', value: 'Touch-safe Low Current' }
    ],
    image: 'https://images.unsplash.com/photo-1534229011720-19816754288d?auto=format&fit=crop&q=80&w=800',
    images: ['https://images.unsplash.com/photo-1534229011720-19816754288d?auto=format&fit=crop&q=80&w=800'],
    status: 'Made-to-Order',
    color: 'purple',
    stock: 0,
    seller: 'Barnaby\'s Inventions'
  },
  {
    id: 8,
    name: 'Steampunk Coffee Alchemy Station',
    price: 'R 4,200.00',
    numericPrice: 4200,
    category: 'Mechanical',
    description: 'A complex hand-cranked grinder with visible brass gear reduction.',
    longDescription: 'Why use a modern grinder when you can use 12 intermeshed brass gears to pulverize your beans? This mechanical marvel uses a 4:1 gear ratio to make grinding effortless and visually hypnotic. Mounted on a heavy cast-iron plate.',
    specs: [
      { label: 'Materials', value: 'Brass, Iron, Oak' },
      { label: 'Gear Ratio', value: '12-Gear 4:1' },
      { label: 'Weight', value: '4.5kg' },
      { label: 'Burrs', value: '60mm Ceramic' }
    ],
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80&w=800',
    images: ['https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80&w=800'],
    status: 'Limited Run',
    color: 'orange',
    stock: 3,
    seller: 'Clockwork Kitchen'
  },
  {
    id: 9,
    name: 'Lunchbox Lo-Fi Synth',
    price: 'R 1,150.00',
    numericPrice: 1150,
    category: 'Audio',
    description: '3-oscillator drone synth built into a 1980s tin lunchbox.',
    longDescription: 'The "Snack-Attack" synthesizer is a glitchy, wonderful mess of square waves and light-dependent resistors. Use the built-in photocells to control pitch with shadows. Every unit uses a unique vintage lunchbox salvaged from local markets.',
    specs: [
      { label: 'Oscillators', value: '3x Square Wave' },
      { label: 'Controls', value: '2x LDR, 3x Knobs' },
      { label: 'Output', value: '1/4" Mono Jack' },
      { label: 'Power', value: '9V Battery' }
    ],
    image: 'https://images.unsplash.com/photo-1516280440614-37939bbdd4f1?auto=format&fit=crop&q=80&w=800',
    images: ['https://images.unsplash.com/photo-1516280440614-37939bbdd4f1?auto=format&fit=crop&q=80&w=800'],
    status: 'In Stock',
    color: 'pink',
    stock: 7,
    seller: 'CircuitBored'
  },
  {
    id: 2,
    name: 'Hexa-Core Crawler Kit',
    price: 'R 5,999.00',
    numericPrice: 5999,
    category: 'Robotics',
    description: 'High-torque robotic platform with 3D-printed chassis.',
    longDescription: 'A complete robotics development kit featuring a six-legged walking mechanism. Perfect for university research or advanced hobbyists.',
    specs: [
      { label: 'DOF', value: '18 Degrees of Freedom' },
      { label: 'Battery', value: '5000mAh LiPo' },
      { label: 'OS', value: 'ROS2 Compatible' }
    ],
    image: 'https://images.unsplash.com/photo-1555664424-778a1e5e1b48?auto=format&fit=crop&q=80&w=800',
    images: ['https://images.unsplash.com/photo-1555664424-778a1e5e1b48?auto=format&fit=crop&q=80&w=800'],
    status: 'Made-to-Order',
    color: 'purple',
    stock: 0,
    seller: 'RoboWorks SA'
  },
  {
    id: 10,
    name: 'The Page-Turner Pro',
    price: 'R 2,100.00',
    numericPrice: 2100,
    category: 'Mechanical',
    description: 'A comically oversized wooden machine that turns book pages.',
    longDescription: 'Tired of the physical exertion required to read a book? The Page-Turner Pro uses a delicate vacuum-suction arm and a series of pulleys to flip your pages for you. Crafted from fine birch plywood with a brass foot pedal.',
    specs: [
      { label: 'Drive', value: 'Pulleys & Weights' },
      { label: 'Suction', value: 'Silent Mini-Pump' },
      { label: 'Material', value: 'Birch & Brass' },
      { label: 'Speed', value: '1 Page / 4 Sec' }
    ],
    image: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&q=80&w=800',
    images: ['https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&q=80&w=800'],
    status: 'Made-to-Order',
    color: 'green',
    stock: 0,
    seller: 'OverEngineered'
  }
];

export const CATEGORIES = ['All', 'Electronics', 'Mechanical', 'Audio', 'Robotics', 'Oddities', 'IoT'];

export const SELLERS = [
  { id: 1, name: 'TechForge Labs', revenue: 'R 124,500', products: 12 },
  { id: 2, name: 'RoboWorks SA', revenue: 'R 450,200', products: 8 },
  { id: 3, name: 'Barnaby\'s Inventions', revenue: 'R 12,300', products: 3 }
];
