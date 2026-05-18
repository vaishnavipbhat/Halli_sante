import { Product } from '../types';

export const MOCK_ARTISANS = [
  { name: "Ramesh Rao", location: "Channapatna, Karnataka", id: "artisan_1" },
  { name: "Sarita Devi", location: "Madhubani, Bihar", id: "artisan_2" },
  { name: "Arjun Prajapati", location: "Jaipur, Rajasthan", id: "artisan_3" },
  { name: "Lakshmi Bai", location: "Kancheepuram, Tamil Nadu", id: "artisan_4" },
  { name: "Manoj Kumar", location: "Khurja, Uttar Pradesh", id: "artisan_5" }
];

const generateProducts = () => {
  const products: Omit<Product, 'id' | 'createdAt'>[] = [];
  const categories = ["Toys", "Textiles", "Home Decor", "Pottery", "Jewelry", "Food"];
  
  const data: Record<string, string[]> = {
    "Toys": [
      "Channapatna Wooden Train", "Kondapalli Dancing Doll", "Thanjavur Roly-Poly Doll", "Lacquerware Bheem Toy", 
      "Wooden Pull-along Elephant", "Kathputli Puppet Set", "Soft Cloth Rag Doll", "Hand-painted Spinning Tops", 
      "Traditional Ganjifa Cards", "Clay Whistle Bird", "Wooden Kitchen Set", "Sliding Monkey Toy", 
      "Balancing Dragonfly", "Wooden Alphabet Blocks", "Hand-carved Chess Set", "Rolling Horse Toy", 
      "Animal Shaped Push Toys", "Folk Art Kaleidoscopes", "Bamboo Rattles", "Hand-painted Marbles",
      "Traditional Ludo Set", "Wooden Tic-Tac-Toe"
    ],
    "Textiles": [
      "Handloom Khadi Shirt", "Kanjeevaram Silk Stole", "Indigo Block Print Fabric", "Chikankari Kurta", 
      "Banarasi Silk Scarf", "Phulkari Dupatta", "Ikat Cotton Saree", "Ajrakh Print Shawl", 
      "Kalamkari Table Runner", "Bandhani Silk Scarf", "Hand-woven Woolen Blanket", "Mulmul Cotton Scarf", 
      "Pashmina Wool Shawl", "Batik Print Wall Hanging", "Zardosi Embroidered Clutch", "Kantha Stitch Cushion Cover", 
      "Madhubani Painted Saree", "Sambalpuri Ikat Towel", "Jamdani Cotton Scarf", "Kota Doria Dupatta",
      "Gicha Silk Tunic", "Organic Cotton Tote"
    ],
    "Home Decor": [
      "Dhokra Metal Wall Art", "Warli Painted Vase", "Brass Diya Stand", "Madhubani Table Lamp", 
      "Terracotta Wall Plate", "Hand-carved Wooden Mirror", "Jute Floor Mat", "Bamboo Wind Chime", 
      "Marble Inlay Coaster Set", "Copper Water Pitcher", "Embroidered Wall Hanging", "Lacquerware Flower Vase", 
      "Pattachitra Scroll Painting", "Inlay Wood Box", "Sandalwood Incense Holder", "Traditional Urli Bowl", 
      "Leather Puppet Lamp", "Blue Pottery Tiles", "Bidriware Decorative Plate", "Cane Hanging Basket",
      "Shell Craft Showpiece", "Teak Wood Fruit Bowl"
    ],
    "Pottery": [
      "Glazed Blue Pottery Bowl", "Terracotta Water Jug", "Hand-painted Clay Cup Set", "Black Pottery Vase", 
      "Ceramic Serving Platter", "Khurja Pottery Teapot", "Studio Pottery Mug", "Unglazed Clay Cooking Pot", 
      "Miniature Clay Animals", "Terracotta Garden Gnome", "Embossed Ceramic Plate", "Pottery Candle Holder", 
      "Clay Salt & Pepper Shaker", "Turquoise Glazed Jar", "Painted Terracotta Diya", "Pottery Incense Burner", 
      "Spiral Design Clay Vase", "Floral Print Pottery Set", "Rustic Ceramic Planter", "Traditional Clay Handi",
      "Geometric Pattern Pot", "Glazed Stoneware Bottle"
    ],
    "Jewelry": [
      "Terracotta Necklace Set", "Silver Filigree Earrings", "Beaded Tribal Bracelet", "Meenakari Jhumkas", 
      "Lac Bangles Set", "Dhokra Pendant Necklace", "Temple Jewelry Nose Ring", "Thread Work Anklets", 
      "Blue Pottery Earrings", "Glass Bead Necklace", "Hand-painted Wood Studs", "Oxidized Silver Bangle", 
      "Kundan Work Ring", "Jute Fiber Necklace", "Bone Craft Earrings", "Coconut Shell Pendant", 
      "Bamboo Fiber Bracelet", "Brass Statement Ring", "Enamel Work Bangles", "Traditional Nath Piece",
      "Silk Thread Jhumkas", "Paper Quilling Set"
    ],
    "Food": [
      "Organic Wild Forest Honey", "Hand-pounded Turmeric Powder", "Cold Pressed Mustard Oil", "Traditional Mango Pickle", 
      "Homemade Ghee", "Organic Dried Kokum", "Hand-roasted Cashew Nuts", "Stevia Infused Tea", 
      "Tribal Finger Millet (Ragi)", "Traditional Spice Mix (Garam Masala)", "Dehydrated Jackfruit Chips", "Sun-dried Tomatoes", 
      "Organic Jaggery Blocks", "Himalayan Pink Salt", "Amla Candy (Preservative Free)", "Traditional Papad Pack", 
      "Aromatic Basmati Rice", "Stone Ground Wheat Flour", "Handmade Millet Cookies", "Natural Hibiscus Tea",
      "Spiced Banana Chips", "Wild Berry Preserve"
    ]
  };

  const descriptions = [
    "Handcrafted with love and traditional techniques passed down through generations.",
    "A beautiful masterpiece reflecting the rich heritage of rural Indian artisans.",
    "Made using eco-friendly materials and natural dyes, ensuring sustainability.",
    "Every piece is unique, showcasing the skill and dedication of local craftsmen.",
    "Authentic and traditional, perfect for adding a touch of Indian culture to your life."
  ];

  const icons: Record<string, string> = {
    "Toys": "🎠", "Textiles": "🧣", "Home Decor": "🏮", "Pottery": "🏺", "Jewelry": "💎", "Food": "🍯"
  };

  categories.forEach(cat => {
    const items = data[cat] || [];
    items.forEach((name, index) => {
      const artisan = MOCK_ARTISANS[index % MOCK_ARTISANS.length];
      products.push({
        name,
        category: cat,
        price: Math.floor(Math.random() * 2000) + 100,
        description: descriptions[index % descriptions.length] + " This " + name.toLowerCase() + " is a true gem of " + artisan.location + ".",
        imageUrl: `https://placehold.co/600x600/FDF2E9/8B4513?text=${encodeURIComponent(icons[cat] || '✨')}+${encodeURIComponent(name)}`,
        artisanId: artisan.id,
        artisanName: artisan.name,
        artisanLocation: artisan.location,
        images: [
           `https://placehold.co/600x600/FFF8E7/D35400?text=Detail+1`,
           `https://placehold.co/600x600/FDF2E9/27AE60?text=Detail+2`
        ]
      });
    });
  });

  return products;
};

export const SEED_PRODUCTS = generateProducts();
