// Shared product data for both languages and checkout.
// Previous essentials remain available only as surprise-box contents.
const MYSTERY_POOLS = {
  winter: [
    { id: 'blanket', name: 'Fleece- oder Wolldecke', en: 'Fleece or wool blanket', price: 9 },
    { id: 'bottle', name: 'Marken-Wasserflasche', en: 'Branded water bottle', price: 8 },
    { id: 'thermos', name: 'Thermoskanne', en: 'Thermos flask', price: 12 },
    { id: 'mugs', name: 'Unbenutztes Tassen-Set', en: 'Unused mug set', price: 4 },
    { id: 'lamp', name: 'Schreibtischlampe', en: 'Desk / study lamp', price: 8 },
    { id: 'bike_lights', name: 'Abnehmbare Fahrradlichter', en: 'Detachable bike lights', price: 5 },
  ],
  normal: [
    { id: 'normal_sheets', name: 'Bettwäsche-Set', en: 'Bed sheets (single)', price: 8 },
    { id: 'normal_pillow', name: 'Kopfkissen', en: 'Pillow', price: 4.5 },
    { id: 'normal_blanket', name: 'Bettdecke', en: 'Blanket / Duvet', price: 10 },
    { id: 'normal_towel', name: 'Handtuch-Set', en: 'Towels (2×)', price: 3 },
    { id: 'normal_plate', name: 'Teller & Schüssel', en: 'Plate & deep bowl', price: 3.5 },
    { id: 'normal_cutlery', name: 'Besteck-Set', en: 'Fork, knife & spoon', price: 2.5 },
    { id: 'normal_pot', name: 'Kochtopf', en: 'Cooking pot (2 L)', price: 7 },
    { id: 'normal_pan', name: 'Bratpfanne', en: 'Frying pan (24 cm)', price: 6 },
    { id: 'normal_bottle', name: 'Wasserflasche', en: 'Reusable water bottle', price: 2 },
    { id: 'normal_adapter', name: 'EU-Steckdosenadapter', en: 'Universal EU power adapter (essential!)', price: 4 },
  ],
};

function starterCollection(season) {
  return [
    {
      id: 'essentials',
      category: 'Gläser & Winterjacken',
      de: 'Unsere zwei Artikel zum Start',
      enCategory: 'Drinking glasses & winter jackets',
      enSub: 'Our first two essentials',
      icon: 'shopping-bag',
      color: '#24576a',
      colorRgb: '36,87,106',
      items: [
        {
          id: 'glasses',
          name: 'Gläser-Set (2 Stück)',
          en: 'Drinking glasses (set of 2)',
          description: 'Zwei Trinkgläser für deinen Alltag.',
          enDescription: 'Two drinking glasses for everyday use.',
          price: 2,
          icon: 'glass-water',
        },
        {
          id: 'winter_jacket',
          name: 'Winterjacke',
          en: 'Winter jacket',
          description: 'Warm durch die kalten Tage.',
          enDescription: 'Keep warm on cold days.',
          price: 5,
          icon: 'shirt',
        },
      ],
    },
    {
      id: 'mystery',
      category: 'Mystery Box',
      de: 'Drei Artikel als Überraschung',
      enCategory: 'Mystery box',
      enSub: 'Three surprise items',
      icon: 'gift',
      color: '#b75c3e',
      colorRgb: '183,92,62',
      items: [
        {
          id: season + '_mystery',
          name: 'Surprise Me Box',
          en: 'Surprise Me Box',
          icon: 'gift',
          price: 15,
          mystery: true,
          mysteryPool: MYSTERY_POOLS[season],
        },
      ],
    },
  ];
}

const COLLECTIONS = {
  winter: starterCollection('winter'),
  normal: starterCollection('normal'),
};
if (typeof window !== 'undefined') window.UNISTARTER_COLLECTIONS = COLLECTIONS;
if (typeof module !== 'undefined') module.exports = COLLECTIONS;
