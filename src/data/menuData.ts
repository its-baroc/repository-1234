export type Language = 'en' | 'am';

export interface MenuTag {
  en: string;
  am: string;
}

export interface MenuItem {
  id: string;
  name: string;
  nameAm: string;
  price: string;
  tags?: MenuTag[];
}

export interface MenuCategory {
  id: string;
  title: string;
  titleAm: string;
  items: MenuItem[];
}

export interface HotelInfo {
  name: string;
  nameAm: string;
  tagline: string;
  taglineAm: string;
  currencyNote: string;
  currencyNoteAm: string;
  allergyNote: string;
  allergyNoteAm: string;
  wifiName: string;
  wifiNameAm: string;
  openingHours: string;
  openingHoursAm: string;
  email: string;
  phones: string[];
  socials: {
    label: string;
    value: string;
  }[];
}

const TAGS = {
  vegetarian: { en: 'Vegetarian', am: 'የአትክልት' },
  spicy: { en: 'Spicy', am: 'ቅመም ያለው' },
  special: { en: 'House Special', am: 'የቤቱ ልዩ' },
  fasting: { en: 'Fasting', am: 'የጾም' },
} satisfies Record<string, MenuTag>;

export const hotelInfo: HotelInfo = {
  name: 'Baroc Hotel',
  nameAm: 'ባሮክ ሆቴል',
  tagline: 'Place of Happiness · Welkite',
  taglineAm: 'የደስታ ስፍራ · ወልቂጤ',
  currencyNote: 'All prices in Ethiopian Birr (ETB)',
  currencyNoteAm: 'ዋጋዎች በኢትዮጵያ ብር ናቸው',
  allergyNote: 'Please inform your server of any allergies or dietary requests.',
  allergyNoteAm: 'እባክዎ ማንኛውንም የምግብ አለርጂ ወይም ልዩ ፍላጎት ለአስተናጋጅዎ ያሳውቁ።',
  wifiName: 'Baroc Hotel Guest Wi-Fi (Ask reception for password)',
  wifiNameAm: 'የባሮክ ሆቴል እንግዳ ዋይ-ፋይ (የይለፍ ቃል ከእንግዳ መቀበያ ይጠይቁ)',
  openingHours: 'Daily · 6:30 AM – 11:00 PM',
  openingHoursAm: 'በየቀኑ · ከጠዋቱ 12:30 – ከምሽቱ 5:00',
  email: 'barochotelw@gmail.com',
  phones: ['0914383809', '0917383835', '0917478389', '0939494999'],
  socials: [
    { label: 'Google', value: 'Baroc Hotel' },
    { label: 'TikTok', value: '@BarocHoteltiktok' },
    { label: 'Facebook', value: 'Barochotelwelkite' },
  ],
};

