export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'tops' | 'bottoms' | 'outerwear' | 'footwear' | 'accessories' | 'sportswear';
  gender: 'men' | 'women' | 'kids';
  tags: ('new drop' | 'sale' | 'best seller')[];
  colors: { name: string; hex: string }[];
  sizes: string[];
  stock: number;
  imageGenType: string;
}

export const CATEGORIES = [
  { id: 'tops', label: 'Tops' },
  { id: 'bottoms', label: 'Bottoms' },
  { id: 'outerwear', label: 'Outerwear' },
  { id: 'footwear', label: 'Footwear' },
  { id: 'accessories', label: 'Accessories' },
  { id: 'sportswear', label: 'Sportswear' }
];

export const GENDERS = [
  { id: 'men', label: 'Men' },
  { id: 'women', label: 'Women' },
  { id: 'kids', label: 'Kids' }
];

export const TAGS = [
  { id: 'new drop', label: 'New Drop' },
  { id: 'sale', label: 'Sale' },
  { id: 'best seller', label: 'Best Seller' }
];

// Helper to generate custom zine/brutalist style vector garments
export function getProductSvgUri(type: string, colorHex: string): string {
  const fill = encodeURIComponent(colorHex || '#f7f6f2');
  const stroke = encodeURIComponent('#070607');
  
  let paths = '';
  if (type === 'hoodie') {
    // Technical hoodie vector outline
    paths = `
      <path d="M40 70 L60 40 L140 40 L160 70 L180 180 L150 180 L145 120 L135 120 L130 180 L70 180 L65 120 L55 120 L50 180 L20 180 Z" fill="${fill}" stroke="${stroke}" stroke-width="2"/>
      <path d="M70 40 Q100 15 130 40" fill="none" stroke="${stroke}" stroke-width="2"/>
      <path d="M80 80 L120 80 L120 110 L80 110 Z" fill="none" stroke="${stroke}" stroke-width="1.5"/>
      <line x1="90" y1="45" x2="90" y2="60" stroke="${stroke}" stroke-width="2"/>
      <line x1="110" y1="45" x2="110" y2="60" stroke="${stroke}" stroke-width="2"/>
    `;
  } else if (type === 'tee') {
    // T-shirt vector outline
    paths = `
      <path d="M50 50 L80 30 L120 30 L150 50 L140 80 L125 75 L125 180 L75 180 L75 75 L60 80 Z" fill="${fill}" stroke="${stroke}" stroke-width="2"/>
      <path d="M80 30 Q100 45 120 30" fill="none" stroke="${stroke}" stroke-width="2"/>
    `;
  } else if (type === 'jacket') {
    // Zip jacket outline
    paths = `
      <path d="M45 45 L75 30 L125 30 L155 45 L145 180 L55 180 Z" fill="${fill}" stroke="${stroke}" stroke-width="2"/>
      <line x1="100" y1="30" x2="100" y2="180" stroke="${stroke}" stroke-width="2"/>
      <path d="M75 30 L100 60 L125 30" fill="none" stroke="${stroke}" stroke-width="2"/>
      <rect x="65" y="80" width="20" height="25" rx="4" fill="none" stroke="${stroke}" stroke-width="1.5"/>
      <rect x="115" y="80" width="20" height="25" rx="4" fill="none" stroke="${stroke}" stroke-width="1.5"/>
    `;
  } else if (type === 'jeans' || type === 'pants') {
    // Jeans / pants outline
    paths = `
      <path d="M60 20 L140 20 L150 180 L115 180 L100 85 L85 180 L50 180 Z" fill="${fill}" stroke="${stroke}" stroke-width="2"/>
      <line x1="60" y1="45" x2="140" y2="45" stroke="${stroke}" stroke-width="1.5"/>
      <path d="M80 20 L80 45 M120 20 L120 45" stroke="${stroke}" stroke-width="1.5"/>
      <path d="M90 45 L100 70 L110 45" fill="none" stroke="${stroke}" stroke-width="1.5"/>
    `;
  } else if (type === 'shorts') {
    // Shorts outline
    paths = `
      <path d="M60 25 L140 25 L145 110 L110 110 L100 70 L90 110 L55 110 Z" fill="${fill}" stroke="${stroke}" stroke-width="2"/>
      <line x1="60" y1="45" x2="140" y2="45" stroke="${stroke}" stroke-width="1.5"/>
      <rect x="65" y="55" width="20" height="30" fill="none" stroke="${stroke}" stroke-width="1.5"/>
      <rect x="115" y="55" width="20" height="30" fill="none" stroke="${stroke}" stroke-width="1.5"/>
    `;
  } else if (type === 'sneaker') {
    // Streetwear chunky sneaker
    paths = `
      <path d="M25 130 L45 85 L90 85 L135 110 L175 110 L180 145 L20 145 Z" fill="${fill}" stroke="${stroke}" stroke-width="2"/>
      <path d="M20 135 L180 135 L175 145 L25 145 Z" fill="${stroke}"/>
      <path d="M55 85 L70 115 L100 115" fill="none" stroke="${stroke}" stroke-width="2"/>
      <line x1="85" y1="85" x2="70" y2="105" stroke="${stroke}" stroke-width="1.5"/>
      <line x1="95" y1="90" x2="80" y2="110" stroke="${stroke}" stroke-width="1.5"/>
    `;
  } else if (type === 'cap') {
    // 5-panel street cap
    paths = `
      <path d="M40 120 C40 60 160 60 160 120 Z" fill="${fill}" stroke="${stroke}" stroke-width="2"/>
      <path d="M140 110 C185 110 195 125 185 130 C160 140 130 125 130 125" fill="${fill}" stroke="${stroke}" stroke-width="2"/>
      <path d="M100 65 L100 120" stroke="${stroke}" stroke-width="1.5" stroke-dasharray="3,3"/>
      <path d="M70 75 Q100 95 130 75" fill="none" stroke="${stroke}" stroke-width="1.5"/>
    `;
  } else {
    // Default accessory/bag
    paths = `
      <rect x="50" y="50" width="100" height="100" rx="10" fill="${fill}" stroke="${stroke}" stroke-width="2"/>
      <path d="M70 50 C70 20 130 20 130 50" fill="none" stroke="${stroke}" stroke-width="2"/>
      <line x1="50" y1="90" x2="150" y2="90" stroke="${stroke}" stroke-width="1.5"/>
    `;
  }

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="100%" height="100%">
      <rect width="200" height="200" fill="%23f7f6f2"/>
      <!-- Subtle dot grid background inside the card -->
      <defs>
        <pattern id="card-dots" width="12" height="12" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="0.8" fill="%23070607" opacity="0.08"/>
        </pattern>
      </defs>
      <rect width="200" height="200" fill="url(%23card-dots)" />
      <g transform="translate(0, 5)">
        ${paths}
      </g>
    </svg>
  `;

  return `data:image/svg+xml;utf8,${svg.replace(/\s+/g, ' ')}`;
}

export const PRODUCTS: Product[] = [
  {
    id: "skk-001",
    name: "Salu Heavy Oversized Hoodie",
    description: "Built for cold Delhi nights. Cut from 450GSM loopback cotton fleece. Heavy, stiff, and sits exactly how it should. Features a high double-layered hood and flat-lock raw seams.",
    price: 3499,
    category: "outerwear",
    gender: "men",
    tags: ["new drop", "best seller"],
    colors: [
      { name: "Citra Orange", hex: "#fc5000" },
      { name: "Near Black", hex: "#070607" },
      { name: "Paper White", hex: "#ffffff" }
    ],
    sizes: ["XS", "S", "M", "L", "XL", "XXL", "XXXL"],
    stock: 24,
    imageGenType: "hoodie"
  },
  {
    id: "skk-002",
    name: "Delhi Metro Heavyweight Tee",
    description: "A tribute to the lifeline of the city. 280GSM combed cotton, boxy cropped fit, tightly ribbed collar that won't stretch out. Screen-printed with brutalist transit layouts.",
    price: 1499,
    category: "tops",
    gender: "men",
    tags: ["best seller"],
    colors: [
      { name: "Concrete Canvas", hex: "#e2e2df" },
      { name: "Near Black", hex: "#070607" },
      { name: "Hazard Yellow", hex: "#f5f28e" }
    ],
    sizes: ["XS", "S", "M", "L", "XL", "XXL", "XXXL"],
    stock: 52,
    imageGenType: "tee"
  },
  {
    id: "skk-003",
    name: "Metro Transit Zip Work Jacket",
    description: "Utilitarian jacket made from rugged concrete-canvas duck cotton. YKK silver zip closure, hand-distressed seams, double-needle stitching, and front raw utility pockets.",
    price: 4299,
    category: "outerwear",
    gender: "women",
    tags: ["new drop"],
    colors: [
      { name: "Concrete Canvas", hex: "#e2e2df" },
      { name: "Near Black", hex: "#070607" }
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    stock: 12,
    imageGenType: "jacket"
  },
  {
    id: "skk-004",
    name: "Street Runner Chunky Sneakers V1",
    description: "Delhi street design. High platform vulcanized sole, raw suede overlays, breathable mesh base. Double accent orange laces included. Hard, durable, non-algorithmic.",
    price: 5999,
    category: "footwear",
    gender: "women",
    tags: ["best seller", "new drop"],
    colors: [
      { name: "Paper White", hex: "#ffffff" },
      { name: "Near Black", hex: "#070607" }
    ],
    sizes: ["UK6", "UK7", "UK8", "UK9", "UK10", "UK11", "UK12"],
    stock: 15,
    imageGenType: "sneaker"
  },
  {
    id: "skk-005",
    name: "Raw Brutalist Denim Jeans",
    description: "14oz stiff selvedge denim. Straight leg fit, raw unwashed feel that breaks in and creases custom to your body. Contrast stitching details and brutalist back label.",
    price: 2999,
    category: "bottoms",
    gender: "men",
    tags: ["best seller"],
    colors: [
      { name: "Near Black", hex: "#070607" },
      { name: "Paper White", hex: "#ffffff" }
    ],
    sizes: ["XS", "S", "M", "L", "XL", "XXL", "XXXL"],
    stock: 30,
    imageGenType: "jeans"
  },
  {
    id: "skk-006",
    name: "Zine Print Cargo Shorts",
    description: "Relaxed fit cargo shorts with multi-pocket system. Contrast printed 90s zine layouts along the side pockets. Elastic waistband with heavy drawcords.",
    price: 1899,
    category: "bottoms",
    gender: "women",
    tags: ["sale"],
    colors: [
      { name: "Near Black", hex: "#070607" },
      { name: "Concrete Canvas", hex: "#e2e2df" }
    ],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    stock: 18,
    imageGenType: "shorts"
  },
  {
    id: "skk-007",
    name: "Salu 5-Panel Street Cap",
    description: "Low profile five-panel construction. Water-repellent nylon, adjustable webbed strap closure with plastic buckle. Bold screen-printed brand logo on front panel.",
    price: 999,
    category: "accessories",
    gender: "kids",
    tags: ["new drop"],
    colors: [
      { name: "Citra Orange", hex: "#fc5000" },
      { name: "Ion Violet", hex: "#524ae9" },
      { name: "Near Black", hex: "#070607" }
    ],
    sizes: ["S", "M", "L"],
    stock: 40,
    imageGenType: "cap"
  },
  {
    id: "skk-008",
    name: "Desi Sport High-Collar Jacket",
    description: "Retro athletic shape with high funnel neck zip. Halftone print sleeves, ribbed cuffs, elasticated hem. Light, windproof, and styled for quick movements.",
    price: 3799,
    category: "sportswear",
    gender: "men",
    tags: ["new drop"],
    colors: [
      { name: "Ion Violet", hex: "#524ae9" },
      { name: "Near Black", hex: "#070607" },
      { name: "Citra Orange", hex: "#fc5000" }
    ],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    stock: 14,
    imageGenType: "jacket"
  },
  {
    id: "skk-009",
    name: "Kids Mini Logo Heavy Tee",
    description: "Street-ready basics for the next generation. Tightly woven cotton, tagless neckline, screen-printed with the iconic Delhi market signature stamp in Hazard Yellow.",
    price: 899,
    category: "tops",
    gender: "kids",
    tags: ["new drop"],
    colors: [
      { name: "Hazard Yellow", hex: "#f5f28e" },
      { name: "Citra Orange", hex: "#fc5000" },
      { name: "Paper White", hex: "#ffffff" }
    ],
    sizes: ["XS", "S", "M", "L"],
    stock: 25,
    imageGenType: "tee"
  },
  {
    id: "skk-010",
    name: "Fleece Slouch Street Lowers",
    description: "Slouchy, wide-leg sweatpants made from plush cotton fleece. Raw cuffs designed to pool over sneakers. Hidden drawstring and side zip pockets for security.",
    price: 1999,
    category: "bottoms",
    gender: "men",
    tags: ["sale"],
    colors: [
      { name: "Near Black", hex: "#070607" },
      { name: "Ion Violet", hex: "#524ae9" }
    ],
    sizes: ["XS", "S", "M", "L", "XL", "XXL", "XXXL"],
    stock: 35,
    imageGenType: "pants"
  },
  {
    id: "skk-011",
    name: "Street Speed Running Shorts",
    description: "High-mobility running shorts with brief liner. Mesh side panels, split hem details, zippered key pocket. Accent details on drawstrings and tags.",
    price: 1299,
    category: "sportswear",
    gender: "women",
    tags: ["sale"],
    colors: [
      { name: "Near Black", hex: "#070607" },
      { name: "Citra Orange", hex: "#fc5000" }
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    stock: 22,
    imageGenType: "shorts"
  },
  {
    id: "skk-012",
    name: "Editorial Box Collar Shirt",
    description: "Street meets tailored. Boxy fit button-down with wide cuban collar and stiff structure. Printed newspaper articles and branding labels on front chest pockets.",
    price: 2299,
    category: "tops",
    gender: "women",
    tags: ["new drop", "best seller"],
    colors: [
      { name: "Paper White", hex: "#ffffff" },
      { name: "Near Black", hex: "#070607" }
    ],
    sizes: ["S", "M", "L", "XL"],
    stock: 15,
    imageGenType: "tee"
  }
];
