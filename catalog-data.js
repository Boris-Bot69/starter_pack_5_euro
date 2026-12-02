// Shared product data for both languages and checkout.
const COLLECTIONS = {
  "winter": [
    {
      "id": "packs",
      "category": "Starter-Packs & Mystery Box",
      "de": "Fertig zusammengestellt",
      "enCategory": "Starter packs & mystery box",
      "enSub": "Ready to go",
      "icon": "package",
      "color": "#b75c3e",
      "colorRgb": "183,92,62",
      "items": [
        {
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
        {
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
        {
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
        {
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
        }
      ]
    },
    {
      "id": "warmth",
      "category": "Warme Kleidung",
      "de": "Winter-Essentials",
      "icon": "snowflake",
      "color": "#24576a",
      "colorRgb": "36,87,106",
      "items": [
        {
          "id": "scarf",
          "name": "Strickschal",
          "en": "Knit scarf",
          "price": 7,
          "icon": "wind"
        },
        {
          "id": "beanie",
          "name": "Strickmütze",
          "en": "Knit beanie",
          "price": 5,
          "icon": "snowflake"
        },
        {
          "id": "gloves",
          "name": "Handschuhe",
          "en": "Gloves",
          "price": 5,
          "icon": "hand"
        },
        {
          "id": "thermals",
          "name": "Thermounterwäsche",
          "en": "Thermal base layers",
          "price": 10,
          "icon": "shirt"
        }
      ],
      "enCategory": "Warm layers",
      "enSub": "Individual essentials"
    },
    {
      "id": "cozy",
      "category": "Gemütliche Wintertage",
      "de": "Winter-Essentials",
      "icon": "coffee",
      "color": "#24576a",
      "colorRgb": "36,87,106",
      "items": [
        {
          "id": "bottle",
          "name": "Marken-Wasserflasche",
          "en": "Branded water bottle",
          "price": 8,
          "icon": "droplet"
        },
        {
          "id": "thermos",
          "name": "Thermoskanne",
          "en": "Thermos flask",
          "price": 12,
          "icon": "coffee"
        },
        {
          "id": "mugs",
          "name": "Unbenutztes Tassen-Set",
          "en": "Unused mug set",
          "price": 4,
          "icon": "coffee"
        },
        {
          "id": "blanket",
          "name": "Fleece- oder Wolldecke",
          "en": "Fleece or wool blanket",
          "price": 9,
          "icon": "layers"
        }
      ],
      "enCategory": "Cozy winter days",
      "enSub": "Individual essentials"
    },
    {
      "id": "light",
      "category": "Licht im Winter",
      "de": "Winter-Essentials",
      "icon": "lamp-desk",
      "color": "#24576a",
      "colorRgb": "36,87,106",
      "items": [
        {
          "id": "lamp",
          "name": "Schreibtischlampe",
          "en": "Desk / study lamp",
          "price": 8,
          "icon": "lamp-desk"
        },
        {
          "id": "bike_lights",
          "name": "Abnehmbare Fahrradlichter",
          "en": "Detachable bike lights",
          "price": 5,
          "icon": "bike"
        }
      ],
      "enCategory": "Winter lighting",
      "enSub": "Individual essentials"
    }
  ],
  "normal": [
    {
      "id": "packs",
      "category": "Starter-Packs & Mystery Box",
      "de": "Fertig zusammengestellt",
      "enCategory": "Starter packs & mystery box",
      "enSub": "Ready to go",
      "icon": "package",
      "color": "#b75c3e",
      "colorRgb": "183,92,62",
      "items": [
        {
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
        {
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
        {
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
        {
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
        }
      ]
    },
    {
      "id": "bedding",
      "category": "Schlafen & Komfort",
      "de": "Schlafen & Komfort",
      "icon": "bed",
      "color": "#1f6f4a",
      "colorRgb": "31,111,74",
      "items": [
        {
          "id": "normal_sheets",
          "name": "Bettwäsche-Set",
          "en": "Bed sheets (single)",
          "price": 8,
          "icon": "layers"
        },
        {
          "id": "normal_pillow",
          "name": "Kopfkissen",
          "en": "Pillow",
          "price": 4.5,
          "icon": "moon"
        },
        {
          "id": "normal_blanket",
          "name": "Bettdecke",
          "en": "Blanket / Duvet",
          "price": 10,
          "icon": "cloud"
        },
        {
          "id": "normal_towel",
          "name": "Handtuch-Set",
          "en": "Towels (2×)",
          "price": 3,
          "icon": "droplets"
        }
      ],
      "enCategory": "Bedding & comfort",
      "enSub": "Individual essentials"
    },
    {
      "id": "kitchen",
      "category": "Küche & Kochen",
      "de": "Küche & Kochen",
      "icon": "utensils",
      "color": "#b78a38",
      "colorRgb": "183,138,56",
      "items": [
        {
          "id": "normal_plate",
          "name": "Teller & Schüssel",
          "en": "Plate & deep bowl",
          "price": 3.5,
          "icon": "circle"
        },
        {
          "id": "normal_cutlery",
          "name": "Besteck-Set",
          "en": "Fork, knife & spoon",
          "price": 2.5,
          "icon": "utensils"
        },
        {
          "id": "normal_pot",
          "name": "Kochtopf",
          "en": "Cooking pot (2 L)",
          "price": 7,
          "icon": "flame"
        },
        {
          "id": "normal_pan",
          "name": "Bratpfanne",
          "en": "Frying pan (24 cm)",
          "price": 6,
          "icon": "disc-3"
        },
        {
          "id": "normal_bottle",
          "name": "Wasserflasche",
          "en": "Reusable water bottle",
          "price": 2,
          "icon": "droplet"
        }
      ],
      "enCategory": "Kitchen & cooking",
      "enSub": "Individual essentials"
    },
    {
      "id": "hygiene",
      "category": "Bad & Sauberkeit",
      "de": "Bad & Sauberkeit",
      "icon": "sparkles",
      "color": "#5f8f65",
      "colorRgb": "95,143,101",
      "items": [
        {
          "id": "normal_hygiene_kit",
          "name": "Hygiene-Set",
          "en": "Toothbrush, paste, soap & toilet paper",
          "price": 4,
          "icon": "smile"
        },
        {
          "id": "normal_laundry",
          "name": "Waschmittel",
          "en": "Laundry detergent (500 ml)",
          "price": 2.5,
          "icon": "wind"
        },
        {
          "id": "normal_cleaning",
          "name": "Reinigungsmittel",
          "en": "All-purpose cleaning spray",
          "price": 3,
          "icon": "sparkles"
        }
      ],
      "enCategory": "Hygiene essentials",
      "enSub": "Individual essentials"
    },
    {
      "id": "electronics",
      "category": "Technik & Alltagshelfer",
      "de": "Technik & Alltagshelfer",
      "icon": "zap",
      "color": "#d96d3c",
      "colorRgb": "217,109,60",
      "items": [
        {
          "id": "normal_adapter",
          "name": "EU-Steckdosenadapter",
          "en": "Universal EU power adapter (essential!)",
          "price": 4,
          "icon": "plug"
        },
        {
          "id": "normal_bag",
          "name": "Einkaufstasche",
          "en": "Reusable shopping bag",
          "price": 1,
          "icon": "shopping-bag"
        }
      ],
      "enCategory": "Everyday helpers",
      "enSub": "Individual essentials"
    }
  ]
};
if (typeof window !== "undefined") window.UNISTARTER_COLLECTIONS = COLLECTIONS;
if (typeof module !== "undefined") module.exports = COLLECTIONS;
