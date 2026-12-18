// bin-contents.js - Dynamic Crop Inventory & Sensor Logs
const binContentsData = {
  "701": {
    "cropCode": "EMPTY",
    "cropName": "Empty",
    "year": "-",
    "unit": "-",
    "prac": "-",
    "currentBu": 0,
    "protein": "-",
    "co2": "400 ppm",
    "lastUpdated": "2026-08-03 10:00 AM",
    "temps": [
      45,
      45,
      45,
      45,
      45,
      45,
      45
    ],
    "co2_history": [
      400,
      400,
      400,
      400,
      400,
      400,
      400
    ]
  },
  "702": {
    "cropCode": "WW",
    "cropName": "Winter Wheat",
    "year": 2025,
    "unit": "Elevator Track",
    "prac": "Irrigated",
    "currentBu": 6300,
    "protein": "13.4%",
    "co2": "450 ppm",
    "lastUpdated": "2026-08-10 10:48 PM",
    "temps": [
      47,
      47,
      48,
      48,
      49,
      49,
      50
    ],
    "co2_history": [
      405,
      415,
      425,
      435,
      440,
      445,
      450
    ],
    "notes": "bin butt 2024, NW quarter filled bin butt plus up to 6.42 ft and cone, then Lundby up to 1 ft down from eves"
  },
  "703": {
    "cropCode": "EMPTY",
    "cropName": "Empty",
    "year": "-",
    "unit": "-",
    "prac": "-",
    "currentBu": 0,
    "protein": "-",
    "co2": "400 ppm",
    "lastUpdated": "2026-08-03 10:00 AM",
    "temps": [
      45,
      45,
      45,
      45,
      45,
      45,
      45
    ],
    "co2_history": [
      400,
      400,
      400,
      400,
      400,
      400,
      400
    ]
  },
  "704": {
    "cropCode": "WW",
    "cropName": "Winter Wheat",
    "year": 2025,
    "unit": "S14 T21N R1W",
    "prac": "Dryland",
    "currentBu": 7000,
    "protein": "13.0%",
    "co2": "435 ppm",
    "lastUpdated": "2026-08-10 10:46 PM",
    "temps": [
      46,
      46,
      47,
      47,
      48,
      48,
      49
    ],
    "co2_history": [
      405,
      410,
      415,
      420,
      425,
      430,
      435
    ],
    "notes": "1 ft down coned up, 2024or5, bot 76\" and cone is Q HiPro then 12.34 ft CC.  Emily (RCIS) measured July 2025"
  },
  "705": {
    "cropCode": "EMPTY",
    "cropName": "Empty",
    "year": "-",
    "unit": "-",
    "prac": "-",
    "currentBu": 0,
    "protein": "-",
    "co2": "400 ppm",
    "lastUpdated": "2026-08-03 10:00 AM",
    "temps": [
      45,
      45,
      45,
      45,
      45,
      45,
      45
    ],
    "co2_history": [
      400,
      400,
      400,
      400,
      400,
      400,
      400
    ]
  },
  "706": {
    "cropCode": "SW",
    "cropName": "Spring Wheat",
    "year": 2025,
    "unit": "Elevator Track",
    "prac": "Dryland",
    "currentBu": 5900,
    "protein": "14.1%",
    "co2": "440 ppm",
    "lastUpdated": "2026-08-10 10:46 PM",
    "temps": [
      46,
      46,
      47,
      47,
      48,
      48,
      49
    ],
    "co2_history": [
      400,
      410,
      415,
      425,
      430,
      435,
      440
    ],
    "notes": "18\" down Emily (RCIS) measured July 2025"
  },
  "SR4": {
    "cropCode": "EMPTY",
    "cropName": "Empty",
    "year": "-",
    "unit": "-",
    "prac": "-",
    "currentBu": 0,
    "protein": "-",
    "co2": "400 ppm",
    "lastUpdated": "2026-08-03 10:00 AM",
    "temps": [
      45,
      45,
      45,
      45,
      45,
      45,
      45
    ],
    "co2_history": [
      400,
      400,
      400,
      400,
      400,
      400,
      400
    ]
  },
  "SR3": {
    "cropCode": "PELLETS",
    "cropName": "Feeder Pellets",
    "year": 2026,
    "unit": "Sun River",
    "prac": "Processed",
    "currentBu": 1100,
    "protein": "14.0%",
    "co2": "410 ppm",
    "lastUpdated": "2026-08-03 10:00 AM",
    "temps": [
      50,
      50,
      51,
      51,
      52,
      52,
      52
    ],
    "co2_history": [
      400,
      405,
      410,
      410,
      410,
      410,
      410
    ]
  },
  "SR2": {
    "cropCode": "LENTILS",
    "cropName": "Aragorn",
    "year": 2025,
    "unit": "BakerGonderio 10/13",
    "prac": "Dryland",
    "currentBu": 2150,
    "protein": "Quality A",
    "co2": "450 ppm",
    "lastUpdated": "2026-08-03 10:00 AM",
    "temps": [
      48,
      49,
      50,
      50,
      51,
      52,
      52
    ],
    "co2_history": [
      420,
      430,
      440,
      450,
      450,
      450,
      450
    ]
  },
  "SR7": {
    "cropCode": "SW",
    "cropName": "Spring Wheat",
    "year": 2023,
    "unit": "Parker 3950",
    "prac": "Dryland",
    "currentBu": 990,
    "protein": "13.2%",
    "co2": "420 ppm",
    "lastUpdated": "2026-08-10 10:04 PM",
    "temps": [
      46,
      46,
      47,
      47,
      48,
      48,
      48
    ],
    "co2_history": [
      400,
      405,
      410,
      415,
      420,
      420,
      420
    ],
    "notes": "looks like 2023 SW from Baker, seed from 16 (2022 9.44-45) maybe IMI???"
  },
  "SR13": {
    "cropCode": "SW",
    "cropName": "Spring Wheat",
    "year": 2024,
    "unit": "Pivot - 7",
    "prac": "Irrigated",
    "currentBu": 3200,
    "protein": "14.2%",
    "co2": "490 ppm",
    "lastUpdated": "2026-08-03 10:00 AM",
    "temps": [
      50,
      50,
      51,
      51,
      52,
      52,
      53
    ],
    "co2_history": [
      430,
      440,
      450,
      465,
      475,
      485,
      490
    ]
  },
  "SR9": {
    "cropCode": "SW",
    "cropName": "Spring Wheat",
    "year": 2024,
    "unit": "Pivot - 7",
    "prac": "Irrigated",
    "currentBu": 2900,
    "protein": "14.6%",
    "co2": "505 ppm",
    "lastUpdated": "2026-08-03 10:00 AM",
    "temps": [
      51,
      52,
      52,
      53,
      53,
      54,
      54
    ],
    "co2_history": [
      440,
      450,
      460,
      480,
      490,
      500,
      505
    ]
  },
  "SR8": {
    "cropCode": "WW",
    "cropName": "Winter Wheat",
    "year": "2025,6",
    "unit": "-",
    "prac": "-",
    "currentBu": 2500,
    "protein": "-",
    "co2": "400 ppm",
    "lastUpdated": "2026-08-10 09:59 PM",
    "temps": [
      45,
      45,
      45,
      45,
      45,
      45,
      45
    ],
    "co2_history": [
      400,
      400,
      400,
      400,
      400,
      400,
      400
    ],
    "notes": "2026"
  },
  "SR5": {
    "cropCode": "WW",
    "cropName": "Winter Wheat",
    "year": 2025,
    "unit": "-",
    "prac": "Irrigated",
    "currentBu": 9200,
    "protein": "13.8%",
    "co2": "530 ppm",
    "lastUpdated": "2026-08-10 10:05 PM",
    "temps": [
      53,
      54,
      55,
      55,
      56,
      56,
      57
    ],
    "co2_history": [
      460,
      475,
      490,
      505,
      515,
      525,
      530
    ],
    "notes": "topped off with 2026 wheat 13 pro"
  },
  "SR6": {
    "cropCode": "WW",
    "cropName": "Winter Wheat",
    "year": "2025,6",
    "unit": "-",
    "prac": "-",
    "currentBu": 9200,
    "protein": "-",
    "co2": "400 ppm",
    "lastUpdated": "2026-08-10 09:58 PM",
    "temps": [
      45,
      45,
      45,
      45,
      45,
      45,
      45
    ],
    "co2_history": [
      400,
      400,
      400,
      400,
      400,
      400,
      400
    ],
    "notes": "2026"
  },
  "SR18": {
    "cropCode": "WW",
    "cropName": "Winter Wheat",
    "year": "2025-6",
    "unit": "-",
    "prac": "Irrigated",
    "currentBu": 6900,
    "protein": "13.5%",
    "co2": "460 ppm",
    "lastUpdated": "2026-08-10 10:00 PM",
    "temps": [
      47,
      47,
      48,
      48,
      49,
      49,
      50
    ],
    "co2_history": [
      420,
      430,
      435,
      445,
      450,
      455,
      460
    ],
    "notes": "25 & 26"
  },
  "SR17": {
    "cropCode": "GPEAS",
    "cropName": "Green Peas",
    "year": 2026,
    "unit": "Sun River N/2521",
    "prac": "Irrigated",
    "currentBu": 15000,
    "protein": "Grade 1",
    "co2": "475 ppm",
    "lastUpdated": "2026-08-10 10:01 PM",
    "temps": [
      48,
      48,
      49,
      49,
      50,
      50,
      51
    ],
    "co2_history": [
      430,
      440,
      450,
      460,
      465,
      470,
      475
    ],
    "notes": ""
  },
  "SR16": {
    "cropCode": "GPEAS",
    "cropName": "Green Peas",
    "year": 2026,
    "unit": "Pivot/10",
    "prac": "Irrigated/ Dry",
    "currentBu": 10000,
    "protein": "Grade 1",
    "co2": "485 ppm",
    "lastUpdated": "2026-08-10 10:01 PM",
    "temps": [
      48,
      49,
      49,
      50,
      51,
      51,
      52
    ],
    "co2_history": [
      435,
      445,
      455,
      465,
      475,
      480,
      485
    ],
    "notes": ""
  },
  "SR15": {
    "cropCode": "WW",
    "cropName": "Winter Wheat",
    "year": "2025",
    "unit": "-",
    "prac": "-",
    "currentBu": 15000,
    "protein": "-",
    "co2": "400 ppm",
    "lastUpdated": "2026-08-10 09:58 PM",
    "temps": [
      45,
      45,
      45,
      45,
      45,
      45,
      45
    ],
    "co2_history": [
      400,
      400,
      400,
      400,
      400,
      400,
      400
    ],
    "notes": "filled from U 10, 10/12,11/11,1 "
  },
  "PKRW": {
    "cropCode": "UNKNOWN",
    "cropName": "Unchecked Lot",
    "year": 2026,
    "unit": "Seed Storage",
    "prac": "Treated",
    "currentBu": 380,
    "protein": "TBD",
    "co2": "400 ppm",
    "lastUpdated": "2026-08-03 10:00 AM",
    "temps": [
      45,
      45,
      45,
      45,
      46,
      46,
      46
    ],
    "co2_history": [
      400,
      400,
      400,
      400,
      400,
      400,
      400
    ]
  },
  "PKRM": {
    "cropCode": "UNKNOWN",
    "cropName": "Unchecked Lot",
    "year": "2022",
    "unit": "Seed Storage",
    "prac": "Treated",
    "currentBu": 390,
    "protein": "TBD",
    "co2": "400 ppm",
    "lastUpdated": "2026-08-03 10:00 AM",
    "temps": [
      45,
      45,
      45,
      45,
      46,
      46,
      46
    ],
    "co2_history": [
      400,
      400,
      400,
      400,
      400,
      400,
      400
    ]
  },
  "PKRE": {
    "cropCode": "UNKNOWN",
    "cropName": "Unchecked Lot",
    "year": "202x",
    "unit": "Seed Storage",
    "prac": "Treated",
    "currentBu": 350,
    "protein": "TBD",
    "co2": "400 ppm",
    "lastUpdated": "2026-08-03 10:00 AM",
    "temps": [
      45,
      45,
      45,
      45,
      46,
      46,
      46
    ],
    "co2_history": [
      400,
      400,
      400,
      400,
      400,
      400,
      400
    ]
  }
};
