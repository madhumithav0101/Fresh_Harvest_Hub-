const SEED_PRODUCTS = [
  // ── VEGETABLES (10) ──
  { id: 'seed_v1', nameTamil: 'தக்காளி', nameEnglish: 'Tomato', category: 'vegetables', price: 40, stock: 100, farmer: 'Ramasamy', description: 'Fresh organic tomatoes', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/8/89/Tomato_je.jpg' },
  { id: 'seed_v2', nameTamil: 'வெங்காயம்', nameEnglish: 'Onion', category: 'vegetables', price: 50, stock: 200, farmer: 'Murugan', description: 'Red onions', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/2/25/Onion_on_White.JPG' },
  { id: 'seed_v3', nameTamil: 'உருளைக்கிழங்கு', nameEnglish: 'Potato', category: 'vegetables', price: 35, stock: 150, farmer: 'Kannan', description: 'Good quality potatoes', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/a/ab/Patates.jpg' },
  { id: 'seed_v4', nameTamil: 'கத்தரிக்காய்', nameEnglish: 'Brinjal', category: 'vegetables', price: 45, stock: 80, farmer: 'Lakshmi', description: 'Fresh purple brinjal', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/f/fb/Aubergine.jpg' },
  { id: 'seed_v5', nameTamil: 'வெண்டைக்காய்', nameEnglish: 'Ladies Finger', category: 'vegetables', price: 55, stock: 60, farmer: 'Velu', description: 'Tender okra', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/1/18/Okra_macro_01.jpg' },
  { id: 'seed_v6', nameTamil: 'கேரட்', nameEnglish: 'Carrot', category: 'vegetables', price: 60, stock: 90, farmer: 'Ramasamy', description: 'Ooty carrots', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/b/bd/Carrots_at_Lons-le-Saunier_market.jpg' },
  { id: 'seed_v7', nameTamil: 'பச்சை மிளகாய்', nameEnglish: 'Green Chilli', category: 'vegetables', price: 30, stock: 50, farmer: 'Murugan', description: 'Spicy green chillies', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/8/88/Green_Chili.jpg' },
  { id: 'seed_v8', nameTamil: 'முட்டைக்கோஸ்', nameEnglish: 'Cabbage', category: 'vegetables', price: 25, stock: 70, farmer: 'Kannan', description: 'Fresh cabbage', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/6/6f/Cabbage_and_cross_section_on_white.jpg' },
  { id: 'seed_v9', nameTamil: 'பூண்டு', nameEnglish: 'Garlic', category: 'vegetables', price: 120, stock: 40, farmer: 'Lakshmi', description: 'Premium garlic', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/2/22/Garlic.jpg' },
  { id: 'seed_v10', nameTamil: 'பீட்ரூட்', nameEnglish: 'Beetroot', category: 'vegetables', price: 40, stock: 60, farmer: 'Ramasamy', description: 'Fresh beetroot', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/2/29/Beetroot_jm26647.jpg' },

  // ── FRUITS (10) ──
  { id: 'seed_f1', nameTamil: 'மாம்பழம்', nameEnglish: 'Mango', category: 'fruits', price: 150, stock: 200, farmer: 'Ramasamy', description: 'Sweet Alphonso mangoes', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/9/90/Hapus_Mango.jpg' },
  { id: 'seed_f2', nameTamil: 'வாழைப்பழம்', nameEnglish: 'Banana', category: 'fruits', price: 40, stock: 300, farmer: 'Murugan', description: 'Fresh yellow bananas', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/8/8a/Banana-Single.jpg' },
  { id: 'seed_f3', nameTamil: 'ஆப்பிள்', nameEnglish: 'Apple', category: 'fruits', price: 180, stock: 100, farmer: 'Kannan', description: 'Kashmiri apples', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/1/15/Red_Apple.jpg' },
  { id: 'seed_f4', nameTamil: 'திராட்சை', nameEnglish: 'Grapes', category: 'fruits', price: 120, stock: 80, farmer: 'Lakshmi', description: 'Seedless green grapes', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/5/53/Grapes%2C_Rostov-on-Don%2C_Russia.jpg' },
  { id: 'seed_f5', nameTamil: 'கொய்யா', nameEnglish: 'Guava', category: 'fruits', price: 60, stock: 120, farmer: 'Velu', description: 'Fresh local guava', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/0/02/Guava_ID.jpg' },
  { id: 'seed_f6', nameTamil: 'பப்பாளி', nameEnglish: 'Papaya', category: 'fruits', price: 50, stock: 90, farmer: 'Ramasamy', description: 'Ripe organic papaya', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/1/1b/Papaya_Cross_Section.jpg' },
  { id: 'seed_f7', nameTamil: 'தர்பூசணி', nameEnglish: 'Watermelon', category: 'fruits', price: 30, stock: 150, farmer: 'Murugan', description: 'Sweet and juicy', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/e/e0/Watermelon_cross_section.jpg' },
  { id: 'seed_f8', nameTamil: 'மாதுளை', nameEnglish: 'Pomegranate', category: 'fruits', price: 160, stock: 60, farmer: 'Kannan', description: 'Red pomegranate', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/f/f6/Pomegranate_fruit.jpg' },
  { id: 'seed_f9', nameTamil: 'அன்னாசி', nameEnglish: 'Pineapple', category: 'fruits', price: 70, stock: 70, farmer: 'Lakshmi', description: 'Fresh pineapple', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/c/cb/Pineapple_and_cross_section.jpg' },
  { id: 'seed_f10', nameTamil: 'ஆரஞ்சு', nameEnglish: 'Orange', category: 'fruits', price: 90, stock: 80, farmer: 'Velu', description: 'Nagpur orange', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/c/c4/Orange-Fruit-Pieces.jpg' }
];

document.addEventListener('DOMContentLoaded', () => {
  const version = 'v2_fixed_images';
  if (localStorage.getItem('seed_version') !== version) {
    // Clear corrupted/old images and start fresh with correct ones
    localStorage.removeItem('farmer_products');
    localStorage.setItem('seed_version', version);
  }

  let products = JSON.parse(localStorage.getItem('farmer_products')) || [];
  
  // Deduplicate products
  const uniqueProducts = [];
  const seenIds = new Set();
  const seenNames = new Set();
  
  for (const p of products) {
    if (!p.id || !p.nameEnglish) continue;
    if (seenIds.has(p.id) || seenNames.has(p.nameEnglish.toLowerCase())) continue;
    
    seenIds.add(p.id);
    seenNames.add(p.nameEnglish.toLowerCase());
    uniqueProducts.push(p);
  }
  
  products = uniqueProducts;

  // Add missing SEED_PRODUCTS
  let changed = false;
  for (const seed of SEED_PRODUCTS) {
    if (!seenIds.has(seed.id) && !seenNames.has(seed.nameEnglish.toLowerCase())) {
      products.push(seed);
      changed = true;
    }
  }

  if (changed || products.length !== uniqueProducts.length) {
    localStorage.setItem('farmer_products', JSON.stringify(products));
  }
});
