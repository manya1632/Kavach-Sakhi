export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice: number;
  discount: number;
  rating: number;
  reviewCount: number;
  seller: string;
  images: string[];
  category: string;
  description: string;
  fabric: string;
  gsm: number;
  sizes: string[];
  colors: string[];
}

export interface Review {
  id: string;
  userName: string;
  rating: number;
  text: string;
  date: string;
  image: string;
  verified: boolean;
  productId: string;
}

export interface Order {
  id: string;
  productId: string;
  productName: string;
  productImage: string;
  price: number;
  quantity: number;
  status: "delivered" | "shipped" | "processing" | "cancelled";
  date: string;
  deliveryDate: string;
  total: number;
  address: string;
}

export const PRODUCTS: Product[] = [
  {
    id: "1",
    name: "Floral Print Cotton Kurta",
    price: 299,
    originalPrice: 599,
    discount: 50,
    rating: 4.2,
    reviewCount: 12453,
    seller: "Surat Fashion Hub",
    images: [
      "https://placehold.co/600x600/FCE7F3/F43397?text=Floral+Kurta",
      "https://placehold.co/600x600/FDF2F8/E91E76?text=Back+View",
      "https://placehold.co/600x600/FCE7F3/F43397?text=Side+View",
      "https://placehold.co/600x600/FDF2F8/E91E76?text=Detail+View",
    ],
    category: "Women Ethnic",
    description:
      "Beautiful floral print cotton kurta perfect for daily wear and festive occasions. Features a comfortable A-line silhouette with intricate floral embroidery at the neckline.",
    fabric: "60% Cotton, 40% Polyester",
    gsm: 180,
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["#FF6B9D", "#F97316", "#10B981"],
  },
  {
    id: "2",
    name: "Embroidered Anarkali Suit Set",
    price: 799,
    originalPrice: 1999,
    discount: 60,
    rating: 4.5,
    reviewCount: 8234,
    seller: "Jaipur Ethnic Wear",
    images: [
      "https://placehold.co/600x600/FDF4FF/9333EA?text=Anarkali+Suit",
      "https://placehold.co/600x600/FAF5FF/7C3AED?text=Back+View",
      "https://placehold.co/600x600/FDF4FF/9333EA?text=Side+View",
      "https://placehold.co/600x600/FAF5FF/7C3AED?text=Detail+View",
    ],
    category: "Women Ethnic",
    description:
      "Stunning embroidered Anarkali suit with dupatta. Perfect for weddings, festivals, and special occasions.",
    fabric: "Art Silk",
    gsm: 220,
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["#9333EA", "#EC4899", "#F97316"],
  },
  {
    id: "3",
    name: "Men's Slim Fit Formal Shirt",
    price: 399,
    originalPrice: 799,
    discount: 50,
    rating: 4.1,
    reviewCount: 5621,
    seller: "Delhi Apparel Co.",
    images: [
      "https://placehold.co/600x600/EFF6FF/3B82F6?text=Formal+Shirt",
      "https://placehold.co/600x600/DBEAFE/2563EB?text=Back+View",
      "https://placehold.co/600x600/EFF6FF/3B82F6?text=Side+View",
      "https://placehold.co/600x600/DBEAFE/2563EB?text=Detail+View",
    ],
    category: "Men",
    description:
      "Classic slim fit formal shirt for the modern professional. Wrinkle-resistant fabric for all-day comfort.",
    fabric: "100% Cotton",
    gsm: 150,
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["#3B82F6", "#FFFFFF", "#6B7280"],
  },
  {
    id: "4",
    name: "Kids Printed Cotton Frock",
    price: 249,
    originalPrice: 499,
    discount: 50,
    rating: 4.3,
    reviewCount: 3201,
    seller: "Mumbai Kids Fashion",
    images: [
      "https://placehold.co/600x600/ECFDF5/10B981?text=Kids+Frock",
      "https://placehold.co/600x600/D1FAE5/059669?text=Back+View",
      "https://placehold.co/600x600/ECFDF5/10B981?text=Side+View",
      "https://placehold.co/600x600/D1FAE5/059669?text=Detail+View",
    ],
    category: "Kids",
    description:
      "Adorable printed cotton frock for little girls. Soft, comfortable, and perfect for all occasions.",
    fabric: "100% Cotton",
    gsm: 140,
    sizes: ["2-3Y", "3-4Y", "4-5Y", "5-6Y"],
    colors: ["#10B981", "#F43397", "#F97316"],
  },
  {
    id: "5",
    name: "Floral Georgette Saree",
    price: 499,
    originalPrice: 1299,
    discount: 62,
    rating: 4.4,
    reviewCount: 9871,
    seller: "Surat Silk House",
    images: [
      "https://placehold.co/600x600/FFF7ED/F97316?text=Georgette+Saree",
      "https://placehold.co/600x600/FFEDD5/EA580C?text=Pallu+View",
      "https://placehold.co/600x600/FFF7ED/F97316?text=Border+Detail",
      "https://placehold.co/600x600/FFEDD5/EA580C?text=Blouse+Piece",
    ],
    category: "Women Ethnic",
    description:
      "Elegant floral georgette saree with beautiful border work. Comes with an unstitched blouse piece.",
    fabric: "Georgette",
    gsm: 100,
    sizes: ["Free Size"],
    colors: ["#F97316", "#EC4899", "#8B5CF6"],
  },
  {
    id: "6",
    name: "Stainless Steel Cookware Set",
    price: 1299,
    originalPrice: 2999,
    discount: 57,
    rating: 4.0,
    reviewCount: 2341,
    seller: "Chennai Home Essentials",
    images: [
      "https://placehold.co/600x600/F8FAFC/64748B?text=Cookware+Set",
      "https://placehold.co/600x600/F1F5F9/475569?text=Lid+View",
      "https://placehold.co/600x600/F8FAFC/64748B?text=Side+View",
      "https://placehold.co/600x600/F1F5F9/475569?text=Interior+View",
    ],
    category: "Home & Kitchen",
    description:
      "Premium stainless steel cookware set with 5 pieces. Induction compatible and dishwasher safe.",
    fabric: "Stainless Steel",
    gsm: 0,
    sizes: ["5-Piece Set"],
    colors: ["#64748B"],
  },
  {
    id: "7",
    name: "Pearl Drop Earrings",
    price: 149,
    originalPrice: 399,
    discount: 63,
    rating: 4.6,
    reviewCount: 15234,
    seller: "Kolkata Jewellery Works",
    images: [
      "https://placehold.co/600x600/FEFCE8/EAB308?text=Pearl+Earrings",
      "https://placehold.co/600x600/FEF9C3/CA8A04?text=Close+Up",
      "https://placehold.co/600x600/FEFCE8/EAB308?text=Side+View",
      "https://placehold.co/600x600/FEF9C3/CA8A04?text=Worn+View",
    ],
    category: "Jewellery & Accessories",
    description:
      "Elegant pearl drop earrings with gold-plated hooks. Perfect for both casual and formal occasions.",
    fabric: "Metal + Pearl",
    gsm: 0,
    sizes: ["Free Size"],
    colors: ["#EAB308", "#FFFFFF"],
  },
  {
    id: "8",
    name: "Canvas Tote Bag",
    price: 199,
    originalPrice: 499,
    discount: 60,
    rating: 4.2,
    reviewCount: 4567,
    seller: "Pune Bag Factory",
    images: [
      "https://placehold.co/600x600/F0FDF4/22C55E?text=Canvas+Tote",
      "https://placehold.co/600x600/DCFCE7/16A34A?text=Inside+View",
      "https://placehold.co/600x600/F0FDF4/22C55E?text=Side+View",
      "https://placehold.co/600x600/DCFCE7/16A34A?text=Strap+View",
    ],
    category: "Bags & Footwear",
    description:
      "Spacious canvas tote bag with inner pockets. Eco-friendly and durable for everyday use.",
    fabric: "Canvas",
    gsm: 300,
    sizes: ["One Size"],
    colors: ["#22C55E", "#F43397", "#3B82F6"],
  },
  {
    id: "9",
    name: "Rayon Printed Palazzo Set",
    price: 449,
    originalPrice: 899,
    discount: 50,
    rating: 4.3,
    reviewCount: 7892,
    seller: "Ahmedabad Fashion Studio",
    images: [
      "https://placehold.co/600x600/FDF2F8/F43397?text=Palazzo+Set",
      "https://placehold.co/600x600/FCE7F3/E91E76?text=Back+View",
      "https://placehold.co/600x600/FDF2F8/F43397?text=Side+View",
      "https://placehold.co/600x600/FCE7F3/E91E76?text=Detail+View",
    ],
    category: "Women Western",
    description:
      "Stylish rayon printed palazzo set with co-ordinated top. Light and breezy for summer days.",
    fabric: "Rayon",
    gsm: 120,
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["#F43397", "#F97316", "#8B5CF6"],
  },
  {
    id: "10",
    name: "Wireless Bluetooth Earbuds",
    price: 599,
    originalPrice: 1999,
    discount: 70,
    rating: 3.9,
    reviewCount: 6234,
    seller: "Tech Bazaar India",
    images: [
      "https://placehold.co/600x600/EFF6FF/1D4ED8?text=Earbuds",
      "https://placehold.co/600x600/DBEAFE/1E40AF?text=Case+View",
      "https://placehold.co/600x600/EFF6FF/1D4ED8?text=In+Ear",
      "https://placehold.co/600x600/DBEAFE/1E40AF?text=Charging+Port",
    ],
    category: "Electronics",
    description:
      "True wireless earbuds with 20hr battery life, IPX5 waterproof rating, and active noise cancellation.",
    fabric: "Plastic + Metal",
    gsm: 0,
    sizes: ["One Size"],
    colors: ["#1D4ED8", "#111827", "#FFFFFF"],
  },
  {
    id: "11",
    name: "Aloe Vera Face Gel",
    price: 99,
    originalPrice: 249,
    discount: 60,
    rating: 4.7,
    reviewCount: 23456,
    seller: "Herbal India Co.",
    images: [
      "https://placehold.co/600x600/F0FDF4/059669?text=Aloe+Vera+Gel",
      "https://placehold.co/600x600/DCFCE7/047857?text=Back+Label",
      "https://placehold.co/600x600/F0FDF4/059669?text=Texture",
      "https://placehold.co/600x600/DCFCE7/047857?text=In+Use",
    ],
    category: "Beauty & Health",
    description:
      "Pure aloe vera face gel with no parabens or sulfates. Soothes, moisturizes and brightens skin.",
    fabric: "Aloe Vera Extract",
    gsm: 0,
    sizes: ["100ml", "200ml"],
    colors: ["#059669"],
  },
  {
    id: "12",
    name: "Cotton Kurti with Pant Set",
    price: 549,
    originalPrice: 1099,
    discount: 50,
    rating: 4.4,
    reviewCount: 11230,
    seller: "Lucknow Chikan House",
    images: [
      "https://placehold.co/600x600/FFF1F2/F43397?text=Kurti+Pant",
      "https://placehold.co/600x600/FFE4E6/E91E76?text=Back+View",
      "https://placehold.co/600x600/FFF1F2/F43397?text=Embroidery+Detail",
      "https://placehold.co/600x600/FFE4E6/E91E76?text=Pant+Detail",
    ],
    category: "Women Ethnic",
    description:
      "Elegant Lucknowi chikan work kurti paired with matching straight pant. Ideal for festivals and office wear.",
    fabric: "Pure Cotton",
    gsm: 160,
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["#F43397", "#FFFFFF", "#F97316"],
  },
  {
    id: "13",
    name: "Denim Jogger Pants",
    price: 349,
    originalPrice: 699,
    discount: 50,
    rating: 4.0,
    reviewCount: 3456,
    seller: "Urban Street Fashion",
    images: [
      "https://placehold.co/600x600/EFF6FF/1E3A8A?text=Denim+Jogger",
      "https://placehold.co/600x600/DBEAFE/1E40AF?text=Back+View",
      "https://placehold.co/600x600/EFF6FF/1E3A8A?text=Side+View",
      "https://placehold.co/600x600/DBEAFE/1E40AF?text=Detail+View",
    ],
    category: "Men",
    description:
      "Comfortable denim jogger pants with elasticated waist. Perfect blend of style and comfort.",
    fabric: "Denim",
    gsm: 280,
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["#1E3A8A", "#374151", "#000000"],
  },
  {
    id: "14",
    name: "Handcrafted Jute Handbag",
    price: 399,
    originalPrice: 799,
    discount: 50,
    rating: 4.5,
    reviewCount: 2109,
    seller: "Bengal Artisan Collective",
    images: [
      "https://placehold.co/600x600/FFFBEB/92400E?text=Jute+Bag",
      "https://placehold.co/600x600/FEF3C7/B45309?text=Inside+View",
      "https://placehold.co/600x600/FFFBEB/92400E?text=Side+View",
      "https://placehold.co/600x600/FEF3C7/B45309?text=Strap+View",
    ],
    category: "Bags & Footwear",
    description:
      "Eco-friendly handcrafted jute handbag with traditional Bengali embroidery. Unique and sustainable fashion.",
    fabric: "Jute",
    gsm: 0,
    sizes: ["One Size"],
    colors: ["#92400E", "#F43397"],
  },
  {
    id: "15",
    name: "Block Print Lehenga Choli",
    price: 1299,
    originalPrice: 2999,
    discount: 57,
    rating: 4.6,
    reviewCount: 5432,
    seller: "Rajasthani Craft Hub",
    images: [
      "https://placehold.co/600x600/FFF7ED/C2410C?text=Lehenga",
      "https://placehold.co/600x600/FFEDD5/EA580C?text=Dupatta",
      "https://placehold.co/600x600/FFF7ED/C2410C?text=Blouse",
      "https://placehold.co/600x600/FFEDD5/EA580C?text=Border+Detail",
    ],
    category: "Women Ethnic",
    description:
      "Traditional Rajasthani block print lehenga choli with mirror work. Perfect for weddings and festive occasions.",
    fabric: "Cotton Silk",
    gsm: 200,
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["#C2410C", "#F43397", "#7C3AED"],
  },
  {
    id: "16",
    name: "Steel Water Bottle 1L",
    price: 299,
    originalPrice: 599,
    discount: 50,
    rating: 4.3,
    reviewCount: 18765,
    seller: "EcoLife Products",
    images: [
      "https://placehold.co/600x600/F0FDF4/166534?text=Water+Bottle",
      "https://placehold.co/600x600/DCFCE7/15803D?text=Lid+View",
      "https://placehold.co/600x600/F0FDF4/166534?text=Side+View",
      "https://placehold.co/600x600/DCFCE7/15803D?text=Label+View",
    ],
    category: "Home & Kitchen",
    description:
      "Insulated stainless steel water bottle keeps liquids hot for 12hr and cold for 24hr. BPA-free.",
    fabric: "Stainless Steel",
    gsm: 0,
    sizes: ["500ml", "750ml", "1L"],
    colors: ["#166534", "#1E3A8A", "#F43397"],
  },
];

