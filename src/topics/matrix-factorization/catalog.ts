/**
 * Product catalog sourced from DummyJSON (https://dummyjson.com/products)
 * for educational collaborative-filtering demos. Images hosted on
 * cdn.dummyjson.com — not scraped from retail sites.
 *
 * Regenerated: 2026-07-24
 * Count: 194
 */

export interface CatalogProduct {
  id: string;
  name: string;
  brand: string;
  category: string;
  short: string;
  price: number;
  blurb: string;
  accent: string;
  /** Primary thumbnail (DummyJSON CDN) */
  image: string;
  /** Extra gallery images */
  images: string[];
}

export const CATALOG: CatalogProduct[] = [
  {
    "id": "dj-1",
    "name": "Essence Mascara Lash Princess",
    "brand": "Essence",
    "category": "Beauty",
    "short": "Essence Mascara Lash…",
    "price": 10,
    "blurb": "The Essence Mascara Lash Princess is a popular mascara known for its volumizing and lengthening effects. Achieve dramatic lashes with this long-lasting and cruelty-free formula.",
    "accent": "#38bdf8",
    "image": "https://cdn.dummyjson.com/product-images/beauty/essence-mascara-lash-princess/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/beauty/essence-mascara-lash-princess/1.webp"
    ]
  },
  {
    "id": "dj-2",
    "name": "Eyeshadow Palette with Mirror",
    "brand": "Glamour Beauty",
    "category": "Beauty",
    "short": "Eyeshadow Palette…",
    "price": 20,
    "blurb": "The Eyeshadow Palette with Mirror offers a versatile range of eyeshadow shades for creating stunning eye looks. With a built-in mirror, it's convenient for on-the-go makeup application.",
    "accent": "#a3a3a3",
    "image": "https://cdn.dummyjson.com/product-images/beauty/eyeshadow-palette-with-mirror/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/beauty/eyeshadow-palette-with-mirror/1.webp"
    ]
  },
  {
    "id": "dj-3",
    "name": "Powder Canister",
    "brand": "Velvet Touch",
    "category": "Beauty",
    "short": "Powder Canister",
    "price": 15,
    "blurb": "The Powder Canister is a finely milled setting powder designed to set makeup and control shine. With a lightweight and translucent formula, it provides a smooth and matte finish.",
    "accent": "#fbbf24",
    "image": "https://cdn.dummyjson.com/product-images/beauty/powder-canister/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/beauty/powder-canister/1.webp"
    ]
  },
  {
    "id": "dj-4",
    "name": "Red Lipstick",
    "brand": "Chic Cosmetics",
    "category": "Beauty",
    "short": "Red Lipstick",
    "price": 13,
    "blurb": "The Red Lipstick is a classic and bold choice for adding a pop of color to your lips. With a creamy and pigmented formula, it provides a vibrant and long-lasting finish.",
    "accent": "#f43f5e",
    "image": "https://cdn.dummyjson.com/product-images/beauty/red-lipstick/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/beauty/red-lipstick/1.webp"
    ]
  },
  {
    "id": "dj-5",
    "name": "Red Nail Polish",
    "brand": "Nail Couture",
    "category": "Beauty",
    "short": "Red Nail Polish",
    "price": 9,
    "blurb": "The Red Nail Polish offers a rich and glossy red hue for vibrant and polished nails. With a quick-drying formula, it provides a salon-quality finish at home.",
    "accent": "#f59e0b",
    "image": "https://cdn.dummyjson.com/product-images/beauty/red-nail-polish/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/beauty/red-nail-polish/1.webp"
    ]
  },
  {
    "id": "dj-6",
    "name": "Calvin Klein CK One",
    "brand": "Calvin Klein",
    "category": "Fragrances",
    "short": "Calvin Klein CK One",
    "price": 50,
    "blurb": "CK One by Calvin Klein is a classic unisex fragrance, known for its fresh and clean scent. It's a versatile fragrance suitable for everyday wear.",
    "accent": "#fb7185",
    "image": "https://cdn.dummyjson.com/product-images/fragrances/calvin-klein-ck-one/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/fragrances/calvin-klein-ck-one/1.webp",
      "https://cdn.dummyjson.com/product-images/fragrances/calvin-klein-ck-one/2.webp",
      "https://cdn.dummyjson.com/product-images/fragrances/calvin-klein-ck-one/3.webp"
    ]
  },
  {
    "id": "dj-7",
    "name": "Chanel Coco Noir Eau De",
    "brand": "Chanel",
    "category": "Fragrances",
    "short": "Chanel Coco Noir Eau…",
    "price": 130,
    "blurb": "Coco Noir by Chanel is an elegant and mysterious fragrance, featuring notes of grapefruit, rose, and sandalwood. Perfect for evening occasions.",
    "accent": "#c084fc",
    "image": "https://cdn.dummyjson.com/product-images/fragrances/chanel-coco-noir-eau-de/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/fragrances/chanel-coco-noir-eau-de/1.webp",
      "https://cdn.dummyjson.com/product-images/fragrances/chanel-coco-noir-eau-de/2.webp",
      "https://cdn.dummyjson.com/product-images/fragrances/chanel-coco-noir-eau-de/3.webp"
    ]
  },
  {
    "id": "dj-8",
    "name": "Dior J'adore",
    "brand": "Dior",
    "category": "Fragrances",
    "short": "Dior J'adore",
    "price": 90,
    "blurb": "J'adore by Dior is a luxurious and floral fragrance, known for its blend of ylang-ylang, rose, and jasmine. It embodies femininity and sophistication.",
    "accent": "#34d399",
    "image": "https://cdn.dummyjson.com/product-images/fragrances/dior-j'adore/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/fragrances/dior-j'adore/1.webp",
      "https://cdn.dummyjson.com/product-images/fragrances/dior-j'adore/2.webp",
      "https://cdn.dummyjson.com/product-images/fragrances/dior-j'adore/3.webp"
    ]
  },
  {
    "id": "dj-9",
    "name": "Dolce Shine Eau de",
    "brand": "Dolce & Gabbana",
    "category": "Fragrances",
    "short": "Dolce Shine Eau de",
    "price": 70,
    "blurb": "Dolce Shine by Dolce & Gabbana is a vibrant and fruity fragrance, featuring notes of mango, jasmine, and blonde woods. It's a joyful and youthful scent.",
    "accent": "#60a5fa",
    "image": "https://cdn.dummyjson.com/product-images/fragrances/dolce-shine-eau-de/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/fragrances/dolce-shine-eau-de/1.webp",
      "https://cdn.dummyjson.com/product-images/fragrances/dolce-shine-eau-de/2.webp",
      "https://cdn.dummyjson.com/product-images/fragrances/dolce-shine-eau-de/3.webp"
    ]
  },
  {
    "id": "dj-10",
    "name": "Gucci Bloom Eau de",
    "brand": "Gucci",
    "category": "Fragrances",
    "short": "Gucci Bloom Eau de",
    "price": 80,
    "blurb": "Gucci Bloom by Gucci is a floral and captivating fragrance, with notes of tuberose, jasmine, and Rangoon creeper. It's a modern and romantic scent.",
    "accent": "#e879f9",
    "image": "https://cdn.dummyjson.com/product-images/fragrances/gucci-bloom-eau-de/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/fragrances/gucci-bloom-eau-de/1.webp",
      "https://cdn.dummyjson.com/product-images/fragrances/gucci-bloom-eau-de/2.webp",
      "https://cdn.dummyjson.com/product-images/fragrances/gucci-bloom-eau-de/3.webp"
    ]
  },
  {
    "id": "dj-11",
    "name": "Annibale Colombo Bed",
    "brand": "Annibale Colombo",
    "category": "Furniture",
    "short": "Annibale Colombo Bed",
    "price": 1900,
    "blurb": "The Annibale Colombo Bed is a luxurious and elegant bed frame, crafted with high-quality materials for a comfortable and stylish bedroom.",
    "accent": "#2dd4bf",
    "image": "https://cdn.dummyjson.com/product-images/furniture/annibale-colombo-bed/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/furniture/annibale-colombo-bed/1.webp",
      "https://cdn.dummyjson.com/product-images/furniture/annibale-colombo-bed/2.webp",
      "https://cdn.dummyjson.com/product-images/furniture/annibale-colombo-bed/3.webp"
    ]
  },
  {
    "id": "dj-12",
    "name": "Annibale Colombo Sofa",
    "brand": "Annibale Colombo",
    "category": "Furniture",
    "short": "Annibale Colombo Sofa",
    "price": 2500,
    "blurb": "The Annibale Colombo Sofa is a sophisticated and comfortable seating option, featuring exquisite design and premium upholstery for your living room.",
    "accent": "#f97316",
    "image": "https://cdn.dummyjson.com/product-images/furniture/annibale-colombo-sofa/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/furniture/annibale-colombo-sofa/1.webp",
      "https://cdn.dummyjson.com/product-images/furniture/annibale-colombo-sofa/2.webp",
      "https://cdn.dummyjson.com/product-images/furniture/annibale-colombo-sofa/3.webp"
    ]
  },
  {
    "id": "dj-13",
    "name": "Bedside Table African Cherry",
    "brand": "Furniture Co.",
    "category": "Furniture",
    "short": "Bedside Table…",
    "price": 300,
    "blurb": "The Bedside Table in African Cherry is a stylish and functional addition to your bedroom, providing convenient storage space and a touch of elegance.",
    "accent": "#38bdf8",
    "image": "https://cdn.dummyjson.com/product-images/furniture/bedside-table-african-cherry/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/furniture/bedside-table-african-cherry/1.webp",
      "https://cdn.dummyjson.com/product-images/furniture/bedside-table-african-cherry/2.webp",
      "https://cdn.dummyjson.com/product-images/furniture/bedside-table-african-cherry/3.webp"
    ]
  },
  {
    "id": "dj-14",
    "name": "Knoll Saarinen Executive Conference Chair",
    "brand": "Knoll",
    "category": "Furniture",
    "short": "Knoll Saarinen…",
    "price": 500,
    "blurb": "The Knoll Saarinen Executive Conference Chair is a modern and ergonomic chair, perfect for your office or conference room with its timeless design.",
    "accent": "#a3a3a3",
    "image": "https://cdn.dummyjson.com/product-images/furniture/knoll-saarinen-executive-conference-chair/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/furniture/knoll-saarinen-executive-conference-chair/1.webp",
      "https://cdn.dummyjson.com/product-images/furniture/knoll-saarinen-executive-conference-chair/2.webp",
      "https://cdn.dummyjson.com/product-images/furniture/knoll-saarinen-executive-conference-chair/3.webp"
    ]
  },
  {
    "id": "dj-15",
    "name": "Wooden Bathroom Sink With Mirror",
    "brand": "Bath Trends",
    "category": "Furniture",
    "short": "Wooden Bathroom Sink…",
    "price": 800,
    "blurb": "The Wooden Bathroom Sink with Mirror is a unique and stylish addition to your bathroom, featuring a wooden sink countertop and a matching mirror.",
    "accent": "#fbbf24",
    "image": "https://cdn.dummyjson.com/product-images/furniture/wooden-bathroom-sink-with-mirror/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/furniture/wooden-bathroom-sink-with-mirror/1.webp",
      "https://cdn.dummyjson.com/product-images/furniture/wooden-bathroom-sink-with-mirror/2.webp",
      "https://cdn.dummyjson.com/product-images/furniture/wooden-bathroom-sink-with-mirror/3.webp"
    ]
  },
  {
    "id": "dj-16",
    "name": "Apple",
    "brand": "Groceries",
    "category": "Groceries",
    "short": "Apple",
    "price": 2,
    "blurb": "Fresh and crisp apples, perfect for snacking or incorporating into various recipes.",
    "accent": "#f43f5e",
    "image": "https://cdn.dummyjson.com/product-images/groceries/apple/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/groceries/apple/1.webp"
    ]
  },
  {
    "id": "dj-17",
    "name": "Beef Steak",
    "brand": "Groceries",
    "category": "Groceries",
    "short": "Beef Steak",
    "price": 13,
    "blurb": "High-quality beef steak, great for grilling or cooking to your preferred level of doneness.",
    "accent": "#f59e0b",
    "image": "https://cdn.dummyjson.com/product-images/groceries/beef-steak/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/groceries/beef-steak/1.webp"
    ]
  },
  {
    "id": "dj-18",
    "name": "Cat Food",
    "brand": "Groceries",
    "category": "Groceries",
    "short": "Cat Food",
    "price": 9,
    "blurb": "Nutritious cat food formulated to meet the dietary needs of your feline friend.",
    "accent": "#fb7185",
    "image": "https://cdn.dummyjson.com/product-images/groceries/cat-food/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/groceries/cat-food/1.webp"
    ]
  },
  {
    "id": "dj-19",
    "name": "Chicken Meat",
    "brand": "Groceries",
    "category": "Groceries",
    "short": "Chicken Meat",
    "price": 10,
    "blurb": "Fresh and tender chicken meat, suitable for various culinary preparations.",
    "accent": "#c084fc",
    "image": "https://cdn.dummyjson.com/product-images/groceries/chicken-meat/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/groceries/chicken-meat/1.webp",
      "https://cdn.dummyjson.com/product-images/groceries/chicken-meat/2.webp"
    ]
  },
  {
    "id": "dj-20",
    "name": "Cooking Oil",
    "brand": "Groceries",
    "category": "Groceries",
    "short": "Cooking Oil",
    "price": 5,
    "blurb": "Versatile cooking oil suitable for frying, sautéing, and various culinary applications.",
    "accent": "#34d399",
    "image": "https://cdn.dummyjson.com/product-images/groceries/cooking-oil/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/groceries/cooking-oil/1.webp"
    ]
  },
  {
    "id": "dj-21",
    "name": "Cucumber",
    "brand": "Groceries",
    "category": "Groceries",
    "short": "Cucumber",
    "price": 1,
    "blurb": "Crisp and hydrating cucumbers, ideal for salads, snacks, or as a refreshing side.",
    "accent": "#60a5fa",
    "image": "https://cdn.dummyjson.com/product-images/groceries/cucumber/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/groceries/cucumber/1.webp"
    ]
  },
  {
    "id": "dj-22",
    "name": "Dog Food",
    "brand": "Groceries",
    "category": "Groceries",
    "short": "Dog Food",
    "price": 11,
    "blurb": "Specially formulated dog food designed to provide essential nutrients for your canine companion.",
    "accent": "#e879f9",
    "image": "https://cdn.dummyjson.com/product-images/groceries/dog-food/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/groceries/dog-food/1.webp"
    ]
  },
  {
    "id": "dj-23",
    "name": "Eggs",
    "brand": "Groceries",
    "category": "Groceries",
    "short": "Eggs",
    "price": 3,
    "blurb": "Fresh eggs, a versatile ingredient for baking, cooking, or breakfast.",
    "accent": "#2dd4bf",
    "image": "https://cdn.dummyjson.com/product-images/groceries/eggs/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/groceries/eggs/1.webp"
    ]
  },
  {
    "id": "dj-24",
    "name": "Fish Steak",
    "brand": "Groceries",
    "category": "Groceries",
    "short": "Fish Steak",
    "price": 15,
    "blurb": "Quality fish steak, suitable for grilling, baking, or pan-searing.",
    "accent": "#f97316",
    "image": "https://cdn.dummyjson.com/product-images/groceries/fish-steak/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/groceries/fish-steak/1.webp"
    ]
  },
  {
    "id": "dj-25",
    "name": "Green Bell Pepper",
    "brand": "Groceries",
    "category": "Groceries",
    "short": "Green Bell Pepper",
    "price": 1,
    "blurb": "Fresh and vibrant green bell pepper, perfect for adding color and flavor to your dishes.",
    "accent": "#38bdf8",
    "image": "https://cdn.dummyjson.com/product-images/groceries/green-bell-pepper/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/groceries/green-bell-pepper/1.webp"
    ]
  },
  {
    "id": "dj-26",
    "name": "Green Chili Pepper",
    "brand": "Groceries",
    "category": "Groceries",
    "short": "Green Chili Pepper",
    "price": 1,
    "blurb": "Spicy green chili pepper, ideal for adding heat to your favorite recipes.",
    "accent": "#a3a3a3",
    "image": "https://cdn.dummyjson.com/product-images/groceries/green-chili-pepper/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/groceries/green-chili-pepper/1.webp"
    ]
  },
  {
    "id": "dj-27",
    "name": "Honey Jar",
    "brand": "Groceries",
    "category": "Groceries",
    "short": "Honey Jar",
    "price": 7,
    "blurb": "Pure and natural honey in a convenient jar, perfect for sweetening beverages or drizzling over food.",
    "accent": "#fbbf24",
    "image": "https://cdn.dummyjson.com/product-images/groceries/honey-jar/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/groceries/honey-jar/1.webp"
    ]
  },
  {
    "id": "dj-28",
    "name": "Ice Cream",
    "brand": "Groceries",
    "category": "Groceries",
    "short": "Ice Cream",
    "price": 5,
    "blurb": "Creamy and delicious ice cream, available in various flavors for a delightful treat.",
    "accent": "#f43f5e",
    "image": "https://cdn.dummyjson.com/product-images/groceries/ice-cream/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/groceries/ice-cream/1.webp",
      "https://cdn.dummyjson.com/product-images/groceries/ice-cream/2.webp",
      "https://cdn.dummyjson.com/product-images/groceries/ice-cream/3.webp"
    ]
  },
  {
    "id": "dj-29",
    "name": "Juice",
    "brand": "Groceries",
    "category": "Groceries",
    "short": "Juice",
    "price": 4,
    "blurb": "Refreshing fruit juice, packed with vitamins and great for staying hydrated.",
    "accent": "#f59e0b",
    "image": "https://cdn.dummyjson.com/product-images/groceries/juice/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/groceries/juice/1.webp"
    ]
  },
  {
    "id": "dj-30",
    "name": "Kiwi",
    "brand": "Groceries",
    "category": "Groceries",
    "short": "Kiwi",
    "price": 2,
    "blurb": "Nutrient-rich kiwi, perfect for snacking or adding a tropical twist to your dishes.",
    "accent": "#fb7185",
    "image": "https://cdn.dummyjson.com/product-images/groceries/kiwi/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/groceries/kiwi/1.webp"
    ]
  },
  {
    "id": "dj-31",
    "name": "Lemon",
    "brand": "Groceries",
    "category": "Groceries",
    "short": "Lemon",
    "price": 1,
    "blurb": "Zesty and tangy lemons, versatile for cooking, baking, or making refreshing beverages.",
    "accent": "#c084fc",
    "image": "https://cdn.dummyjson.com/product-images/groceries/lemon/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/groceries/lemon/1.webp"
    ]
  },
  {
    "id": "dj-32",
    "name": "Milk",
    "brand": "Groceries",
    "category": "Groceries",
    "short": "Milk",
    "price": 3,
    "blurb": "Fresh and nutritious milk, a staple for various recipes and daily consumption.",
    "accent": "#34d399",
    "image": "https://cdn.dummyjson.com/product-images/groceries/milk/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/groceries/milk/1.webp"
    ]
  },
  {
    "id": "dj-33",
    "name": "Mulberry",
    "brand": "Groceries",
    "category": "Groceries",
    "short": "Mulberry",
    "price": 5,
    "blurb": "Sweet and juicy mulberries, perfect for snacking or adding to desserts and cereals.",
    "accent": "#60a5fa",
    "image": "https://cdn.dummyjson.com/product-images/groceries/mulberry/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/groceries/mulberry/1.webp"
    ]
  },
  {
    "id": "dj-34",
    "name": "Nescafe Coffee",
    "brand": "Groceries",
    "category": "Groceries",
    "short": "Nescafe Coffee",
    "price": 8,
    "blurb": "Quality coffee from Nescafe, available in various blends for a rich and satisfying cup.",
    "accent": "#e879f9",
    "image": "https://cdn.dummyjson.com/product-images/groceries/nescafe-coffee/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/groceries/nescafe-coffee/1.webp"
    ]
  },
  {
    "id": "dj-35",
    "name": "Potatoes",
    "brand": "Groceries",
    "category": "Groceries",
    "short": "Potatoes",
    "price": 2,
    "blurb": "Versatile and starchy potatoes, great for roasting, mashing, or as a side dish.",
    "accent": "#2dd4bf",
    "image": "https://cdn.dummyjson.com/product-images/groceries/potatoes/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/groceries/potatoes/1.webp"
    ]
  },
  {
    "id": "dj-36",
    "name": "Protein Powder",
    "brand": "Groceries",
    "category": "Groceries",
    "short": "Protein Powder",
    "price": 20,
    "blurb": "Nutrient-packed protein powder, ideal for supplementing your diet with essential proteins.",
    "accent": "#f97316",
    "image": "https://cdn.dummyjson.com/product-images/groceries/protein-powder/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/groceries/protein-powder/1.webp"
    ]
  },
  {
    "id": "dj-37",
    "name": "Red Onions",
    "brand": "Groceries",
    "category": "Groceries",
    "short": "Red Onions",
    "price": 2,
    "blurb": "Flavorful and aromatic red onions, perfect for adding depth to your savory dishes.",
    "accent": "#38bdf8",
    "image": "https://cdn.dummyjson.com/product-images/groceries/red-onions/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/groceries/red-onions/1.webp"
    ]
  },
  {
    "id": "dj-38",
    "name": "Rice",
    "brand": "Groceries",
    "category": "Groceries",
    "short": "Rice",
    "price": 6,
    "blurb": "High-quality rice, a staple for various cuisines and a versatile base for many dishes.",
    "accent": "#a3a3a3",
    "image": "https://cdn.dummyjson.com/product-images/groceries/rice/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/groceries/rice/1.webp"
    ]
  },
  {
    "id": "dj-39",
    "name": "Soft Drinks",
    "brand": "Groceries",
    "category": "Groceries",
    "short": "Soft Drinks",
    "price": 2,
    "blurb": "Assorted soft drinks in various flavors, perfect for refreshing beverages.",
    "accent": "#fbbf24",
    "image": "https://cdn.dummyjson.com/product-images/groceries/soft-drinks/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/groceries/soft-drinks/1.webp"
    ]
  },
  {
    "id": "dj-40",
    "name": "Strawberry",
    "brand": "Groceries",
    "category": "Groceries",
    "short": "Strawberry",
    "price": 4,
    "blurb": "Sweet and succulent strawberries, great for snacking, desserts, or blending into smoothies.",
    "accent": "#f43f5e",
    "image": "https://cdn.dummyjson.com/product-images/groceries/strawberry/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/groceries/strawberry/1.webp"
    ]
  },
  {
    "id": "dj-41",
    "name": "Tissue Paper Box",
    "brand": "Groceries",
    "category": "Groceries",
    "short": "Tissue Paper Box",
    "price": 2,
    "blurb": "Convenient tissue paper box for everyday use, providing soft and absorbent tissues.",
    "accent": "#f59e0b",
    "image": "https://cdn.dummyjson.com/product-images/groceries/tissue-paper-box/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/groceries/tissue-paper-box/1.webp",
      "https://cdn.dummyjson.com/product-images/groceries/tissue-paper-box/2.webp"
    ]
  },
  {
    "id": "dj-42",
    "name": "Water",
    "brand": "Groceries",
    "category": "Groceries",
    "short": "Water",
    "price": 1,
    "blurb": "Pure and refreshing bottled water, essential for staying hydrated throughout the day.",
    "accent": "#fb7185",
    "image": "https://cdn.dummyjson.com/product-images/groceries/water/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/groceries/water/1.webp"
    ]
  },
  {
    "id": "dj-43",
    "name": "Decoration Swing",
    "brand": "Home Decoration",
    "category": "Home Decoration",
    "short": "Decoration Swing",
    "price": 60,
    "blurb": "The Decoration Swing is a charming addition to your home decor. Crafted with intricate details, it adds a touch of elegance and whimsy to any room.",
    "accent": "#c084fc",
    "image": "https://cdn.dummyjson.com/product-images/home-decoration/decoration-swing/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/home-decoration/decoration-swing/1.webp",
      "https://cdn.dummyjson.com/product-images/home-decoration/decoration-swing/2.webp",
      "https://cdn.dummyjson.com/product-images/home-decoration/decoration-swing/3.webp"
    ]
  },
  {
    "id": "dj-44",
    "name": "Family Tree Photo Frame",
    "brand": "Home Decoration",
    "category": "Home Decoration",
    "short": "Family Tree Photo…",
    "price": 30,
    "blurb": "The Family Tree Photo Frame is a sentimental and stylish way to display your cherished family memories. With multiple photo slots, it tells the story of your loved ones.",
    "accent": "#34d399",
    "image": "https://cdn.dummyjson.com/product-images/home-decoration/family-tree-photo-frame/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/home-decoration/family-tree-photo-frame/1.webp"
    ]
  },
  {
    "id": "dj-45",
    "name": "House Showpiece Plant",
    "brand": "Home Decoration",
    "category": "Home Decoration",
    "short": "House Showpiece Plant",
    "price": 40,
    "blurb": "The House Showpiece Plant is an artificial plant that brings a touch of nature to your home without the need for maintenance. It adds greenery and style to any space.",
    "accent": "#60a5fa",
    "image": "https://cdn.dummyjson.com/product-images/home-decoration/house-showpiece-plant/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/home-decoration/house-showpiece-plant/1.webp",
      "https://cdn.dummyjson.com/product-images/home-decoration/house-showpiece-plant/2.webp",
      "https://cdn.dummyjson.com/product-images/home-decoration/house-showpiece-plant/3.webp"
    ]
  },
  {
    "id": "dj-46",
    "name": "Plant Pot",
    "brand": "Home Decoration",
    "category": "Home Decoration",
    "short": "Plant Pot",
    "price": 15,
    "blurb": "The Plant Pot is a stylish container for your favorite plants. With a sleek design, it complements your indoor or outdoor garden, adding a modern touch to your plant display.",
    "accent": "#e879f9",
    "image": "https://cdn.dummyjson.com/product-images/home-decoration/plant-pot/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/home-decoration/plant-pot/1.webp",
      "https://cdn.dummyjson.com/product-images/home-decoration/plant-pot/2.webp",
      "https://cdn.dummyjson.com/product-images/home-decoration/plant-pot/3.webp"
    ]
  },
  {
    "id": "dj-47",
    "name": "Table Lamp",
    "brand": "Home Decoration",
    "category": "Home Decoration",
    "short": "Table Lamp",
    "price": 50,
    "blurb": "The Table Lamp is a functional and decorative lighting solution for your living space. With a modern design, it provides both ambient and task lighting, enhancing the atmosphere.",
    "accent": "#2dd4bf",
    "image": "https://cdn.dummyjson.com/product-images/home-decoration/table-lamp/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/home-decoration/table-lamp/1.webp"
    ]
  },
  {
    "id": "dj-48",
    "name": "Bamboo Spatula",
    "brand": "Kitchen Accessories",
    "category": "Kitchen Accessories",
    "short": "Bamboo Spatula",
    "price": 8,
    "blurb": "The Bamboo Spatula is a versatile kitchen tool made from eco-friendly bamboo. Ideal for flipping, stirring, and serving various dishes.",
    "accent": "#f97316",
    "image": "https://cdn.dummyjson.com/product-images/kitchen-accessories/bamboo-spatula/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/kitchen-accessories/bamboo-spatula/1.webp"
    ]
  },
  {
    "id": "dj-49",
    "name": "Black Aluminium Cup",
    "brand": "Kitchen Accessories",
    "category": "Kitchen Accessories",
    "short": "Black Aluminium Cup",
    "price": 6,
    "blurb": "The Black Aluminium Cup is a stylish and durable cup suitable for both hot and cold beverages. Its sleek black design adds a modern touch to your drinkware collection.",
    "accent": "#38bdf8",
    "image": "https://cdn.dummyjson.com/product-images/kitchen-accessories/black-aluminium-cup/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/kitchen-accessories/black-aluminium-cup/1.webp",
      "https://cdn.dummyjson.com/product-images/kitchen-accessories/black-aluminium-cup/2.webp"
    ]
  },
  {
    "id": "dj-50",
    "name": "Black Whisk",
    "brand": "Kitchen Accessories",
    "category": "Kitchen Accessories",
    "short": "Black Whisk",
    "price": 10,
    "blurb": "The Black Whisk is a kitchen essential for whisking and beating ingredients. Its ergonomic handle and sleek design make it a practical and stylish tool.",
    "accent": "#a3a3a3",
    "image": "https://cdn.dummyjson.com/product-images/kitchen-accessories/black-whisk/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/kitchen-accessories/black-whisk/1.webp"
    ]
  },
  {
    "id": "dj-51",
    "name": "Boxed Blender",
    "brand": "Kitchen Accessories",
    "category": "Kitchen Accessories",
    "short": "Boxed Blender",
    "price": 40,
    "blurb": "The Boxed Blender is a powerful and compact blender perfect for smoothies, shakes, and more. Its convenient design and multiple functions make it a versatile kitchen appliance.",
    "accent": "#fbbf24",
    "image": "https://cdn.dummyjson.com/product-images/kitchen-accessories/boxed-blender/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/kitchen-accessories/boxed-blender/1.webp",
      "https://cdn.dummyjson.com/product-images/kitchen-accessories/boxed-blender/2.webp",
      "https://cdn.dummyjson.com/product-images/kitchen-accessories/boxed-blender/3.webp"
    ]
  },
  {
    "id": "dj-52",
    "name": "Carbon Steel Wok",
    "brand": "Kitchen Accessories",
    "category": "Kitchen Accessories",
    "short": "Carbon Steel Wok",
    "price": 30,
    "blurb": "The Carbon Steel Wok is a versatile cooking pan suitable for stir-frying, sautéing, and deep frying. Its sturdy construction ensures even heat distribution for delicious meals.",
    "accent": "#f43f5e",
    "image": "https://cdn.dummyjson.com/product-images/kitchen-accessories/carbon-steel-wok/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/kitchen-accessories/carbon-steel-wok/1.webp"
    ]
  },
  {
    "id": "dj-53",
    "name": "Chopping Board",
    "brand": "Kitchen Accessories",
    "category": "Kitchen Accessories",
    "short": "Chopping Board",
    "price": 13,
    "blurb": "The Chopping Board is an essential kitchen accessory for food preparation. Made from durable material, it provides a safe and hygienic surface for cutting and chopping.",
    "accent": "#f59e0b",
    "image": "https://cdn.dummyjson.com/product-images/kitchen-accessories/chopping-board/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/kitchen-accessories/chopping-board/1.webp"
    ]
  },
  {
    "id": "dj-54",
    "name": "Citrus Squeezer Yellow",
    "brand": "Kitchen Accessories",
    "category": "Kitchen Accessories",
    "short": "Citrus Squeezer Yellow",
    "price": 9,
    "blurb": "The Citrus Squeezer in Yellow is a handy tool for extracting juice from citrus fruits. Its vibrant color adds a cheerful touch to your kitchen gadgets.",
    "accent": "#fb7185",
    "image": "https://cdn.dummyjson.com/product-images/kitchen-accessories/citrus-squeezer-yellow/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/kitchen-accessories/citrus-squeezer-yellow/1.webp"
    ]
  },
  {
    "id": "dj-55",
    "name": "Egg Slicer",
    "brand": "Kitchen Accessories",
    "category": "Kitchen Accessories",
    "short": "Egg Slicer",
    "price": 7,
    "blurb": "The Egg Slicer is a convenient tool for slicing boiled eggs evenly. It's perfect for salads, sandwiches, and other dishes where sliced eggs are desired.",
    "accent": "#c084fc",
    "image": "https://cdn.dummyjson.com/product-images/kitchen-accessories/egg-slicer/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/kitchen-accessories/egg-slicer/1.webp"
    ]
  },
  {
    "id": "dj-56",
    "name": "Electric Stove",
    "brand": "Kitchen Accessories",
    "category": "Kitchen Accessories",
    "short": "Electric Stove",
    "price": 50,
    "blurb": "The Electric Stove provides a portable and efficient cooking solution. Ideal for small kitchens or as an additional cooking surface for various culinary needs.",
    "accent": "#34d399",
    "image": "https://cdn.dummyjson.com/product-images/kitchen-accessories/electric-stove/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/kitchen-accessories/electric-stove/1.webp",
      "https://cdn.dummyjson.com/product-images/kitchen-accessories/electric-stove/2.webp",
      "https://cdn.dummyjson.com/product-images/kitchen-accessories/electric-stove/3.webp"
    ]
  },
  {
    "id": "dj-57",
    "name": "Fine Mesh Strainer",
    "brand": "Kitchen Accessories",
    "category": "Kitchen Accessories",
    "short": "Fine Mesh Strainer",
    "price": 10,
    "blurb": "The Fine Mesh Strainer is a versatile tool for straining liquids and sifting dry ingredients. Its fine mesh ensures efficient filtering for smooth cooking and baking.",
    "accent": "#60a5fa",
    "image": "https://cdn.dummyjson.com/product-images/kitchen-accessories/fine-mesh-strainer/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/kitchen-accessories/fine-mesh-strainer/1.webp"
    ]
  },
  {
    "id": "dj-58",
    "name": "Fork",
    "brand": "Kitchen Accessories",
    "category": "Kitchen Accessories",
    "short": "Fork",
    "price": 4,
    "blurb": "The Fork is a classic utensil for various dining and serving purposes. Its durable and ergonomic design makes it a reliable choice for everyday use.",
    "accent": "#e879f9",
    "image": "https://cdn.dummyjson.com/product-images/kitchen-accessories/fork/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/kitchen-accessories/fork/1.webp"
    ]
  },
  {
    "id": "dj-59",
    "name": "Glass",
    "brand": "Kitchen Accessories",
    "category": "Kitchen Accessories",
    "short": "Glass",
    "price": 5,
    "blurb": "The Glass is a versatile and elegant drinking vessel suitable for a variety of beverages. Its clear design allows you to enjoy the colors and textures of your drinks.",
    "accent": "#2dd4bf",
    "image": "https://cdn.dummyjson.com/product-images/kitchen-accessories/glass/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/kitchen-accessories/glass/1.webp"
    ]
  },
  {
    "id": "dj-60",
    "name": "Grater Black",
    "brand": "Kitchen Accessories",
    "category": "Kitchen Accessories",
    "short": "Grater Black",
    "price": 11,
    "blurb": "The Grater in Black is a handy kitchen tool for grating cheese, vegetables, and more. Its sleek design and sharp blades make food preparation efficient and easy.",
    "accent": "#f97316",
    "image": "https://cdn.dummyjson.com/product-images/kitchen-accessories/grater-black/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/kitchen-accessories/grater-black/1.webp"
    ]
  },
  {
    "id": "dj-61",
    "name": "Hand Blender",
    "brand": "Kitchen Accessories",
    "category": "Kitchen Accessories",
    "short": "Hand Blender",
    "price": 35,
    "blurb": "The Hand Blender is a versatile kitchen appliance for blending, pureeing, and mixing. Its compact design and powerful motor make it a convenient tool for various recipes.",
    "accent": "#38bdf8",
    "image": "https://cdn.dummyjson.com/product-images/kitchen-accessories/hand-blender/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/kitchen-accessories/hand-blender/1.webp"
    ]
  },
  {
    "id": "dj-62",
    "name": "Ice Cube Tray",
    "brand": "Kitchen Accessories",
    "category": "Kitchen Accessories",
    "short": "Ice Cube Tray",
    "price": 6,
    "blurb": "The Ice Cube Tray is a practical accessory for making ice cubes in various shapes. Perfect for keeping your drinks cool and adding a fun element to your beverages.",
    "accent": "#a3a3a3",
    "image": "https://cdn.dummyjson.com/product-images/kitchen-accessories/ice-cube-tray/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/kitchen-accessories/ice-cube-tray/1.webp"
    ]
  },
  {
    "id": "dj-63",
    "name": "Kitchen Sieve",
    "brand": "Kitchen Accessories",
    "category": "Kitchen Accessories",
    "short": "Kitchen Sieve",
    "price": 8,
    "blurb": "The Kitchen Sieve is a versatile tool for sifting and straining dry and wet ingredients. Its fine mesh design ensures smooth results in your cooking and baking.",
    "accent": "#fbbf24",
    "image": "https://cdn.dummyjson.com/product-images/kitchen-accessories/kitchen-sieve/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/kitchen-accessories/kitchen-sieve/1.webp"
    ]
  },
  {
    "id": "dj-64",
    "name": "Knife",
    "brand": "Kitchen Accessories",
    "category": "Kitchen Accessories",
    "short": "Knife",
    "price": 15,
    "blurb": "The Knife is an essential kitchen tool for chopping, slicing, and dicing. Its sharp blade and ergonomic handle make it a reliable choice for food preparation.",
    "accent": "#f43f5e",
    "image": "https://cdn.dummyjson.com/product-images/kitchen-accessories/knife/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/kitchen-accessories/knife/1.webp"
    ]
  },
  {
    "id": "dj-65",
    "name": "Lunch Box",
    "brand": "Kitchen Accessories",
    "category": "Kitchen Accessories",
    "short": "Lunch Box",
    "price": 13,
    "blurb": "The Lunch Box is a convenient and portable container for packing and carrying your meals. With compartments for different foods, it's perfect for on-the-go dining.",
    "accent": "#f59e0b",
    "image": "https://cdn.dummyjson.com/product-images/kitchen-accessories/lunch-box/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/kitchen-accessories/lunch-box/1.webp"
    ]
  },
  {
    "id": "dj-66",
    "name": "Microwave Oven",
    "brand": "Kitchen Accessories",
    "category": "Kitchen Accessories",
    "short": "Microwave Oven",
    "price": 90,
    "blurb": "The Microwave Oven is a versatile kitchen appliance for quick and efficient cooking, reheating, and defrosting. Its compact size makes it suitable for various kitchen setups.",
    "accent": "#fb7185",
    "image": "https://cdn.dummyjson.com/product-images/kitchen-accessories/microwave-oven/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/kitchen-accessories/microwave-oven/1.webp",
      "https://cdn.dummyjson.com/product-images/kitchen-accessories/microwave-oven/2.webp",
      "https://cdn.dummyjson.com/product-images/kitchen-accessories/microwave-oven/3.webp"
    ]
  },
  {
    "id": "dj-67",
    "name": "Mug Tree Stand",
    "brand": "Kitchen Accessories",
    "category": "Kitchen Accessories",
    "short": "Mug Tree Stand",
    "price": 16,
    "blurb": "The Mug Tree Stand is a stylish and space-saving solution for organizing your mugs. Keep your favorite mugs easily accessible and neatly displayed in your kitchen.",
    "accent": "#c084fc",
    "image": "https://cdn.dummyjson.com/product-images/kitchen-accessories/mug-tree-stand/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/kitchen-accessories/mug-tree-stand/1.webp",
      "https://cdn.dummyjson.com/product-images/kitchen-accessories/mug-tree-stand/2.webp"
    ]
  },
  {
    "id": "dj-68",
    "name": "Pan",
    "brand": "Kitchen Accessories",
    "category": "Kitchen Accessories",
    "short": "Pan",
    "price": 25,
    "blurb": "The Pan is a versatile and essential cookware item for frying, sautéing, and cooking various dishes. Its non-stick coating ensures easy food release and cleanup.",
    "accent": "#34d399",
    "image": "https://cdn.dummyjson.com/product-images/kitchen-accessories/pan/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/kitchen-accessories/pan/1.webp"
    ]
  },
  {
    "id": "dj-69",
    "name": "Plate",
    "brand": "Kitchen Accessories",
    "category": "Kitchen Accessories",
    "short": "Plate",
    "price": 4,
    "blurb": "The Plate is a classic and essential dishware item for serving meals. Its durable and stylish design makes it suitable for everyday use or special occasions.",
    "accent": "#60a5fa",
    "image": "https://cdn.dummyjson.com/product-images/kitchen-accessories/plate/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/kitchen-accessories/plate/1.webp"
    ]
  },
  {
    "id": "dj-70",
    "name": "Red Tongs",
    "brand": "Kitchen Accessories",
    "category": "Kitchen Accessories",
    "short": "Red Tongs",
    "price": 7,
    "blurb": "The Red Tongs are versatile kitchen tongs suitable for various cooking and serving tasks. Their vibrant color adds a pop of excitement to your kitchen utensils.",
    "accent": "#e879f9",
    "image": "https://cdn.dummyjson.com/product-images/kitchen-accessories/red-tongs/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/kitchen-accessories/red-tongs/1.webp"
    ]
  },
  {
    "id": "dj-71",
    "name": "Silver Pot With Glass Cap",
    "brand": "Kitchen Accessories",
    "category": "Kitchen Accessories",
    "short": "Silver Pot With…",
    "price": 40,
    "blurb": "The Silver Pot with Glass Cap is a stylish and functional cookware item for boiling, simmering, and preparing delicious meals. Its glass cap allows you to monitor cooking progress.",
    "accent": "#2dd4bf",
    "image": "https://cdn.dummyjson.com/product-images/kitchen-accessories/silver-pot-with-glass-cap/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/kitchen-accessories/silver-pot-with-glass-cap/1.webp"
    ]
  },
  {
    "id": "dj-72",
    "name": "Slotted Turner",
    "brand": "Kitchen Accessories",
    "category": "Kitchen Accessories",
    "short": "Slotted Turner",
    "price": 9,
    "blurb": "The Slotted Turner is a kitchen utensil designed for flipping and turning food items. Its slotted design allows excess liquid to drain, making it ideal for frying and sautéing.",
    "accent": "#f97316",
    "image": "https://cdn.dummyjson.com/product-images/kitchen-accessories/slotted-turner/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/kitchen-accessories/slotted-turner/1.webp"
    ]
  },
  {
    "id": "dj-73",
    "name": "Spice Rack",
    "brand": "Kitchen Accessories",
    "category": "Kitchen Accessories",
    "short": "Spice Rack",
    "price": 20,
    "blurb": "The Spice Rack is a convenient organizer for your spices and seasonings. Keep your kitchen essentials within reach and neatly arranged with this stylish spice rack.",
    "accent": "#38bdf8",
    "image": "https://cdn.dummyjson.com/product-images/kitchen-accessories/spice-rack/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/kitchen-accessories/spice-rack/1.webp"
    ]
  },
  {
    "id": "dj-74",
    "name": "Spoon",
    "brand": "Kitchen Accessories",
    "category": "Kitchen Accessories",
    "short": "Spoon",
    "price": 5,
    "blurb": "The Spoon is a versatile kitchen utensil for stirring, serving, and tasting. Its ergonomic design and durable construction make it an essential tool for every kitchen.",
    "accent": "#a3a3a3",
    "image": "https://cdn.dummyjson.com/product-images/kitchen-accessories/spoon/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/kitchen-accessories/spoon/1.webp"
    ]
  },
  {
    "id": "dj-75",
    "name": "Tray",
    "brand": "Kitchen Accessories",
    "category": "Kitchen Accessories",
    "short": "Tray",
    "price": 17,
    "blurb": "The Tray is a functional and decorative item for serving snacks, appetizers, or drinks. Its stylish design makes it a versatile accessory for entertaining guests.",
    "accent": "#fbbf24",
    "image": "https://cdn.dummyjson.com/product-images/kitchen-accessories/tray/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/kitchen-accessories/tray/1.webp"
    ]
  },
  {
    "id": "dj-76",
    "name": "Wooden Rolling Pin",
    "brand": "Kitchen Accessories",
    "category": "Kitchen Accessories",
    "short": "Wooden Rolling Pin",
    "price": 12,
    "blurb": "The Wooden Rolling Pin is a classic kitchen tool for rolling out dough for baking. Its smooth surface and sturdy handles make it easy to achieve uniform thickness.",
    "accent": "#f43f5e",
    "image": "https://cdn.dummyjson.com/product-images/kitchen-accessories/wooden-rolling-pin/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/kitchen-accessories/wooden-rolling-pin/1.webp"
    ]
  },
  {
    "id": "dj-77",
    "name": "Yellow Peeler",
    "brand": "Kitchen Accessories",
    "category": "Kitchen Accessories",
    "short": "Yellow Peeler",
    "price": 6,
    "blurb": "The Yellow Peeler is a handy tool for peeling fruits and vegetables with ease. Its bright yellow color adds a cheerful touch to your kitchen gadgets.",
    "accent": "#f59e0b",
    "image": "https://cdn.dummyjson.com/product-images/kitchen-accessories/yellow-peeler/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/kitchen-accessories/yellow-peeler/1.webp"
    ]
  },
  {
    "id": "dj-78",
    "name": "Apple MacBook Pro 14 Inch Space Grey",
    "brand": "Apple",
    "category": "Laptops",
    "short": "Apple MacBook Pro 14…",
    "price": 2000,
    "blurb": "The MacBook Pro 14 Inch in Space Grey is a powerful and sleek laptop, featuring Apple's M1 Pro chip for exceptional performance and a stunning Retina display.",
    "accent": "#fb7185",
    "image": "https://cdn.dummyjson.com/product-images/laptops/apple-macbook-pro-14-inch-space-grey/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/laptops/apple-macbook-pro-14-inch-space-grey/1.webp",
      "https://cdn.dummyjson.com/product-images/laptops/apple-macbook-pro-14-inch-space-grey/2.webp",
      "https://cdn.dummyjson.com/product-images/laptops/apple-macbook-pro-14-inch-space-grey/3.webp"
    ]
  },
  {
    "id": "dj-79",
    "name": "Asus Zenbook Pro Dual Screen Laptop",
    "brand": "Asus",
    "category": "Laptops",
    "short": "Asus Zenbook Pro…",
    "price": 1800,
    "blurb": "The Asus Zenbook Pro Dual Screen Laptop is a high-performance device with dual screens, providing productivity and versatility for creative professionals.",
    "accent": "#c084fc",
    "image": "https://cdn.dummyjson.com/product-images/laptops/asus-zenbook-pro-dual-screen-laptop/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/laptops/asus-zenbook-pro-dual-screen-laptop/1.webp",
      "https://cdn.dummyjson.com/product-images/laptops/asus-zenbook-pro-dual-screen-laptop/2.webp",
      "https://cdn.dummyjson.com/product-images/laptops/asus-zenbook-pro-dual-screen-laptop/3.webp"
    ]
  },
  {
    "id": "dj-80",
    "name": "Huawei Matebook X Pro",
    "brand": "Huawei",
    "category": "Laptops",
    "short": "Huawei Matebook X Pro",
    "price": 1400,
    "blurb": "The Huawei Matebook X Pro is a slim and stylish laptop with a high-resolution touchscreen display, offering a premium experience for users on the go.",
    "accent": "#34d399",
    "image": "https://cdn.dummyjson.com/product-images/laptops/huawei-matebook-x-pro/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/laptops/huawei-matebook-x-pro/1.webp",
      "https://cdn.dummyjson.com/product-images/laptops/huawei-matebook-x-pro/2.webp",
      "https://cdn.dummyjson.com/product-images/laptops/huawei-matebook-x-pro/3.webp"
    ]
  },
  {
    "id": "dj-81",
    "name": "Lenovo Yoga 920",
    "brand": "Lenovo",
    "category": "Laptops",
    "short": "Lenovo Yoga 920",
    "price": 1100,
    "blurb": "The Lenovo Yoga 920 is a 2-in-1 convertible laptop with a flexible hinge, allowing you to use it as a laptop or tablet, offering versatility and portability.",
    "accent": "#60a5fa",
    "image": "https://cdn.dummyjson.com/product-images/laptops/lenovo-yoga-920/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/laptops/lenovo-yoga-920/1.webp",
      "https://cdn.dummyjson.com/product-images/laptops/lenovo-yoga-920/2.webp",
      "https://cdn.dummyjson.com/product-images/laptops/lenovo-yoga-920/3.webp"
    ]
  },
  {
    "id": "dj-82",
    "name": "New DELL XPS 13 9300 Laptop",
    "brand": "Dell",
    "category": "Laptops",
    "short": "New DELL XPS 13 9300…",
    "price": 1500,
    "blurb": "The New DELL XPS 13 9300 Laptop is a compact and powerful device, featuring a virtually borderless InfinityEdge display and high-end performance for various tasks.",
    "accent": "#e879f9",
    "image": "https://cdn.dummyjson.com/product-images/laptops/new-dell-xps-13-9300-laptop/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/laptops/new-dell-xps-13-9300-laptop/1.webp",
      "https://cdn.dummyjson.com/product-images/laptops/new-dell-xps-13-9300-laptop/2.webp",
      "https://cdn.dummyjson.com/product-images/laptops/new-dell-xps-13-9300-laptop/3.webp"
    ]
  },
  {
    "id": "dj-83",
    "name": "Blue & Black Check Shirt",
    "brand": "Fashion Trends",
    "category": "Mens Shirts",
    "short": "Blue & Black Check…",
    "price": 30,
    "blurb": "The Blue & Black Check Shirt is a stylish and comfortable men's shirt featuring a classic check pattern. Made from high-quality fabric, it's suitable for both casual and semi-formal occasions.",
    "accent": "#2dd4bf",
    "image": "https://cdn.dummyjson.com/product-images/mens-shirts/blue-&-black-check-shirt/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/mens-shirts/blue-&-black-check-shirt/1.webp",
      "https://cdn.dummyjson.com/product-images/mens-shirts/blue-&-black-check-shirt/2.webp",
      "https://cdn.dummyjson.com/product-images/mens-shirts/blue-&-black-check-shirt/3.webp"
    ]
  },
  {
    "id": "dj-84",
    "name": "Gigabyte Aorus Men Tshirt",
    "brand": "Gigabyte",
    "category": "Mens Shirts",
    "short": "Gigabyte Aorus Men…",
    "price": 25,
    "blurb": "The Gigabyte Aorus Men Tshirt is a cool and casual shirt for gaming enthusiasts. With the Aorus logo and sleek design, it's perfect for expressing your gaming style.",
    "accent": "#f97316",
    "image": "https://cdn.dummyjson.com/product-images/mens-shirts/gigabyte-aorus-men-tshirt/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/mens-shirts/gigabyte-aorus-men-tshirt/1.webp",
      "https://cdn.dummyjson.com/product-images/mens-shirts/gigabyte-aorus-men-tshirt/2.webp",
      "https://cdn.dummyjson.com/product-images/mens-shirts/gigabyte-aorus-men-tshirt/3.webp"
    ]
  },
  {
    "id": "dj-85",
    "name": "Man Plaid Shirt",
    "brand": "Classic Wear",
    "category": "Mens Shirts",
    "short": "Man Plaid Shirt",
    "price": 35,
    "blurb": "The Man Plaid Shirt is a timeless and versatile men's shirt with a classic plaid pattern. Its comfortable fit and casual style make it a wardrobe essential for various occasions.",
    "accent": "#38bdf8",
    "image": "https://cdn.dummyjson.com/product-images/mens-shirts/man-plaid-shirt/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/mens-shirts/man-plaid-shirt/1.webp",
      "https://cdn.dummyjson.com/product-images/mens-shirts/man-plaid-shirt/2.webp",
      "https://cdn.dummyjson.com/product-images/mens-shirts/man-plaid-shirt/3.webp"
    ]
  },
  {
    "id": "dj-86",
    "name": "Man Short Sleeve Shirt",
    "brand": "Casual Comfort",
    "category": "Mens Shirts",
    "short": "Man Short Sleeve Shirt",
    "price": 20,
    "blurb": "The Man Short Sleeve Shirt is a breezy and stylish option for warm days. With a comfortable fit and short sleeves, it's perfect for a laid-back yet polished look.",
    "accent": "#a3a3a3",
    "image": "https://cdn.dummyjson.com/product-images/mens-shirts/man-short-sleeve-shirt/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/mens-shirts/man-short-sleeve-shirt/1.webp",
      "https://cdn.dummyjson.com/product-images/mens-shirts/man-short-sleeve-shirt/2.webp",
      "https://cdn.dummyjson.com/product-images/mens-shirts/man-short-sleeve-shirt/3.webp"
    ]
  },
  {
    "id": "dj-87",
    "name": "Men Check Shirt",
    "brand": "Urban Chic",
    "category": "Mens Shirts",
    "short": "Men Check Shirt",
    "price": 28,
    "blurb": "The Men Check Shirt is a classic and versatile shirt featuring a stylish check pattern. Suitable for various occasions, it adds a smart and polished touch to your wardrobe.",
    "accent": "#fbbf24",
    "image": "https://cdn.dummyjson.com/product-images/mens-shirts/men-check-shirt/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/mens-shirts/men-check-shirt/1.webp",
      "https://cdn.dummyjson.com/product-images/mens-shirts/men-check-shirt/2.webp",
      "https://cdn.dummyjson.com/product-images/mens-shirts/men-check-shirt/3.webp"
    ]
  },
  {
    "id": "dj-88",
    "name": "Nike Air Jordan 1 Red And Black",
    "brand": "Nike",
    "category": "Mens Shoes",
    "short": "Nike Air Jordan 1…",
    "price": 150,
    "blurb": "The Nike Air Jordan 1 in Red and Black is an iconic basketball sneaker known for its stylish design and high-performance features, making it a favorite among sneaker enthusiasts and athletes.",
    "accent": "#f43f5e",
    "image": "https://cdn.dummyjson.com/product-images/mens-shoes/nike-air-jordan-1-red-and-black/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/mens-shoes/nike-air-jordan-1-red-and-black/1.webp",
      "https://cdn.dummyjson.com/product-images/mens-shoes/nike-air-jordan-1-red-and-black/2.webp",
      "https://cdn.dummyjson.com/product-images/mens-shoes/nike-air-jordan-1-red-and-black/3.webp"
    ]
  },
  {
    "id": "dj-89",
    "name": "Nike Baseball Cleats",
    "brand": "Nike",
    "category": "Mens Shoes",
    "short": "Nike Baseball Cleats",
    "price": 80,
    "blurb": "Nike Baseball Cleats are designed for maximum traction and performance on the baseball field. They provide stability and support for players during games and practices.",
    "accent": "#f59e0b",
    "image": "https://cdn.dummyjson.com/product-images/mens-shoes/nike-baseball-cleats/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/mens-shoes/nike-baseball-cleats/1.webp",
      "https://cdn.dummyjson.com/product-images/mens-shoes/nike-baseball-cleats/2.webp",
      "https://cdn.dummyjson.com/product-images/mens-shoes/nike-baseball-cleats/3.webp"
    ]
  },
  {
    "id": "dj-90",
    "name": "Puma Future Rider Trainers",
    "brand": "Puma",
    "category": "Mens Shoes",
    "short": "Puma Future Rider…",
    "price": 90,
    "blurb": "The Puma Future Rider Trainers offer a blend of retro style and modern comfort. Perfect for casual wear, these trainers provide a fashionable and comfortable option for everyday use.",
    "accent": "#fb7185",
    "image": "https://cdn.dummyjson.com/product-images/mens-shoes/puma-future-rider-trainers/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/mens-shoes/puma-future-rider-trainers/1.webp",
      "https://cdn.dummyjson.com/product-images/mens-shoes/puma-future-rider-trainers/2.webp",
      "https://cdn.dummyjson.com/product-images/mens-shoes/puma-future-rider-trainers/3.webp"
    ]
  },
  {
    "id": "dj-91",
    "name": "Sports Sneakers Off White & Red",
    "brand": "Off White",
    "category": "Mens Shoes",
    "short": "Sports Sneakers Off…",
    "price": 120,
    "blurb": "The Sports Sneakers in Off White and Red combine style and functionality, making them a fashionable choice for sports enthusiasts. The red and off-white color combination adds a bold and energetic touch.",
    "accent": "#c084fc",
    "image": "https://cdn.dummyjson.com/product-images/mens-shoes/sports-sneakers-off-white-&-red/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/mens-shoes/sports-sneakers-off-white-&-red/1.webp",
      "https://cdn.dummyjson.com/product-images/mens-shoes/sports-sneakers-off-white-&-red/2.webp",
      "https://cdn.dummyjson.com/product-images/mens-shoes/sports-sneakers-off-white-&-red/3.webp"
    ]
  },
  {
    "id": "dj-92",
    "name": "Sports Sneakers Off White Red",
    "brand": "Off White",
    "category": "Mens Shoes",
    "short": "Sports Sneakers Off…",
    "price": 110,
    "blurb": "Another variant of the Sports Sneakers in Off White Red, featuring a unique design. These sneakers offer style and comfort for casual occasions.",
    "accent": "#34d399",
    "image": "https://cdn.dummyjson.com/product-images/mens-shoes/sports-sneakers-off-white-red/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/mens-shoes/sports-sneakers-off-white-red/1.webp",
      "https://cdn.dummyjson.com/product-images/mens-shoes/sports-sneakers-off-white-red/2.webp",
      "https://cdn.dummyjson.com/product-images/mens-shoes/sports-sneakers-off-white-red/3.webp"
    ]
  },
  {
    "id": "dj-93",
    "name": "Brown Leather Belt Watch",
    "brand": "Fashion Timepieces",
    "category": "Mens Watches",
    "short": "Brown Leather Belt…",
    "price": 90,
    "blurb": "The Brown Leather Belt Watch is a stylish timepiece with a classic design. Featuring a genuine leather strap and a sleek dial, it adds a touch of sophistication to your look.",
    "accent": "#60a5fa",
    "image": "https://cdn.dummyjson.com/product-images/mens-watches/brown-leather-belt-watch/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/mens-watches/brown-leather-belt-watch/1.webp",
      "https://cdn.dummyjson.com/product-images/mens-watches/brown-leather-belt-watch/2.webp",
      "https://cdn.dummyjson.com/product-images/mens-watches/brown-leather-belt-watch/3.webp"
    ]
  },
  {
    "id": "dj-94",
    "name": "Longines Master Collection",
    "brand": "Longines",
    "category": "Mens Watches",
    "short": "Longines Master…",
    "price": 1500,
    "blurb": "The Longines Master Collection is an elegant and refined watch known for its precision and craftsmanship. With a timeless design, it's a symbol of luxury and sophistication.",
    "accent": "#e879f9",
    "image": "https://cdn.dummyjson.com/product-images/mens-watches/longines-master-collection/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/mens-watches/longines-master-collection/1.webp",
      "https://cdn.dummyjson.com/product-images/mens-watches/longines-master-collection/2.webp",
      "https://cdn.dummyjson.com/product-images/mens-watches/longines-master-collection/3.webp"
    ]
  },
  {
    "id": "dj-95",
    "name": "Rolex Cellini Date Black Dial",
    "brand": "Rolex",
    "category": "Mens Watches",
    "short": "Rolex Cellini Date…",
    "price": 9000,
    "blurb": "The Rolex Cellini Date with Black Dial is a classic and prestigious watch. With a black dial and date complication, it exudes sophistication and is a symbol of Rolex's heritage.",
    "accent": "#2dd4bf",
    "image": "https://cdn.dummyjson.com/product-images/mens-watches/rolex-cellini-date-black-dial/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/mens-watches/rolex-cellini-date-black-dial/1.webp",
      "https://cdn.dummyjson.com/product-images/mens-watches/rolex-cellini-date-black-dial/2.webp",
      "https://cdn.dummyjson.com/product-images/mens-watches/rolex-cellini-date-black-dial/3.webp"
    ]
  },
  {
    "id": "dj-96",
    "name": "Rolex Cellini Moonphase",
    "brand": "Rolex",
    "category": "Mens Watches",
    "short": "Rolex Cellini…",
    "price": 13000,
    "blurb": "The Rolex Cellini Moonphase is a masterpiece of horology, featuring a moon phase complication and exquisite design. It reflects Rolex's commitment to precision and elegance.",
    "accent": "#f97316",
    "image": "https://cdn.dummyjson.com/product-images/mens-watches/rolex-cellini-moonphase/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/mens-watches/rolex-cellini-moonphase/1.webp",
      "https://cdn.dummyjson.com/product-images/mens-watches/rolex-cellini-moonphase/2.webp",
      "https://cdn.dummyjson.com/product-images/mens-watches/rolex-cellini-moonphase/3.webp"
    ]
  },
  {
    "id": "dj-97",
    "name": "Rolex Datejust",
    "brand": "Rolex",
    "category": "Mens Watches",
    "short": "Rolex Datejust",
    "price": 11000,
    "blurb": "The Rolex Datejust is an iconic and versatile timepiece with a date window. Known for its timeless design and reliability, it's a symbol of Rolex's watchmaking excellence.",
    "accent": "#38bdf8",
    "image": "https://cdn.dummyjson.com/product-images/mens-watches/rolex-datejust/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/mens-watches/rolex-datejust/1.webp",
      "https://cdn.dummyjson.com/product-images/mens-watches/rolex-datejust/2.webp",
      "https://cdn.dummyjson.com/product-images/mens-watches/rolex-datejust/3.webp"
    ]
  },
  {
    "id": "dj-98",
    "name": "Rolex Submariner Watch",
    "brand": "Rolex",
    "category": "Mens Watches",
    "short": "Rolex Submariner Watch",
    "price": 14000,
    "blurb": "The Rolex Submariner is a legendary dive watch with a rich history. Known for its durability and water resistance, it's a symbol of adventure and exploration.",
    "accent": "#a3a3a3",
    "image": "https://cdn.dummyjson.com/product-images/mens-watches/rolex-submariner-watch/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/mens-watches/rolex-submariner-watch/1.webp",
      "https://cdn.dummyjson.com/product-images/mens-watches/rolex-submariner-watch/2.webp",
      "https://cdn.dummyjson.com/product-images/mens-watches/rolex-submariner-watch/3.webp"
    ]
  },
  {
    "id": "dj-99",
    "name": "Amazon Echo Plus",
    "brand": "Amazon",
    "category": "Mobile Accessories",
    "short": "Amazon Echo Plus",
    "price": 100,
    "blurb": "The Amazon Echo Plus is a smart speaker with built-in Alexa voice control. It features premium sound quality and serves as a hub for controlling smart home devices.",
    "accent": "#fbbf24",
    "image": "https://cdn.dummyjson.com/product-images/mobile-accessories/amazon-echo-plus/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/mobile-accessories/amazon-echo-plus/1.webp",
      "https://cdn.dummyjson.com/product-images/mobile-accessories/amazon-echo-plus/2.webp"
    ]
  },
  {
    "id": "dj-100",
    "name": "Apple Airpods",
    "brand": "Apple",
    "category": "Mobile Accessories",
    "short": "Apple Airpods",
    "price": 130,
    "blurb": "The Apple Airpods offer a seamless wireless audio experience. With easy pairing, high-quality sound, and Siri integration, they are perfect for on-the-go listening.",
    "accent": "#f43f5e",
    "image": "https://cdn.dummyjson.com/product-images/mobile-accessories/apple-airpods/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/mobile-accessories/apple-airpods/1.webp",
      "https://cdn.dummyjson.com/product-images/mobile-accessories/apple-airpods/2.webp",
      "https://cdn.dummyjson.com/product-images/mobile-accessories/apple-airpods/3.webp"
    ]
  },
  {
    "id": "dj-101",
    "name": "Apple AirPods Max Silver",
    "brand": "Apple",
    "category": "Mobile Accessories",
    "short": "Apple AirPods Max…",
    "price": 550,
    "blurb": "The Apple AirPods Max in Silver are premium over-ear headphones with high-fidelity audio, adaptive EQ, and active noise cancellation. Experience immersive sound in style.",
    "accent": "#f59e0b",
    "image": "https://cdn.dummyjson.com/product-images/mobile-accessories/apple-airpods-max-silver/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/mobile-accessories/apple-airpods-max-silver/1.webp"
    ]
  },
  {
    "id": "dj-102",
    "name": "Apple Airpower Wireless Charger",
    "brand": "Apple",
    "category": "Mobile Accessories",
    "short": "Apple Airpower…",
    "price": 80,
    "blurb": "The Apple AirPower Wireless Charger provides a convenient way to charge your compatible Apple devices wirelessly. Simply place your devices on the charging mat for effortless charging.",
    "accent": "#fb7185",
    "image": "https://cdn.dummyjson.com/product-images/mobile-accessories/apple-airpower-wireless-charger/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/mobile-accessories/apple-airpower-wireless-charger/1.webp"
    ]
  },
  {
    "id": "dj-103",
    "name": "Apple HomePod Mini Cosmic Grey",
    "brand": "Apple",
    "category": "Mobile Accessories",
    "short": "Apple HomePod Mini…",
    "price": 100,
    "blurb": "The Apple HomePod Mini in Cosmic Grey is a compact smart speaker that delivers impressive audio and integrates seamlessly with the Apple ecosystem for a smart home experience.",
    "accent": "#c084fc",
    "image": "https://cdn.dummyjson.com/product-images/mobile-accessories/apple-homepod-mini-cosmic-grey/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/mobile-accessories/apple-homepod-mini-cosmic-grey/1.webp"
    ]
  },
  {
    "id": "dj-104",
    "name": "Apple iPhone Charger",
    "brand": "Apple",
    "category": "Mobile Accessories",
    "short": "Apple iPhone Charger",
    "price": 20,
    "blurb": "The Apple iPhone Charger is a high-quality charger designed for fast and efficient charging of your iPhone. Ensure your device stays powered up and ready to go.",
    "accent": "#34d399",
    "image": "https://cdn.dummyjson.com/product-images/mobile-accessories/apple-iphone-charger/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/mobile-accessories/apple-iphone-charger/1.webp",
      "https://cdn.dummyjson.com/product-images/mobile-accessories/apple-iphone-charger/2.webp"
    ]
  },
  {
    "id": "dj-105",
    "name": "Apple MagSafe Battery Pack",
    "brand": "Apple",
    "category": "Mobile Accessories",
    "short": "Apple MagSafe…",
    "price": 100,
    "blurb": "The Apple MagSafe Battery Pack is a portable and convenient way to add extra battery life to your MagSafe-compatible iPhone. Attach it magnetically for a secure connection.",
    "accent": "#60a5fa",
    "image": "https://cdn.dummyjson.com/product-images/mobile-accessories/apple-magsafe-battery-pack/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/mobile-accessories/apple-magsafe-battery-pack/1.webp",
      "https://cdn.dummyjson.com/product-images/mobile-accessories/apple-magsafe-battery-pack/2.webp"
    ]
  },
  {
    "id": "dj-106",
    "name": "Apple Watch Series 4 Gold",
    "brand": "Apple",
    "category": "Mobile Accessories",
    "short": "Apple Watch Series 4…",
    "price": 350,
    "blurb": "The Apple Watch Series 4 in Gold is a stylish and advanced smartwatch with features like heart rate monitoring, fitness tracking, and a beautiful Retina display.",
    "accent": "#e879f9",
    "image": "https://cdn.dummyjson.com/product-images/mobile-accessories/apple-watch-series-4-gold/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/mobile-accessories/apple-watch-series-4-gold/1.webp",
      "https://cdn.dummyjson.com/product-images/mobile-accessories/apple-watch-series-4-gold/2.webp",
      "https://cdn.dummyjson.com/product-images/mobile-accessories/apple-watch-series-4-gold/3.webp"
    ]
  },
  {
    "id": "dj-107",
    "name": "Beats Flex Wireless Earphones",
    "brand": "Beats",
    "category": "Mobile Accessories",
    "short": "Beats Flex Wireless…",
    "price": 50,
    "blurb": "The Beats Flex Wireless Earphones offer a comfortable and versatile audio experience. With magnetic earbuds and up to 12 hours of battery life, they are ideal for everyday use.",
    "accent": "#2dd4bf",
    "image": "https://cdn.dummyjson.com/product-images/mobile-accessories/beats-flex-wireless-earphones/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/mobile-accessories/beats-flex-wireless-earphones/1.webp"
    ]
  },
  {
    "id": "dj-108",
    "name": "iPhone 12 Silicone Case with MagSafe Plum",
    "brand": "Apple",
    "category": "Mobile Accessories",
    "short": "iPhone 12 Silicone…",
    "price": 30,
    "blurb": "The iPhone 12 Silicone Case with MagSafe in Plum is a stylish and protective case designed for the iPhone 12. It features MagSafe technology for easy attachment of accessories.",
    "accent": "#f97316",
    "image": "https://cdn.dummyjson.com/product-images/mobile-accessories/iphone-12-silicone-case-with-magsafe-plum/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/mobile-accessories/iphone-12-silicone-case-with-magsafe-plum/1.webp",
      "https://cdn.dummyjson.com/product-images/mobile-accessories/iphone-12-silicone-case-with-magsafe-plum/2.webp",
      "https://cdn.dummyjson.com/product-images/mobile-accessories/iphone-12-silicone-case-with-magsafe-plum/3.webp"
    ]
  },
  {
    "id": "dj-109",
    "name": "Monopod",
    "brand": "TechGear",
    "category": "Mobile Accessories",
    "short": "Monopod",
    "price": 20,
    "blurb": "The Monopod is a versatile camera accessory for stable and adjustable shooting. Perfect for capturing selfies, group photos, and videos with ease.",
    "accent": "#38bdf8",
    "image": "https://cdn.dummyjson.com/product-images/mobile-accessories/monopod/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/mobile-accessories/monopod/1.webp",
      "https://cdn.dummyjson.com/product-images/mobile-accessories/monopod/2.webp"
    ]
  },
  {
    "id": "dj-110",
    "name": "Selfie Lamp with iPhone",
    "brand": "GadgetMaster",
    "category": "Mobile Accessories",
    "short": "Selfie Lamp with…",
    "price": 15,
    "blurb": "The Selfie Lamp with iPhone is a portable and adjustable LED light designed to enhance your selfies and video calls. Attach it to your iPhone for well-lit photos.",
    "accent": "#a3a3a3",
    "image": "https://cdn.dummyjson.com/product-images/mobile-accessories/selfie-lamp-with-iphone/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/mobile-accessories/selfie-lamp-with-iphone/1.webp"
    ]
  },
  {
    "id": "dj-111",
    "name": "Selfie Stick Monopod",
    "brand": "SnapTech",
    "category": "Mobile Accessories",
    "short": "Selfie Stick Monopod",
    "price": 13,
    "blurb": "The Selfie Stick Monopod is a extendable and foldable device for capturing the perfect selfie or group photo. Compatible with smartphones and cameras.",
    "accent": "#fbbf24",
    "image": "https://cdn.dummyjson.com/product-images/mobile-accessories/selfie-stick-monopod/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/mobile-accessories/selfie-stick-monopod/1.webp"
    ]
  },
  {
    "id": "dj-112",
    "name": "TV Studio Camera Pedestal",
    "brand": "ProVision",
    "category": "Mobile Accessories",
    "short": "TV Studio Camera…",
    "price": 500,
    "blurb": "The TV Studio Camera Pedestal is a professional-grade camera support system for smooth and precise camera movements in a studio setting. Ideal for broadcast and production.",
    "accent": "#f43f5e",
    "image": "https://cdn.dummyjson.com/product-images/mobile-accessories/tv-studio-camera-pedestal/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/mobile-accessories/tv-studio-camera-pedestal/1.webp"
    ]
  },
  {
    "id": "dj-113",
    "name": "Generic Motorcycle",
    "brand": "Generic Motors",
    "category": "Motorcycle",
    "short": "Generic Motorcycle",
    "price": 4000,
    "blurb": "The Generic Motorcycle is a versatile and reliable bike suitable for various riding preferences. With a balanced design, it provides a comfortable and efficient riding experience.",
    "accent": "#f59e0b",
    "image": "https://cdn.dummyjson.com/product-images/motorcycle/generic-motorcycle/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/motorcycle/generic-motorcycle/1.webp",
      "https://cdn.dummyjson.com/product-images/motorcycle/generic-motorcycle/2.webp",
      "https://cdn.dummyjson.com/product-images/motorcycle/generic-motorcycle/3.webp"
    ]
  },
  {
    "id": "dj-114",
    "name": "Kawasaki Z800",
    "brand": "Kawasaki",
    "category": "Motorcycle",
    "short": "Kawasaki Z800",
    "price": 9000,
    "blurb": "The Kawasaki Z800 is a powerful and agile sportbike known for its striking design and performance. It's equipped with advanced features, making it a favorite among motorcycle enthusiasts.",
    "accent": "#fb7185",
    "image": "https://cdn.dummyjson.com/product-images/motorcycle/kawasaki-z800/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/motorcycle/kawasaki-z800/1.webp",
      "https://cdn.dummyjson.com/product-images/motorcycle/kawasaki-z800/2.webp",
      "https://cdn.dummyjson.com/product-images/motorcycle/kawasaki-z800/3.webp"
    ]
  },
  {
    "id": "dj-115",
    "name": "MotoGP CI.H1",
    "brand": "MotoGP",
    "category": "Motorcycle",
    "short": "MotoGP CI.H1",
    "price": 15000,
    "blurb": "The MotoGP CI.H1 is a high-performance motorcycle inspired by MotoGP racing technology. It offers cutting-edge features and precision engineering for an exhilarating riding experience.",
    "accent": "#c084fc",
    "image": "https://cdn.dummyjson.com/product-images/motorcycle/motogp-ci.h1/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/motorcycle/motogp-ci.h1/1.webp",
      "https://cdn.dummyjson.com/product-images/motorcycle/motogp-ci.h1/2.webp",
      "https://cdn.dummyjson.com/product-images/motorcycle/motogp-ci.h1/3.webp"
    ]
  },
  {
    "id": "dj-116",
    "name": "Scooter Motorcycle",
    "brand": "ScootMaster",
    "category": "Motorcycle",
    "short": "Scooter Motorcycle",
    "price": 3000,
    "blurb": "The Scooter Motorcycle is a practical and fuel-efficient bike ideal for urban commuting. It features a step-through design and user-friendly controls for easy maneuverability.",
    "accent": "#34d399",
    "image": "https://cdn.dummyjson.com/product-images/motorcycle/scooter-motorcycle/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/motorcycle/scooter-motorcycle/1.webp",
      "https://cdn.dummyjson.com/product-images/motorcycle/scooter-motorcycle/2.webp",
      "https://cdn.dummyjson.com/product-images/motorcycle/scooter-motorcycle/3.webp"
    ]
  },
  {
    "id": "dj-117",
    "name": "Sportbike Motorcycle",
    "brand": "SpeedMaster",
    "category": "Motorcycle",
    "short": "Sportbike Motorcycle",
    "price": 7500,
    "blurb": "The Sportbike Motorcycle is designed for speed and agility, with a sleek and aerodynamic profile. It's suitable for riders looking for a dynamic and thrilling riding experience.",
    "accent": "#60a5fa",
    "image": "https://cdn.dummyjson.com/product-images/motorcycle/sportbike-motorcycle/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/motorcycle/sportbike-motorcycle/1.webp",
      "https://cdn.dummyjson.com/product-images/motorcycle/sportbike-motorcycle/2.webp",
      "https://cdn.dummyjson.com/product-images/motorcycle/sportbike-motorcycle/3.webp"
    ]
  },
  {
    "id": "dj-118",
    "name": "Attitude Super Leaves Hand Soap",
    "brand": "Attitude",
    "category": "Skin Care",
    "short": "Attitude Super…",
    "price": 9,
    "blurb": "Attitude Super Leaves Hand Soap is a natural and nourishing hand soap enriched with the goodness of super leaves. It cleanses and moisturizes your hands, leaving them feeling fresh and soft.",
    "accent": "#e879f9",
    "image": "https://cdn.dummyjson.com/product-images/skin-care/attitude-super-leaves-hand-soap/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/skin-care/attitude-super-leaves-hand-soap/1.webp",
      "https://cdn.dummyjson.com/product-images/skin-care/attitude-super-leaves-hand-soap/2.webp",
      "https://cdn.dummyjson.com/product-images/skin-care/attitude-super-leaves-hand-soap/3.webp"
    ]
  },
  {
    "id": "dj-119",
    "name": "Olay Ultra Moisture Shea Butter Body Wash",
    "brand": "Olay",
    "category": "Skin Care",
    "short": "Olay Ultra Moisture…",
    "price": 13,
    "blurb": "Olay Ultra Moisture Shea Butter Body Wash is a luxurious body wash that hydrates and nourishes your skin with the moisturizing power of shea butter. Enjoy a rich lather and silky-smooth skin.",
    "accent": "#2dd4bf",
    "image": "https://cdn.dummyjson.com/product-images/skin-care/olay-ultra-moisture-shea-butter-body-wash/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/skin-care/olay-ultra-moisture-shea-butter-body-wash/1.webp",
      "https://cdn.dummyjson.com/product-images/skin-care/olay-ultra-moisture-shea-butter-body-wash/2.webp",
      "https://cdn.dummyjson.com/product-images/skin-care/olay-ultra-moisture-shea-butter-body-wash/3.webp"
    ]
  },
  {
    "id": "dj-120",
    "name": "Vaseline Men Body and Face Lotion",
    "brand": "Vaseline",
    "category": "Skin Care",
    "short": "Vaseline Men Body…",
    "price": 10,
    "blurb": "Vaseline Men Body and Face Lotion is a specially formulated lotion designed to provide long-lasting moisture to men's skin. It absorbs quickly and helps keep the skin hydrated and healthy.",
    "accent": "#f97316",
    "image": "https://cdn.dummyjson.com/product-images/skin-care/vaseline-men-body-and-face-lotion/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/skin-care/vaseline-men-body-and-face-lotion/1.webp",
      "https://cdn.dummyjson.com/product-images/skin-care/vaseline-men-body-and-face-lotion/2.webp",
      "https://cdn.dummyjson.com/product-images/skin-care/vaseline-men-body-and-face-lotion/3.webp"
    ]
  },
  {
    "id": "dj-121",
    "name": "iPhone 5s",
    "brand": "Apple",
    "category": "Smartphones",
    "short": "iPhone 5s",
    "price": 200,
    "blurb": "The iPhone 5s is a classic smartphone known for its compact design and advanced features during its release. While it's an older model, it still provides a reliable user experience.",
    "accent": "#38bdf8",
    "image": "https://cdn.dummyjson.com/product-images/smartphones/iphone-5s/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/smartphones/iphone-5s/1.webp",
      "https://cdn.dummyjson.com/product-images/smartphones/iphone-5s/2.webp",
      "https://cdn.dummyjson.com/product-images/smartphones/iphone-5s/3.webp"
    ]
  },
  {
    "id": "dj-122",
    "name": "iPhone 6",
    "brand": "Apple",
    "category": "Smartphones",
    "short": "iPhone 6",
    "price": 300,
    "blurb": "The iPhone 6 is a stylish and capable smartphone with a larger display and improved performance. It introduced new features and design elements, making it a popular choice in its time.",
    "accent": "#a3a3a3",
    "image": "https://cdn.dummyjson.com/product-images/smartphones/iphone-6/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/smartphones/iphone-6/1.webp",
      "https://cdn.dummyjson.com/product-images/smartphones/iphone-6/2.webp",
      "https://cdn.dummyjson.com/product-images/smartphones/iphone-6/3.webp"
    ]
  },
  {
    "id": "dj-123",
    "name": "iPhone 13 Pro",
    "brand": "Apple",
    "category": "Smartphones",
    "short": "iPhone 13 Pro",
    "price": 1100,
    "blurb": "The iPhone 13 Pro is a cutting-edge smartphone with a powerful camera system, high-performance chip, and stunning display. It offers advanced features for users who demand top-notch technology.",
    "accent": "#fbbf24",
    "image": "https://cdn.dummyjson.com/product-images/smartphones/iphone-13-pro/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/smartphones/iphone-13-pro/1.webp",
      "https://cdn.dummyjson.com/product-images/smartphones/iphone-13-pro/2.webp",
      "https://cdn.dummyjson.com/product-images/smartphones/iphone-13-pro/3.webp"
    ]
  },
  {
    "id": "dj-124",
    "name": "iPhone X",
    "brand": "Apple",
    "category": "Smartphones",
    "short": "iPhone X",
    "price": 900,
    "blurb": "The iPhone X is a flagship smartphone featuring a bezel-less OLED display, facial recognition technology (Face ID), and impressive performance. It represents a milestone in iPhone design and innovation.",
    "accent": "#f43f5e",
    "image": "https://cdn.dummyjson.com/product-images/smartphones/iphone-x/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/smartphones/iphone-x/1.webp",
      "https://cdn.dummyjson.com/product-images/smartphones/iphone-x/2.webp",
      "https://cdn.dummyjson.com/product-images/smartphones/iphone-x/3.webp"
    ]
  },
  {
    "id": "dj-125",
    "name": "Oppo A57",
    "brand": "Oppo",
    "category": "Smartphones",
    "short": "Oppo A57",
    "price": 250,
    "blurb": "The Oppo A57 is a mid-range smartphone known for its sleek design and capable features. It offers a balance of performance and affordability, making it a popular choice.",
    "accent": "#f59e0b",
    "image": "https://cdn.dummyjson.com/product-images/smartphones/oppo-a57/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/smartphones/oppo-a57/1.webp",
      "https://cdn.dummyjson.com/product-images/smartphones/oppo-a57/2.webp",
      "https://cdn.dummyjson.com/product-images/smartphones/oppo-a57/3.webp"
    ]
  },
  {
    "id": "dj-126",
    "name": "Oppo F19 Pro Plus",
    "brand": "Oppo",
    "category": "Smartphones",
    "short": "Oppo F19 Pro Plus",
    "price": 400,
    "blurb": "The Oppo F19 Pro Plus is a feature-rich smartphone with a focus on camera capabilities. It boasts advanced photography features and a powerful performance for a premium user experience.",
    "accent": "#fb7185",
    "image": "https://cdn.dummyjson.com/product-images/smartphones/oppo-f19-pro-plus/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/smartphones/oppo-f19-pro-plus/1.webp",
      "https://cdn.dummyjson.com/product-images/smartphones/oppo-f19-pro-plus/2.webp",
      "https://cdn.dummyjson.com/product-images/smartphones/oppo-f19-pro-plus/3.webp"
    ]
  },
  {
    "id": "dj-127",
    "name": "Oppo K1",
    "brand": "Oppo",
    "category": "Smartphones",
    "short": "Oppo K1",
    "price": 300,
    "blurb": "The Oppo K1 series offers a range of smartphones with various features and specifications. Known for their stylish design and reliable performance, the Oppo K1 series caters to diverse user preferences.",
    "accent": "#c084fc",
    "image": "https://cdn.dummyjson.com/product-images/smartphones/oppo-k1/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/smartphones/oppo-k1/1.webp",
      "https://cdn.dummyjson.com/product-images/smartphones/oppo-k1/2.webp",
      "https://cdn.dummyjson.com/product-images/smartphones/oppo-k1/3.webp"
    ]
  },
  {
    "id": "dj-128",
    "name": "Realme C35",
    "brand": "Realme",
    "category": "Smartphones",
    "short": "Realme C35",
    "price": 150,
    "blurb": "The Realme C35 is a budget-friendly smartphone with a focus on providing essential features for everyday use. It offers a reliable performance and user-friendly experience.",
    "accent": "#34d399",
    "image": "https://cdn.dummyjson.com/product-images/smartphones/realme-c35/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/smartphones/realme-c35/1.webp",
      "https://cdn.dummyjson.com/product-images/smartphones/realme-c35/2.webp",
      "https://cdn.dummyjson.com/product-images/smartphones/realme-c35/3.webp"
    ]
  },
  {
    "id": "dj-129",
    "name": "Realme X",
    "brand": "Realme",
    "category": "Smartphones",
    "short": "Realme X",
    "price": 300,
    "blurb": "The Realme X is a mid-range smartphone known for its sleek design and impressive display. It offers a good balance of performance and camera capabilities for users seeking a quality device.",
    "accent": "#60a5fa",
    "image": "https://cdn.dummyjson.com/product-images/smartphones/realme-x/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/smartphones/realme-x/1.webp",
      "https://cdn.dummyjson.com/product-images/smartphones/realme-x/2.webp",
      "https://cdn.dummyjson.com/product-images/smartphones/realme-x/3.webp"
    ]
  },
  {
    "id": "dj-130",
    "name": "Realme XT",
    "brand": "Realme",
    "category": "Smartphones",
    "short": "Realme XT",
    "price": 350,
    "blurb": "The Realme XT is a feature-rich smartphone with a focus on camera technology. It comes equipped with advanced camera sensors, delivering high-quality photos and videos for photography enthusiasts.",
    "accent": "#e879f9",
    "image": "https://cdn.dummyjson.com/product-images/smartphones/realme-xt/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/smartphones/realme-xt/1.webp",
      "https://cdn.dummyjson.com/product-images/smartphones/realme-xt/2.webp",
      "https://cdn.dummyjson.com/product-images/smartphones/realme-xt/3.webp"
    ]
  },
  {
    "id": "dj-131",
    "name": "Samsung Galaxy S7",
    "brand": "Samsung",
    "category": "Smartphones",
    "short": "Samsung Galaxy S7",
    "price": 300,
    "blurb": "The Samsung Galaxy S7 is a flagship smartphone known for its sleek design and advanced features. It features a high-resolution display, powerful camera, and robust performance.",
    "accent": "#2dd4bf",
    "image": "https://cdn.dummyjson.com/product-images/smartphones/samsung-galaxy-s7/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/smartphones/samsung-galaxy-s7/1.webp",
      "https://cdn.dummyjson.com/product-images/smartphones/samsung-galaxy-s7/2.webp",
      "https://cdn.dummyjson.com/product-images/smartphones/samsung-galaxy-s7/3.webp"
    ]
  },
  {
    "id": "dj-132",
    "name": "Samsung Galaxy S8",
    "brand": "Samsung",
    "category": "Smartphones",
    "short": "Samsung Galaxy S8",
    "price": 500,
    "blurb": "The Samsung Galaxy S8 is a premium smartphone with an Infinity Display, offering a stunning visual experience. It boasts advanced camera capabilities and cutting-edge technology.",
    "accent": "#f97316",
    "image": "https://cdn.dummyjson.com/product-images/smartphones/samsung-galaxy-s8/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/smartphones/samsung-galaxy-s8/1.webp",
      "https://cdn.dummyjson.com/product-images/smartphones/samsung-galaxy-s8/2.webp",
      "https://cdn.dummyjson.com/product-images/smartphones/samsung-galaxy-s8/3.webp"
    ]
  },
  {
    "id": "dj-133",
    "name": "Samsung Galaxy S10",
    "brand": "Samsung",
    "category": "Smartphones",
    "short": "Samsung Galaxy S10",
    "price": 700,
    "blurb": "The Samsung Galaxy S10 is a flagship device featuring a dynamic AMOLED display, versatile camera system, and powerful performance. It represents innovation and excellence in smartphone technology.",
    "accent": "#38bdf8",
    "image": "https://cdn.dummyjson.com/product-images/smartphones/samsung-galaxy-s10/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/smartphones/samsung-galaxy-s10/1.webp",
      "https://cdn.dummyjson.com/product-images/smartphones/samsung-galaxy-s10/2.webp",
      "https://cdn.dummyjson.com/product-images/smartphones/samsung-galaxy-s10/3.webp"
    ]
  },
  {
    "id": "dj-134",
    "name": "Vivo S1",
    "brand": "Vivo",
    "category": "Smartphones",
    "short": "Vivo S1",
    "price": 250,
    "blurb": "The Vivo S1 is a stylish and mid-range smartphone offering a blend of design and performance. It features a vibrant display, capable camera system, and reliable functionality.",
    "accent": "#a3a3a3",
    "image": "https://cdn.dummyjson.com/product-images/smartphones/vivo-s1/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/smartphones/vivo-s1/1.webp",
      "https://cdn.dummyjson.com/product-images/smartphones/vivo-s1/2.webp",
      "https://cdn.dummyjson.com/product-images/smartphones/vivo-s1/3.webp"
    ]
  },
  {
    "id": "dj-135",
    "name": "Vivo V9",
    "brand": "Vivo",
    "category": "Smartphones",
    "short": "Vivo V9",
    "price": 300,
    "blurb": "The Vivo V9 is a smartphone known for its sleek design and emphasis on capturing high-quality selfies. It features a notch display, dual-camera setup, and a modern design.",
    "accent": "#fbbf24",
    "image": "https://cdn.dummyjson.com/product-images/smartphones/vivo-v9/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/smartphones/vivo-v9/1.webp",
      "https://cdn.dummyjson.com/product-images/smartphones/vivo-v9/2.webp",
      "https://cdn.dummyjson.com/product-images/smartphones/vivo-v9/3.webp"
    ]
  },
  {
    "id": "dj-136",
    "name": "Vivo X21",
    "brand": "Vivo",
    "category": "Smartphones",
    "short": "Vivo X21",
    "price": 500,
    "blurb": "The Vivo X21 is a premium smartphone with a focus on cutting-edge technology. It features an in-display fingerprint sensor, a high-resolution display, and advanced camera capabilities.",
    "accent": "#f43f5e",
    "image": "https://cdn.dummyjson.com/product-images/smartphones/vivo-x21/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/smartphones/vivo-x21/1.webp",
      "https://cdn.dummyjson.com/product-images/smartphones/vivo-x21/2.webp",
      "https://cdn.dummyjson.com/product-images/smartphones/vivo-x21/3.webp"
    ]
  },
  {
    "id": "dj-137",
    "name": "American Football",
    "brand": "Sports Accessories",
    "category": "Sports Accessories",
    "short": "American Football",
    "price": 20,
    "blurb": "The American Football is a classic ball used in American football games. It is designed for throwing and catching, making it an essential piece of equipment for the sport.",
    "accent": "#f59e0b",
    "image": "https://cdn.dummyjson.com/product-images/sports-accessories/american-football/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/sports-accessories/american-football/1.webp"
    ]
  },
  {
    "id": "dj-138",
    "name": "Baseball Ball",
    "brand": "Sports Accessories",
    "category": "Sports Accessories",
    "short": "Baseball Ball",
    "price": 9,
    "blurb": "The Baseball Ball is a standard baseball used in baseball games. It features a durable leather cover and is designed for pitching, hitting, and fielding in the game of baseball.",
    "accent": "#fb7185",
    "image": "https://cdn.dummyjson.com/product-images/sports-accessories/baseball-ball/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/sports-accessories/baseball-ball/1.webp"
    ]
  },
  {
    "id": "dj-139",
    "name": "Baseball Glove",
    "brand": "Sports Accessories",
    "category": "Sports Accessories",
    "short": "Baseball Glove",
    "price": 25,
    "blurb": "The Baseball Glove is a protective glove worn by baseball players. It is designed to catch and field the baseball, providing players with comfort and control during the game.",
    "accent": "#c084fc",
    "image": "https://cdn.dummyjson.com/product-images/sports-accessories/baseball-glove/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/sports-accessories/baseball-glove/1.webp",
      "https://cdn.dummyjson.com/product-images/sports-accessories/baseball-glove/2.webp",
      "https://cdn.dummyjson.com/product-images/sports-accessories/baseball-glove/3.webp"
    ]
  },
  {
    "id": "dj-140",
    "name": "Basketball",
    "brand": "Sports Accessories",
    "category": "Sports Accessories",
    "short": "Basketball",
    "price": 15,
    "blurb": "The Basketball is a standard ball used in basketball games. It is designed for dribbling, shooting, and passing in the game of basketball, suitable for both indoor and outdoor play.",
    "accent": "#34d399",
    "image": "https://cdn.dummyjson.com/product-images/sports-accessories/basketball/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/sports-accessories/basketball/1.webp"
    ]
  },
  {
    "id": "dj-141",
    "name": "Basketball Rim",
    "brand": "Sports Accessories",
    "category": "Sports Accessories",
    "short": "Basketball Rim",
    "price": 40,
    "blurb": "The Basketball Rim is a sturdy hoop and net assembly mounted on a basketball backboard. It provides a target for shooting and scoring in the game of basketball.",
    "accent": "#60a5fa",
    "image": "https://cdn.dummyjson.com/product-images/sports-accessories/basketball-rim/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/sports-accessories/basketball-rim/1.webp"
    ]
  },
  {
    "id": "dj-142",
    "name": "Cricket Ball",
    "brand": "Sports Accessories",
    "category": "Sports Accessories",
    "short": "Cricket Ball",
    "price": 13,
    "blurb": "The Cricket Ball is a hard leather ball used in the sport of cricket. It is bowled and batted in the game, and its hardness and seam contribute to the dynamics of cricket play.",
    "accent": "#e879f9",
    "image": "https://cdn.dummyjson.com/product-images/sports-accessories/cricket-ball/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/sports-accessories/cricket-ball/1.webp"
    ]
  },
  {
    "id": "dj-143",
    "name": "Cricket Bat",
    "brand": "Sports Accessories",
    "category": "Sports Accessories",
    "short": "Cricket Bat",
    "price": 30,
    "blurb": "The Cricket Bat is an essential piece of cricket equipment used by batsmen to hit the cricket ball. It is made of wood and comes in various sizes and designs.",
    "accent": "#2dd4bf",
    "image": "https://cdn.dummyjson.com/product-images/sports-accessories/cricket-bat/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/sports-accessories/cricket-bat/1.webp"
    ]
  },
  {
    "id": "dj-144",
    "name": "Cricket Helmet",
    "brand": "Sports Accessories",
    "category": "Sports Accessories",
    "short": "Cricket Helmet",
    "price": 45,
    "blurb": "The Cricket Helmet is a protective headgear worn by cricket players, especially batsmen and wicketkeepers. It provides protection against fast bowling and bouncers.",
    "accent": "#f97316",
    "image": "https://cdn.dummyjson.com/product-images/sports-accessories/cricket-helmet/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/sports-accessories/cricket-helmet/1.webp",
      "https://cdn.dummyjson.com/product-images/sports-accessories/cricket-helmet/2.webp",
      "https://cdn.dummyjson.com/product-images/sports-accessories/cricket-helmet/3.webp"
    ]
  },
  {
    "id": "dj-145",
    "name": "Cricket Wicket",
    "brand": "Sports Accessories",
    "category": "Sports Accessories",
    "short": "Cricket Wicket",
    "price": 30,
    "blurb": "The Cricket Wicket is a set of three stumps and two bails, forming a wicket used in the sport of cricket. Batsmen aim to protect the wicket while scoring runs.",
    "accent": "#38bdf8",
    "image": "https://cdn.dummyjson.com/product-images/sports-accessories/cricket-wicket/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/sports-accessories/cricket-wicket/1.webp"
    ]
  },
  {
    "id": "dj-146",
    "name": "Feather Shuttlecock",
    "brand": "Sports Accessories",
    "category": "Sports Accessories",
    "short": "Feather Shuttlecock",
    "price": 6,
    "blurb": "The Feather Shuttlecock is used in the sport of badminton. It features natural feathers and is designed for high-speed play, providing stability and accuracy during matches.",
    "accent": "#a3a3a3",
    "image": "https://cdn.dummyjson.com/product-images/sports-accessories/feather-shuttlecock/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/sports-accessories/feather-shuttlecock/1.webp"
    ]
  },
  {
    "id": "dj-147",
    "name": "Football",
    "brand": "Sports Accessories",
    "category": "Sports Accessories",
    "short": "Football",
    "price": 18,
    "blurb": "The Football, also known as a soccer ball, is the standard ball used in the sport of football (soccer). It is designed for kicking and passing in the game.",
    "accent": "#fbbf24",
    "image": "https://cdn.dummyjson.com/product-images/sports-accessories/football/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/sports-accessories/football/1.webp"
    ]
  },
  {
    "id": "dj-148",
    "name": "Golf Ball",
    "brand": "Sports Accessories",
    "category": "Sports Accessories",
    "short": "Golf Ball",
    "price": 10,
    "blurb": "The Golf Ball is a small ball used in the sport of golf. It features dimples on its surface, providing aerodynamic lift and distance when struck by a golf club.",
    "accent": "#f43f5e",
    "image": "https://cdn.dummyjson.com/product-images/sports-accessories/golf-ball/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/sports-accessories/golf-ball/1.webp"
    ]
  },
  {
    "id": "dj-149",
    "name": "Iron Golf",
    "brand": "Sports Accessories",
    "category": "Sports Accessories",
    "short": "Iron Golf",
    "price": 50,
    "blurb": "The Iron Golf is a type of golf club designed for various golf shots. It features a solid metal head and is used for approach shots, chipping, and other golfing techniques.",
    "accent": "#f59e0b",
    "image": "https://cdn.dummyjson.com/product-images/sports-accessories/iron-golf/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/sports-accessories/iron-golf/1.webp"
    ]
  },
  {
    "id": "dj-150",
    "name": "Metal Baseball Bat",
    "brand": "Sports Accessories",
    "category": "Sports Accessories",
    "short": "Metal Baseball Bat",
    "price": 30,
    "blurb": "The Metal Baseball Bat is a durable and lightweight baseball bat made from metal alloys. It is commonly used in baseball games for hitting and batting practice.",
    "accent": "#fb7185",
    "image": "https://cdn.dummyjson.com/product-images/sports-accessories/metal-baseball-bat/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/sports-accessories/metal-baseball-bat/1.webp"
    ]
  },
  {
    "id": "dj-151",
    "name": "Tennis Ball",
    "brand": "Sports Accessories",
    "category": "Sports Accessories",
    "short": "Tennis Ball",
    "price": 7,
    "blurb": "The Tennis Ball is a standard ball used in the sport of tennis. It is designed for bouncing and hitting with tennis rackets during matches or practice sessions.",
    "accent": "#c084fc",
    "image": "https://cdn.dummyjson.com/product-images/sports-accessories/tennis-ball/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/sports-accessories/tennis-ball/1.webp"
    ]
  },
  {
    "id": "dj-152",
    "name": "Tennis Racket",
    "brand": "Sports Accessories",
    "category": "Sports Accessories",
    "short": "Tennis Racket",
    "price": 50,
    "blurb": "The Tennis Racket is an essential piece of equipment used in the sport of tennis. It features a frame with strings and a grip, allowing players to hit the tennis ball.",
    "accent": "#34d399",
    "image": "https://cdn.dummyjson.com/product-images/sports-accessories/tennis-racket/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/sports-accessories/tennis-racket/1.webp"
    ]
  },
  {
    "id": "dj-153",
    "name": "Volleyball",
    "brand": "Sports Accessories",
    "category": "Sports Accessories",
    "short": "Volleyball",
    "price": 12,
    "blurb": "The Volleyball is a standard ball used in the sport of volleyball. It is designed for passing, setting, and spiking over the net during volleyball matches.",
    "accent": "#60a5fa",
    "image": "https://cdn.dummyjson.com/product-images/sports-accessories/volleyball/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/sports-accessories/volleyball/1.webp"
    ]
  },
  {
    "id": "dj-154",
    "name": "Black Sun Glasses",
    "brand": "Fashion Shades",
    "category": "Sunglasses",
    "short": "Black Sun Glasses",
    "price": 30,
    "blurb": "The Black Sun Glasses are a classic and stylish choice, featuring a sleek black frame and tinted lenses. They provide both UV protection and a fashionable look.",
    "accent": "#e879f9",
    "image": "https://cdn.dummyjson.com/product-images/sunglasses/black-sun-glasses/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/sunglasses/black-sun-glasses/1.webp",
      "https://cdn.dummyjson.com/product-images/sunglasses/black-sun-glasses/2.webp",
      "https://cdn.dummyjson.com/product-images/sunglasses/black-sun-glasses/3.webp"
    ]
  },
  {
    "id": "dj-155",
    "name": "Classic Sun Glasses",
    "brand": "Fashion Shades",
    "category": "Sunglasses",
    "short": "Classic Sun Glasses",
    "price": 25,
    "blurb": "The Classic Sun Glasses offer a timeless design with a neutral frame and UV-protected lenses. These sunglasses are versatile and suitable for various occasions.",
    "accent": "#2dd4bf",
    "image": "https://cdn.dummyjson.com/product-images/sunglasses/classic-sun-glasses/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/sunglasses/classic-sun-glasses/1.webp",
      "https://cdn.dummyjson.com/product-images/sunglasses/classic-sun-glasses/2.webp",
      "https://cdn.dummyjson.com/product-images/sunglasses/classic-sun-glasses/3.webp"
    ]
  },
  {
    "id": "dj-156",
    "name": "Green and Black Glasses",
    "brand": "Fashion Shades",
    "category": "Sunglasses",
    "short": "Green and Black…",
    "price": 35,
    "blurb": "The Green and Black Glasses feature a bold combination of green and black colors, adding a touch of vibrancy to your eyewear collection. They are both stylish and eye-catching.",
    "accent": "#f97316",
    "image": "https://cdn.dummyjson.com/product-images/sunglasses/green-and-black-glasses/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/sunglasses/green-and-black-glasses/1.webp",
      "https://cdn.dummyjson.com/product-images/sunglasses/green-and-black-glasses/2.webp",
      "https://cdn.dummyjson.com/product-images/sunglasses/green-and-black-glasses/3.webp"
    ]
  },
  {
    "id": "dj-157",
    "name": "Party Glasses",
    "brand": "Fashion Fun",
    "category": "Sunglasses",
    "short": "Party Glasses",
    "price": 20,
    "blurb": "The Party Glasses are designed to add flair to your party outfit. With unique shapes or colorful frames, they're perfect for adding a playful touch to your look during celebrations.",
    "accent": "#38bdf8",
    "image": "https://cdn.dummyjson.com/product-images/sunglasses/party-glasses/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/sunglasses/party-glasses/1.webp",
      "https://cdn.dummyjson.com/product-images/sunglasses/party-glasses/2.webp",
      "https://cdn.dummyjson.com/product-images/sunglasses/party-glasses/3.webp"
    ]
  },
  {
    "id": "dj-158",
    "name": "Sunglasses",
    "brand": "Fashion Shades",
    "category": "Sunglasses",
    "short": "Sunglasses",
    "price": 23,
    "blurb": "The Sunglasses offer a classic and simple design with a focus on functionality. These sunglasses provide essential UV protection while maintaining a timeless look.",
    "accent": "#a3a3a3",
    "image": "https://cdn.dummyjson.com/product-images/sunglasses/sunglasses/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/sunglasses/sunglasses/1.webp",
      "https://cdn.dummyjson.com/product-images/sunglasses/sunglasses/2.webp",
      "https://cdn.dummyjson.com/product-images/sunglasses/sunglasses/3.webp"
    ]
  },
  {
    "id": "dj-159",
    "name": "iPad Mini 2021 Starlight",
    "brand": "Apple",
    "category": "Tablets",
    "short": "iPad Mini 2021…",
    "price": 500,
    "blurb": "The iPad Mini 2021 in Starlight is a compact and powerful tablet from Apple. Featuring a stunning Retina display, powerful A-series chip, and a sleek design, it offers a premium tablet experience.",
    "accent": "#fbbf24",
    "image": "https://cdn.dummyjson.com/product-images/tablets/ipad-mini-2021-starlight/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/tablets/ipad-mini-2021-starlight/1.webp",
      "https://cdn.dummyjson.com/product-images/tablets/ipad-mini-2021-starlight/2.webp",
      "https://cdn.dummyjson.com/product-images/tablets/ipad-mini-2021-starlight/3.webp"
    ]
  },
  {
    "id": "dj-160",
    "name": "Samsung Galaxy Tab S8 Plus Grey",
    "brand": "Samsung",
    "category": "Tablets",
    "short": "Samsung Galaxy Tab…",
    "price": 600,
    "blurb": "The Samsung Galaxy Tab S8 Plus in Grey is a high-performance Android tablet by Samsung. With a large AMOLED display, powerful processor, and S Pen support, it's ideal for productivity and entertainment.",
    "accent": "#f43f5e",
    "image": "https://cdn.dummyjson.com/product-images/tablets/samsung-galaxy-tab-s8-plus-grey/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/tablets/samsung-galaxy-tab-s8-plus-grey/1.webp",
      "https://cdn.dummyjson.com/product-images/tablets/samsung-galaxy-tab-s8-plus-grey/2.webp",
      "https://cdn.dummyjson.com/product-images/tablets/samsung-galaxy-tab-s8-plus-grey/3.webp"
    ]
  },
  {
    "id": "dj-161",
    "name": "Samsung Galaxy Tab White",
    "brand": "Samsung",
    "category": "Tablets",
    "short": "Samsung Galaxy Tab…",
    "price": 350,
    "blurb": "The Samsung Galaxy Tab in White is a sleek and versatile Android tablet. With a vibrant display, long-lasting battery, and a range of features, it offers a great user experience for various tasks.",
    "accent": "#f59e0b",
    "image": "https://cdn.dummyjson.com/product-images/tablets/samsung-galaxy-tab-white/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/tablets/samsung-galaxy-tab-white/1.webp",
      "https://cdn.dummyjson.com/product-images/tablets/samsung-galaxy-tab-white/2.webp",
      "https://cdn.dummyjson.com/product-images/tablets/samsung-galaxy-tab-white/3.webp"
    ]
  },
  {
    "id": "dj-162",
    "name": "Blue Frock",
    "brand": "Tops",
    "category": "Tops",
    "short": "Blue Frock",
    "price": 30,
    "blurb": "The Blue Frock is a charming and stylish dress for various occasions. With a vibrant blue color and a comfortable design, it adds a touch of elegance to your wardrobe.",
    "accent": "#fb7185",
    "image": "https://cdn.dummyjson.com/product-images/tops/blue-frock/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/tops/blue-frock/1.webp",
      "https://cdn.dummyjson.com/product-images/tops/blue-frock/2.webp",
      "https://cdn.dummyjson.com/product-images/tops/blue-frock/3.webp"
    ]
  },
  {
    "id": "dj-163",
    "name": "Girl Summer Dress",
    "brand": "Tops",
    "category": "Tops",
    "short": "Girl Summer Dress",
    "price": 20,
    "blurb": "The Girl Summer Dress is a cute and breezy dress designed for warm weather. With playful patterns and lightweight fabric, it's perfect for keeping cool and stylish during the summer.",
    "accent": "#c084fc",
    "image": "https://cdn.dummyjson.com/product-images/tops/girl-summer-dress/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/tops/girl-summer-dress/1.webp",
      "https://cdn.dummyjson.com/product-images/tops/girl-summer-dress/2.webp",
      "https://cdn.dummyjson.com/product-images/tops/girl-summer-dress/3.webp"
    ]
  },
  {
    "id": "dj-164",
    "name": "Gray Dress",
    "brand": "Tops",
    "category": "Tops",
    "short": "Gray Dress",
    "price": 35,
    "blurb": "The Gray Dress is a versatile and chic option for various occasions. With a neutral gray color, it can be dressed up or down, making it a wardrobe staple for any fashion-forward individual.",
    "accent": "#34d399",
    "image": "https://cdn.dummyjson.com/product-images/tops/gray-dress/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/tops/gray-dress/1.webp",
      "https://cdn.dummyjson.com/product-images/tops/gray-dress/2.webp",
      "https://cdn.dummyjson.com/product-images/tops/gray-dress/3.webp"
    ]
  },
  {
    "id": "dj-165",
    "name": "Short Frock",
    "brand": "Tops",
    "category": "Tops",
    "short": "Short Frock",
    "price": 25,
    "blurb": "The Short Frock is a playful and trendy dress with a shorter length. Ideal for casual outings or special occasions, it combines style and comfort for a fashionable look.",
    "accent": "#60a5fa",
    "image": "https://cdn.dummyjson.com/product-images/tops/short-frock/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/tops/short-frock/1.webp",
      "https://cdn.dummyjson.com/product-images/tops/short-frock/2.webp",
      "https://cdn.dummyjson.com/product-images/tops/short-frock/3.webp"
    ]
  },
  {
    "id": "dj-166",
    "name": "Tartan Dress",
    "brand": "Tops",
    "category": "Tops",
    "short": "Tartan Dress",
    "price": 40,
    "blurb": "The Tartan Dress features a classic tartan pattern, bringing a timeless and sophisticated touch to your wardrobe. Perfect for fall and winter, it adds a hint of traditional charm.",
    "accent": "#e879f9",
    "image": "https://cdn.dummyjson.com/product-images/tops/tartan-dress/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/tops/tartan-dress/1.webp",
      "https://cdn.dummyjson.com/product-images/tops/tartan-dress/2.webp",
      "https://cdn.dummyjson.com/product-images/tops/tartan-dress/3.webp"
    ]
  },
  {
    "id": "dj-167",
    "name": "300 Touring",
    "brand": "Chrysler",
    "category": "Vehicle",
    "short": "300 Touring",
    "price": 29000,
    "blurb": "The 300 Touring is a stylish and comfortable sedan, known for its luxurious features and smooth performance.",
    "accent": "#2dd4bf",
    "image": "https://cdn.dummyjson.com/product-images/vehicle/300-touring/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/vehicle/300-touring/1.webp",
      "https://cdn.dummyjson.com/product-images/vehicle/300-touring/2.webp",
      "https://cdn.dummyjson.com/product-images/vehicle/300-touring/3.webp"
    ]
  },
  {
    "id": "dj-168",
    "name": "Charger SXT RWD",
    "brand": "Dodge",
    "category": "Vehicle",
    "short": "Charger SXT RWD",
    "price": 33000,
    "blurb": "The Charger SXT RWD is a powerful and sporty rear-wheel-drive sedan, offering a blend of performance and practicality.",
    "accent": "#f97316",
    "image": "https://cdn.dummyjson.com/product-images/vehicle/charger-sxt-rwd/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/vehicle/charger-sxt-rwd/1.webp",
      "https://cdn.dummyjson.com/product-images/vehicle/charger-sxt-rwd/2.webp",
      "https://cdn.dummyjson.com/product-images/vehicle/charger-sxt-rwd/3.webp"
    ]
  },
  {
    "id": "dj-169",
    "name": "Dodge Hornet GT Plus",
    "brand": "Dodge",
    "category": "Vehicle",
    "short": "Dodge Hornet GT Plus",
    "price": 25000,
    "blurb": "The Dodge Hornet GT Plus is a compact and agile hatchback, perfect for urban driving with a touch of sportiness.",
    "accent": "#38bdf8",
    "image": "https://cdn.dummyjson.com/product-images/vehicle/dodge-hornet-gt-plus/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/vehicle/dodge-hornet-gt-plus/1.webp",
      "https://cdn.dummyjson.com/product-images/vehicle/dodge-hornet-gt-plus/2.webp",
      "https://cdn.dummyjson.com/product-images/vehicle/dodge-hornet-gt-plus/3.webp"
    ]
  },
  {
    "id": "dj-170",
    "name": "Durango SXT RWD",
    "brand": "Dodge",
    "category": "Vehicle",
    "short": "Durango SXT RWD",
    "price": 37000,
    "blurb": "The Durango SXT RWD is a spacious and versatile SUV, known for its strong performance and family-friendly features.",
    "accent": "#a3a3a3",
    "image": "https://cdn.dummyjson.com/product-images/vehicle/durango-sxt-rwd/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/vehicle/durango-sxt-rwd/1.webp",
      "https://cdn.dummyjson.com/product-images/vehicle/durango-sxt-rwd/2.webp",
      "https://cdn.dummyjson.com/product-images/vehicle/durango-sxt-rwd/3.webp"
    ]
  },
  {
    "id": "dj-171",
    "name": "Pacifica Touring",
    "brand": "Chrysler",
    "category": "Vehicle",
    "short": "Pacifica Touring",
    "price": 32000,
    "blurb": "The Pacifica Touring is a stylish and well-equipped minivan, offering comfort and convenience for family journeys.",
    "accent": "#fbbf24",
    "image": "https://cdn.dummyjson.com/product-images/vehicle/pacifica-touring/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/vehicle/pacifica-touring/1.webp",
      "https://cdn.dummyjson.com/product-images/vehicle/pacifica-touring/2.webp",
      "https://cdn.dummyjson.com/product-images/vehicle/pacifica-touring/3.webp"
    ]
  },
  {
    "id": "dj-172",
    "name": "Blue Women's Handbag",
    "brand": "Fashionista",
    "category": "Womens Bags",
    "short": "Blue Women's Handbag",
    "price": 50,
    "blurb": "The Blue Women's Handbag is a stylish and spacious accessory for everyday use. With a vibrant blue color and multiple compartments, it combines fashion and functionality.",
    "accent": "#f43f5e",
    "image": "https://cdn.dummyjson.com/product-images/womens-bags/blue-women's-handbag/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/womens-bags/blue-women's-handbag/1.webp",
      "https://cdn.dummyjson.com/product-images/womens-bags/blue-women's-handbag/2.webp",
      "https://cdn.dummyjson.com/product-images/womens-bags/blue-women's-handbag/3.webp"
    ]
  },
  {
    "id": "dj-173",
    "name": "Heshe Women's Leather Bag",
    "brand": "Heshe",
    "category": "Womens Bags",
    "short": "Heshe Women's…",
    "price": 130,
    "blurb": "The Heshe Women's Leather Bag is a luxurious and high-quality leather bag for the sophisticated woman. With a timeless design and durable craftsmanship, it's a versatile accessory.",
    "accent": "#f59e0b",
    "image": "https://cdn.dummyjson.com/product-images/womens-bags/heshe-women's-leather-bag/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/womens-bags/heshe-women's-leather-bag/1.webp",
      "https://cdn.dummyjson.com/product-images/womens-bags/heshe-women's-leather-bag/2.webp",
      "https://cdn.dummyjson.com/product-images/womens-bags/heshe-women's-leather-bag/3.webp"
    ]
  },
  {
    "id": "dj-174",
    "name": "Prada Women Bag",
    "brand": "Prada",
    "category": "Womens Bags",
    "short": "Prada Women Bag",
    "price": 600,
    "blurb": "The Prada Women Bag is an iconic designer bag that exudes elegance and luxury. Crafted with precision and featuring the Prada logo, it's a statement piece for fashion enthusiasts.",
    "accent": "#fb7185",
    "image": "https://cdn.dummyjson.com/product-images/womens-bags/prada-women-bag/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/womens-bags/prada-women-bag/1.webp",
      "https://cdn.dummyjson.com/product-images/womens-bags/prada-women-bag/2.webp",
      "https://cdn.dummyjson.com/product-images/womens-bags/prada-women-bag/3.webp"
    ]
  },
  {
    "id": "dj-175",
    "name": "White Faux Leather Backpack",
    "brand": "Urban Chic",
    "category": "Womens Bags",
    "short": "White Faux Leather…",
    "price": 40,
    "blurb": "The White Faux Leather Backpack is a trendy and practical backpack for the modern woman. With a sleek white design and ample storage space, it's perfect for both casual and on-the-go styles.",
    "accent": "#c084fc",
    "image": "https://cdn.dummyjson.com/product-images/womens-bags/white-faux-leather-backpack/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/womens-bags/white-faux-leather-backpack/1.webp",
      "https://cdn.dummyjson.com/product-images/womens-bags/white-faux-leather-backpack/2.webp",
      "https://cdn.dummyjson.com/product-images/womens-bags/white-faux-leather-backpack/3.webp"
    ]
  },
  {
    "id": "dj-176",
    "name": "Women Handbag Black",
    "brand": "Elegance Collection",
    "category": "Womens Bags",
    "short": "Women Handbag Black",
    "price": 60,
    "blurb": "The Women Handbag in Black is a classic and versatile accessory that complements various outfits. With a timeless black color and functional design, it's a must-have in every woman's wardrobe.",
    "accent": "#34d399",
    "image": "https://cdn.dummyjson.com/product-images/womens-bags/women-handbag-black/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/womens-bags/women-handbag-black/1.webp",
      "https://cdn.dummyjson.com/product-images/womens-bags/women-handbag-black/2.webp",
      "https://cdn.dummyjson.com/product-images/womens-bags/women-handbag-black/3.webp"
    ]
  },
  {
    "id": "dj-177",
    "name": "Black Women's Gown",
    "brand": "Womens Dresses",
    "category": "Womens Dresses",
    "short": "Black Women's Gown",
    "price": 130,
    "blurb": "The Black Women's Gown is an elegant and timeless evening gown. With a sleek black design, it's perfect for formal events and special occasions, exuding sophistication and style.",
    "accent": "#60a5fa",
    "image": "https://cdn.dummyjson.com/product-images/womens-dresses/black-women's-gown/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/womens-dresses/black-women's-gown/1.webp",
      "https://cdn.dummyjson.com/product-images/womens-dresses/black-women's-gown/2.webp",
      "https://cdn.dummyjson.com/product-images/womens-dresses/black-women's-gown/3.webp"
    ]
  },
  {
    "id": "dj-178",
    "name": "Corset Leather With Skirt",
    "brand": "Womens Dresses",
    "category": "Womens Dresses",
    "short": "Corset Leather With…",
    "price": 90,
    "blurb": "The Corset Leather With Skirt is a bold and edgy ensemble that combines a stylish corset with a matching skirt. Ideal for fashion-forward individuals, it makes a statement at any event.",
    "accent": "#e879f9",
    "image": "https://cdn.dummyjson.com/product-images/womens-dresses/corset-leather-with-skirt/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/womens-dresses/corset-leather-with-skirt/1.webp",
      "https://cdn.dummyjson.com/product-images/womens-dresses/corset-leather-with-skirt/2.webp",
      "https://cdn.dummyjson.com/product-images/womens-dresses/corset-leather-with-skirt/3.webp"
    ]
  },
  {
    "id": "dj-179",
    "name": "Corset With Black Skirt",
    "brand": "Womens Dresses",
    "category": "Womens Dresses",
    "short": "Corset With Black…",
    "price": 80,
    "blurb": "The Corset With Black Skirt is a chic and versatile outfit that pairs a fashionable corset with a classic black skirt. It offers a trendy and coordinated look for various occasions.",
    "accent": "#2dd4bf",
    "image": "https://cdn.dummyjson.com/product-images/womens-dresses/corset-with-black-skirt/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/womens-dresses/corset-with-black-skirt/1.webp",
      "https://cdn.dummyjson.com/product-images/womens-dresses/corset-with-black-skirt/2.webp",
      "https://cdn.dummyjson.com/product-images/womens-dresses/corset-with-black-skirt/3.webp"
    ]
  },
  {
    "id": "dj-180",
    "name": "Dress Pea",
    "brand": "Womens Dresses",
    "category": "Womens Dresses",
    "short": "Dress Pea",
    "price": 50,
    "blurb": "The Dress Pea is a stylish and comfortable dress with a pea pattern. Perfect for casual outings, it adds a playful and fun element to your wardrobe, making it a great choice for day-to-day wear.",
    "accent": "#f97316",
    "image": "https://cdn.dummyjson.com/product-images/womens-dresses/dress-pea/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/womens-dresses/dress-pea/1.webp",
      "https://cdn.dummyjson.com/product-images/womens-dresses/dress-pea/2.webp",
      "https://cdn.dummyjson.com/product-images/womens-dresses/dress-pea/3.webp"
    ]
  },
  {
    "id": "dj-181",
    "name": "Marni Red & Black Suit",
    "brand": "Womens Dresses",
    "category": "Womens Dresses",
    "short": "Marni Red & Black Suit",
    "price": 180,
    "blurb": "The Marni Red & Black Suit is a sophisticated and fashion-forward suit ensemble. With a combination of red and black tones, it showcases a modern design for a bold and confident look.",
    "accent": "#38bdf8",
    "image": "https://cdn.dummyjson.com/product-images/womens-dresses/marni-red-&-black-suit/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/womens-dresses/marni-red-&-black-suit/1.webp",
      "https://cdn.dummyjson.com/product-images/womens-dresses/marni-red-&-black-suit/2.webp",
      "https://cdn.dummyjson.com/product-images/womens-dresses/marni-red-&-black-suit/3.webp"
    ]
  },
  {
    "id": "dj-182",
    "name": "Green Crystal Earring",
    "brand": "Womens Jewellery",
    "category": "Womens Jewellery",
    "short": "Green Crystal Earring",
    "price": 30,
    "blurb": "The Green Crystal Earring is a dazzling accessory that features a vibrant green crystal. With a classic design, it adds a touch of elegance to your ensemble, perfect for formal or special occasions.",
    "accent": "#a3a3a3",
    "image": "https://cdn.dummyjson.com/product-images/womens-jewellery/green-crystal-earring/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/womens-jewellery/green-crystal-earring/1.webp",
      "https://cdn.dummyjson.com/product-images/womens-jewellery/green-crystal-earring/2.webp",
      "https://cdn.dummyjson.com/product-images/womens-jewellery/green-crystal-earring/3.webp"
    ]
  },
  {
    "id": "dj-183",
    "name": "Green Oval Earring",
    "brand": "Womens Jewellery",
    "category": "Womens Jewellery",
    "short": "Green Oval Earring",
    "price": 25,
    "blurb": "The Green Oval Earring is a stylish and versatile accessory with a unique oval shape. Whether for casual or dressy occasions, its green hue and contemporary design make it a standout piece.",
    "accent": "#fbbf24",
    "image": "https://cdn.dummyjson.com/product-images/womens-jewellery/green-oval-earring/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/womens-jewellery/green-oval-earring/1.webp",
      "https://cdn.dummyjson.com/product-images/womens-jewellery/green-oval-earring/2.webp",
      "https://cdn.dummyjson.com/product-images/womens-jewellery/green-oval-earring/3.webp"
    ]
  },
  {
    "id": "dj-184",
    "name": "Tropical Earring",
    "brand": "Womens Jewellery",
    "category": "Womens Jewellery",
    "short": "Tropical Earring",
    "price": 20,
    "blurb": "The Tropical Earring is a fun and playful accessory inspired by tropical elements. Featuring vibrant colors and a lively design, it's perfect for adding a touch of summer to your look.",
    "accent": "#f43f5e",
    "image": "https://cdn.dummyjson.com/product-images/womens-jewellery/tropical-earring/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/womens-jewellery/tropical-earring/1.webp",
      "https://cdn.dummyjson.com/product-images/womens-jewellery/tropical-earring/2.webp",
      "https://cdn.dummyjson.com/product-images/womens-jewellery/tropical-earring/3.webp"
    ]
  },
  {
    "id": "dj-185",
    "name": "Black & Brown Slipper",
    "brand": "Comfort Trends",
    "category": "Womens Shoes",
    "short": "Black & Brown Slipper",
    "price": 20,
    "blurb": "The Black & Brown Slipper is a comfortable and stylish choice for casual wear. Featuring a blend of black and brown colors, it adds a touch of sophistication to your relaxation.",
    "accent": "#f59e0b",
    "image": "https://cdn.dummyjson.com/product-images/womens-shoes/black-&-brown-slipper/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/womens-shoes/black-&-brown-slipper/1.webp",
      "https://cdn.dummyjson.com/product-images/womens-shoes/black-&-brown-slipper/2.webp",
      "https://cdn.dummyjson.com/product-images/womens-shoes/black-&-brown-slipper/3.webp"
    ]
  },
  {
    "id": "dj-186",
    "name": "Calvin Klein Heel Shoes",
    "brand": "Calvin Klein",
    "category": "Womens Shoes",
    "short": "Calvin Klein Heel…",
    "price": 80,
    "blurb": "Calvin Klein Heel Shoes are elegant and sophisticated, designed for formal occasions. With a classic design and high-quality materials, they complement your stylish ensemble.",
    "accent": "#fb7185",
    "image": "https://cdn.dummyjson.com/product-images/womens-shoes/calvin-klein-heel-shoes/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/womens-shoes/calvin-klein-heel-shoes/1.webp",
      "https://cdn.dummyjson.com/product-images/womens-shoes/calvin-klein-heel-shoes/2.webp",
      "https://cdn.dummyjson.com/product-images/womens-shoes/calvin-klein-heel-shoes/3.webp"
    ]
  },
  {
    "id": "dj-187",
    "name": "Golden Shoes Woman",
    "brand": "Fashion Diva",
    "category": "Womens Shoes",
    "short": "Golden Shoes Woman",
    "price": 50,
    "blurb": "The Golden Shoes for Women are a glamorous choice for special occasions. Featuring a golden hue and stylish design, they add a touch of luxury to your outfit.",
    "accent": "#c084fc",
    "image": "https://cdn.dummyjson.com/product-images/womens-shoes/golden-shoes-woman/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/womens-shoes/golden-shoes-woman/1.webp",
      "https://cdn.dummyjson.com/product-images/womens-shoes/golden-shoes-woman/2.webp",
      "https://cdn.dummyjson.com/product-images/womens-shoes/golden-shoes-woman/3.webp"
    ]
  },
  {
    "id": "dj-188",
    "name": "Pampi Shoes",
    "brand": "Pampi",
    "category": "Womens Shoes",
    "short": "Pampi Shoes",
    "price": 30,
    "blurb": "Pampi Shoes offer a blend of comfort and style for everyday use. With a versatile design, they are suitable for various casual occasions, providing a trendy and relaxed look.",
    "accent": "#34d399",
    "image": "https://cdn.dummyjson.com/product-images/womens-shoes/pampi-shoes/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/womens-shoes/pampi-shoes/1.webp",
      "https://cdn.dummyjson.com/product-images/womens-shoes/pampi-shoes/2.webp",
      "https://cdn.dummyjson.com/product-images/womens-shoes/pampi-shoes/3.webp"
    ]
  },
  {
    "id": "dj-189",
    "name": "Red Shoes",
    "brand": "Fashion Express",
    "category": "Womens Shoes",
    "short": "Red Shoes",
    "price": 35,
    "blurb": "The Red Shoes make a bold statement with their vibrant red color. Whether for a party or a casual outing, these shoes add a pop of color and style to your wardrobe.",
    "accent": "#60a5fa",
    "image": "https://cdn.dummyjson.com/product-images/womens-shoes/red-shoes/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/womens-shoes/red-shoes/1.webp",
      "https://cdn.dummyjson.com/product-images/womens-shoes/red-shoes/2.webp",
      "https://cdn.dummyjson.com/product-images/womens-shoes/red-shoes/3.webp"
    ]
  },
  {
    "id": "dj-190",
    "name": "IWC Ingenieur Automatic Steel",
    "brand": "IWC",
    "category": "Womens Watches",
    "short": "IWC Ingenieur…",
    "price": 5000,
    "blurb": "The IWC Ingenieur Automatic Steel watch is a durable and sophisticated timepiece. With a stainless steel case and automatic movement, it combines precision and style for watch enthusiasts.",
    "accent": "#e879f9",
    "image": "https://cdn.dummyjson.com/product-images/womens-watches/iwc-ingenieur-automatic-steel/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/womens-watches/iwc-ingenieur-automatic-steel/1.webp",
      "https://cdn.dummyjson.com/product-images/womens-watches/iwc-ingenieur-automatic-steel/2.webp",
      "https://cdn.dummyjson.com/product-images/womens-watches/iwc-ingenieur-automatic-steel/3.webp"
    ]
  },
  {
    "id": "dj-191",
    "name": "Rolex Cellini Moonphase",
    "brand": "Rolex",
    "category": "Womens Watches",
    "short": "Rolex Cellini…",
    "price": 16000,
    "blurb": "The Rolex Cellini Moonphase watch is a masterpiece of horology. Featuring a moon phase complication, it showcases the craftsmanship and elegance that Rolex is renowned for.",
    "accent": "#2dd4bf",
    "image": "https://cdn.dummyjson.com/product-images/womens-watches/rolex-cellini-moonphase/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/womens-watches/rolex-cellini-moonphase/1.webp",
      "https://cdn.dummyjson.com/product-images/womens-watches/rolex-cellini-moonphase/2.webp",
      "https://cdn.dummyjson.com/product-images/womens-watches/rolex-cellini-moonphase/3.webp"
    ]
  },
  {
    "id": "dj-192",
    "name": "Rolex Datejust Women",
    "brand": "Rolex",
    "category": "Womens Watches",
    "short": "Rolex Datejust Women",
    "price": 11000,
    "blurb": "The Rolex Datejust Women's watch is an iconic timepiece designed for women. With a timeless design and a date complication, it offers both elegance and functionality.",
    "accent": "#f97316",
    "image": "https://cdn.dummyjson.com/product-images/womens-watches/rolex-datejust-women/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/womens-watches/rolex-datejust-women/1.webp",
      "https://cdn.dummyjson.com/product-images/womens-watches/rolex-datejust-women/2.webp",
      "https://cdn.dummyjson.com/product-images/womens-watches/rolex-datejust-women/3.webp"
    ]
  },
  {
    "id": "dj-193",
    "name": "Watch Gold for Women",
    "brand": "Fashion Gold",
    "category": "Womens Watches",
    "short": "Watch Gold for Women",
    "price": 800,
    "blurb": "The Gold Women's Watch is a stunning accessory that combines luxury and style. Featuring a gold-plated case and a chic design, it adds a touch of glamour to any outfit.",
    "accent": "#38bdf8",
    "image": "https://cdn.dummyjson.com/product-images/womens-watches/watch-gold-for-women/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/womens-watches/watch-gold-for-women/1.webp",
      "https://cdn.dummyjson.com/product-images/womens-watches/watch-gold-for-women/2.webp",
      "https://cdn.dummyjson.com/product-images/womens-watches/watch-gold-for-women/3.webp"
    ]
  },
  {
    "id": "dj-194",
    "name": "Women's Wrist Watch",
    "brand": "Fashion Co.",
    "category": "Womens Watches",
    "short": "Women's Wrist Watch",
    "price": 130,
    "blurb": "The Women's Wrist Watch is a versatile and fashionable timepiece for everyday wear. With a comfortable strap and a simple yet elegant design, it complements various styles.",
    "accent": "#a3a3a3",
    "image": "https://cdn.dummyjson.com/product-images/womens-watches/women's-wrist-watch/thumbnail.webp",
    "images": [
      "https://cdn.dummyjson.com/product-images/womens-watches/women's-wrist-watch/1.webp",
      "https://cdn.dummyjson.com/product-images/womens-watches/women's-wrist-watch/2.webp",
      "https://cdn.dummyjson.com/product-images/womens-watches/women's-wrist-watch/3.webp"
    ]
  }
];

export const CATEGORIES = [
  "Beauty",
  "Fragrances",
  "Furniture",
  "Groceries",
  "Home Decoration",
  "Kitchen Accessories",
  "Laptops",
  "Mens Shirts",
  "Mens Shoes",
  "Mens Watches",
  "Mobile Accessories",
  "Motorcycle",
  "Skin Care",
  "Smartphones",
  "Sports Accessories",
  "Sunglasses",
  "Tablets",
  "Tops",
  "Vehicle",
  "Womens Bags",
  "Womens Dresses",
  "Womens Jewellery",
  "Womens Shoes",
  "Womens Watches"
] as const;
