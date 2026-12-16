// Comprehensive dataset for Lumina Voyages - 24 Curated Tourism Packages across Ooty, Goa, and Darjeeling
const TOURISM_DATA = {
  destinations: [
    {
      id: "ooty",
      name: "Ooty (Udhagamandalam)",
      state: "Tamil Nadu",
      tagline: "The Queen of Nilgiri Hill Stations",
      description: "Perched at 2,240m above sea level, Ooty captivates with rolling emerald tea gardens, misty blue Nilgiri peaks, heritage steam trains, and British colonial nostalgia.",
      heroImage: "https://images.unsplash.com/photo-1589182373726-e4f658ab50f0?auto=format&fit=crop&w=1200&q=80",
      accentColor: "#10b981", // Emerald
      highlights: ["Nilgiri Mountain Toy Train", "Pykara Falls & Lake", "Doddabetta Peak 2637m", "Government Botanical Gardens", "Emerald & Avalanche Lakes"]
    },
    {
      id: "goa",
      name: "Goa (Velha & Nova Goa)",
      state: "Goa",
      tagline: "Sun-Drenched Coastlines & Portuguese Heritage",
      description: "India's beach paradise blends golden sands, azure Arabian Sea, UNESCO-listed Baroque churches, fragrant spice plantations, lively shacks, and serene backwaters.",
      heroImage: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=80",
      accentColor: "#06b6d4", // Cyan
      highlights: ["Palolem & Baga Coastlines", "Dudhsagar Four-Tier Waterfalls", "Fontainhas Latin Quarter", "Aguada & Chapora Forts", "Mandovi Luxury Sunset Cruise"]
    },
    {
      id: "darjeeling",
      name: "Darjeeling",
      state: "West Bengal",
      tagline: "The Champagne of Teas & Kanchenjunga Crown",
      description: "Nestled in the lesser Himalayas at 2,042m, Darjeeling enchants with legendary sunrise views over Mt. Kanchenjunga, world-famous tea estates, and colonial charm.",
      heroImage: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=80",
      accentColor: "#8b5cf6", // Purple/Violet
      highlights: ["Tiger Hill Sunrise over Kanchenjunga", "Batasia Loop & Toy Train (DHR)", "Happy Valley Tea Estate", "Ghoom Himalayan Monastery", "Peace Pagoda & Ropeway"]
    }
  ],

  roomCategories: [
    {
      id: "standard",
      name: "Standard Valley / Garden View",
      badge: "Cozy & Essential",
      priceMultiplier: 1.0,
      description: "Comfortable, warm room with modern private ensuite bathroom, panoramic window, high-speed Wi-Fi, and plush bedding.",
      amenities: ["King/Twin Bed", "High-speed Wi-Fi", "Electric Kettle", "Smart HD TV", "Heater / AC", "Daily Housekeeping"]
    },
    {
      id: "deluxe",
      name: "Deluxe Balcony Suite",
      badge: "Most Popular",
      priceMultiplier: 1.25,
      description: "Spacious suite featuring a private balcony overlooking mist-clad valleys or azure waters, premium bath amenities, and evening turndown service.",
      amenities: ["Private Balcony with Lounge Chairs", "Rain Shower", "Tea/Coffee Bar", "Mini Bar", "Complimentary Fruit Basket", "Room Service 24/7"]
    },
    {
      id: "heritage",
      name: "Colonial Heritage Chamber",
      badge: "Timeless Charm",
      priceMultiplier: 1.55,
      description: "Authentic restored heritage room with teakwood furnishings, stone fireplace, antique chandeliers, and personalized vintage hospitality.",
      amenities: ["Working Fireplace / Climate Control", "Antique Teak Furnishings", "Bathtub & Jacuzzi", "Pillow Menu", "Dedicated Attendant", "Sunset High Tea Service"]
    },
    {
      id: "luxury_villa",
      name: "Royal Villa / Tea Planter's Bungalow",
      badge: "Ultra Luxury",
      priceMultiplier: 1.95,
      description: "Exclusive standalone estate bungalow or private beachfront villa with dedicated personal butler, private lawn/pool, and bespoke dining.",
      amenities: ["Private Butler Service", "Private Heated Plunge Pool / Jacuzzi", "Dedicated Estate Vehicle", "Gourmet Chef on Demand", "Express Check-in & VIP Lounge"]
    }
  ],

  travelOptions: [
    {
      id: "volvo_cab",
      name: "Premium AC Volvo + Local Private Sedan",
      type: "Comfort Road",
      priceDiff: 0,
      icon: "bus",
      description: "Comfortable semi-sleeper Volvo transit from nearest hub + private Swift Dzire/Etios cab for all local sightseeing."
    },
    {
      id: "train_sedan",
      name: "Vistadome / Toy Train + Chauffeur Sedan",
      type: "Scenic Heritage Rail",
      priceDiff: 4500,
      icon: "train",
      description: "Scenic glass-ceiling Vistadome or UNESCO Toy Train heritage rail seats with reserved pick-up/drop and dedicated cab."
    },
    {
      id: "flight_suv",
      name: "Flight (Economy) + Luxury SUV (Innova Crysta)",
      type: "Fast & Premium",
      priceDiff: 12000,
      icon: "plane",
      description: "Roundtrip airport flights included + chauffeur-driven spacious Toyota Innova Crysta throughout the tour."
    },
    {
      id: "self_drive_thar",
      name: "Flight + Self-Drive 4x4 Mahindra Thar / Jeep",
      type: "Adventure Freedom",
      priceDiff: 9500,
      icon: "compass",
      description: "Airport flight + fully insured 4x4 open-top/hardtop Mahindra Thar for ultimate mountain & beach exploration autonomy."
    },
    {
      id: "vip_yacht_heli",
      name: "VIP Charter / Luxury Island Yacht / Heli-Transfer",
      type: "Signature Luxury",
      priceDiff: 28000,
      icon: "sparkles",
      description: "VIP airport lounge, helicopter mountain hopper or private 2-hour coastal catamaran yacht sailing with champagne."
    }
  ],

  foodOptions: [
    {
      id: "ep",
      code: "EP",
      name: "European Plan (Room Only)",
      pricePerDay: 0,
      description: "Total dining freedom to explore local street delicacies, independent cafes, and hillside bakeries."
    },
    {
      id: "cp",
      code: "CP",
      name: "Continental Plan (Bed & Breakfast)",
      pricePerDay: 850,
      description: "Lavish daily morning buffet with Continental, North Indian, and regional specialties with fresh estate brew."
    },
    {
      id: "map",
      code: "MAP",
      name: "Modified American Plan (Breakfast + Dinner)",
      pricePerDay: 1950,
      description: "Popular choice! Hearty gourmet breakfast plus chef-curated 4-course dinner buffet or à la carte."
    },
    {
      id: "ap",
      code: "AP",
      name: "American Plan (All Meals: B + L + High Tea + D)",
      pricePerDay: 3200,
      description: "All-inclusive gourmet dining: lavish breakfast, lunch, sunset tea/snacks, and multi-cuisine dinner."
    },
    {
      id: "regional_gourmet",
      code: "REGIONAL",
      name: "Indigenous Regional Connoisseur Plan",
      pricePerDay: 2600,
      description: "Authentic gastronomic journey: Goan seafood & Bebinca / Nilgiri Badaga & Chettinad feasts / Himalayan Momos, Thukpa & Silver Needle Teas."
    },
    {
      id: "pure_veg_jain",
      code: "SATVIK",
      name: "Pure Vegetarian & Jain Gourmet Plan",
      pricePerDay: 2100,
      description: "100% vegetarian culinary assurance with certified Jain-friendly options prepared in dedicated kitchens."
    }
  ],

  packages: [
    // ==========================================
    // OOTY PACKAGES (8 Packages: 3 to 10 Days)
    // ==========================================
    {
      id: "ooty-3d-weekend",
      destinationId: "ooty",
      title: "Ooty Misty Weekend Retreat",
      durationDays: 3,
      durationNights: 2,
      basePrice: 11999,
      budgetCategory: "budget",
      rating: 4.8,
      reviewsCount: 142,
      tag: "Best for Quick Escapes",
      heroImage: "https://images.unsplash.com/photo-1589182373726-e4f658ab50f0?auto=format&fit=crop&w=800&q=80",
      gallery: [
        "https://images.unsplash.com/photo-1589182373726-e4f658ab50f0?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=800&q=80"
      ],
      description: "Escape the bustling city for 3 revitalizing days in Nilgiri's crisp mountain air. Cruise Ooty Lake, smell 20,000 roses in Government Rose Garden, and watch twilight envelop Doddabetta.",
      inclusions: ["Cozy Valley Hotel Stay", "Private Sightseeing Cab", "Daily Nilgiri Breakfast", "Boating Tickets Ooty Lake", "Entry Passes"],
      itinerary: [
        { day: 1, title: "Arrival in Ooty & Sunset at Ooty Lake", details: "Check-in, relax, afternoon stroll by Ooty Lake, scenic evening row boating, and colonial bazaar walk." },
        { day: 2, title: "Doddabetta Peak & Tea Factory Experience", details: "Ascend to Doddabetta Peak (2,637m), visit Nilgiri Tea Estate & Chocolate Factory with live tasting." },
        { day: 3, title: "Rose Garden & Departure", details: "Morning walk across the tiered Rose Gardens and Botanical Garden, shopping for Nilgiri eucalyptus oils, departure." }
      ]
    },
    {
      id: "ooty-4d-botanical",
      destinationId: "ooty",
      title: "Nilgiri Mist & Botanical Odyssey",
      durationDays: 4,
      durationNights: 3,
      basePrice: 17499,
      budgetCategory: "budget",
      rating: 4.7,
      reviewsCount: 98,
      tag: "Popular Family Choice",
      heroImage: "https://images.unsplash.com/photo-1571536802807-30451e3955d8?auto=format&fit=crop&w=800&q=80",
      gallery: [
        "https://images.unsplash.com/photo-1571536802807-30451e3955d8?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80"
      ],
      description: "An intimate 4-day immersion into Ooty's legendary flora, ancient Toda tribal settlements, Pine Forest walks, and scenic shooting point meadows.",
      inclusions: ["Deluxe Pine-View Stay", "Private Chauffeur Sedan", "All Breakfasts Included", "Pine Forest & Wenlock Downs Entry", "Toda Village Cultural Guide"],
      itinerary: [
        { day: 1, title: "Welcome to Nilgiris & Check-in", details: "Scenic drive up 36 hairpin bends, welcome tea, evening stroll through the Scottish-style stone streets." },
        { day: 2, title: "Botanical Wonders & Toda Heritage", details: "Explore 55-acre Government Botanical Gardens featuring a 20-million-year-old fossil tree and visit Toda hamlets." },
        { day: 3, title: "Pine Forest & Wenlock Downs (9th Mile)", details: "Walk among towering alpine pine trees, picnic on rolling green Wenlock meadows, photography at Kamaraj Sagar Dam." },
        { day: 4, title: "Wax World Museum & Farewell", details: "Visit Wax World Museum, artisan fudge tasting at King Star Bakery, drop-off at Coimbatore/Mettupalayam." }
      ]
    },
    {
      id: "ooty-5d-tea-trail",
      destinationId: "ooty",
      title: "Queen of Hills & Coonoor Tea Trail",
      durationDays: 5,
      durationNights: 4,
      basePrice: 24999,
      budgetCategory: "moderate",
      rating: 4.9,
      reviewsCount: 215,
      tag: "Bestseller",
      heroImage: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80",
      gallery: [
        "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1589182373726-e4f658ab50f0?auto=format&fit=crop&w=800&q=80"
      ],
      description: "Experience the twin jewels of the Nilgiris: Ooty and Coonoor. Board the historic UNESCO Toy Train, savor orthodox tea brewing, and witness Dolphin's Nose gorge panorama.",
      inclusions: ["Heritage Cottage Stay", "First Class Toy Train Tickets", "Chauffeur SUV", "High Tea at Highfield Estate", "Sim's Park Guided Walk"],
      itinerary: [
        { day: 1, title: "Arrival in Misty Ooty", details: "Arrival, traditional Nilgiri welcome drink, visit to St. Stephen's 1829 colonial church." },
        { day: 2, title: "UNESCO Toy Train Journey to Coonoor", details: "Board the Nilgiri Mountain Railway through 16 tunnels and 250 bridges to picturesque Coonoor." },
        { day: 3, title: "Sim's Park & Lamb's Rock in Coonoor", details: "Explore exotic botanical species in Sim's Park, marvel at tea slopes from Lamb's Rock, and gaze into Dolphin's Nose canyon." },
        { day: 4, title: "Pykara Waterfalls & Speedboat Cruise", details: "Excursion to pristine Pykara Falls, Toda sacred lake speedboat safari, and Nilgiri chocolate making session." },
        { day: 5, title: "Souvenir Shopping & Homeward Bound", details: "Handmade tea shopping, Nilgiri spices purchase, departure with sweet memories." }
      ]
    },
    {
      id: "ooty-6d-toy-train",
      destinationId: "ooty",
      title: "Nilgiri Mountain Railway & Emerald Lakes",
      durationDays: 6,
      durationNights: 5,
      basePrice: 32500,
      budgetCategory: "moderate",
      rating: 4.8,
      reviewsCount: 167,
      tag: "Nature & Train Enthusiast",
      heroImage: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80",
      gallery: [
        "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1571536802807-30451e3955d8?auto=format&fit=crop&w=800&q=80"
      ],
      description: "6 immersive days traversing untamed Nilgiri wilderness: the secluded blue waters of Emerald Lake, Avalanche Lake forest biosphere, and the iconic rack-and-pinion steam railway.",
      inclusions: ["Valley View Deluxe Rooms", "All-Wheel Drive Forest Safari", "Daily Breakfast & Dinner (MAP)", "Toy Train Experience", "Avalanche Forest Permit"],
      itinerary: [
        { day: 1, title: "Arrival & Ooty Town Orientation", details: "Check-in at mountain resort, evening walk through Charing Cross colonial square." },
        { day: 2, title: "The Blue Mountain Steam Train", details: "Full day railway experience between Ooty, Aruvankadu, and Wellington military cantonment." },
        { day: 3, title: "Untamed Avalanche Lake & Trout Hatchery", details: "Permitted eco-safari into dense Avalanche reserve forest, trout fishing demonstration, rhododendron trails." },
        { day: 4, title: "Emerald Lake & Tea Terraces", details: "Photographer's paradise at Emerald Lake with untouched emerald-green waters, picnic lunch by tea terraces." },
        { day: 5, title: "Kotagiri Mountain Trek & Catherine Falls", details: "Scenic drive to Kotagiri, trek to Catherine double-cascade waterfalls, organic honey tasting." },
        { day: 6, title: "Sunrise at Doddabetta & Departure", details: "Watch the morning clouds roll beneath your feet at Doddabetta, checkout and transfer." }
      ]
    },
    {
      id: "ooty-7d-colonial-romance",
      destinationId: "ooty",
      title: "Colonial Romance & Nilgiri Whispers",
      durationDays: 7,
      durationNights: 6,
      basePrice: 48999,
      budgetCategory: "luxury",
      rating: 4.9,
      reviewsCount: 180,
      tag: "Romantic Honeymoon",
      heroImage: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80",
      gallery: [
        "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1589182373726-e4f658ab50f0?auto=format&fit=crop&w=800&q=80"
      ],
      description: "Curated especially for couples and luxury seekers. Stay in a 19th-century British Raj manor, enjoy candlelit dinners beside roaring log fireplaces, and take private lake cruises.",
      inclusions: ["Heritage Suite with Stone Fireplace", "Private Mercedes / Crysta Chauffeur", "Candlelit 5-Course Dinner", "Couple's Ayurvedic Spa Session", "Toy Train Heritage Suite Tickets"],
      itinerary: [
        { day: 1, title: "Royal Welcome with Champagne & Roses", details: "Check-in to historic heritage manor, evening bonfire and acoustic live music." },
        { day: 2, title: "Private Tea Plantation & Cupping Session", details: "Private estate tour with master tea taster; sample rare white and silver tip teas." },
        { day: 3, title: "Romantic Coonoor & Droog Fort Trek", details: "Private chauffeur to Coonoor, romantic picnic lunch at secluded valley lookout." },
        { day: 4, title: "Avalanche Lake Luxury Camp & Horse Riding", details: "Exclusive lakeside horse riding in Avalanche valley, evening fondue dinner." },
        { day: 5, title: "Couple's Spa & Leisure Wellness Day", details: "Revitalizing 90-minute Ayurvedic warm herbal oil massage, heated infinity pool relaxation." },
        { day: 6, title: "Pykara Private Boating & Sunset Hilltop", details: "Private chartered boat on Pykara waters, champagne toast at 9th Mile sunset." },
        { day: 7, title: "Memorable Departure", details: "Leisurely breakfast, personalized Nilgiri gift hamper, luxury airport transfer." }
      ]
    },
    {
      id: "ooty-8d-biosphere-wildlife",
      destinationId: "ooty",
      title: "Nilgiri Biosphere & Mudumalai Wildlife",
      durationDays: 8,
      durationNights: 7,
      basePrice: 56999,
      budgetCategory: "luxury",
      rating: 4.8,
      reviewsCount: 125,
      tag: "Wildlife & Highlands",
      heroImage: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80",
      gallery: [
        "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80"
      ],
      description: "Combine the cool highlands of Ooty with the thrilling raw jungle of Mudumalai Tiger Reserve. Spot Asiatic elephants, Bengal tigers, and Nilgiri tahrs.",
      inclusions: ["Luxury Jungle Lodge + Hill Suite", "2 Mudumalai Open Jeep Safaris", "Naturalist Guide", "All Meals Included (AP)", "Sanctuary Entry Permits"],
      itinerary: [
        { day: 1, title: "Arrive in Ooty Highlands", details: "Highland check-in, orientation briefing on the Nilgiri Biosphere reserve." },
        { day: 2, title: "Botanical Gems & Doddabetta Ridge", details: "Doddabetta observatory, Government Rose and Botanical Gardens." },
        { day: 3, title: "Avalanche & Emerald Wilderness Exploration", details: "Offbeat safari into protected shola grasslands, birdwatching for Nilgiri flycatcher." },
        { day: 4, title: "Descent to Mudumalai Tiger Reserve", details: "Spectacular drive down the 36 hairpin Kalhatty Ghat road to dense Mudumalai forest." },
        { day: 5, title: "Mudumalai Dawn & Dusk Jungle Safaris", details: "Track elephants, gaur, leopards, and striped tigers with veteran forest guides." },
        { day: 6, title: "Theppakadu Elephant Camp & River Moyar", details: "Watch temple elephants bathing in Moyar river, hike along river gorge." },
        { day: 7, title: "Return to Ooty - Coonoor Tea Estates", details: "Return to cool hills, evening high tea at a vintage colonial club." },
        { day: 8, title: "Farewell Nilgiris", details: "Buffet breakfast, drop at Coimbatore International Airport." }
      ]
    },
    {
      id: "ooty-9d-tea-planters-retreat",
      destinationId: "ooty",
      title: "Royal Tea Planter's Grand Connoisseur",
      durationDays: 9,
      durationNights: 8,
      basePrice: 84999,
      budgetCategory: "ultra-luxury",
      rating: 5.0,
      reviewsCount: 76,
      tag: "Aristocratic Heritage",
      heroImage: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80",
      gallery: [
        "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80"
      ],
      description: "Live the life of an 1880s Scottish tea planter. Enjoy exclusive private access to hundred-year-old tea bungalows, private golf club privileges, and personal butler dining.",
      inclusions: ["Heritage Planter Bungalow (Private Butler)", "Private Innova Crysta / BMW", "Ooty Golf Club Day Access", "Rare Tea Tasting Flight", "Gourmet Chef Dinners"],
      itinerary: [
        { day: 1, title: "Planter's Welcome at Private Tea Estate", details: "Arrive at private gated colonial tea estate; traditional Nilgiri welcome with spiced tea." },
        { day: 2, title: "Private Tea Factory & Secret Cupping Room", details: "Learn the art of white, green, oolong, and black tea processing with the estate master." },
        { day: 3, title: "Round of Golf at Ooty Heritage 18-Hole Course", details: "Tee off at one of India's oldest golf courses surrounded by cedar and eucalyptus." },
        { day: 4, title: "First Class UNESCO Train to Wellington", details: "Private luxury compartment to Wellington, lunch at prestigious colonial officers' mess." },
        { day: 5, title: "Deep Forest Trek to Hidden Waterfalls", details: "Guided private trek to secluded Nilgiri cascades with gourmet picnic hamper." },
        { day: 6, title: "Toda Tribal Council Experience", details: "Respectful cultural exchange with Toda tribal elders; learn about sacred buffalo temples." },
        { day: 7, title: "Mukkurthi National Park Buffer Walk", details: "Spectacular high-altitude grasslands hike overlooking Kerala valley drop-offs." },
        { day: 8, title: "Chef's Table Gala Dinner Under the Stars", details: "Outdoor bonfire banquet with Nilgiri spiced lamb, artisanal cheeses, and fine wines." },
        { day: 9, title: "Royal Farewell & Chauffeur Transfer", details: "Handcrafted tea chest gift, private transfer to destination." }
      ]
    },
    {
      id: "ooty-10d-grand-odyssey",
      destinationId: "ooty",
      title: "The Ultimate 10-Day Nilgiri Grand Expedition",
      durationDays: 10,
      durationNights: 9,
      basePrice: 96999,
      budgetCategory: "ultra-luxury",
      rating: 4.9,
      reviewsCount: 89,
      tag: "Comprehensive Master Tour",
      heroImage: "https://images.unsplash.com/photo-1589182373726-e4f658ab50f0?auto=format&fit=crop&w=800&q=80",
      gallery: [
        "https://images.unsplash.com/photo-1589182373726-e4f658ab50f0?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80"
      ],
      description: "The definitive 10-day expedition across all four Nilgiri hill towns: Ooty, Coonoor, Kotagiri, and Gudalur, plus Mudumalai reserve and the Blue Mountain Railway.",
      inclusions: ["5-Star & Heritage Stays Throughout", "Private Luxury SUV", "All Meals & Fine Dining", "Every Sightseeing Ticket & Forest Permit", "Personal Tour Concierge"],
      itinerary: [
        { day: 1, title: "Ooty Arrival & Historic Orientation", details: "Check-in to 5-star mountain sanctuary; evening orientation." },
        { day: 2, title: "Colonial Ooty: Churches, Libraries & Lake", details: "St. Stephen's, Nilgiri Library, private lake tour." },
        { day: 3, title: "Doddabetta & Botanical Marvels", details: "Doddabetta summit, Italian garden, greenhouse floral exploration." },
        { day: 4, title: "Coonoor Splendor: Toy Train & Sim's Park", details: "Heritage rail to Coonoor, colonial bungalow walks." },
        { day: 5, title: "Kotagiri & Catherine Falls Trek", details: "Tranquil Kotagiri highlands, trek through sacred groves." },
        { day: 6, title: "Avalanche & Emerald Lake Untouched Trails", details: "Off-the-beaten-path day exploring virgin lakes and shola woods." },
        { day: 7, title: "Descent to Mudumalai National Park", details: "Jungle check-in, sunset river safari." },
        { day: 8, title: "Tiger & Elephant Tracking Safari", details: "Full day wildlife discovery with senior wildlife biologist." },
        { day: 9, title: "Pykara Lake, Shooting Meadows & Farewell Gala", details: "Speedboat ride on Pykara, Wenlock downs stroll, farewell banquet." },
        { day: 10, title: "Departure with Nilgiri Memories", details: "Breakfast, artisanal souvenir box, airport drop." }
      ]
    },

    // ==========================================
    // GOA PACKAGES (8 Packages: 3 to 10 Days)
    // ==========================================
    {
      id: "goa-3d-beach-break",
      destinationId: "goa",
      title: "Goa Quick Sun & Sea Getaway",
      durationDays: 3,
      durationNights: 2,
      basePrice: 9999,
      budgetCategory: "budget",
      rating: 4.7,
      reviewsCount: 310,
      tag: "Weekend Favorite",
      heroImage: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=800&q=80",
      gallery: [
        "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80"
      ],
      description: "Quick 3-day beach therapy in vibrant North Goa. Relax on Calangute and Baga sands, dance at beach shacks, and enjoy a sunset cruise on the Mandovi River.",
      inclusions: ["Beachfront Resort Stay", "Mandovi River Cruise Ticket", "Airport/Station Pick-up & Drop", "Daily Tropical Breakfast", "Sightseeing Cab"],
      itinerary: [
        { day: 1, title: "Arrival in Goa & Baga Beach Vibe", details: "Check-in near the beach, relax on sunbeds at Baga, evening candlelit beach shack dinner." },
        { day: 2, title: "Aguada Fort & Mandovi Sunset Cruise", details: "Visit 17th-century Portuguese Aguada Fort and lighthouse; 1-hour sunset cruise with live Goan folk dance." },
        { day: 3, title: "Anjuna Flea Market & Departure", details: "Browse bohemian handicrafts at Anjuna, enjoy fresh coconut water, airport departure." }
      ]
    },
    {
      id: "goa-4d-watersports",
      destinationId: "goa",
      title: "North Goa Thrills & Water Sports Fiesta",
      durationDays: 4,
      durationNights: 3,
      basePrice: 16999,
      budgetCategory: "budget",
      rating: 4.8,
      reviewsCount: 220,
      tag: "Youth & Action",
      heroImage: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800&q=80",
      gallery: [
        "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=800&q=80"
      ],
      description: "4 adrenaline-packed days featuring parasailing over the Arabian Sea, jet-skiing, bumper rides, scuba diving, and buzzing club nights in Candolim and Vagator.",
      inclusions: ["4-Star Pool Resort", "5-in-1 Water Sports Combo", "Private AC Cab", "Complimentary Scuba Dive Video", "Daily Breakfast"],
      itinerary: [
        { day: 1, title: "Welcome to Goa & Candolim Beach", details: "Arrive, check into pool resort, afternoon relaxation at Candolim, sunset cocktail." },
        { day: 2, title: "High-Octane Water Sports at Calangute", details: "Parasailing with dip, jet-ski ride, banana boat, bumper ride, and speed boat thrill." },
        { day: 3, title: "Grande Island Scuba & Dolphin Safari", details: "Boat safari to Grande Island, snorkel among coral reefs, spot playful dolphins, beach BBQ lunch." },
        { day: 4, title: "Chapora Fort (Dil Chahta Hai) & Departure", details: "Panoramic views from Chapora Fort overlooking Vagator, souvenir shopping, departure." }
      ]
    },
    {
      id: "goa-5d-south-heritage",
      destinationId: "goa",
      title: "South Goa Serenity & Portuguese Heritage",
      durationDays: 5,
      durationNights: 4,
      basePrice: 26500,
      budgetCategory: "moderate",
      rating: 4.9,
      reviewsCount: 188,
      tag: "Tranquil & Cultural",
      heroImage: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
      gallery: [
        "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=800&q=80"
      ],
      description: "Discover the peaceful, romantic soul of South Goa. White sands of Colva & Palolem, UNESCO Basilica of Bom Jesus, and the colorful pastel Latin Quarter of Fontainhas.",
      inclusions: ["South Goa Boutique Resort", "Fontainhas Guided Heritage Walk", "Chauffeur Driven AC Sedan", "Daily Breakfast & Dinner", "Spice Plantation Tour & Lunch"],
      itinerary: [
        { day: 1, title: "Arrive South Goa & Colva Beach Sunset", details: "Check-in to lush coastal retreat, unhurried sunset walk along Colva's tranquil shoreline." },
        { day: 2, title: "Old Goa Churches & Fontainhas Latin Quarter", details: "Explore Basilica of Bom Jesus, Se Cathedral, followed by a walk through Lisbon-like Fontainhas with azulejos tiles." },
        { day: 3, title: "Sahakari Spice Plantation & Traditional Feast", details: "Aromatic spice plantation tour with elephant bathing, authentic Goan lunch served on banana leaves." },
        { day: 4, title: "Crescent Palolem Beach & Butterfly Beach Boat", details: "Relax at palm-fringed Palolem, take a boat to hidden Butterfly Beach, kayak through mangroves." },
        { day: 5, title: "Cabo de Rama Fort & Farewell", details: "Visit dramatic clifftop Cabo de Rama Fort overlooking turquoise bays, airport drop." }
      ]
    },
    {
      id: "goa-6d-dudhsagar-spice",
      destinationId: "goa",
      title: "Goa Waterfalls, Spices & Coastal Vistas",
      durationDays: 6,
      durationNights: 5,
      basePrice: 34999,
      budgetCategory: "moderate",
      rating: 4.8,
      reviewsCount: 174,
      tag: "Nature & Adventure",
      heroImage: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=800&q=80",
      gallery: [
        "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80"
      ],
      description: "Witness the roaring milky cascades of Dudhsagar Waterfalls via jungle 4x4 Jeep safari, swim in freshwater pools, and explore both North & South Goa coastlines.",
      inclusions: ["4-Star Deluxe Beach Resort", "Dudhsagar 4x4 Jeep Safari with Lifejackets", "All Breakfasts Included", "Private AC Cab Throughout", "Goan Cooking Class Experience"],
      itinerary: [
        { day: 1, title: "Arrival in Goa & Beach Relaxation", details: "Check-in, evening breeze at Morjim beach known for Olive Ridley sea turtles." },
        { day: 2, title: "The Roar of Dudhsagar Waterfalls", details: "Jeep safari across rivers and rocky terrain inside Bhagwan Mahavir Wildlife Sanctuary to Dudhsagar; swim in the pool." },
        { day: 3, title: "Spice Plantation & Heritage Houses of Chandor", details: "Tropical spice garden tour, visit to 450-year-old Braganza Mansion in Chandor." },
        { day: 4, title: "North Goa Coastal Forts & Cliff Cafes", details: "Sinquerim Fort, Reis Magos, evening sunset cocktails at clifftop cafe in Vagator." },
        { day: 5, title: "Goan Culinary Workshop & Divar Island", details: "Cook authentic Goan prawn balchão & vindaloo, ferry ride across peaceful Divar Island." },
        { day: 6, title: "Leisure Morning & Departure", details: "Final swim in the sea, duty-free feni & cashew shopping, airport transfer." }
      ]
    },
    {
      id: "goa-7d-romantic-yacht",
      destinationId: "goa",
      title: "Romantic Sands & Private Yacht Voyage",
      durationDays: 7,
      durationNights: 6,
      basePrice: 52999,
      budgetCategory: "luxury",
      rating: 4.9,
      reviewsCount: 160,
      tag: "Romantic Honeymoon",
      heroImage: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800&q=80",
      gallery: [
        "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80"
      ],
      description: "Indulge in 7 days of tropical luxury: private 2-hour chartered yacht cruise with sparkling wine, luxury 5-star beachfront resort, private beach cabanas, and couples massage.",
      inclusions: ["5-Star Beachfront Resort", "2-Hour Private Luxury Catamaran Yacht", "Candlelit Beach Dinner with Wine", "60-Min Couples Spa", "Private Chauffeur Car"],
      itinerary: [
        { day: 1, title: "VIP Airport Pick-up & Coastal Check-in", details: "Arrive at 5-star resort, chilled tender coconut welcome, sunset oceanfront walk." },
        { day: 2, title: "Private Chartered Yacht on Arabian Sea", details: "Sail out from Dona Paula on a private yacht, dolphin watching, champagne toast at sunset." },
        { day: 3, title: "Fontainhas Photography Walk & Fine Dining", details: "Private photographer session in Latin Quarter, lunch at century-old heritage tavern." },
        { day: 4, title: "Couples Ayurveda Spa & Infinity Pool", details: "Full body aromatic massage, steam, and leisurely relaxation in private beach cabana." },
        { day: 5, title: "Chorão Island Bird Sanctuary & Kayaking", details: "Dr. Salim Ali Bird Sanctuary mangrove kayak tour, spotting kingfishers and otters." },
        { day: 6, title: "Candlelit 4-Course Private Beach Dinner", details: "Torches on the sand, personalized chef menu with lobster & seafood delicacies." },
        { day: 7, title: "Departure with Sun-Kissed Memories", details: "Leisure breakfast, airport drop in luxury vehicle." }
      ]
    },
    {
      id: "goa-8d-sun-surf-culture",
      destinationId: "goa",
      title: "Goa 360° Sun, Surf & Portuguese Soul",
      durationDays: 8,
      durationNights: 7,
      basePrice: 62000,
      budgetCategory: "luxury",
      rating: 4.8,
      reviewsCount: 140,
      tag: "Complete Goa Experience",
      heroImage: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=800&q=80",
      gallery: [
        "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80"
      ],
      description: "An extensive 8-day tour blending North Goa's bohemian zest with South Goa's unblemished beaches, Dudhsagar jungle, and historic Indo-Portuguese mansions.",
      inclusions: ["Twin Stays: 4 Nights North + 3 Nights South", "Private Innova Crysta", "All Breakfasts + 3 Dinners", "All Excursions & Safari Passes", "Personal Guide"],
      itinerary: [
        { day: 1, title: "Arrive North Goa & Vagator Sunsets", details: "Check into North Goa resort, catch sunset at HillTop." },
        { day: 2, title: "Water Sports & Anjuna Markets", details: "Thrilling jet-skiing and parasailing; evening flea market." },
        { day: 3, title: "Fort Aguada & Panjim Promenade", details: "Lighthouse, historical bastions, casino boulevard." },
        { day: 4, title: "Dudhsagar Waterfall Jeep Expedition", details: "Excursion to the western ghats waterfall, swim in the lake." },
        { day: 5, title: "Shift to South Goa & Luxury Resort", details: "Check-in to serene South Goa resort, relaxing beach afternoon." },
        { day: 6, title: "Palolem, Butterfly Beach & Kayaking", details: "Crescent beach relaxation and backwater kayaking." },
        { day: 7, title: "Old Goa Heritage & Latin Mansions", details: "Menezes Braganza mansion, Se Cathedral, gala Goan dinner." },
        { day: 8, title: "Departure", details: "Morning beach yoga, breakfast, transfer to Dabolim or MOPA airport." }
      ]
    },
    {
      id: "goa-9d-riviera-villa",
      destinationId: "goa",
      title: "Goan Riviera & Private Beachfront Villa",
      durationDays: 9,
      durationNights: 8,
      basePrice: 89000,
      budgetCategory: "ultra-luxury",
      rating: 5.0,
      reviewsCount: 65,
      tag: "Ultra Luxury",
      heroImage: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80",
      gallery: [
        "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=800&q=80"
      ],
      description: "Private luxury villa living with dedicated chef and butler. Enjoy sunrise yoga on private sands, chartered catamaran voyages, and private vineyard/feni distillery tastings.",
      inclusions: ["Private Luxury Villa with Pool", "Personal Butler & Private Chef", "BMW/Mercedes Chauffeur", "Private Sunset Catamaran Sail", "Artisanal Feni Cellar Tasting"],
      itinerary: [
        { day: 1, title: "VIP Private Airport Transfer & Villa Welcome", details: "Arrival, villa orientation, chilled champagne and oyster bar." },
        { day: 2, title: "Private Beach Cabana & Wellness Yoga", details: "Morning seaside yoga masterclass, lazy afternoon by private pool." },
        { day: 3, title: "Private Yacht to Secluded Islands", details: "4-hour chartered voyage with snorkelling gear and onboard barbecue." },
        { day: 4, title: "Art & Heritage Curated Tour", details: "Private historian guide through Mario Miranda gallery and restored mansions." },
        { day: 5, title: "Dudhsagar Helicopter Tour & Waterfall Views", details: "Aerial panoramic helicopter flyover of Western Ghats waterfalls." },
        { day: 6, title: "Artisanal Cashew Feni Distillation Experience", details: "Visit an organic heritage distillery in Valpoi; sample barrel-aged feni." },
        { day: 7, title: "In-Villa Gourmet Seafood Barbecue", details: "Chef prepares king prawns, red snapper, and crab feast on your lawn." },
        { day: 8, title: "Sunset Standup Paddleboarding & Beach Club", details: "Private SUP lessons, VIP table at premier beachfront lounge." },
        { day: 9, title: "Fond Farewell", details: "Champagne breakfast, farewell gifts, VIP airport departure." }
      ]
    },
    {
      id: "goa-10d-grand-fiesta",
      destinationId: "goa",
      title: "The Ultimate 10-Day Tropical Goa Grand Fiesta",
      durationDays: 10,
      durationNights: 9,
      basePrice: 99999,
      budgetCategory: "ultra-luxury",
      rating: 4.9,
      reviewsCount: 112,
      tag: "All-Inclusive Grand Tour",
      heroImage: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
      gallery: [
        "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800&q=80"
      ],
      description: "The complete 10-day celebration of Goa from north to south, sea to summits. Scuba, yachts, wildlife, Portuguese gastronomy, casino night, and beachside serenity.",
      inclusions: ["5-Star Beach Resorts & Heritage Villas", "All Meals Included (Gourmet AP)", "Private Yacht Charter & Scuba", "Dedicated Luxury Vehicle", "VIP Casino Entry with Chips"],
      itinerary: [
        { day: 1, title: "Arrival & North Goa Check-in", details: "Oceanview suite check-in, seaside welcome dinner." },
        { day: 2, title: "Fort Aguada, Chapora & North Beaches", details: "Historic ramparts and sun-lounging on Morjim." },
        { day: 3, title: "Water Sports & High-Seas Adventure", details: "Jet ski, parasailing, and private speedboat safari." },
        { day: 4, title: "Grande Island Scuba Diving & Coral Safari", details: "Underwater dive with PADI instructors, dolphin sighting." },
        { day: 5, title: "Panjim Capital, Latin Quarter & Casino Night", details: "Fontainhas walk, evening high-stakes offshore casino experience." },
        { day: 6, title: "Dudhsagar Waterfall Jungle Trek", details: "Deep forest Jeep expedition to the roaring cascade." },
        { day: 7, title: "Transition to South Goa: Palolem & Agonda", details: "Pristine white sand bays, sunset kayaking." },
        { day: 8, title: "Spice Farm & Portuguese Mansions", details: "Organic spice farm lunch, 400-year-old heritage villas." },
        { day: 9, title: "Private Sunset Yacht & Gala Dinner", details: "Champagne cruise, gala beachside barbecue with live music." },
        { day: 10, title: "Departure with Sun & Soul", details: "Leisurely brunch, departure transfer to airport." }
      ]
    },

    // ==========================================
    // DARJEELING PACKAGES (8 Packages: 3 to 10 Days)
    // ==========================================
    {
      id: "darj-3d-himalayan-glimpse",
      destinationId: "darjeeling",
      title: "Darjeeling Himalayan Glimpse & Sunrise",
      durationDays: 3,
      durationNights: 2,
      basePrice: 10999,
      budgetCategory: "budget",
      rating: 4.8,
      reviewsCount: 260,
      tag: "Classic Himalayan Break",
      heroImage: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=800&q=80",
      gallery: [
        "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80"
      ],
      description: "Witness the legendary sunrise over the snow-capped peak of Mt. Kanchenjunga from Tiger Hill (2,590m), visit ancient Ghoom Monastery, and ride the Darjeeling Himalayan Railway.",
      inclusions: ["Mountain View Hotel Stay", "Tiger Hill Sunrise 4AM Cab", "Daily Himalayan Breakfast", "Toy Train Joyride Tickets", "Sightseeing Cab"],
      itinerary: [
        { day: 1, title: "Arrival via Bagdogra/NJP & The Mall (Chowrasta)", details: "Scenic uphill drive through tea hills, check-in, evening tea and stroll around historic Chowrasta Mall." },
        { day: 2, title: "Tiger Hill Sunrise & Ghoom Monastery", details: "4:00 AM wake up for Tiger Hill golden sunrise over Kanchenjunga; visit Batasia Loop and 1850 Ghoom Monastery." },
        { day: 3, title: "Tea Tasting & Departure", details: "Sample first-flush Darjeeling teas at Nathmulls, souvenir shopping, departure drive down to Bagdogra." }
      ]
    },
    {
      id: "darj-4d-kanchenjunga-clouds",
      destinationId: "darjeeling",
      title: "Kanchenjunga Clouds & Happy Valley Tea Trail",
      durationDays: 4,
      durationNights: 3,
      basePrice: 16499,
      budgetCategory: "budget",
      rating: 4.7,
      reviewsCount: 145,
      tag: "Tea & Panorama",
      heroImage: "https://images.unsplash.com/photo-1571536802807-30451e3955d8?auto=format&fit=crop&w=800&q=80",
      gallery: [
        "https://images.unsplash.com/photo-1571536802807-30451e3955d8?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=800&q=80"
      ],
      description: "4-day deep dive into Darjeeling's tea heritage at Happy Valley (est. 1854), the Padmaja Naidu Himalayan Zoo (Red Panda breeding center), and the Tibetan Refugee Self-Help Centre.",
      inclusions: ["Deluxe Kanchenjunga-Facing Room", "Private Chauffeur Sedan", "All Breakfasts Included", "Himalayan Zoo & Mountaineering Institute Entry", "Tea Garden Walk"],
      itinerary: [
        { day: 1, title: "Arrival in the Hill Station & Glenary's", details: "Arrival, check-in, visit Glenary's 100-year-old bakery for apple pie and Darjeeling black tea." },
        { day: 2, title: "Happy Valley Tea Garden & Plucking Experience", details: "Walk among manicured slopes, learn two-leaves-and-a-bud plucking technique, factory processing." },
        { day: 3, title: "Padmaja Naidu Zoo & Mountaineering Institute", details: "See endangered snow leopards, red pandas, and Himalayan black bears; visit Tenzing Norgay's Everest museum." },
        { day: 4, title: "Japanese Peace Pagoda & Farewell", details: "Visit pristine Japanese Peace Pagoda with panoramic valley views, transfer to NJP/Bagdogra." }
      ]
    },
    {
      id: "darj-5d-heritage-train",
      destinationId: "darjeeling",
      title: "UNESCO Toy Train & Tibetan Monasteries",
      durationDays: 5,
      durationNights: 4,
      basePrice: 25999,
      budgetCategory: "moderate",
      rating: 4.9,
      reviewsCount: 198,
      tag: "Bestseller Heritage",
      heroImage: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=800&q=80",
      gallery: [
        "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1589182373726-e4f658ab50f0?auto=format&fit=crop&w=800&q=80"
      ],
      description: "Ride the steam locomotive of the UNESCO Darjeeling Himalayan Railway, spin prayer wheels at Bhutia Busty monastery, ride the Rangeet Valley Ropeway cable car, and savor Tibetan momos.",
      inclusions: ["Colonial Heritage Hotel", "Steam Toy Train First Class Tickets", "Rangeet Ropeway Cable Car Passes", "Daily Breakfast & Dinner", "Dedicated Chauffeur"],
      itinerary: [
        { day: 1, title: "Arrive in the Cloud Kingdom", details: "Arrive, check into heritage mountain lodge, sip welcome Muscatel tea overlooking Mt. Kanchenjunga." },
        { day: 2, title: "Tiger Hill Sunrise & Steam Train Joyride", details: "Sunrise at Tiger Hill, steam locomotive joyride around Batasia Loop memorial." },
        { day: 3, title: "Rangeet Valley Ropeway & Rock Garden", details: "Cable car ride gliding over lush green tea gardens down into the valley; visit Chunnu Summer Falls & Rock Garden." },
        { day: 4, title: "Bhutia Busty & Dali Monastery Chants", details: "Morning meditation at Dali Monastery with Buddhist monks, explore Tibetan handicrafts." },
        { day: 5, title: "Himalayan Souvenirs & Homeward Journey", details: "Shop for handwoven pashminas, Silver Needle teas, and Buddhist singing bowls before departure." }
      ]
    },
    {
      id: "darj-6d-mirik-lake",
      destinationId: "darjeeling",
      title: "Darjeeling & Mirik Alpine Lake Serenade",
      durationDays: 6,
      durationNights: 5,
      basePrice: 33500,
      budgetCategory: "moderate",
      rating: 4.8,
      reviewsCount: 152,
      tag: "Lakes & Hills",
      heroImage: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80",
      gallery: [
        "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=800&q=80"
      ],
      description: "6 scenic days combining the majesty of Darjeeling with the tranquil pine-lined waters of Mirik Lake. Cross Indo-Nepal border viewpoints at Pasupati Nagar.",
      inclusions: ["Deluxe Valley Resort", "Excursion to Mirik Lake with Boating", "Indo-Nepal Border Pass Permit", "Daily Breakfast & Dinner", "Private Chauffeur Sedan"],
      itinerary: [
        { day: 1, title: "Arrival & Darjeeling Sunset", details: "Check-in, relax by the fire, twilight viewing of the snow peaks." },
        { day: 2, title: "Tiger Hill Sunrise & Ghoom Heritage", details: "Golden morning rays on Kanchenjunga, Yiga Choeling monastery." },
        { day: 3, title: "Mirik Lake & Orange Orchards Day Tour", details: "Drive through cardamon and tea valleys to Mirik Lake; walk across Indreni arched bridge and ride pedal boats." },
        { day: 4, title: "Pasupati Nagar Indo-Nepal Border & Tingling", details: "Visit Pasupati Nagar market in Nepal, photography at Tingling tea viewpoint." },
        { day: 5, title: "Darjeeling Himalayan Ropeway & Local Flavors", details: "Ropeway cable car, momo making class, dinner at traditional Tibetan restaurant." },
        { day: 6, title: "Farewell Himalayas", details: "Breakfast with panoramic peaks, descent to Bagdogra." }
      ]
    },
    {
      id: "darj-7d-singalila-pine",
      destinationId: "darjeeling",
      title: "Singalila Foothills & Pine Valley Retreat",
      durationDays: 7,
      durationNights: 6,
      basePrice: 49999,
      budgetCategory: "luxury",
      rating: 4.9,
      reviewsCount: 138,
      tag: "Himalayan Splendor",
      heroImage: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80",
      gallery: [
        "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=800&q=80"
      ],
      description: "A luxury mountain retreat exploring Singalila National Park viewpoints (Manebhanjan, Tonglu), ancient pine forests, organic Himalayan farms, and cozy fireside evenings.",
      inclusions: ["Boutique Mountain Chalet Stay", "Singalila Buffer 4x4 Vintage Land Rover Safari", "All Meals Included", "Certified Himalayan Naturalist", "Toy Train Joyride"],
      itinerary: [
        { day: 1, title: "Arrival in Darjeeling & Welcome High Tea", details: "Arrive at boutique alpine chalet, personalized copper kettle welcome tea." },
        { day: 2, title: "Tiger Hill Sunrise & Himalayan Zoo", details: "Watch the sun illuminate Everest and Kanchenjunga; meet red pandas and snow leopards." },
        { day: 3, title: "Manebhanjan & Vintage 1950s Land Rover Safari", details: "Board historic British Land Rover uphill toward Singalila ridge for jaw-dropping Nepal mountain vistas." },
        { day: 4, title: "Lamahatta Eco Park & Pine Tree Meditation", details: "Tranquil walk through towering Dhupi pines and prayer flag sacred lake at Lamahatta." },
        { day: 5, title: "Happy Valley Organic Tea Masterclass", details: "Full day inside artisanal tea estate, harvest rare leaves, taste single-estate flushes." },
        { day: 6, title: "Fireside Himalayan Barbecue & Folk Dance", details: "Traditional Nepali Gorkha cultural dance, fireside dinner with local spirits." },
        { day: 7, title: "Departure", details: "Sunrise breakfast, descent with tea gift packs." }
      ]
    },
    {
      id: "darj-8d-colonial-artist",
      destinationId: "darjeeling",
      title: "Colonial Artist & Himalayan Monasteries",
      durationDays: 8,
      durationNights: 7,
      basePrice: 58500,
      budgetCategory: "luxury",
      rating: 4.9,
      reviewsCount: 94,
      tag: "Art, History & Wellness",
      heroImage: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=800&q=80",
      gallery: [
        "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80"
      ],
      description: "Immerse yourself in Darjeeling's literary and artistic heritage: stay in heritage bungalows where Mark Twain and British governors rested, with private monastery tours.",
      inclusions: ["Windamere / Heritage Luxury Suite", "Private Chauffeur Innova", "Tibetan Thangka Painting Session", "Monastery Meditation Guide", "Fine Dining Dinners"],
      itinerary: [
        { day: 1, title: "Arrival at Historic Heritage Hotel", details: "Check-in to historic colonial suites, evening Victorian candlelit dinner." },
        { day: 2, title: "Sunrise at Tiger Hill & Batasia War Memorial", details: "Panoramic view of Everest, Lhotse, and Kanchenjunga massif." },
        { day: 3, title: "Darjeeling Himalayan Railway Private Joyride", details: "Steam rail joyride to Ghoom and back, railway museum visit." },
        { day: 4, title: "Thangka Sacred Painting Workshop", details: "Private session with master Tibetan Thangka artist; take home your art." },
        { day: 5, title: "Mirik Lake & Kurseong Dowhill Forest", details: "Visit Kurseong's pine woods, scenic viewpoints, and tea castles." },
        { day: 6, title: "Makaibari Organic Tea Estate Visit", details: "World's oldest tea factory, meet the tea pluckers, bio-dynamic agriculture demo." },
        { day: 7, title: "Tibetan Herbal Spa & Leisure Mall Walk", details: "Herbal steam bath, leisurely shopping for Tibetan silver jewelry and turquoise." },
        { day: 8, title: "Farewell to the Hills", details: "Breakfast overlooking the misty valley, departure transfer." }
      ]
    },
    {
      id: "darj-9d-tea-connoisseur",
      destinationId: "darjeeling",
      title: "Grand Himalayan Tea Connoisseur & Estate Estate",
      durationDays: 9,
      durationNights: 8,
      basePrice: 87000,
      budgetCategory: "ultra-luxury",
      rating: 5.0,
      reviewsCount: 72,
      tag: "Ultra Luxury Estate",
      heroImage: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80",
      gallery: [
        "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=800&q=80"
      ],
      description: "Live inside Glenburn / Makaibari Tea Estates in private luxury planter suites. Indulge in private riverside barbecues, tea sommelier sessions, and unobstructed views of Mt. Kanchenjunga.",
      inclusions: ["Private Tea Estate Luxury Bungalow", "Dedicated Personal Butler & Private Chef", "All Gourmet Meals & High Teas", "Private Innova Crysta", "Riverside Glenburn Camp Lunch"],
      itinerary: [
        { day: 1, title: "Helicopter / Luxury Transfer to Tea Estate", details: "Arrival at private tea sanctuary, afternoon tea on the veranda." },
        { day: 2, title: "A Day in the Life of a Tea Planter", details: "Join estate manager on morning tea inspection, private cupping room tasting." },
        { day: 3, title: "Riverside Hike & Glenburn Sandy Beach Barbecue", details: "Walk down through forests to River Rungeet, chef-cooked barbecue on river pebbles." },
        { day: 4, title: "Darjeeling Town & UNESCO Steam Train VIP Ride", details: "Private luxury rail joyride, Chowrasta stroll, private box at Glenary's." },
        { day: 5, title: "Tiger Hill VIP Viewpoint & Himalayan Zoo", details: "Exclusive non-crowded dawn view of Kanchenjunga, private tour of snow leopard facility." },
        { day: 6, title: "Simring Valley Organic Village Walk", details: "Gentle walk through cardamom groves and mountain villages, interact with villagers." },
        { day: 7, title: "Herbal Mountain Wellness & Fireside Banquet", details: "Tea leaf scrub spa treatment, formal dinner with colonial silver tableware." },
        { day: 8, title: "Lamahatta Forest & Monastic Blessings", details: "Visit sacred mountain lake, special blessing ceremony by senior Lama." },
        { day: 9, title: "Royal Departure", details: "Estate gifts of First Flush Reserve tea, luxury transfer to airport." }
      ]
    },
    {
      id: "darj-10d-grand-expedition",
      destinationId: "darjeeling",
      title: "The Kanchenjunga 10-Day Grand Himalayan Odyssey",
      durationDays: 10,
      durationNights: 9,
      basePrice: 98999,
      budgetCategory: "ultra-luxury",
      rating: 5.0,
      reviewsCount: 88,
      tag: "The Definitive Himalayan Tour",
      heroImage: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=800&q=80",
      gallery: [
        "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1571536802807-30451e3955d8?auto=format&fit=crop&w=800&q=80"
      ],
      description: "The complete 10-day Himalayan master journey across Darjeeling, Mirik, Kurseong, and Kalimpong foothills. Experience every facet of tea, heritage, monastic serenity, and snow panoramas.",
      inclusions: ["5-Star & Heritage Boutique Suites", "Dedicated Luxury Chauffeur Vehicle", "All Meals & Culinary Experiences Included", "All Permits, Entries, & VIP Joyride", "Full-Time Senior Himalayan Naturalist"],
      itinerary: [
        { day: 1, title: "Arrival in the Mist Kingdom", details: "Welcome at Bagdogra, scenic transfer, champagne evening in Darjeeling." },
        { day: 2, title: "The Golden Kanchenjunga Sunrise", details: "Tiger Hill dawn spectacle, Batasia Loop, Ghoom monastery." },
        { day: 3, title: "UNESCO Steam Locomotive Experience", details: "Joyride through the clouds on the 140-year-old narrow gauge line." },
        { day: 4, title: "Tea Heritage: Happy Valley & Tasting Salon", details: "Deep exploration of tea plucking and artisanal fermentation." },
        { day: 5, title: "Alpine Waters of Mirik Lake & Indo-Nepal Ridge", details: "Boat ride on pine-fringed Mirik Lake, border market exploration." },
        { day: 6, title: "Excursion to Kurseong 'Land of White Orchids'", details: "Visit Dow Hill, Eagle's Crag, Makaibari heritage factory." },
        { day: 7, title: "Lamahatta Forest & High-Altitude Lake Trek", details: "Walk through pine groves, prayer flag ceremony, eco-homestead lunch." },
        { day: 8, title: "Tibetan Arts, Crafts & Monastic Life", details: "Self-help center, carpet weaving, butter lamp lighting at Dali monastery." },
        { day: 9, title: "Chef's Table Himalayan Gala Feast", details: "10-course celebration feast featuring Tibetan, Nepali, and Anglo-Indian delicacies." },
        { day: 10, title: "Himalayan Farewell", details: "Morning coffee facing Kanchenjunga, departure transfer with memories of a lifetime." }
      ]
    }
  ],

  testimonials: [
    {
      name: "Dr. Ananya Sharma",
      city: "Bengaluru",
      destination: "Ooty 7D Colonial Romance",
      rating: 5,
      review: "The glassmorphic interface made choosing packages so effortless! Our stay in the 19th-century colonial tea bungalow in Ooty was pure magic. The private fireplace and tea tastings were beyond expectations.",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80"
    },
    {
      name: "Vikram & Priya Malhotra",
      city: "Mumbai",
      destination: "Goa 7D Romantic Yacht",
      rating: 5,
      review: "The private catamaran yacht cruise at sunset in Goa was the highlight of our anniversary. Everything was seamlessly arranged—from our beachfront villa to the Portuguese cooking class.",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80"
    },
    {
      name: "Rajesh Mukherjee",
      city: "Kolkata",
      destination: "Darjeeling 5D Heritage Train",
      rating: 5,
      review: "Watching Mt. Kanchenjunga turn from purple to molten gold at Tiger Hill brought tears to our eyes. Lumina's Vistadome toy train booking was flawless. High marks for food customisation!",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80"
    }
  ]
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = TOURISM_DATA;
}