export const REVIEWS: Review[] = [
  {
    id: "r1",
    userName: "Priya Sharma",
    rating: 5,
    text: "Bahut accha kurta hai! Kapda bilkul waise hi hai jaise photo mein dikha tha. Delivery bhi fast thi. Maine S size liya, perfect fit tha.",
    date: "2024-05-15",
    image: "https://placehold.co/80x80/FCE7F3/F43397?text=Photo",
    verified: true,
    productId: "1",
  },
  {
    id: "r2",
    userName: "Anjali Singh",
    rating: 4,
    text: "Nice quality fabric, color is exactly as shown. Sizing runs slightly small, I suggest ordering one size up. Overall happy with the purchase!",
    date: "2024-05-10",
    image: "https://placehold.co/80x80/FCE7F3/F43397?text=Photo",
    verified: true,
    productId: "1",
  },
  {
    id: "r3",
    userName: "Meena Patel",
    rating: 4,
    text: "Good product for the price. The floral print is beautiful and the fabric is comfortable. Delivery was on time. Will buy again.",
    date: "2024-05-08",
    image: "https://placehold.co/80x80/FCE7F3/F43397?text=Photo",
    verified: true,
    productId: "1",
  },
  {
    id: "r4",
    userName: "Sunita Devi",
    rating: 5,
    text: "Ekdum mast kurta! Rang bilkul same hai photo jaisa. Mereko M size fit aaya. Bohot comfortable hai daily wear ke liye. Highly recommend!",
    date: "2024-05-01",
    image: "https://placehold.co/80x80/FCE7F3/F43397?text=Photo",
    verified: true,
    productId: "1",
  },
  {
    id: "r5",
    userName: "Kavita Joshi",
    rating: 3,
    text: "Stitching is okay but the color faded slightly after first wash. Quality could be better at this price point.",
    date: "2024-04-25",
    image: "https://placehold.co/80x80/FEF9C3/CA8A04?text=Unrelated",
    verified: false,
    productId: "1",
  },
  {
    id: "r6",
    userName: "Ritu Agarwal",
    rating: 2,
    text: "Sent wrong product. Had to return.",
    date: "2024-04-20",
    image: "https://placehold.co/80x80/FEE2E2/EF4444?text=Wrong+Item",
    verified: false,
    productId: "1",
  },
];

