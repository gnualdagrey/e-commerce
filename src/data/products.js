export const products = [
  {
    id: 1,
    name: "Premium Wireless Headphones",
    category: "Electronics",
    price: 299.99,
    originalPrice: 399.99,
    rating: 4.8,
    reviews: 1247,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80",
    description: "Experience crystal-clear audio with our premium wireless headphones featuring active noise cancellation, 30-hour battery life, and premium comfort padding.",
    features: [
      "Active Noise Cancellation",
      "30-hour battery life",
      "Premium comfort padding",
      "Bluetooth 5.0",
      "Built-in microphone"
    ],
    inStock: true,
    stock: 45,
    badge: "Best Seller"
  },
  {
    id: 2,
    name: "Smart Watch Pro",
    category: "Electronics",
    price: 399.99,
    originalPrice: 499.99,
    rating: 4.6,
    reviews: 892,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80",
    description: "Stay connected and track your fitness goals with our advanced smartwatch featuring heart rate monitoring, GPS, and water resistance.",
    features: [
      "Heart rate monitoring",
      "Built-in GPS",
      "Water resistant (50m)",
      "7-day battery life",
      "Sleep tracking"
    ],
    inStock: true,
    stock: 32,
    badge: "New"
  },
  {
    id: 3,
    name: "Designer Leather Backpack",
    category: "Fashion",
    price: 189.99,
    originalPrice: 249.99,
    rating: 4.9,
    reviews: 2103,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80",
    description: "Handcrafted premium leather backpack with multiple compartments, perfect for work or travel. Features laptop sleeve and water-resistant coating.",
    features: [
      "Genuine leather",
      "Laptop compartment (15\")",
      "Water-resistant coating",
      "Multiple pockets",
      "Adjustable straps"
    ],
    inStock: true,
    stock: 18,
    badge: "Premium"
  },
  {
    id: 4,
    name: "Minimalist Sneakers",
    category: "Fashion",
    price: 129.99,
    originalPrice: 179.99,
    rating: 4.7,
    reviews: 1567,
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800&q=80",
    description: "Classic minimalist design meets modern comfort. These versatile sneakers are perfect for any occasion with premium materials and cushioned sole.",
    features: [
      "Premium canvas material",
      "Cushioned insole",
      "Breathable design",
      "Versatile style",
      "Durable rubber sole"
    ],
    inStock: true,
    stock: 67,
    badge: "Trending"
  },
  {
    id: 5,
    name: "4K Action Camera",
    category: "Electronics",
    price: 349.99,
    originalPrice: 449.99,
    rating: 4.5,
    reviews: 734,
    image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=800&q=80",
    description: "Capture your adventures in stunning 4K resolution with image stabilization, waterproof housing, and voice control.",
    features: [
      "4K video recording",
      "Image stabilization",
      "Waterproof up to 10m",
      "Voice control",
      "Wide-angle lens"
    ],
    inStock: true,
    stock: 23,
    badge: "Hot"
  },
  {
    id: 6,
    name: "Organic Cotton T-Shirt",
    category: "Fashion",
    price: 39.99,
    originalPrice: 59.99,
    rating: 4.8,
    reviews: 3421,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80",
    description: "Sustainably made from 100% organic cotton. Soft, comfortable, and perfect for everyday wear. Available in multiple colors.",
    features: [
      "100% organic cotton",
      "Eco-friendly production",
      "Soft and breathable",
      "Pre-shrunk fabric",
      "Multiple colors"
    ],
    inStock: true,
    stock: 156,
    badge: "Eco-Friendly"
  },
  {
    id: 7,
    name: "Portable Bluetooth Speaker",
    category: "Electronics",
    price: 79.99,
    originalPrice: 99.99,
    rating: 4.6,
    reviews: 1892,
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=800&q=80",
    description: "Powerful 360-degree sound in a compact, waterproof design. Perfect for outdoor adventures with 12-hour battery life.",
    features: [
      "360-degree sound",
      "Waterproof (IPX7)",
      "12-hour battery",
      "Compact design",
      "Built-in microphone"
    ],
    inStock: true,
    stock: 89,
    badge: null
  },
  {
    id: 8,
    name: "Yoga Mat Premium",
    category: "Sports",
    price: 69.99,
    originalPrice: 89.99,
    rating: 4.9,
    reviews: 2567,
    image: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=800&q=80",
    description: "Extra-thick, non-slip yoga mat made from eco-friendly materials. Includes carrying strap for easy transport.",
    features: [
      "Extra-thick (6mm)",
      "Non-slip surface",
      "Eco-friendly TPE",
      "Easy to clean",
      "Includes carrying strap"
    ],
    inStock: true,
    stock: 41,
    badge: "Top Rated"
  },
  {
    id: 9,
    name: "Stainless Steel Water Bottle",
    category: "Sports",
    price: 34.99,
    originalPrice: 44.99,
    rating: 4.7,
    reviews: 4123,
    image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=800&q=80",
    description: "Keep drinks cold for 24 hours or hot for 12 hours. Double-wall vacuum insulated with leak-proof lid.",
    features: [
      "Double-wall insulated",
      "24h cold / 12h hot",
      "Leak-proof lid",
      "BPA-free",
      "Wide mouth opening"
    ],
    inStock: true,
    stock: 203,
    badge: null
  },
  {
    id: 10,
    name: "Wireless Charging Pad",
    category: "Electronics",
    price: 49.99,
    originalPrice: 69.99,
    rating: 4.4,
    reviews: 567,
    image: "https://images.unsplash.com/photo-1591290619762-c588f7e83d8a?w=800&q=80",
    description: "Fast wireless charging for all Qi-enabled devices. Sleek design with LED indicator and overcharge protection.",
    features: [
      "Fast charging (10W)",
      "Qi-certified",
      "LED indicator",
      "Overcharge protection",
      "Non-slip surface"
    ],
    inStock: true,
    stock: 78,
    badge: null
  },
  {
    id: 11,
    name: "Running Shoes Elite",
    category: "Sports",
    price: 159.99,
    originalPrice: 199.99,
    rating: 4.8,
    reviews: 1834,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80",
    description: "Professional-grade running shoes with responsive cushioning and breathable mesh upper for maximum performance.",
    features: [
      "Responsive cushioning",
      "Breathable mesh",
      "Lightweight design",
      "Enhanced grip",
      "Reflective details"
    ],
    inStock: true,
    stock: 54,
    badge: "Best Seller"
  },
  {
    id: 12,
    name: "Sunglasses Classic",
    category: "Fashion",
    price: 149.99,
    originalPrice: 199.99,
    rating: 4.6,
    reviews: 923,
    image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=800&q=80",
    description: "Timeless design with UV400 protection and polarized lenses. Includes premium case and cleaning cloth.",
    features: [
      "UV400 protection",
      "Polarized lenses",
      "Scratch-resistant",
      "Premium frame",
      "Includes case"
    ],
    inStock: true,
    stock: 36,
    badge: "Classic"
  }
];

export const categories = [
  { id: 'all', name: 'All Products', count: 12 },
  { id: 'electronics', name: 'Electronics', count: 5 },
  { id: 'fashion', name: 'Fashion', count: 4 },
  { id: 'sports', name: 'Sports', count: 3 }
];

export const featuredProducts = products.filter(p => 
  ['Best Seller', 'New', 'Trending'].includes(p.badge)
);