export const menuData: MenuCategory[] = [
  {
    id: 'breakfast',
    title: 'Breakfast & Classics',
    titleAm: 'ቁርስና ክላሲክ ምግቦች',
    items: [
      {
        id: 'scramble-egg',
        name: 'Scrambled Egg',
        nameAm: 'የተጠበሰ እንቁላል',
        price: '400',
      },
      {
        id: 'egg-with-meat',
        name: 'Egg With Meat',
        nameAm: 'እንቁላል በስጋ',
        price: '700',
      },
      {
        id: 'fetira-with-honey',
        name: 'Fetira With Honey',
        nameAm: 'ፈጢራ በማር',
        price: '300',
        tags: [TAGS.vegetarian],
      },
      {
        id: 'fetira-with-honey-egg',
        name: 'Fetira With Honey + Egg',
        nameAm: 'ፈጢራ በማርና እንቁላል',
        price: '500',
      },
      {
        id: 'speacial-fetira',
        name: 'Special Fetira',
        nameAm: 'ስፔሻል ፈጢራ',
        price: '700',
        tags: [TAGS.special],
      },
      {
        id: 'chechebsa-with-honey',
        name: 'Chechebsa With Honey',
        nameAm: 'ጨጨብሳ በማር',
        price: '300',
        tags: [TAGS.vegetarian, TAGS.spicy],
      },
      {
        id: 'chechebsa-with-butter',
        name: 'Chechebsa With Butter',
        nameAm: 'ጨጨብሳ በቅቤ',
        price: '400',
        tags: [TAGS.vegetarian, TAGS.spicy],
      },
      {
        id: 'speacial-chechebsa',
        name: 'Special Chechebsa',
        nameAm: 'ስፔሻል ጨጨብሳ',
        price: '600',
        tags: [TAGS.special, TAGS.spicy],
      },
      {
        id: 'normal-omlet',
        name: 'Normal Omelet',
        nameAm: 'ኖርማል ኦምሌት',
        price: '300',
      },
      {
        id: 'speacial-omlet',
        name: 'Special Omelet',
        nameAm: 'ስፔሻል ኦምሌት',
        price: '500',
        tags: [TAGS.special],
      },
      {
        id: 'cheese-omlet',
        name: 'Cheese Omelet',
        nameAm: 'ቺዝ ኦምሌት',
        price: '500',
        tags: [TAGS.vegetarian],
      },
      {
        id: 'tibs-firfir',
        name: 'Tibs Firfir',
        nameAm: 'ጥብስ ፍርፍር',
        price: '600',
        tags: [TAGS.spicy],
      },
      {
        id: 'special-tibs-firfir',
        name: 'Special Tibs Firfir',
        nameAm: 'ስፔሻል ጥብስ ፍርፍር',
        price: '800',
        tags: [TAGS.special, TAGS.spicy],
      },
      {
        id: 'pancake',
        name: 'Pancake',
        nameAm: 'ፓንኬክ',
        price: '300',
        tags: [TAGS.vegetarian],
      },
      {
        id: 'dulet',
        name: 'Dulet',
        nameAm: 'ዱለት',
        price: '600',
      },
      {
        id: 'firfir-with-butter',
        name: 'Firfir With Butter',
        nameAm: 'ፍርፍር በቅቤ',
        price: '400',
        tags: [TAGS.vegetarian, TAGS.spicy],
      },
      {
        id: 'spaghetti-with-meat',
        name: 'Spaghetti With Meat',
        nameAm: 'ስፓጌቲ በስጋ',
        price: '700',
      },
      {
        id: 'rice-with-meat',
        name: 'Rice With Meat',
        nameAm: 'ሩዝ በስጋ',
        price: '700',
      },
    ],
  },
  {
    id: 'vegetables',
    title: 'Vegetables & Salads',
    titleAm: 'አትክልትና ሰላጣ',
    items: [
      {
        id: 'special-salad',
        name: 'Special Salad',
        nameAm: 'ስፔሻል ሰላጣ',
        price: '450',
        tags: [TAGS.special],
      },
      {
        id: 'tomato-salad',
        name: 'Tomato Salad',
        nameAm: 'የቲማቲም ሰላጣ',
        price: '300',
        tags: [TAGS.vegetarian],
      },
      {
        id: 'tomato-slightly-cooked',
        name: 'Tomato Slightly Cooked',
        nameAm: 'ቲማቲም ለብለብ',
        price: '300',
        tags: [TAGS.vegetarian],
      },
      {
        id: 'rice-with-vegetable',
        name: 'Rice With Vegetables',
        nameAm: 'ሩዝ በአትክልት',
        price: '300',
        tags: [TAGS.vegetarian],
      },
      {
        id: 'rice-with-tomato-sauce-veg',
        name: 'Rice With Tomato Sauce',
        nameAm: 'ሩዝ በቲማቲም ስጎ',
        price: '300',
        tags: [TAGS.vegetarian],
      },
      {
        id: 'macaroni-with-vegetable',
        name: 'Macaroni With Vegetables',
        nameAm: 'ማካሮኒ በአትክልት',
        price: '300',
        tags: [TAGS.vegetarian],
      },
      {
        id: 'pasta-with-vegetable',
        name: 'Pasta With Vegetables',
        nameAm: 'ፓስታ በአትክልት',
        price: '300',
        tags: [TAGS.vegetarian],
      },
      {
        id: 'tuna-salad',
        name: 'Tuna Salad',
        nameAm: 'ቱና ሰላጣ',
        price: '500',
      },
      {
        id: 'spaghetti-with-tuna',
        name: 'Spaghetti With Tuna',
        nameAm: 'ስፓጌቲ በቱና',
        price: '500',
      },
      {
        id: 'rice-with-tuna',
        name: 'Rice With Tuna',
        nameAm: 'ሩዝ በቱና',
        price: '500',
      },
      {
        id: 'cooked-vegetable',
        name: 'Cooked Vegetables',
        nameAm: 'የተቀቀለ አትክልት',
        price: '300',
        tags: [TAGS.vegetarian],
      },
      {
        id: 'habesha-gomen-tibs',
        name: 'Habesha Gomen Tibs',
        nameAm: 'የሀበሻ ጎመን ጥብስ',
        price: '400',
        tags: [TAGS.vegetarian],
      },
    ],
  },
  {
    id: 'burgers',
    title: 'Burgers',
    titleAm: 'በርገር',
    items: [
      {
        id: 'baroc-special-burger',
        name: 'Baroc Special Burger',
        nameAm: 'ባሮክ ስፔሻል በርገር',
        price: '1000',
        tags: [TAGS.special],
      },
      {
        id: 'cheese-burger',
        name: 'Cheese Burger',
        nameAm: 'ቺዝ በርገር',
        price: '1000',
      },
      {
        id: 'beef-burger',
        name: 'Beef Burger',
        nameAm: 'ቢፍ በርገር (የስጋ)',
        price: '700',
      },
      {
        id: 'double-burger',
        name: 'Double Burger',
        nameAm: 'ደብል በርገር',
        price: '1200',
      },
    ],
  },
  {
    id: 'fish',
    title: 'Fish',
    titleAm: 'ዓሣ',
    items: [
      {
        id: 'fish-cutlet',
        name: 'Fish Cutlet',
        nameAm: 'ዓሣ ኮትሌት',
        price: '800',
      },
      {
        id: 'fish-goulash',
        name: 'Fish Goulash',
        nameAm: 'ዓሣ ጉላሽ',
        price: '800',
        tags: [TAGS.spicy],
      },
      {
        id: 'fish-dulet',
        name: 'Fish Dulet',
        nameAm: 'ዓሣ ዱለት',
        price: '600',
        tags: [TAGS.spicy],
      },
      {
        id: 'fish-tibs',
        name: 'Fish Tibs',
        nameAm: 'ዓሣ ጥብስ',
        price: '800',
      },
      {
        id: 'fish-shekla',
        name: 'Fish Shekla',
        nameAm: 'ዓሣ ሸክላ',
        price: '1000',
        tags: [TAGS.spicy],
      },
    ],
  },
  {
    id: 'juices',
    title: 'Fresh Juices',
    titleAm: 'ትኩስ ጁስ',
    items: [
      {
        id: 'papaya-juice',
        name: 'Papaya Juice',
        nameAm: 'ፓፓያ ጁስ',
        price: '200',
        tags: [TAGS.vegetarian],
      },
      {
        id: 'mango-juice',
        name: 'Mango Juice',
        nameAm: 'ማንጎ ጁስ',
        price: '200',
        tags: [TAGS.vegetarian],
      },
      {
        id: 'avocado-juice',
        name: 'Avocado Juice',
        nameAm: 'አቮካዶ ጁስ',
        price: '200',
        tags: [TAGS.vegetarian],
      },
      {
        id: 'mixed-juice',
        name: 'Mixed Juice',
        nameAm: 'ሚክስድ ጁስ (ድብልቅ)',
        price: '200',
        tags: [TAGS.vegetarian],
      },
      {
        id: 'habab-juice',
        name: 'Habab Juice (Watermelon Juice)',
        nameAm: 'ሀባብ ጁስ',
        price: '200',
        tags: [TAGS.vegetarian],
      },
      {
        id: 'special-juice',
        name: 'Special Juice',
        nameAm: 'ስፔሻል ጁስ',
        price: '300',
        tags: [TAGS.special, TAGS.vegetarian],
      },
    ],
  },
  {
    id: 'sandwiches',
    title: 'Sandwiches & Sides',
    titleAm: 'ሳንድዊችና ቺፕስ',
    items: [
      {
        id: 'baroc-special-sandwich',
        name: 'Baroc Special Sandwich',
        nameAm: 'ባሮክ ስፔሻል ሳንድዊች',
        price: '400',
        tags: [TAGS.special],
      },
      {
        id: 'egg-sandwich',
        name: 'Egg Sandwich',
        nameAm: 'የእንቁላል ሳንድዊች',
        price: '350',
        tags: [TAGS.vegetarian],
      },
      {
        id: 'vegetable-sandwich',
        name: 'Vegetable Sandwich',
        nameAm: 'የአትክልት ሳንድዊች',
        price: '250',
        tags: [TAGS.vegetarian],
      },
      {
        id: 'club-sandwich',
        name: 'Club Sandwich',
        nameAm: 'ክለብ ሳንድዊች',
        price: '400',
      },
      {
        id: 'chips',
        name: 'Chips',
        nameAm: 'ቺፕስ',
        price: '200',
        tags: [TAGS.vegetarian],
      },
    ],
  },
  {
    id: 'soups',
    title: 'Soups',
    titleAm: 'ሾርባ',
    items: [
      {
        id: 'vegetable-soup',
        name: 'Vegetable Soup',
        nameAm: 'የአትክልት ሾርባ',
        price: '100',
        tags: [TAGS.vegetarian],
      },
      {
        id: 'meat-soup',
        name: 'Meat Soup',
        nameAm: 'የስጋ ሾርባ',
        price: '200',
      },
    ],
  },
  {
    id: 'pizza',
    title: 'Pizza',
    titleAm: 'ፒዛ',
    items: [
      {
        id: 'baroc-special-pizza-big',
        name: 'Baroc Special Pizza (Big Size)',
        nameAm: 'ባሮክ ስፔሻል ፒዛ (ትልቅ)',
        price: '1000',
        tags: [TAGS.special],
      },
      {
        id: 'baroc-special-pizza-mini',
        name: 'Baroc Special Pizza (Mini Size)',
        nameAm: 'ባሮክ ስፔሻል ፒዛ (ትንሽ)',
        price: '700',
        tags: [TAGS.special],
      },
      {
        id: 'vegetable-pizza',
        name: 'Vegetable Pizza',
        nameAm: 'የአትክልት ፒዛ',
        price: '400',
        tags: [TAGS.vegetarian],
      },
      {
        id: 'tuna-pizza',
        name: 'Tuna Pizza',
        nameAm: 'ቱና ፒዛ',
        price: '800',
      },
      {
        id: 'meat-pizza',
        name: 'Meat Pizza',
        nameAm: 'የስጋ ፒዛ',
        price: '800',
      },
      {
        id: 'cheese-pizza',
        name: 'Cheese Pizza',
        nameAm: 'ቺዝ ፒዛ',
        price: '800',
        tags: [TAGS.vegetarian],
      },
    ],
  },
  {
    id: 'baroc-special-foods',
    title: 'Baroc Special Foods',
    titleAm: 'የባሮክ ልዩ ምግቦች',
    items: [
      {
        id: 'lamb-shekla-tibs',
        name: 'Lamb Shekla Tibs',
        nameAm: 'የበግ ሸክላ ጥብስ',
        price: '1000',
        tags: [TAGS.spicy],
      },
      {
        id: 'shekla-tibs',
        name: 'Shekla Tibs',
        nameAm: 'ሸክላ ጥብስ',
        price: '800',
        tags: [TAGS.spicy],
      },
      {
        id: 'lamb-tibs',
        name: 'Lamb Tibs',
        nameAm: 'የበግ ጥብስ',
        price: '800',
      },
      {
        id: 'tegabino-with-butter',
        name: 'Tegabino With Butter',
        nameAm: 'ተጋቢኖ በቅቤ',
        price: '300',
        tags: [TAGS.vegetarian, TAGS.spicy],
      },
      {
        id: 'bozena-shiro',
        name: 'Bozena Shiro',
        nameAm: 'ቦዘና ሽሮ',
        price: '350',
        tags: [TAGS.spicy],
      },
      {
        id: 'shiro-with-butter',
        name: 'Shiro With Butter',
        nameAm: 'ሽሮ በቅቤ',
        price: '350',
        tags: [TAGS.vegetarian, TAGS.spicy],
      },
      {
        id: 'quanta-firfir',
        name: 'Quanta Firfir',
        nameAm: 'ቋንጣ ፍርፍር',
        price: '800',
        tags: [TAGS.spicy],
      },
      {
        id: 'special-quanta-firfir',
        name: 'Special Quanta Firfir',
        nameAm: 'ስፔሻል ቋንጣ ፍርፍር',
        price: '1000',
        tags: [TAGS.special, TAGS.spicy],
      },
      {
        id: 'special-kitfo',
        name: 'Special Kitfo',
        nameAm: 'ስፔሻል ክትፎ',
        price: '1500',
        tags: [TAGS.special, TAGS.spicy],
      },
      {
        id: 'gomen-kitfo',
        name: 'Gomen Kitfo',
        nameAm: 'ጎመን ክትፎ',
        price: '700',
        tags: [TAGS.spicy],
      },
      {
        id: 'zimamujat',
        name: 'Zimamujat',
        nameAm: 'ዝማሙጃት',
        price: '800',
        tags: [TAGS.spicy],
      },
    ],
  },
  {
    id: 'fasting-dishes',
    title: 'Fasting Dishes',
    titleAm: 'የጾም ምግቦች',
    items: [
      {
        id: 'beyaynetu',
        name: 'Beyaynet (Fasting Combo)',
        nameAm: 'በያይነት (የጾም)',
        price: '300',
        tags: [TAGS.vegetarian, TAGS.fasting],
      },
      {
        id: 'tegabino',
        name: 'Tegabino',
        nameAm: 'ተጋቢኖ',
        price: '350',
        tags: [TAGS.vegetarian, TAGS.fasting, TAGS.spicy],
      },
      {
        id: 'fasting-buffet',
        name: 'Fasting Buffet',
        nameAm: 'የጾም ቡፌ',
        price: '400',
        tags: [TAGS.vegetarian, TAGS.fasting],
      },
      {
        id: 'shiro-feses',
        name: 'Shiro Feses',
        nameAm: 'ሽሮ ፈሰስ',
        price: '300',
        tags: [TAGS.vegetarian, TAGS.fasting],
      },
      {
        id: 'suf-fitfit',
        name: 'Suf Fitfit',
        nameAm: 'ሱፍ ፍትፍት',
        price: '300',
        tags: [TAGS.vegetarian, TAGS.fasting],
      },
      {
        id: 'spaghetti-with-tomato-sauce',
        name: 'Spaghetti With Tomato Sauce',
        nameAm: 'ስፓጌቲ በቲማቲም ስጎ',
        price: '300',
        tags: [TAGS.vegetarian, TAGS.fasting],
      },
      {
        id: 'rice-with-tomato-sauce-fasting',
        name: 'Rice With Tomato Sauce',
        nameAm: 'ሩዝ በቲማቲም ስጎ',
        price: '300',
        tags: [TAGS.vegetarian, TAGS.fasting],
      },
      {
        id: 'macaroni-with-tomato-sauce',
        name: 'Macaroni With Tomato Sauce',
        nameAm: 'ማካሮኒ በቲማቲም ስጎ',
        price: '300',
        tags: [TAGS.vegetarian, TAGS.fasting],
      },
      {
        id: 'fasting-firfir',
        name: 'Fasting Firfir',
        nameAm: 'የጾም ፍርፍር',
        price: '300',
        tags: [TAGS.vegetarian, TAGS.fasting, TAGS.spicy],
      },
      {
        id: 'fasting-gomen-kitfo',
        name: 'Fasting Gomen Kitfo',
        nameAm: 'የጾም ጎመን ክትፎ',
        price: '500',
        tags: [TAGS.vegetarian, TAGS.fasting, TAGS.spicy],
      },
    ],
  },
  {
    id: 'hot-beverages',
    title: 'Hot Beverages',
    titleAm: 'ትኩስ መጠጦች',
    items: [
      { id: 'tea', name: 'Tea', nameAm: 'ሻይ', price: '30' },
      { id: 'jebena-buna', name: 'Jebena Buna', nameAm: 'ጀበና ቡና', price: '50' },
      { id: 'baroc-coffee', name: 'Baroc Coffee', nameAm: 'ባሮክ ቡና (የማሽን)', price: '50' },
      { id: 'macchiato', name: 'Macchiato', nameAm: 'ማኪያቶ', price: '100' },
      { id: 'peanut-tea', name: 'Peanut Tea', nameAm: 'የለውዝ ሻይ', price: '100' },
      { id: 'spris', name: 'Spris', nameAm: 'ስፕሪስ', price: '70' },
      { id: 'milk', name: 'Milk', nameAm: 'ወተት', price: '90' },
      { id: 'kishir', name: 'Kishir', nameAm: 'ቅሽር', price: '70' },
      { id: 'orange-tea', name: 'Orange Tea', nameAm: 'የብርቱካን ሻይ', price: '70' },
      { id: 'pineapple-tea', name: 'Pineapple Tea', nameAm: 'የአናናስ ሻይ', price: '70' },
      { id: 'mango-tea', name: 'Mango Tea', nameAm: 'የማንጎ ሻይ', price: '70' },
      {
        id: 'special-tea',
        name: 'Special Tea',
        nameAm: 'ስፔሻል ሻይ',
        price: '100',
        tags: [TAGS.special],
      },
    ],
  },
  {
    id: 'soft-drinks',
    title: 'Soft Drinks & Water',
    titleAm: 'ለስላሳ መጠጥና ውሃ',
    items: [
      { id: 'soft-drink', name: 'Soft Drink', nameAm: 'ለስላሳ መጠጥ', price: '70' },
      { id: 'ambo-mineral-water', name: 'Ambo Mineral Water', nameAm: 'አምቦ ውሃ', price: '70' },
      { id: 'water-05l', name: '0.5 Liter Water', nameAm: 'ግማሽ ሊትር ውሃ', price: '40' },
      { id: 'water-1l', name: '1 Liter Water', nameAm: '1 ሊትር ውሃ', price: '50' },
    ],
  },
  {
    id: 'beer',
    title: 'Beer',
    titleAm: 'ቢራ',
    items: [
      { id: 'norma-beers', name: 'Normal Beer', nameAm: 'ኖርማል ቢራ', price: '100' },
      { id: 'bedele-spacial-big', name: 'Bedele Special (Big)', nameAm: 'በደሌ ስፔሻል (ትልቅ)', price: '110' },
      { id: 'heineken', name: 'Heineken', nameAm: 'ሃይኒከን', price: '120' },
      { id: 'arada-beer', name: 'Arada Beer', nameAm: 'አራዳ ቢራ', price: '130' },
      { id: 'feta-beer', name: 'Feta Beer', nameAm: 'ፈታ ቢራ', price: '70' },
    ],
  },
  {
    id: 'wine',
    title: 'Wine',
    titleAm: 'ወይን',
    items: [
      { id: 'kamila', name: 'Kamila', nameAm: 'ካሚላ', price: '1200' },
      { id: 'axumit-big', name: 'Axumit (Big)', nameAm: 'አክሱሚት (ትልቅ)', price: '1200' },
      { id: 'gouder-big', name: 'Gouder (Big)', nameAm: 'ጉደር (ትልቅ)', price: '800' },
      { id: 'awash-big', name: 'Awash (Big)', nameAm: 'አዋሽ (ትልቅ)', price: '800' },
    ],
  },
  {
    id: 'whisky',
    title: 'Whisky',
    titleAm: 'ውስኪ',
    items: [
      { id: 'blue-label', name: 'Blue Label', nameAm: 'ብሉ ሌብል', price: '96,000' },
      { id: 'gold-label', name: 'Gold Label', nameAm: 'ጎልድ ሌብል', price: '23,000' },
      { id: 'double-black-1l', name: 'Double Black 1 Liter', nameAm: 'ደብል ብላክ 1 ሊትር', price: '17,000' },
      { id: 'black-label-1l', name: 'Black Label 1 Liter', nameAm: 'ብላክ ሌብል 1 ሊትር', price: '12,800' },
      { id: 'black-label-05l', name: 'Black Label 0.5 Liter', nameAm: 'ብላክ ሌብል 0.5 ሊትር', price: '6,800' },
      { id: 'red-label-1l', name: 'Red Label 1 Liter', nameAm: 'ሬድ ሌብል 1 ሊትር', price: '9,000' },
      { id: 'red-label-05l', name: 'Red Label 0.5 Liter', nameAm: 'ሬድ ሌብል 0.5 ሊትር', price: '4,800' },
    ],
  },
  {
    id: 'vodka',
    title: 'Vodka',
    titleAm: 'ቮድካ',
    items: [
      { id: 'grey-goose', name: 'Grey Goose', nameAm: 'ግሬይ ጉስ', price: '12,000' },
      { id: 'absolute-vodka', name: 'Absolut Vodka', nameAm: 'አብሶሉት ቮድካ', price: '9,000' },
      { id: 'stolichnya-1l', name: 'Stolichnaya 1 Liter', nameAm: 'ስቶሊችናያ 1 ሊትር', price: '9,000' },
      { id: 'stolichnya-075l', name: 'Stolichnaya 0.75 Liter', nameAm: 'ስቶሊችናያ 0.75 ሊትር', price: '7,500' },
      { id: 'stolichnya-05l', name: 'Stolichnaya 0.5 Liter', nameAm: 'ስቶሊችናያ 0.5 ሊትር', price: '4,000' },
      { id: 'winter-palace-1l', name: 'Winter Palace 1 Liter', nameAm: 'ዊንተር ፓላስ 1 ሊትር', price: '7,500' },
      { id: 'winter-palace-05l', name: 'Winter Palace 0.5 Liter', nameAm: 'ዊንተር ፓላስ 0.5 ሊትር', price: '4,000' },
    ],
  },
  {
    id: 'other-spirits',
    title: 'Other Spirits',
    titleAm: 'ሌሎች መጠጦች',
    items: [
      { id: 'gordon-gin', name: "Gordon's Gin", nameAm: 'ጎርደንስ ጂን', price: '8,000' },
      { id: 'sambuka', name: 'Sambuca', nameAm: 'ሳምቡካ', price: '6,500' },
      { id: 'tekila', name: 'Tequila', nameAm: 'ቴኪላ', price: '7,000' },
      { id: 'amarula', name: 'Amarula', nameAm: 'አማሩላ', price: '8,500' },
    ],
  },
  {
    id: 'per-glass',
    title: 'Drinks Per Glass',
    titleAm: 'በብርጭቆ የሚቀርቡ',
    items: [
      { id: 'black-label-glass', name: 'Black Label (Per Glass)', nameAm: 'ብላክ ሌብል (በብርጭቆ)', price: '400' },
      { id: 'red-label-glass', name: 'Red Label (Per Glass)', nameAm: 'ሬድ ሌብል (በብርጭቆ)', price: '250' },
      { id: 'absolute-vodka-glass', name: 'Absolut Vodka (Per Glass)', nameAm: 'አብሶሉት ቮድካ (በብርጭቆ)', price: '250' },
      { id: 'gordon-gin-glass', name: "Gordon's Gin (Per Glass)", nameAm: 'ጎርደንስ ጂን (በብርጭቆ)', price: '250' },
      { id: 'amarula-glass', name: 'Amarula (Per Glass)', nameAm: 'አማሩላ (በብርጭቆ)', price: '300' },
    ],
  },
];
