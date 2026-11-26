export type Spec = { labelEn: string; labelAr: string; valueEn: string; valueAr: string }
export type Product = {
  id: string; category: string; icon: string; color: string; image: string; price: number; oldPrice?: number
  nameEn: string; nameAr: string; descEn: string; descAr: string
  rating: number; reviews: number; stock: number; badge?: string
  specs: Spec[]; extra?: Record<string, string>
}
export type Creator = {
  id: string; nameEn: string; nameAr: string; craftEn: string; craftAr: string
  cityEn: string; cityAr: string; bioEn: string; bioAr: string; icon: string; color: string
}
export const PRODUCTS: Product[] = [
  {
    "id": "f01",
    "category": "living",
    "icon": "Armchair",
    "color": "#B4552D",
    "image": "https://images.pexels.com/photos/4846087/pexels-photo-4846087.jpeg?cs=tinysrgb&dpr=1&w=500",
    "price": 3249.47,
    "nameEn": "Noura lounge sofa",
    "nameAr": "كنبة نورة",
    "descEn": "A three seat sofa in woven fabric with solid beech legs and deep cushions",
    "descAr": "كنبة ثلاثية بقماش منسوج وأرجل زان صلبة ووسائد عميقة",
    "rating": 4.8,
    "reviews": 96,
    "stock": 7,
    "specs": [
      {
        "labelEn": "Size",
        "labelAr": "المقاس",
        "valueEn": "210 x 92 x 88 cm",
        "valueAr": "210 × 92 × 88 سم"
      },
      {
        "labelEn": "Material",
        "labelAr": "الخامة",
        "valueEn": "Woven fabric, beech",
        "valueAr": "قماش منسوج، زان"
      },
      {
        "labelEn": "Seats",
        "labelAr": "المقاعد",
        "valueEn": "3 seats",
        "valueAr": "3 مقاعد"
      },
      {
        "labelEn": "Assembly",
        "labelAr": "التجميع",
        "valueEn": "Legs only",
        "valueAr": "الأرجل فقط"
      }
    ],
    "badge": "best"
  },
  {
    "id": "f02",
    "category": "living",
    "icon": "Chair",
    "color": "#7A6A53",
    "image": "https://images.pexels.com/photos/6078545/pexels-photo-6078545.jpeg?cs=tinysrgb&dpr=1&w=500",
    "price": 1299.13,
    "nameEn": "Rattan accent chair",
    "nameAr": "كرسي راتان",
    "descEn": "A hand woven rattan chair with a soft cotton cushion for reading corners",
    "descAr": "كرسي راتان منسوج يدويًا بوسادة قطنية لأركان القراءة",
    "rating": 4.6,
    "reviews": 74,
    "stock": 11,
    "specs": [
      {
        "labelEn": "Size",
        "labelAr": "المقاس",
        "valueEn": "72 x 78 x 84 cm",
        "valueAr": "72 × 78 × 84 سم"
      },
      {
        "labelEn": "Material",
        "labelAr": "الخامة",
        "valueEn": "Rattan, cotton",
        "valueAr": "راتان، قطن"
      },
      {
        "labelEn": "Weight limit",
        "labelAr": "أقصى وزن",
        "valueEn": "120 kg",
        "valueAr": "120 كجم"
      },
      {
        "labelEn": "Assembly",
        "labelAr": "التجميع",
        "valueEn": "None",
        "valueAr": "بدون تجميع"
      }
    ],
    "badge": "new"
  },
  {
    "id": "f03",
    "category": "bedroom",
    "icon": "Bed",
    "color": "#5C6650",
    "image": "https://images.pexels.com/photos/6903157/pexels-photo-6903157.jpeg?cs=tinysrgb&dpr=1&w=500",
    "price": 6899.29,
    "nameEn": "Sahara oak bed",
    "nameAr": "سرير صحارى خشب البلوط",
    "descEn": "A queen size oak bed frame with a padded headboard and under bed storage",
    "descAr": "سرير مقاس كوين بإطار بلوط وظهر مبطن وتخزين أسفل السرير",
    "rating": 4.9,
    "reviews": 58,
    "stock": 5,
    "specs": [
      {
        "labelEn": "Size",
        "labelAr": "المقاس",
        "valueEn": "160 x 200 cm",
        "valueAr": "160 × 200 سم"
      },
      {
        "labelEn": "Material",
        "labelAr": "الخامة",
        "valueEn": "Solid oak",
        "valueAr": "بلوط صلب"
      },
      {
        "labelEn": "Storage",
        "labelAr": "التخزين",
        "valueEn": "Two drawers",
        "valueAr": "درجان"
      },
      {
        "labelEn": "Assembly",
        "labelAr": "التجميع",
        "valueEn": "Included guide",
        "valueAr": "دليل مرفق"
      }
    ],
    "oldPrice": 7499.0,
    "badge": "sale"
  },
  {
    "id": "f04",
    "category": "dining",
    "icon": "Table",
    "color": "#8C5A2B",
    "image": "https://images.pexels.com/photos/7180275/pexels-photo-7180275.jpeg?cs=tinysrgb&dpr=1&w=500",
    "price": 4199.71,
    "nameEn": "Family oak table",
    "nameAr": "طاولة عائلة من البلوط",
    "descEn": "A six seat dining table in solid oak with a matte oil finish",
    "descAr": "طاولة طعام ستة مقاعد من البلوط الصلب بتشطيب زيتي مطفي",
    "rating": 4.7,
    "reviews": 83,
    "stock": 6,
    "specs": [
      {
        "labelEn": "Size",
        "labelAr": "المقاس",
        "valueEn": "180 x 90 x 75 cm",
        "valueAr": "180 × 90 × 75 سم"
      },
      {
        "labelEn": "Material",
        "labelAr": "الخامة",
        "valueEn": "Solid oak",
        "valueAr": "بلوط صلب"
      },
      {
        "labelEn": "Seats",
        "labelAr": "المقاعد",
        "valueEn": "6 seats",
        "valueAr": "6 مقاعد"
      },
      {
        "labelEn": "Finish",
        "labelAr": "التشطيب",
        "valueEn": "Matte oil",
        "valueAr": "زيت مطفي"
      }
    ]
  },
  {
    "id": "f05",
    "category": "office",
    "icon": "Lamp",
    "color": "#2F3E46",
    "image": "https://images.pexels.com/photos/373904/pexels-photo-373904.jpeg?cs=tinysrgb&dpr=1&w=500",
    "price": 549.37,
    "nameEn": "Studio desk lamp",
    "nameAr": "مصباح مكتب ستوديو",
    "descEn": "An adjustable desk lamp with warm light and three brightness levels",
    "descAr": "مصباح مكتب قابل للتعديل بإضاءة دافئة وثلاث درجات سطوع",
    "rating": 4.5,
    "reviews": 143,
    "stock": 24,
    "specs": [
      {
        "labelEn": "Light",
        "labelAr": "الإضاءة",
        "valueEn": "2700K warm",
        "valueAr": "2700 كلفن دافئة"
      },
      {
        "labelEn": "Levels",
        "labelAr": "الدرجات",
        "valueEn": "3 levels",
        "valueAr": "3 درجات"
      },
      {
        "labelEn": "Power",
        "labelAr": "الطاقة",
        "valueEn": "USB-C",
        "valueAr": "USB-C"
      },
      {
        "labelEn": "Arm",
        "labelAr": "الذراع",
        "valueEn": "Adjustable",
        "valueAr": "قابل للتعديل"
      }
    ]
  },
  {
    "id": "f06",
    "category": "office",
    "icon": "Books",
    "color": "#6B4F2A",
    "image": "https://images.pexels.com/photos/29236098/pexels-photo-29236098/free-photo-of-cozy-reading-corner-with-modern-lamp.jpeg?cs=tinysrgb&dpr=1&w=500",
    "price": 2199.19,
    "nameEn": "Atlas bookshelf",
    "nameAr": "رف أطلس للكتب",
    "descEn": "A five shelf bookcase in walnut veneer that fits books, plants, and boxes",
    "descAr": "رف كتب بخمسة أرفف بقشرة جوز يناسب الكتب والنباتات والصناديق",
    "rating": 4.6,
    "reviews": 67,
    "stock": 9,
    "specs": [
      {
        "labelEn": "Size",
        "labelAr": "المقاس",
        "valueEn": "90 x 32 x 180 cm",
        "valueAr": "90 × 32 × 180 سم"
      },
      {
        "labelEn": "Material",
        "labelAr": "الخامة",
        "valueEn": "Walnut veneer",
        "valueAr": "قشرة جوز"
      },
      {
        "labelEn": "Shelves",
        "labelAr": "الأرفف",
        "valueEn": "5 shelves",
        "valueAr": "5 أرفف"
      },
      {
        "labelEn": "Assembly",
        "labelAr": "التجميع",
        "valueEn": "Tools included",
        "valueAr": "أدوات مرفقة"
      }
    ]
  },
  {
    "id": "f07",
    "category": "living",
    "icon": "Table",
    "color": "#A67C52",
    "image": "https://images.pexels.com/photos/7018400/pexels-photo-7018400.jpeg?cs=tinysrgb&dpr=1&w=500",
    "price": 949.63,
    "nameEn": "Round coffee table",
    "nameAr": "طاولة قهوة دائرية",
    "descEn": "A round coffee table with a travertine top and a lower shelf for books",
    "descAr": "طاولة قهوة دائرية بسطح ترافرتين ورف سفلي للكتب",
    "rating": 4.4,
    "reviews": 112,
    "stock": 13,
    "specs": [
      {
        "labelEn": "Size",
        "labelAr": "المقاس",
        "valueEn": "80 cm diameter",
        "valueAr": "قطر 80 سم"
      },
      {
        "labelEn": "Material",
        "labelAr": "الخامة",
        "valueEn": "Travertine, oak",
        "valueAr": "ترافرتين، بلوط"
      },
      {
        "labelEn": "Shelf",
        "labelAr": "الرف",
        "valueEn": "Lower shelf",
        "valueAr": "رف سفلي"
      },
      {
        "labelEn": "Weight",
        "labelAr": "الوزن",
        "valueEn": "18 kg",
        "valueAr": "18 كجم"
      }
    ],
    "badge": "new"
  },
  {
    "id": "f08",
    "category": "bedroom",
    "icon": "Archive",
    "color": "#4A5D54",
    "image": "https://images.pexels.com/photos/6438756/pexels-photo-6438756.jpeg?cs=tinysrgb&dpr=1&w=500",
    "price": 1599.87,
    "nameEn": "Linen wardrobe",
    "nameAr": "دولاب لينن",
    "descEn": "A two door wardrobe with a hanging rail, shelf, and soft close doors",
    "descAr": "دولاب ببابين مع قضيب تعليق ورف وأبواب إغلاق ناعم",
    "rating": 4.5,
    "reviews": 49,
    "stock": 8,
    "specs": [
      {
        "labelEn": "Size",
        "labelAr": "المقاس",
        "valueEn": "120 x 55 x 200 cm",
        "valueAr": "120 × 55 × 200 سم"
      },
      {
        "labelEn": "Material",
        "labelAr": "الخامة",
        "valueEn": "MDF, linen fronts",
        "valueAr": "MDF، واجهات كتان"
      },
      {
        "labelEn": "Doors",
        "labelAr": "الأبواب",
        "valueEn": "2 soft close",
        "valueAr": "بابان بإغلاق ناعم"
      },
      {
        "labelEn": "Assembly",
        "labelAr": "التجميع",
        "valueEn": "Two people",
        "valueAr": "شخصان"
      }
    ]
  },
  {
    "id": "f09",
    "category": "dining",
    "icon": "Chair",
    "color": "#7C4A2D",
    "image": "https://images.pexels.com/photos/3773579/pexels-photo-3773579.png?cs=tinysrgb&dpr=1&w=500",
    "price": 749.41,
    "nameEn": "Cane dining chair",
    "nameAr": "كرسي طعام كان",
    "descEn": "A dining chair with a cane back and a solid ash frame, sold as one chair",
    "descAr": "كرسي طعام بظهر كان وإطار رماد صلب، يُباع بالقطعة",
    "rating": 4.7,
    "reviews": 91,
    "stock": 18,
    "specs": [
      {
        "labelEn": "Size",
        "labelAr": "المقاس",
        "valueEn": "46 x 55 x 82 cm",
        "valueAr": "46 × 55 × 82 سم"
      },
      {
        "labelEn": "Material",
        "labelAr": "الخامة",
        "valueEn": "Cane, ash",
        "valueAr": "كان، رماد"
      },
      {
        "labelEn": "Seat height",
        "labelAr": "ارتفاع المقعد",
        "valueEn": "46 cm",
        "valueAr": "46 سم"
      },
      {
        "labelEn": "Sold as",
        "labelAr": "يُباع",
        "valueEn": "Single chair",
        "valueAr": "كرسي واحد"
      }
    ],
    "badge": "best"
  },
  {
    "id": "f10",
    "category": "office",
    "icon": "Armchair",
    "color": "#3E4A3D",
    "image": "https://images.pexels.com/photos/5793947/pexels-photo-5793947.jpeg?cs=tinysrgb&dpr=1&w=500",
    "price": 2899.11,
    "nameEn": "Focus work chair",
    "nameAr": "كرسي عمل فوكس",
    "descEn": "An ergonomic work chair with lumbar support and adjustable armrests",
    "descAr": "كرسي عمل مريح بدعم قطني ومساند أذرع قابلة للتعديل",
    "rating": 4.6,
    "reviews": 128,
    "stock": 12,
    "specs": [
      {
        "labelEn": "Size",
        "labelAr": "المقاس",
        "valueEn": "64 x 62 x 118 cm",
        "valueAr": "64 × 62 × 118 سم"
      },
      {
        "labelEn": "Material",
        "labelAr": "الخامة",
        "valueEn": "Mesh, aluminium",
        "valueAr": "شبك، ألمنيوم"
      },
      {
        "labelEn": "Adjustments",
        "labelAr": "التعديلات",
        "valueEn": "Height, tilt, arms",
        "valueAr": "الارتفاع، الميل، الأذرع"
      },
      {
        "labelEn": "Weight limit",
        "labelAr": "أقصى وزن",
        "valueEn": "130 kg",
        "valueAr": "130 كجم"
      }
    ]
  },
  {
    "id": "f11",
    "category": "outdoor",
    "icon": "Flower",
    "color": "#8A6D3B",
    "image": "https://images.pexels.com/photos/27204128/pexels-photo-27204128/free-photo-of-a-wooden-table-and-chairs-outside-a-building.jpeg?cs=tinysrgb&dpr=1&w=500",
    "price": 1899.53,
    "nameEn": "Garden bench set",
    "nameAr": "طقم مقعد حديقة",
    "descEn": "A two seat outdoor bench with a small table in weather treated acacia",
    "descAr": "مقعد حديقة لمقعدين مع طاولة صغيرة من أكاسيا معالجة للطقس",
    "rating": 4.3,
    "reviews": 44,
    "stock": 10,
    "specs": [
      {
        "labelEn": "Size",
        "labelAr": "المقاس",
        "valueEn": "120 x 60 x 88 cm",
        "valueAr": "120 × 60 × 88 سم"
      },
      {
        "labelEn": "Material",
        "labelAr": "الخامة",
        "valueEn": "Acacia wood",
        "valueAr": "خشب أكاسيا"
      },
      {
        "labelEn": "Weather",
        "labelAr": "الطقس",
        "valueEn": "Treated",
        "valueAr": "معالج"
      },
      {
        "labelEn": "Set",
        "labelAr": "الطقم",
        "valueEn": "Bench and table",
        "valueAr": "مقعد وطاولة"
      }
    ],
    "badge": "new"
  },
  {
    "id": "f12",
    "category": "bedroom",
    "icon": "Lamp",
    "color": "#C08A5A",
    "image": "https://images.pexels.com/photos/32684360/pexels-photo-32684360/free-photo-of-cozy-minimalist-room-with-floor-lamp-lighting.jpeg?cs=tinysrgb&dpr=1&w=500",
    "price": 399.29,
    "nameEn": "Paper floor lamp",
    "nameAr": "مصباح أرضي ورقي",
    "descEn": "A tall floor lamp with a paper shade that gives a soft evening glow",
    "descAr": "مصباح أرضي طويل بغطاء ورقي يمنح توهجًا مسائيًا ناعمًا",
    "rating": 4.4,
    "reviews": 87,
    "stock": 21,
    "specs": [
      {
        "labelEn": "Height",
        "labelAr": "الارتفاع",
        "valueEn": "150 cm",
        "valueAr": "150 سم"
      },
      {
        "labelEn": "Shade",
        "labelAr": "الغطاء",
        "valueEn": "Rice paper",
        "valueAr": "ورق أرز"
      },
      {
        "labelEn": "Bulb",
        "labelAr": "اللمبة",
        "valueEn": "E27, included",
        "valueAr": "E27 مرفقة"
      },
      {
        "labelEn": "Switch",
        "labelAr": "المفتاح",
        "valueEn": "Foot switch",
        "valueAr": "مفتاح قدم"
      }
    ]
  }
]
export const CATEGORIES = [
  {
    "id": "all",
    "en": "All",
    "ar": "الكل"
  },
  {
    "id": "living",
    "en": "Living room",
    "ar": "غرفة المعيشة"
  },
  {
    "id": "bedroom",
    "en": "Bedroom",
    "ar": "غرفة النوم"
  },
  {
    "id": "dining",
    "en": "Dining",
    "ar": "الطعام"
  },
  {
    "id": "office",
    "en": "Office",
    "ar": "المكتب"
  },
  {
    "id": "outdoor",
    "en": "Outdoor",
    "ar": "خارجي"
  }
]
export const CREATORS: Creator[] = []
export const BRANDS: string[] = []