export const ORDERS: Order[] = [
  {
    id: "ORD-2024-001",
    productId: "1",
    productName: "Floral Print Cotton Kurta",
    productImage: "https://placehold.co/100x100/FCE7F3/F43397?text=Kurta",
    price: 299,
    quantity: 1,
    status: "delivered",
    date: "2024-05-10",
    deliveryDate: "2024-05-13",
    total: 299,
    address: "123, MG Road, Bilaspur, Chhattisgarh - 495001",
  },
  {
    id: "ORD-2024-002",
    productId: "5",
    productName: "Floral Georgette Saree",
    productImage: "https://placehold.co/100x100/FFF7ED/F97316?text=Saree",
    price: 499,
    quantity: 1,
    status: "shipped",
    date: "2024-05-18",
    deliveryDate: "2024-05-21",
    total: 499,
    address: "123, MG Road, Bilaspur, Chhattisgarh - 495001",
  },
  {
    id: "ORD-2024-003",
    productId: "7",
    productName: "Pearl Drop Earrings",
    productImage: "https://placehold.co/100x100/FEFCE8/EAB308?text=Earrings",
    price: 149,
    quantity: 2,
    status: "delivered",
    date: "2024-05-05",
    deliveryDate: "2024-05-08",
    total: 298,
    address: "123, MG Road, Bilaspur, Chhattisgarh - 495001",
  },
  {
    id: "ORD-2024-004",
    productId: "9",
    productName: "Rayon Printed Palazzo Set",
    productImage: "https://placehold.co/100x100/FDF2F8/F43397?text=Palazzo",
    price: 449,
    quantity: 1,
    status: "processing",
    date: "2024-05-20",
    deliveryDate: "2024-05-24",
    total: 449,
    address: "123, MG Road, Bilaspur, Chhattisgarh - 495001",
  },
  {
    id: "ORD-2024-005",
    productId: "12",
    productName: "Cotton Kurti with Pant Set",
    productImage: "https://placehold.co/100x100/FFF1F2/F43397?text=Kurti",
    price: 549,
    quantity: 1,
    status: "delivered",
    date: "2024-04-28",
    deliveryDate: "2024-05-02",
    total: 549,
    address: "123, MG Road, Bilaspur, Chhattisgarh - 495001",
  },
];

export const CATEGORIES = [
  { name: "Women Ethnic", icon: "👗" },
  { name: "Women Western", icon: "👚" },
  { name: "Men", icon: "👔" },
  { name: "Kids", icon: "🧒" },
  { name: "Home & Kitchen", icon: "🏠" },
  { name: "Beauty & Health", icon: "💄" },
  { name: "Jewellery & Accessories", icon: "💍" },
  { name: "Bags & Footwear", icon: "👜" },
  { name: "Electronics", icon: "📱" },
];
