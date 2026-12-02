// Generated from catalog-data.js; run node scripts/sync-catalog.js after changes.
export type Product = { id: string; name: string; en: string; price: number; contents?: string[]; mystery?: boolean; mysteryPool?: string[] };
export const catalog: Record<string, Product> = {
  "winter_frost_fighter": {
    "id": "winter_frost_fighter",
    "name": "Frost Fighter",
    "en": "Frost Fighter",
    "icon": "package",
    "price": 27,
    "contents": [
      "scarf",
      "beanie",
      "gloves",
      "thermals"
    ]
  },
  "winter_cozy_cabin": {
    "id": "winter_cozy_cabin",
    "name": "Cozy Cabin",
    "en": "Cozy Cabin",
    "icon": "package",
    "price": 25,
    "contents": [
      "blanket",
      "thermos",
      "mugs"
    ]
  },
  "winter_night_owl": {
    "id": "winter_night_owl",
    "name": "Night Owl",
    "en": "Night Owl",
    "icon": "package",
    "price": 21,
    "contents": [
      "lamp",
      "bike_lights",
      "bottle"
    ]
  },
  "winter_mystery": {
    "id": "winter_mystery",
    "name": "Surprise Me Box",
    "en": "Surprise Me Box",
    "icon": "gift",
    "price": 15,
    "mystery": true,
    "mysteryPool": [
      "blanket",
      "bottle",
      "thermos",
      "mugs",
      "lamp",
      "bike_lights"
    ]
  },
  "scarf": {
    "id": "scarf",
    "name": "Strickschal",
    "en": "Knit scarf",
    "price": 7,
    "icon": "wind"
  },
  "beanie": {
    "id": "beanie",
    "name": "Strickmütze",
    "en": "Knit beanie",
    "price": 5,
    "icon": "snowflake"
  },
  "gloves": {
    "id": "gloves",
    "name": "Handschuhe",
    "en": "Gloves",
    "price": 5,
    "icon": "hand"
  },
  "thermals": {
    "id": "thermals",
    "name": "Thermounterwäsche",
    "en": "Thermal base layers",
    "price": 10,
    "icon": "shirt"
  },
  "bottle": {
    "id": "bottle",
    "name": "Marken-Wasserflasche",
    "en": "Branded water bottle",
    "price": 8,
    "icon": "droplet"
  },
  "thermos": {
    "id": "thermos",
    "name": "Thermoskanne",
    "en": "Thermos flask",
    "price": 12,
    "icon": "coffee"
  },
  "mugs": {
    "id": "mugs",
    "name": "Unbenutztes Tassen-Set",
    "en": "Unused mug set",
    "price": 4,
    "icon": "coffee"
  },
  "blanket": {
    "id": "blanket",
    "name": "Fleece- oder Wolldecke",
    "en": "Fleece or wool blanket",
    "price": 9,
    "icon": "layers"
  },
  "lamp": {
    "id": "lamp",
    "name": "Schreibtischlampe",
    "en": "Desk / study lamp",
    "price": 8,
    "icon": "lamp-desk"
  },
  "bike_lights": {
    "id": "bike_lights",
    "name": "Abnehmbare Fahrradlichter",
    "en": "Detachable bike lights",
    "price": 5,
    "icon": "bike"
  },
  "normal_soft_landing": {
    "id": "normal_soft_landing",
    "name": "Soft Landing",
    "en": "Soft Landing",
    "icon": "package",
    "price": 25.5,
    "contents": [
      "normal_sheets",
      "normal_pillow",
      "normal_blanket",
      "normal_towel"
    ]
  },
  "normal_kitchen_kickoff": {
    "id": "normal_kitchen_kickoff",
    "name": "Kitchen Kickoff",
    "en": "Kitchen Kickoff",
    "icon": "package",
    "price": 19,
    "contents": [
      "normal_plate",
      "normal_cutlery",
      "normal_pot",
      "normal_pan"
    ]
  },
  "normal_daily_essentials": {
    "id": "normal_daily_essentials",
    "name": "Daily Essentials",
    "en": "Daily Essentials",
    "icon": "package",
    "price": 16.5,
    "contents": [
      "normal_hygiene_kit",
      "normal_laundry",
      "normal_cleaning",
      "normal_adapter",
      "normal_bag",
      "normal_bottle"
    ]
  },
  "normal_mystery": {
    "id": "normal_mystery",
    "name": "Surprise Me Box",
    "en": "Surprise Me Box",
    "icon": "gift",
    "price": 15,
    "mystery": true,
    "mysteryPool": [
      "normal_sheets",
      "normal_pillow",
      "normal_blanket",
      "normal_towel",
      "normal_plate",
      "normal_cutlery",
      "normal_pot",
      "normal_pan",
      "normal_bottle",
      "normal_adapter"
    ]
  },
  "normal_sheets": {
    "id": "normal_sheets",
    "name": "Bettwäsche-Set",
    "en": "Bed sheets (single)",
    "price": 8,
    "icon": "layers"
  },
  "normal_pillow": {
    "id": "normal_pillow",
    "name": "Kopfkissen",
    "en": "Pillow",
    "price": 4.5,
    "icon": "moon"
  },
  "normal_blanket": {
    "id": "normal_blanket",
    "name": "Bettdecke",
    "en": "Blanket / Duvet",
    "price": 10,
    "icon": "cloud"
  },
  "normal_towel": {
    "id": "normal_towel",
    "name": "Handtuch-Set",
    "en": "Towels (2×)",
    "price": 3,
    "icon": "droplets"
  },
  "normal_plate": {
    "id": "normal_plate",
    "name": "Teller & Schüssel",
    "en": "Plate & deep bowl",
    "price": 3.5,
    "icon": "circle"
  },
  "normal_cutlery": {
    "id": "normal_cutlery",
    "name": "Besteck-Set",
    "en": "Fork, knife & spoon",
    "price": 2.5,
    "icon": "utensils"
  },
  "normal_pot": {
    "id": "normal_pot",
    "name": "Kochtopf",
    "en": "Cooking pot (2 L)",
    "price": 7,
    "icon": "flame"
  },
  "normal_pan": {
    "id": "normal_pan",
    "name": "Bratpfanne",
    "en": "Frying pan (24 cm)",
    "price": 6,
    "icon": "disc-3"
  },
  "normal_bottle": {
    "id": "normal_bottle",
    "name": "Wasserflasche",
    "en": "Reusable water bottle",
    "price": 2,
    "icon": "droplet"
  },
  "normal_hygiene_kit": {
    "id": "normal_hygiene_kit",
    "name": "Hygiene-Set",
    "en": "Toothbrush, paste, soap & toilet paper",
    "price": 4,
    "icon": "smile"
  },
  "normal_laundry": {
    "id": "normal_laundry",
    "name": "Waschmittel",
    "en": "Laundry detergent (500 ml)",
    "price": 2.5,
    "icon": "wind"
  },
  "normal_cleaning": {
    "id": "normal_cleaning",
    "name": "Reinigungsmittel",
    "en": "All-purpose cleaning spray",
    "price": 3,
    "icon": "sparkles"
  },
  "normal_adapter": {
    "id": "normal_adapter",
    "name": "EU-Steckdosenadapter",
    "en": "Universal EU power adapter (essential!)",
    "price": 4,
    "icon": "plug"
  },
  "normal_bag": {
    "id": "normal_bag",
    "name": "Einkaufstasche",
    "en": "Reusable shopping bag",
    "price": 1,
    "icon": "shopping-bag"
  }
};
