const fs = require('fs');
const path = require('path');

const tnDir = path.resolve(__dirname, '../apps/web/public/data/destinations/India/TamilNadu');
const indexPath = path.resolve(__dirname, '../apps/web/public/data/destinations/destinations-index.json');

if (!fs.existsSync(tnDir)) {
  fs.mkdirSync(tnDir, { recursive: true });
}

function proxyImg(url) {
  return `/api/v1/explore/image-proxy?url=${encodeURIComponent(url)}`;
}

// ─────────────────────────────────────────────────────────────────────────────
// COMPREHENSIVE TAMIL NADU DESTINATIONS WITH 8-15 SPOTS & HIDDEN GEMS EACH
// ─────────────────────────────────────────────────────────────────────────────

const destinations = [
  {
    id: "tn-ooty-01",
    slug: "ooty",
    name: "Ooty (Udhagamandalam)",
    state: "Tamil Nadu",
    country: "India",
    category: "Hill Stations",
    budget: "Mid-range",
    rating: 4.8,
    reviewCount: 185000,
    coordinates: { lat: 11.4102, lng: 76.6950 },
    altitude: 2240,
    coverImage: proxyImg("https://upload.wikimedia.org/wikipedia/commons/4/41/Nilgiri_Mountain_Railway_steam_locomotive.jpg"),
    description: "The 'Queen of Hill Stations' nestled in the blue Nilgiri Mountains. Famous for the UNESCO Nilgiri Mountain Railway, emerald tea estates, colonial bungalows, misty peaks, and dense shola forest reserves.",
    history: "Inhabited by the indigenous Toda tribe for millennia, Ooty was established as a British summer sanctuary in 1823 by John Sullivan. The iconic rack-and-pinion steam railway was completed in 1908 and granted UNESCO World Heritage status in 2005.",
    bestSeason: "Oct–May",
    idealDuration: "3–4 days",
    temperature: "10°C–22°C (Chilly nights, pleasant days)",
    nearestAirport: "Coimbatore International Airport (CJB) — 88 km (2.5 hrs)",
    nearestRailwayStation: "Udhagamandalam Railway Station (Toy Train) / Mettupalayam (46 km)",
    nearestBusStand: "Ooty Central Bus Stand (Direct buses from Chennai, Bangalore, Coimbatore)",
    transport: "Taxis, auto-rickshaws, rented scooters, and the Nilgiri Mountain Railway connect all sightseeing points. State buses run frequently between Ooty, Coonoor, and Kotagiri.",
    weather: "Cool and pleasant throughout summer; misty and romantic during monsoons; brisk winters with morning frost (Dec–Feb).",
    tags: ["Queen of Hill Stations", "Nilgiri Mountain Railway", "Tea Estates", "Hidden Waterfalls", "Toda Culture", "Colonial Heritage"],
    familyFriendly: true,
    coupleFriendly: true,
    soloFriendly: true,
    adventureScore: 7,
    hiddenGem: false,
    topAttractions: [
      { name: "Nilgiri Mountain Railway (UNESCO Toy Train)", description: "Century-old Swiss rack-and-pinion steam train traversing 208 curves, 16 tunnels, and 250 viaducts with jaw-dropping valley views.", location: "Mettupalayam to Ooty route" },
      { name: "Doddabetta Peak (2,637m)", description: "The highest mountain summit in Tamil Nadu offering 360-degree telescope views across the Nilgiri plateau and Coimbatore plains.", location: "9 km east of Ooty" },
      { name: "Avalanche Lake & Forest Reserve", description: "Pristine untouched hidden lake surrounded by rhododendrons, trout fish hatcheries, and dense shola woods (safari permit required).", location: "28 km south of Ooty" },
      { name: "Government Botanical Gardens", description: "22-hectare terraced heritage garden established in 1848, home to a 20-million-year-old fossilized tree trunk and over 1,000 exotic species.", location: "Vannarapettai, Ooty" },
      { name: "Pykara Lake & Waterfalls", description: "Sacred river of the Toda tribe flowing into stepped cascades and an expansive speed-boating lake amidst rolling pines.", location: "21 km on Ooty-Mysore Road" },
      { name: "Emerald Lake & Tea Village", description: "Peaceful offbeat lake untouched by mass tourism, famed for sunrise reflections, mountain biking trails, and tea estate walks.", location: "25 km southwest of Ooty" },
      { name: "Needle Rock Viewpoint (Gudalur)", description: "A dramatic cone-shaped cliff edge with a 360° panorama of the Mudumalai Tiger Reserve canopy and Kerala border slopes.", location: "Gudalur highway, 40 km from Ooty" },
      { name: "Government Rose Garden", description: "One of the largest rose collections in India, spanning 4 hectares with over 20,000 varieties of vibrant hybrid roses.", location: "Elk Hill slopes, Ooty" },
      { name: "Glenmorgan Tea Estate & Ropeway", description: "Historic 19th-century tea estate featuring a vintage 3-km electric ropeway dropping dramatically into the Moyar Valley powerhouse.", location: "25 km north of Ooty" },
      { name: "Toda Tribal Hamlets (Mund)", description: "Traditional barrel-shaped thatch and bamboo dwellings of the Toda pastoralists, featuring unique ancient embroidery art.", location: "Muthanad Mund / Botanical Garden hill" },
      { name: "Kalhatty Waterfalls & 36 Hairpin Bends", description: "Thrilling mountain road descent featuring 36 hairpin turns leading to a 120-foot waterfall frequented by wild elephants and panthers.", location: "Kalhatty ghat road, 13 km" },
      { name: "Ketti Valley Viewpoint", description: "Often called the 'Switzerland of South India' — the world's second-largest inhabited gorge dotted with 14 picturesque tribal villages.", location: "Coimbatore-Ooty highway" }
    ],
    localFood: [
      "Ooty Varkey (Crispy layered puff pastry biscuit)",
      "Nilgiri Handmade Dark Chocolates & Truffles",
      "Traditional Toda Smoked Cheese & Buffalo Curd",
      "Fresh Carrot & Beetroot Halwa made from mountain produce",
      "Hot Nilgiri Spiced Masala Tea",
      "South Indian Thali with Steaming Ghee Rice & Sambar",
      "Mutton Chukka & Nilgiri Korma"
    ],
    shopping: [
      "Authentic Toda Embroidered Shawls & Pouches (GI Tagged)",
      "Single-Origin Nilgiri Orthodox Orange Pekoe Tea",
      "Cold-Pressed Eucalyptus & Clove Essential Oils",
      "Locally Harvested Forest Honey & Spices"
    ],
    hotels: [
      { name: "Savoy - IHCL SeleQtions (Colonial Luxury)", price: "₹14,000/night" },
      { name: "Sterling Ooty Fern Hill (Panoramic Valley View)", price: "₹6,500/night" },
      { name: "Sinclairs Retreat Ooty (Highest Luxury Hill Resort)", price: "₹7,200/night" },
      { name: "Zostel Ooty (Backpacker & Solo Explorer)", price: "₹1,200/night" }
    ],
    restaurants: [
      { name: "Nahar's Sidewalk Café (Wood-fired Pizza & Hot Chocolate)", cuisine: "Italian & Continental" },
      { name: "Earl's Secret at King's Cliff (Colonial Glasshouse Dining)", cuisine: "Anglo-Indian & Mughlai" },
      { name: "Junior Kuppanna (Authentic Kongunadu Non-Veg)", cuisine: "Tamil Nadu Regional" },
      { name: "Shinkow's Chinese Restaurant (Legendary 1954 Eatery)", cuisine: "Chinese & Tibetan" }
    ],
    travelTips: [
      "Book the Nilgiri Mountain Railway tickets at least 60 days in advance on IRCTC as tickets sell out immediately.",
      "Avalanche Lake requires an entry permit from the forest department; arrive before 10 AM to get on the eco-safari bus.",
      "Carry warm thermals and jackets year-round; temperatures drop sharply after sunset."
    ],
    packingTips: ["Warm fleece/jacket", "Walking/trekking shoes with grip", "Rain jacket or compact umbrella", "Thermos flask", "Moisturizer & lip balm"],
    culture: "The Nilgiris are the sacred ancestral domain of indigenous tribes including the Todas, Kotas, Kurumbas, and Irulas. Respect local customs and avoid trespassing onto sacred Toda temple enclosures."
  },
  {
    id: "tn-kodai-01",
    slug: "kodaikanal",
    name: "Kodaikanal",
    state: "Tamil Nadu",
    country: "India",
    category: "Hill Stations",
    budget: "Budget",
    rating: 4.8,
    reviewCount: 160000,
    coordinates: { lat: 10.2381, lng: 77.4892 },
    altitude: 2133,
    coverImage: proxyImg("https://upload.wikimedia.org/wikipedia/commons/thumb/6/69/Pillar_Rocks_Kodaikanal.jpg/1280px-Pillar_Rocks_Kodaikanal.jpg"),
    description: "The 'Princess of Hill Stations' set atop the Palani Hills. Famed for its star-shaped central lake, towering Pillar Rocks, pine forest canopy walks, cliff-hanging Dolphin's Nose, and blooming Kurinji flowers.",
    history: "Settled in 1845 by American Christian missionaries and British civil servants seeking refuge from tropical malaria and heat in the Madurai plains. The lake was created in 1863 by Sir Vere Levinge, who stocked it with exotic fish.",
    bestSeason: "Sep–May",
    idealDuration: "3–4 days",
    temperature: "11°C–20°C (Pleasant mountain climate)",
    nearestAirport: "Madurai Airport (IXM) — 120 km (3 hrs) / Coimbatore (175 km)",
    nearestRailwayStation: "Kodai Road (KQN) — 80 km (2 hrs drive through ghats)",
    nearestBusStand: "Kodaikanal Central Bus Station (Buses to Chennai, Madurai, Trichy, Dindigul)",
    transport: "Local tourist taxis, bicycles around the lake, and walking. Hiking trails connect Vattakanal to Dolphin's Nose.",
    weather: "Misty and cool year-round. Monsoons bring thunderous waterfalls and rolling fog; winters are crisp and serene.",
    tags: ["Princess of Hill Stations", "Star Lake", "Pillar Rocks", "Pine Forests", "Dolphin's Nose", "Vattakanal"],
    familyFriendly: true,
    coupleFriendly: true,
    soloFriendly: true,
    adventureScore: 8,
    hiddenGem: false,
    topAttractions: [
      { name: "Pillar Rocks (85m Granite Columns)", description: "Three majestic vertical granite boulders standing shoulder-to-shoulder, rising 400 feet into the clouds with dramatic abyss viewpoints.", location: "8 km from lake" },
      { name: "Kodaikanal Star-Shaped Lake", description: "Scenic 60-acre artificial lake built in 1863 with a 5-km walking and cycling perimeter path, row boating, and horse riding.", location: "Heart of Kodaikanal" },
      { name: "Coaker's Walk & Misty Cloud View", description: "A 1-km paved pedestrian path constructed in 1872 along the steep mountain ridge, providing views of the plains below and occasional 'Brocken Spectre' rainbows.", location: "Near Bryant Park" },
      { name: "Dolphin's Nose & Echo Rock", description: "Thrilling cliff edge with a flat, protruding rock resembling a dolphin's beak hanging over a 6,600-foot deep canyon.", location: "Vattakanal (3 km trek)" },
      { name: "Berijam Lake (Deep Forest Reserve)", description: "Crystal-clear secluded forest lake surrounded by acacia and pine trees, home to bison, leopards, and migratory waterbirds (permit required).", location: "21 km southwest of Kodai" },
      { name: "Vattakanal (Little Israel)", description: "Charming bohemian hamlet known for avocado orchards, cozy cafes, cloud-surfing viewpoints, and the secluded Fairy Falls.", location: "4 km from Kodai lake" },
      { name: "Mannavanur Eco-Tourism Lake", description: "Serene highland meadow hamlet with rolling green pastures, a tranquil lake, and a central sheep and rabbit research farm.", location: "34 km from Kodaikanal" },
      { name: "Guna Caves (Devil's Kitchen)", description: "Deep exposed tree-root fissures between Pillar Rocks formed by centuries of tectonic shifting, surrounded by towering Shola pine trees.", location: "Moir Point road" },
      { name: "Silver Cascade Falls", description: "Spectacular 180-foot waterfall cascading from the overflow of Kodai Lake over jagged rocks right along the entrance ghat road.", location: "8 km on Kodai ghat road" },
      { name: "Bryant Park & Glasshouse", description: "Manicured 20-acre botanical garden established in 1908, featuring 325 species of trees, shrubs, and a dazzling summer horticulture show.", location: "East of Kodai Lake" },
      { name: "Pine Forest Canopy Walk", description: "Lush symmetrical pine tree plantation planted by Mr. Bryant in 1906, offering a mystical atmosphere popular for morning strolls and photography.", location: "Near Moir Point" },
      { name: "Kurinji Andavar Temple", description: "Sacred shrine dedicated to Lord Murugan, celebrated for its association with the rare Neelakurinji flower that blooms once every 12 years.", location: "4 km northeast of Kodai" }
    ],
    localFood: [
      "Homemade Hot Garlic Toast with Wild Herb Butter",
      "Kodaikanal Farm Fresh Cheese (Kodai Dairy Gouda & Pepper Jack)",
      "Plum & Peach Preserves made from local orchards",
      "Hot Masala Corn on the Cob with Lemon & Chili",
      "Avocado & Mushroom Toast at Vattakanal Cafes",
      "South Indian Parotta & Mutton Chukka",
      "Tibetan Momos & Thukpa"
    ],
    shopping: [
      "Artisan Kodaikanal Cheese Varieties",
      "Eucalyptus Oils, Citronella, and Wintergreen Balms",
      "Handmade Herbal Soaps & Essential Perfumes",
      "Fresh Hill Garlic & Organic Nilgiri Spices"
    ],
    hotels: [
      { name: "The Tamara Kodai (Luxury Heritage Monastery)", price: "₹16,500/night" },
      { name: "Carlton Kodaikanal (5-Star Lakefront Resort)", price: "₹11,000/night" },
      { name: "Villa Retreat (Boutique Heritage Cliffside Stay)", price: "₹5,500/night" },
      { name: "Dolphin Bungalow Vattakanal (Backpacker & Trekkers)", price: "₹1,800/night" }
    ],
    restaurants: [
      { name: "Altaf's Café Vattakanal (Legendary Middle Eastern & Views)", cuisine: "Mediterranean & Israeli" },
      { name: "Cloud Street (Wood-fired Pizzas, Lemon Cake & Pastas)", cuisine: "Continental & Bakery" },
      { name: "Tava (Hot Phulkas & Authentic Punjabi Curries)", cuisine: "North Indian Homestyle" },
      { name: "Muncheez (Crepes, Burgers & Hot Rolls)", cuisine: "Fast Casual" }
    ],
    travelTips: [
      "Permits for Berijam Lake are strictly capped at 25 vehicles per day; apply early at the Forest Office near the lake.",
      "Wear sturdy walking shoes with strong grip for the Dolphin's Nose trek as the mud trail gets slippery.",
      "Renting a bicycle to cycle the 5-km lake circle early morning (7 AM) is the best way to experience Kodai Lake."
    ],
    packingTips: ["Comfortable trekking shoes", "Warm pullover/jacket", "Rain poncho", "Camera with extra battery", "Reusable water bottle"],
    culture: "Kodaikanal's unique social fabric blends indigenous Palaiyar tribes, Tamil valley settlers, Tibetan refugee craftsmen, and international educational communities."
  },
  {
    id: "tn-chennai-01",
    slug: "chennai",
    name: "Chennai",
    state: "Tamil Nadu",
    country: "India",
    category: "Culture",
    budget: "Mid-range",
    rating: 4.7,
    reviewCount: 310000,
    coordinates: { lat: 13.0827, lng: 80.2707 },
    altitude: 6,
    coverImage: proxyImg("https://upload.wikimedia.org/wikipedia/commons/thumb/3/32/Chennai_Central.jpg/1280px-Chennai_Central.jpg"),
    description: "The vibrant gateway and cultural capital of South India. Renowned for Marina Beach (one of the world's longest urban beaches), ancient Kapaleeshwarar Temple, Carnatic classical music, and colonial Fort St. George.",
    history: "Originating as the 1st-century fishing port of Mylapore mentioned by Ptolemy, the modern metropolis took root in 1639 when the British East India Company founded Fort St. George on Madraspatnam beach.",
    bestSeason: "Nov–Feb",
    idealDuration: "2–3 days",
    temperature: "22°C–32°C (Pleasant coastal breezes in winter)",
    nearestAirport: "Chennai International Airport (MAA) — 15 km (Metro connected)",
    nearestRailwayStation: "Puratchi Thalaivar Dr. M.G. Ramachandran Central (MAS) & Egmore (MS)",
    nearestBusStand: "Chennai Mofussil Bus Terminus (CMBT Koyambedu) — One of Asia's largest",
    transport: "Chennai Metro connects the airport to Central Station and North Chennai. Local suburban trains, auto-rickshaws, and ride-hailing cabs cover the entire city.",
    weather: "Tropical maritime climate. Winters are warm and breezy; summers are hot and humid; northeast monsoons bring coastal showers in Oct–Nov.",
    tags: ["Cultural Capital", "Marina Beach", "Dravidian Temples", "Carnatic Music", "Filter Coffee", "Fort St. George"],
    familyFriendly: true,
    coupleFriendly: true,
    soloFriendly: true,
    adventureScore: 4,
    hiddenGem: false,
    topAttractions: [
      { name: "Kapaleeshwarar Temple (Mylapore)", description: "7th-century Dravidian architectural masterpiece dedicated to Lord Shiva, renowned for its 37m rainbow-colored Gopuram and sacred temple tank.", location: "Mylapore, Central Chennai" },
      { name: "Marina Beach & Promenade (13 km)", description: "The second longest natural urban beach in the world, famous for evening sea breezes, lighthouse elevator views, and crispy fried fish stalls.", location: "Kamarajar Promenade" },
      { name: "San Thome Basilica", description: "Neo-Gothic Roman Catholic cathedral built over the tomb of St. Thomas the Apostle in 1523 by Portuguese explorers, rebuilt in 1896.", location: "Santhome High Road" },
      { name: "Fort St. George & Museum (1644)", description: "The first English fortress in India, housing St. Mary's Church (oldest Anglican church in Asia) and a museum of British colonial antiquities.", location: "Rajaji Salai" },
      { name: "DakshinaChitra Living Heritage Museum", description: "Cross-cultural open-air museum preserving 18 authentic reconstructed heritage houses, folk craft traditions, and performing arts of South India.", location: "East Coast Road (ECR)" },
      { name: "Government Museum & National Art Gallery", description: "India's second-oldest museum complex, housing the world's greatest collection of bronze sculptures from the Chola Dynasty (including Nataraja).", location: "Pantheon Road, Egmore" },
      { name: "Elliot's Beach (Besant Nagar)", description: "Relaxed coastal promenade with iconic Karl Schmidt Memorial, chic modern seaside cafes, and sunrise yoga gatherings.", location: "Besant Nagar" },
      { name: "Guindy National Park & Snake Park", description: "One of the few national parks situated within a metropolitan city, sheltering blackbucks, spotted deer, jackals, and over 130 bird species.", location: "Guindy" },
      { name: "Theosophical Society & 450-Year-Old Banyan Tree", description: "Sprawling 260-acre green woodland sanctuary along the Adyar river estuary, renowned for peace, meditation, and ancient aerial banyan roots.", location: "Adyar" },
      { name: "Kalakshetra Foundation", description: "World-renowned academy of Bharatanatyam dance, music, and traditional visual arts set in an eco-friendly verdant campus.", location: "Thiruvanmiyur" },
      { name: "Valluvar Kottam", description: "Monumental stone chariot monument dedicated to classical Tamil philosopher Thiruvalluvar, with all 1,330 verses of the Thirukkural carved in stone.", location: "Nungambakkam" },
      { name: "MGM Dizzee World & ECR Coast", description: "Scenic coastal highway lined with beach resorts, water sports, and art villages leading to Mahabalipuram.", location: "East Coast Road" }
    ],
    localFood: [
      "Traditional Kumbakonam Degree Filter Coffee (Served in Davarah & Tumbler)",
      "Mylapore Ghee Podi Masala Dosa & Fluffy Idli-Vada",
      "Chennai Marina Beach Fresh Sundal (Tempered spiced chickpeas with raw mango)",
      "Crispy Seer Fish Fry (Vanjaram Meen Varuval)",
      "Madras Chicken Curry with Piping Hot Parotta",
      "Ponnusamy Military Hotel Naatu Kozhi Biryani",
      "Kulfi & Jigarthanda at George Town"
    ],
    shopping: [
      "Pure Mulberry Kanchipuram Silk Sarees at T. Nagar",
      "Traditional Bronze Statues & Tanjore Paintings at Mylapore",
      "Authentic Brass Filter Coffee Makers & Davarah Sets",
      "Handloom Cotton Fabrics from Weaver's Co-operative"
    ],
    hotels: [
      { name: "Taj Coromandel (Luxury Icon of Chennai)", price: "₹12,000/night" },
      { name: "The Leela Palace Chennai (Sea-facing Grand Palace)", price: "₹16,000/night" },
      { name: "ITC Grand Chola (Chola Dynasty Architectural Tribute)", price: "₹14,500/night" },
      { name: "The Residency Towers (Central Business & Leisure)", price: "₹5,500/night" }
    ],
    restaurants: [
      { name: "Murugan Idli Shop (Soft Podi Idlis & 4 Chutneys)", cuisine: "South Indian Vegetarian" },
      { name: "Dakshin at Crowne Plaza (Finest South Indian Fine Dining)", cuisine: "South Indian Haute Cuisine" },
      { name: "Rayar's Mess Mylapore (Legendary 1935 Breakfast)", cuisine: "Traditional Tiffin" },
      { name: "Annalakshmi Restaurant (Spiritual Dining & Seva)", cuisine: "Pure Vegetarian Feast" }
    ],
    travelTips: [
      "Use the Chennai Metro from Chennai International Airport directly to Central Station or Government Estate to beat traffic.",
      "Dress conservatively with covered shoulders and knees when visiting Kapaleeshwarar Temple; footwear must be deposited at the outer stall.",
      "The best time to visit Marina Beach is between 5:30 PM and 7:30 PM when the sea breeze sets in and street food stalls open."
    ],
    packingTips: ["Breathable light cotton clothing", "Comfortable walking sandals", "Sunscreen & sunglasses", "Umbrella for sun or unexpected rain", "Cotton handkerchief"],
    culture: "Chennai is the global heart of Carnatic classical music and Bharatanatyam dance, peaking during the annual December Music Season (Margazhi festival)."
  },
  {
    id: "tn-madurai-01",
    slug: "madurai",
    name: "Madurai",
    state: "Tamil Nadu",
    country: "India",
    category: "Heritage",
    budget: "Budget",
    rating: 4.9,
    reviewCount: 240000,
    coordinates: { lat: 9.9252, lng: 78.1198 },
    altitude: 101,
    coverImage: proxyImg("https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/Meenakshi_Amman_Temple_East_Tower_Night.jpg/1280px-Meenakshi_Amman_Temple_East_Tower_Night.jpg"),
    description: "The 'Athens of the East' and one of the oldest continuously inhabited cities in human history. World-famous for the soaring, kaleidoscope Gopurams of Meenakshi Amman Temple, jasmine fragrance, and late-night food culture.",
    history: "Madurai was the imperial seat of the Pandya dynasty for over a millennium and the cradle of classical Tamil Sangam literature. Greek ambassador Megasthenes wrote about its queens and commerce in the 3rd century BCE.",
    bestSeason: "Oct–Mar",
    idealDuration: "2–3 days",
    temperature: "20°C–33°C (Pleasant in winter)",
    nearestAirport: "Madurai International Airport (IXM) — 12 km (Flights to Dubai, Colombo, Chennai)",
    nearestRailwayStation: "Madurai Junction (MDU) — Major junction with trains to all Indian metros",
    nearestBusStand: "Mattuthavani Integrated Bus Stand & Arappalayam Bus Stand",
    transport: "Auto-rickshaws, cycle-rickshaws around temple streets, and city buses. The central temple quadrangle is a pedestrianized walking zone.",
    weather: "Dry tropical climate. Hot in summer (Apr–Jun); pleasant and breezy from October to February.",
    tags: ["Meenakshi Temple", "Temple City", "Thirumalai Nayakkar Palace", "Jigarthanda", "Sangam Heritage", "Jasmine Capital"],
    familyFriendly: true,
    coupleFriendly: true,
    soloFriendly: true,
    adventureScore: 4,
    hiddenGem: false,
    topAttractions: [
      { name: "Meenakshi Amman Temple", description: "Sprawling 14-acre Dravidian architectural wonder featuring 14 towering Gopurams covered in thousands of painted divine sculptures, and the famous Hall of Thousand Pillars.", location: "Central Madurai" },
      { name: "Thirumalai Nayakkar Mahal (1636)", description: "Indo-Saracenic royal palace built by King Thirumalai Nayak, celebrated for its 82-foot high giant stucco pillars and evening light-and-sound show.", location: "2 km from Meenakshi Temple" },
      { name: "Alagar Kovil (Kallazhagar Temple)", description: "Ancient Vishnu temple nestled at the foot of the Alagar hills, surrounded by historic fort ruins, forest springs, and wild monkeys.", location: "21 km northeast of Madurai" },
      { name: "Gandhi Memorial Museum (Tamukkam Palace)", description: "Housed in the 17th-century palace of Rani Mangammal, exhibiting the blood-stained dhoti worn by Mahatma Gandhi when he was assassinated.", location: "Tamukkam" },
      { name: "Vandiyur Mariamman Teppakulam", description: "Massive 16-acre sacred temple tank with a central garden island (Maiya Mandapam), site of the vibrant January Float Festival (Theppotsavam).", location: "5 km east of Meenakshi Temple" },
      { name: "Pazhamudircholai Murugan Temple", description: "One of the six sacred abodes (Arupadai Veedu) of Lord Murugan, set amidst scenic natural forest springs on Alagar Hill.", location: "25 km from Madurai" },
      { name: "Koodal Azhagar Temple", description: "Unique 8th-century temple where Lord Vishnu is sculpted in three postures on three tiers: sitting, standing, and reclining.", location: "Near Madurai railway station" },
      { name: "Puthu Mandapam (Artisans Bazaar)", description: "17th-century pillared stone hall filled with skilled tailors, brass utensil craftsmen, and traditional cotton garment merchants.", location: "Opposite Meenakshi East Tower" },
      { name: "Samanar Malai (Jain Caves & Inscriptions)", description: "A dramatic rocky hill holding 1st-century BCE Jain rock-cut beds, bas-relief carvings of Tirthankaras, and ancient Tamil-Brahmi inscriptions.", location: "10 km west of Madurai at Keelakuyilkudi" },
      { name: "Madurai Flower Market (Mattuthavani)", description: "One of India's largest wholesale jasmine markets, filling the air with the intoxicating fragrance of Madurai Malli (GI Tag).", location: "Mattuthavani" }
    ],
    localFood: [
      "Famous Madurai Jigarthanda (Cooling dessert with almond gum, nannari syrup & ice cream)",
      "Madurai Kari Dosa (Thick crispy dosa topped with minced spiced mutton & egg)",
      "Paruthi Paal (Warm, nourishing cottonseed milk spiced with ginger & cardamom)",
      "Bun Parotta with spicy Salna & Mutton Chukka",
      "Idiyappam with coconut milk",
      "Amma Mess Bone Marrow Omelette (Kalakki & Meen Kuzhambu)"
    ],
    shopping: [
      "Madurai Sungudi Cotton Sarees (Tie-and-dye handwoven cotton)",
      "Fresh Madurai Malli (GI-tagged fragrant jasmine flowers)",
      "Traditional Bell-Metal Cooking Utensils & Lamps",
      "Authentic Handloom Dhotis & Angavastrams"
    ],
    hotels: [
      { name: "Heritage Madurai (Luxury Geoffrey Bawa Heritage Resort)", price: "₹9,500/night" },
      { name: "The Gateway Hotel Pasumalai (Hilltop Peacock Sanctuary)", price: "₹7,500/night" },
      { name: "Courtyard by Marriott Madurai", price: "₹6,000/night" },
      { name: "Hotel Supreme (Convenient Temple View)", price: "₹2,200/night" }
    ],
    restaurants: [
      { name: "Famous Jigarthanda Shop (East Marret Street)", cuisine: "Iconic Madurai Dessert" },
      { name: "Amma Mess (Legendary Tamil Non-Veg Culinary Pioneer)", cuisine: "Authentic Madurai Meat Specialties" },
      { name: "Murugan Idli Shop (Original Flagship Branch)", cuisine: "Traditional Tiffin" },
      { name: "Sree Sabarees (Pure Vegetarian Thali & Ghee Roast)", cuisine: "South Indian Vegetarian" }
    ],
    travelTips: [
      "Visit Meenakshi Amman Temple twice: once early morning (6 AM) for peaceful darshan, and again at 9 PM to witness the nightly palanquin procession.",
      "Strict security at the temple: mobile phones, cameras, and leather belts are prohibited inside; lockers are available at the entrance.",
      "Explore the evening street food scene along Simmakkal and Goripalayam for piping hot Bun Parotta and Kari Dosa."
    ],
    packingTips: ["Modest traditional Indian wear for temple entry", "Slip-on walking footwear (shoes deposited outside)", "Sun hat", "Small cash for street vendors"],
    culture: "Known as 'Thoonga Nagaram' (the city that never sleeps), Madurai's bustling street life, temple bells, and night eateries keep the town alive 24 hours a day."
  },
  {
    id: "tn-mahabs-01",
    slug: "mahabalipuram",
    name: "Mahabalipuram (Mamallapuram)",
    state: "Tamil Nadu",
    country: "India",
    category: "Heritage",
    budget: "Mid-range",
    rating: 4.8,
    reviewCount: 140000,
    coordinates: { lat: 12.6269, lng: 80.1927 },
    altitude: 12,
    coverImage: proxyImg("https://upload.wikimedia.org/wikipedia/commons/thumb/6/62/Mahabalipuram_Shore_Temple.jpg/1280px-Mahabalipuram_Shore_Temple.jpg"),
    description: "UNESCO World Heritage coastal sanctuary celebrated for 7th-century Pallava rock-cut cave temples, monolithic stone chariots (Pancha Rathas), Arjuna's Penance bas-relief, and the legendary Shore Temple facing the Bay of Bengal.",
    history: "Named after Pallava King Narasimhavarman I (Mamalla, 'the great wrestler') in the 7th century. It was the premier naval port of the Pallava empire, sending ships across Southeast Asia to Cambodia, Java, and Sri Lanka.",
    bestSeason: "Nov–Feb",
    idealDuration: "1–2 days",
    temperature: "22°C–31°C (Breezy seaside weather)",
    nearestAirport: "Chennai International Airport (MAA) — 52 km (1.5 hrs via scenic ECR)",
    nearestRailwayStation: "Chengalpattu Junction (CGL) — 29 km / Chennai Central (58 km)",
    nearestBusStand: "Mahabalipuram Bus Stand (Buses from Chennai every 15 mins)",
    transport: "Easily explored on foot or by rented bicycles and scooters. Taxis and auto-rickshaws are readily available.",
    weather: "Warm and sunny with constant sea breezes. Winter is ideal for walking among the open-air stone monuments.",
    tags: ["UNESCO World Heritage", "Shore Temple", "Arjuna's Penance", "Pancha Rathas", "Stone Carving", "Beach Town"],
    familyFriendly: true,
    coupleFriendly: true,
    soloFriendly: true,
    adventureScore: 6,
    hiddenGem: false,
    topAttractions: [
      { name: "The Shore Temple (UNESCO)", description: "Iconic 8th-century granite temple standing sentinel over the breaking waves of the Bay of Bengal, built by King Rajasimha with 100+ sculpted Nandi bulls.", location: "Seashore, Mahabalipuram" },
      { name: "Pancha Rathas (Five Chariots)", description: "Five monolithic temples carved out of a single continuous outcrop of granite, each sculpted in a distinct architectural style with giant stone elephants.", location: "South end of town" },
      { name: "Arjuna's Penance (Descent of the Ganges)", description: "The world's largest open-air rock relief (27m x 9m), depicting gods, celestial nymphs, and animals marveling at the descent of the sacred river Ganges.", location: "Town center" },
      { name: "Krishna's Butterball", description: "A gigantic 250-ton natural granite boulder balancing precariously on a 45-degree smooth rock slope for over 1,200 years without rolling down.", location: "Near Arjuna's Penance" },
      { name: "Varaha Cave Temple", description: "Rock-cut cave sanctuary featuring stunning high-relief carvings of Lord Vishnu as Varaha rescuing Mother Earth from the cosmic ocean.", location: "Hilltop rock complex" },
      { name: "Mahabalipuram Lighthouse (1904)", description: "Historic stone lighthouse tower where visitors can climb to the balcony for sweeping panoramas of the coastline and Pallava ruins.", location: "Next to Olakkannesvara Temple" },
      { name: "Tiger Cave (Saluvankuppam)", description: "Secluded 8th-century rock-cut coastal pavilion ringed with a crown of carved roaring tiger and yali heads, nestled in tranquil Casuarina groves.", location: "5 km north on ECR" },
      { name: "Sculptors' Street & Stone Craft Studios", description: "Bustling artisan lanes where hundreds of hereditary sculptors chip away at granite and soapstone, crafting idols for temples worldwide.", location: "Five Rathas Road" }
    ],
    localFood: [
      "Fresh Catch Grilled Fish & Jumbo Tiger Prawns at Beach Shacks",
      "Crispy Crab Roast with Garlic & Black Pepper",
      "Authentic South Indian Filter Coffee & Thali",
      "Wood-fired Seafood Pizzas & Fresh Fruit Smoothies"
    ],
    shopping: [
      "Hand-Carved Granite, Marble & Soapstone Sculptures",
      "Handmade Seashell Wind Chimes & Decor",
      "Traditional Tanjore Artwork & Brass Bell Metal Statues"
    ],
    hotels: [
      { name: "Radisson Blu Resort Temple Bay (Luxury Beachfront Resort)", price: "₹13,500/night" },
      { name: "InterContinental Chennai Mahabalipuram Resort", price: "₹15,000/night" },
      { name: "Grande Bay Resort and Spa (Boutique Coastal Stay)", price: "₹6,000/night" },
      { name: "Silver Sands Beach Resort (Peaceful Seaside Cottages)", price: "₹3,200/night" }
    ],
    restaurants: [
      { name: "Moonrakers Restaurant (Legendary Seafood & Calamari)", cuisine: "Seafood & Coastal" },
      { name: "Seagull at Fisherman's Cove (Alfresco Ocean Dining)", cuisine: "Multi-Cuisine & Coastal" },
      { name: "The Wharf at Radisson Blu (Candlelight Beach Dining)", cuisine: "Grills & Seafood" }
    ],
    travelTips: [
      "A single ASI ticket (₹40 for Indians, ₹600 for foreigners) grants entry to both the Shore Temple and the Pancha Rathas on the same day.",
      "Visit the Shore Temple at sunrise (6:00 AM) to capture the golden sun emerging from the Bay of Bengal behind the temple spires.",
      "Rent a bicycle to leisurely explore the town, beaches, and sculptor studios."
    ],
    packingTips: ["Sun hat / cap", "Light cotton t-shirts and shorts", "Flip-flops for the beach", "High-SPF sunscreen", "Camera with zoom lens"],
    culture: "Mahabalipuram is recognized as India's premier center of traditional stone sculpture, recognized as a UNESCO World Heritage site since 1984."
  },
  {
    id: "tn-rameshwaram-01",
    slug: "rameshwaram",
    name: "Rameshwaram & Dhanushkodi",
    state: "Tamil Nadu",
    country: "India",
    category: "Pilgrimage",
    budget: "Budget",
    rating: 4.8,
    reviewCount: 175000,
    coordinates: { lat: 9.2876, lng: 79.3129 },
    altitude: 10,
    coverImage: proxyImg("https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Pamban_Bridge_Rameswaram_Tamil_Nadu_India.jpg/1280px-Pamban_Bridge_Rameswaram_Tamil_Nadu_India.jpg"),
    description: "The sacred conch-shaped island connected to mainland India by the engineering marvel of the century-old Pamban Sea Bridge. Renowned for Ramanathaswamy Temple's 1,200m pillared corridors, 22 holy water wells, and the haunting ghost town of Dhanushkodi.",
    history: "In Hindu tradition, Lord Rama built the Rama Setu (Adam's Bridge) from Dhanushkodi to Lanka to rescue Goddess Sita. Dhanushkodi was a bustling international railway port until it was submerged and destroyed by the catastrophic 1964 cyclone.",
    bestSeason: "Oct–Apr",
    idealDuration: "2–3 days",
    temperature: "22°C–31°C (Warm coastal sunshine)",
    nearestAirport: "Madurai Airport (IXM) — 175 km (3.5 hrs drive via highway)",
    nearestRailwayStation: "Rameswaram Railway Station (RMM) — Connected via the iconic sea route",
    nearestBusStand: "Rameswaram Central Bus Stand",
    transport: "Auto-rickshaws and taxis for town sightseeing. 4WD vehicles and public mini-buses operate along the sandy coastal spit to Dhanushkodi and Arichal Munai.",
    weather: "Breezy and coastal throughout the year. Winter provides calm waters and clear skies.",
    tags: ["Pamban Bridge", "Ramanathaswamy Temple", "Dhanushkodi Ghost Town", "Rama Setu", "Sacred Island", "Land's End"],
    familyFriendly: true,
    coupleFriendly: true,
    soloFriendly: true,
    adventureScore: 7,
    hiddenGem: false,
    topAttractions: [
      { name: "Ramanathaswamy Temple (Longest Pillared Corridor in the World)", description: "Magnificent seaside temple boasting the world's longest corridor (1,212 meters) flanked by 1,200 sculpted sandstone pillars, housing one of the 12 sacred Jyotirlingas.", location: "Heart of Rameswaram" },
      { name: "Pamban Sea Bridge (Engineering Marvel)", description: "India's first sea bridge opened in 1914, featuring a Scherzer rolling lift span that opens up to allow large ships to pass across the Palk Strait.", location: "Connecting mainland Mandapam to Rameswaram" },
      { name: "Dhanushkodi Ghost Town & Ruined Church", description: "Atmospheric ghost town frozen in time after the 1964 cyclone, with windswept church ruins, railway station tracks, and post office foundations submerged in sand dunes.", location: "18 km south of Rameswaram" },
      { name: "Arichal Munai (Rama Setu Starting Point)", description: "The exact geographic tip where the Bay of Bengal (calm sea) meets the Indian Ocean (turbulent sea), offering views towards Sri Lanka (only 28 km away).", location: "Southernmost tip of Dhanushkodi" },
      { name: "Agni Theertham & 22 Sacred Wells (Kunds)", description: "Holy coastal beach bathing spot facing the Bay of Bengal, followed by the cleansing ritual of bathing in 22 sacred temple wells within the temple precincts.", location: "East gate of Ramanathaswamy Temple" },
      { name: "Dr. A.P.J. Abdul Kalam National Memorial", description: "Striking memorial dedicated to India's beloved missile scientist and President, exhibiting his personal library, NASA models, and childhood memorabilia.", location: "Peikarumbu, Rameswaram" },
      { name: "Kothandaramaswamy Temple", description: "500-year-old temple standing on a secluded sandy island spit surrounded by sea waters, the only structure that miraculously survived the 1964 super-cyclone.", location: "On route to Dhanushkodi" },
      { name: "Villoondi Theertham", description: "A curious natural sweet freshwater spring bubbling up right in the midst of the salty ocean, associated with Lord Rama's bow.", location: "6 km from Rameswaram" },
      { name: "Gulf of Mannar Marine National Park", description: "Protected biosphere reserve of 21 pristine coral islands sheltering dugongs (sea cows), dolphins, coral reefs, and sea turtles.", location: "Mandapam coast" }
    ],
    localFood: [
      "Traditional South Indian Temple Prasadam & Puliyodharai (Tamarind Rice)",
      "Freshly Fried Fish & Squid from Rameswaram Fishermen",
      "Refreshing Nannari Sarbath with Crushed Ice & Basil Seeds",
      "Authentic Rameswaram Ghee Idlis & Podi Dosa",
      "Sweet Coconut Pongal"
    ],
    shopping: [
      "Authentic Polished Conch Shells (Shankha) & Coral Souvenirs",
      "Handmade Palm Leaf Baskets & Mats",
      "Traditional Spices & Dried Fish Specialties"
    ],
    hotels: [
      { name: "Daiwik Hotels Rameswaram (Pilgrim Luxury & Wellness)", price: "₹4,500/night" },
      { name: "Hyatt Place Rameswaram (Modern Premium Stay)", price: "₹5,800/night" },
      { name: "Hotel Jiwan Residency (Oceanfront Temple Proximity)", price: "₹2,800/night" }
    ],
    restaurants: [
      { name: "The Grand Restaurant at Daiwik (Pure Veg Feast)", cuisine: "South Indian & Regional" },
      { name: "Ahaan Restaurant (Multi-Cuisine Comfort Dining)", cuisine: "Indian & Continental" },
      { name: "Ram Nivas Mess (Authentic Banana Leaf Meals)", cuisine: "Tamil Nadu Homestyle" }
    ],
    travelTips: [
      "The ritual of taking holy dips in the 22 Theerthams (wells) inside the temple requires you to wear traditional clothing; keep a dry change of clothes handy.",
      "The road to Dhanushkodi closes to public entry at 5:00 PM; travel early in the afternoon to witness the stunning sunset at Arichal Munai.",
      "Experience walking or standing on the Pamban road bridge to watch the train cross over the rolling ocean waves below."
    ],
    packingTips: ["Change of traditional clothes for temple baths", "Waterproof pouch for phone/wallet", "Sun umbrella or hat", "Sunscreen for Dhanushkodi sands"],
    culture: "One of the four sacred Char Dham pilgrimage destinations in Hinduism, uniting spiritual devotion with raw untamed maritime history."
  },
  {
    id: "tn-kanya-01",
    slug: "kanyakumari",
    name: "Kanyakumari",
    state: "Tamil Nadu",
    country: "India",
    category: "Coastal",
    budget: "Budget",
    rating: 4.8,
    reviewCount: 190000,
    coordinates: { lat: 8.0883, lng: 77.5385 },
    altitude: 10,
    coverImage: proxyImg("https://upload.wikimedia.org/wikipedia/commons/thumb/1/14/Vivekananda_Rock_Memorial_and_Thiruvalluvar_Statue.jpg/1280px-Vivekananda_Rock_Memorial_and_Thiruvalluvar_Statue.jpg"),
    description: "The southernmost tip of the Indian subcontinent where the Arabian Sea, the Bay of Bengal, and the Indian Ocean converge at the 'Triveni Sangam'. Renowned for the offshore Vivekananda Rock Memorial, the colossal 133-ft Thiruvalluvar Statue, and simultaneous sunrise and sunset over the open ocean.",
    history: "Named after Goddess Kanya Kumari (the virgin deity). Swami Vivekananda meditated on the offshore rock for three days in 1892, attaining enlightenment on his life mission before sailing to the Chicago Parliament of Religions.",
    bestSeason: "Oct–Mar",
    idealDuration: "1–2 days",
    temperature: "23°C–31°C (Coastal tropical breeze)",
    nearestAirport: "Trivandrum International Airport (TRV) — 90 km (2.5 hrs drive)",
    nearestRailwayStation: "Kanyakumari Railway Station (CAPE) — India's southernmost railway terminal",
    nearestBusStand: "Kanyakumari State Bus Terminus",
    transport: "Ferry service to Vivekananda Rock. Auto-rickshaws, city buses, and pleasant walking along the beach promenade.",
    weather: "Breezy and pleasant coastal climate. Full moon evenings offer the unique sight of the sun setting and the moon rising simultaneously over the ocean horizon.",
    tags: ["Land's End", "Triveni Sangam", "Vivekananda Rock", "Thiruvalluvar Statue", "Simultaneous Sunrise Sunset", "Southernmost Tip"],
    familyFriendly: true,
    coupleFriendly: true,
    soloFriendly: true,
    adventureScore: 5,
    hiddenGem: false,
    topAttractions: [
      { name: "Vivekananda Rock Memorial (Offshore Monument)", description: "Magnificent memorial hall built on two offshore rocky islands 500 meters into the ocean where Swami Vivekananda meditated, housing the sacred Dhyana Mandapam meditation hall.", location: "500m offshore (ferry access)" },
      { name: "Thiruvalluvar Statue (133 Feet Colossal Stone)", description: "Imposing 133-foot stone statue of the ancient Tamil philosopher-poet Thiruvalluvar, weighing 7,000 tons and symbolizing the 133 chapters of the Thirukkural.", location: "Adjacent offshore rock island" },
      { name: "Triveni Sangam & Sunset Viewpoint", description: "The sacred confluence where three bodies of water meet (Arabian Sea, Bay of Bengal, Indian Ocean), world-famous for unobstructed open-ocean sunrise and sunset vistas.", location: "Southern tip shoreline" },
      { name: "Bhagavathy Amman Temple (3,000-year-old Sanctuary)", description: "Ancient coastal shrine dedicated to the virgin goddess Kanya Kumari, famous for her sparkling diamond nose-ring said to have guided ships at sea.", location: "Main beach promenade" },
      { name: "Padmanabhapuram Palace (Wooden Architectural Wonder)", description: "Spectacular 16th-century wooden palace of the Travancore Kings, boasting intricate rosewood ceilings, carved Chinese chairs, and ancient secret tunnels.", location: "37 km from Kanyakumari" },
      { name: "Vattakottai Fort (Circular Coastal Sea Fortress)", description: "18th-century circular granite coastal fort built by the Dutch naval commander Eustachius De Lannoy, with cannon ramps gazing directly into the blue waves.", location: "6 km north on the beach" },
      { name: "Our Lady of Ransom Church", description: "Breathtaking 100-foot white Neo-Gothic cathedral standing against the ocean backdrop, featuring colorful stained-glass windows from Portugal.", location: "Seashore road" },
      { name: "Mathur Hanging Aqueduct", description: "One of the longest and highest hanging canal troughs in Asia (1,240 feet long and 115 feet high), suspended over the lush green Pahrali river canyon.", location: "45 km from Kanyakumari" }
    ],
    localFood: [
      "Kanyakumari Banana Chips fried in Pure Cold-Pressed Coconut Oil",
      "Fresh Red Nattu Vazhaipazham (Special Sweet Red Bananas)",
      "Traditional Kanyakumari Fish Curry (Meen Kulambu with Kodampuli)",
      "Steaming Appam with Vegetable & Coconut Stew",
      "Triveni Sangam Tea & Chilled Fresh Tender Coconuts"
    ],
    shopping: [
      "Colorful Natural Seashell Curios, Mirrors & Wind Chimes",
      "Authentic Handwoven Palm-Leaf Mats & Artifacts",
      "Fresh Kanyakumari Red Bananas & Cashew Nuts"
    ],
    hotels: [
      { name: "Sparsa Resort Kanyakumari (Eco-Luxury Ocean Resort)", price: "₹6,000/night" },
      { name: "Annai Resorts & Spa (Beachfront Views)", price: "₹4,800/night" },
      { name: "Hotel Sea View (Front-Row Sunrise from Balcony)", price: "₹3,500/night" }
    ],
    restaurants: [
      { name: "The Ocean Restaurant at Sparsa (Fine South Indian & Coastal)", cuisine: "Multi-Cuisine" },
      { name: "Hotel Saravana (Authentic Tamil Vegetarian Thali)", cuisine: "South Indian Vegetarian" },
      { name: "Seaview Restaurant (Fresh Seafood & Sunset Dining)", cuisine: "Seafood" }
    ],
    travelTips: [
      "Wake up at 5:30 AM to catch the sunrise over the Bay of Bengal from Sunrise Point; the sky turns brilliant shades of gold, magenta, and amber.",
      "The ferry service to Vivekananda Rock operates between 8:00 AM and 4:00 PM; purchase tickets early to avoid long queues during holidays."
    ],
    packingTips: ["Sunscreen and sunglasses", "Comfortable walking shoes", "Light jacket for windy ocean mornings", "Camera with telephoto lens"],
    culture: "Kanyakumari represents the ultimate geographic terminus of India and a timeless crossroad of Hindu, Christian, and Dutch maritime traditions."
  },
  {
    id: "tn-thanjavur-01",
    slug: "thanjavur",
    name: "Thanjavur (Tanjore)",
    state: "Tamil Nadu",
    country: "India",
    category: "Heritage",
    budget: "Budget",
    rating: 4.9,
    reviewCount: 130000,
    coordinates: { lat: 10.7870, lng: 79.1378 },
    altitude: 57,
    coverImage: proxyImg("https://upload.wikimedia.org/wikipedia/commons/thumb/6/69/Brihadisvara_Temple%2C_Thanjavur.jpg/1280px-Brihadisvara_Temple%2C_Thanjavur.jpg"),
    description: "The cradle of classical Chola art and the 'Rice Bowl of Tamil Nadu'. Celebrated worldwide for the UNESCO-listed Brihadisvara Temple (Big Temple) — an engineering marvel built over 1,000 years ago without binding mortar.",
    history: "Imperial capital of the Chola Empire under Raja Raja Chola I. The Great Living Chola Temples reflect the golden age of Tamil bronze sculpture, classical Carnatic music, and Bharatanatyam dance.",
    bestSeason: "Oct–Mar",
    idealDuration: "1–2 days",
    temperature: "21°C–31°C (Warm and comfortable in winter)",
    nearestAirport: "Tiruchirappalli International Airport (TRZ) — 55 km (1 hr drive)",
    nearestRailwayStation: "Thanjavur Junction (TJ) — Connected to Chennai, Madurai, Bangalore",
    nearestBusStand: "Old & New Thanjavur Bus Stands",
    transport: "Auto-rickshaws, taxis, and city buses connecting all royal palaces, art galleries, and Chola temples.",
    weather: "Tropical inland climate. Pleasant and cool breezes blow from the Kaveri delta from November to February.",
    tags: ["Big Temple", "Chola Dynasty", "UNESCO World Heritage", "Tanjore Paintings", "Bronze Statues", "Rice Bowl of TN"],
    familyFriendly: true,
    coupleFriendly: true,
    soloFriendly: true,
    adventureScore: 4,
    hiddenGem: false,
    topAttractions: [
      { name: "Brihadisvara Temple (The Big Temple - UNESCO)", description: "1,000-year-old architectural marvel built in 1010 CE by Raja Raja Chola I, featuring a 216-ft Vimana crowned by an 80-ton single granite stone, and a massive monolithic Nandi statue.", location: "South Rampart, Thanjavur" },
      { name: "Thanjavur Maratha Palace Complex", description: "Royal palace of the Nayaks and Maratha rulers (1550 CE), housing royal apartments, bell towers, and the legendary Durbar Hall with painted stucco walls.", location: "East Main Street" },
      { name: "Saraswathi Mahal Library (One of Asia's Oldest)", description: "Ancient royal manuscript library established in the 16th century, preserving over 60,000 rare palm-leaf manuscripts and medieval medical treatises.", location: "Inside Thanjavur Palace" },
      { name: "Raja Raja Chola Art Gallery", description: "World-class collection of classical 9th to 12th century Chola bronze sculptures, including the peerless Nataraja (Cosmic Dancer) and Ardhanarishvara.", location: "Thanjavur Palace complex" },
      { name: "Schwartz Church (1779)", description: "Historic Danish-English mission church built by Raja Serfoji II in tribute to his German tutor Rev. Christian Friedrich Schwartz, featuring a poignant marble relief by John Flaxman.", location: "Near Sivaganga Park" },
      { name: "Punnai Nallur Mariamman Temple", description: "Famed 17th-century temple where the goddess was consecrated from an anthill (valmiki) by Maratha King Venkoji, known for cure of ailments.", location: "5 km east of Thanjavur" },
      { name: "Tiruvaiyaru (Saint Tyagaraja Samadhi)", description: "Sacred town on the Kaveri river banks where Saint Tyagaraja attained Samadhi; host of the world-famous annual Tyagaraja Aradhana Carnatic music festival.", location: "13 km north of Thanjavur" },
      { name: "Thanjavur Doll (Thalayatti Bommai) Craft Studios", description: "Artisan workshops crafting the famous traditional nodding-head bobblehead terracotta dolls that dance with the slightest breeze.", location: "Pillukara Street, Thanjavur" }
    ],
    localFood: [
      "Traditional Thanjavur Royal Banana Leaf Meals with Paruppu Urundai Kuzhambu",
      "Ash Gourd (Poosanikkai) More Kuzhambu with Hot Rice & Ghee",
      "Authentic Kumbakonam Degree Filter Coffee",
      "Kavuni Arisi (Royal black sticky rice sweet pudding)",
      "Crispy Vazhaipoo (Banana Flower) Vadai"
    ],
    shopping: [
      "Authentic Gold-Foil Tanjore (Thanjavur) Paintings with Semi-Precious Stones",
      "Thalayatti Bommai (Traditional Nodding-Head Dolls)",
      "Traditional Bell-Metal Chola Bronze Sculptures",
      "Thanjavur Musical Veena (GI Tagged Carved Rosewood Instruments)"
    ],
    hotels: [
      { name: "Svatma - Heritage Luxury (Chola Wellness & Culture)", price: "₹14,000/night" },
      { name: "Great Trails River View Resort by GRT Hotels", price: "₹5,200/night" },
      { name: "Hotel Gnanam (Comfortable Downtown Temple Stay)", price: "₹2,600/night" }
    ],
    restaurants: [
      { name: "Aaharam at Svatma (Gourmet Heritage Tamil Cuisine)", cuisine: "Traditional Pure Vegetarian" },
      { name: "Sathars Restaurant (Legendary Thanjavur Non-Veg Biryani)", cuisine: "Mughlai & Regional" },
      { name: "Hotel Thillana (Pure Veg Meals & Ghee Roast)", cuisine: "South Indian Tiffin" }
    ],
    travelTips: [
      "Visit the Big Temple at 4:30 PM: the afternoon heat fades, the golden granite glows in the setting sun, and you can comfortably walk barefoot on the stone courtyard.",
      "Hire an authorized ASI guide at the temple entrance to uncover the astonishing engineering secrets (hollow vimana tower, zero-shadow myth, underground acoustics)."
    ],
    packingTips: ["Cotton ethnic attire", "Slip-on footwear", "Sunglasses and water bottle", "Camera for temple architecture"],
    culture: "Thanjavur is the spiritual heartland of classical Bharatanatyam dance and Carnatic music, nurtured by enlightened Chola, Nayak, and Maratha patrons."
  },
  {
    id: "tn-kodaikanal-all-01",
    slug: "yercaud",
    name: "Yercaud",
    state: "Tamil Nadu",
    country: "India",
    category: "Hill Stations",
    budget: "Budget",
    rating: 4.6,
    reviewCount: 78000,
    coordinates: { lat: 11.7753, lng: 78.2093 },
    altitude: 1515,
    coverImage: proxyImg("https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/Yercaud_Lake_Boating.jpg/1280px-Yercaud_Lake_Boating.jpg"),
    description: "The tranquil 'Jewel of the Shevaroys' nestled in the Eastern Ghats. Famed for its emerald central lake, 20 hairpin bends, sprawling coffee plantations, orange groves, and peaceful cliff-edge viewpoints overlooking Salem.",
    history: "Developed in the 1840s by Sir M.D. Cockburn, the Scottish District Collector of Salem, who introduced coffee from Arabia, apples, pears, and loquats to the tribal Shevaroy hills.",
    bestSeason: "Oct–Jun",
    idealDuration: "2–3 days",
    temperature: "13°C–25°C (Cool and refreshing)",
    nearestAirport: "Tiruchirappalli Airport (TRZ) — 165 km / Bangalore (220 km)",
    nearestRailwayStation: "Salem Junction (SA) — 31 km (45 mins drive via 20 hairpin turns)",
    nearestBusStand: "Yercaud Bus Stand (Frequent buses from Salem Central Bus Stand)",
    transport: "Taxis, auto-rickshaws, and walking. The town center around the lake is compact and easily traversed on foot.",
    weather: "Pleasant year-round hill climate without the extreme chill of Ooty, making it ideal for relaxing weekend getaways.",
    tags: ["Jewel of the Shevaroys", "Coffee Estates", "20 Hairpin Bends", "Yercaud Lake", "Lady's Seat", "Peaceful Escape"],
    familyFriendly: true,
    coupleFriendly: true,
    soloFriendly: true,
    adventureScore: 6,
    hiddenGem: true,
    topAttractions: [
      { name: "Yercaud Emerald Lake (Big Lake)", description: "Picturesque natural lake in the heart of the hill station with paddle and motor boating, framed by forested hills and landscaped gardens.", location: "Town Center" },
      { name: "Lady's Seat & Telescope House", description: "Spectacular natural rock cliff ledge where English ladies once watched the evening sunset, offering panoramic views of Salem city and Mettur Dam.", location: "2 km from lake" },
      { name: "Kiliyur Waterfalls (300 ft Cascade)", description: "Thunderous 300-foot waterfall cascading into the lush Servarayan valley, reached via an adventurous walk down 250 forest steps.", location: "3.5 km from lake" },
      { name: "Pagoda Point (Pyramid Point)", description: "Four mysterious stone cairn pyramids built by ancient hill tribes, providing expansive views of the valley and tribal settlements.", location: "East end of Yercaud Hills" },
      { name: "Shevaroy Temple (Servarayan Kovil)", description: "Ancient cave shrine dedicated to Lord Servarayan and Goddess Kaveri, situated on the highest point in Yercaud (1,620m).", location: "Servarayan hill summit, 6 km" },
      { name: "Botanical Garden & National Orchidarium", description: "Houses the third largest orchid collection in India, with 250 species including 30 rare and endangered endemic species.", location: "Near Lady's Seat" },
      { name: "Kottachedu Teak Forest & Hidden Bamboo Groves", description: "Dense green forest reserve said to have been inhabited by ancient hunter-gatherers, offering off-road trails and birdwatching.", location: "11 km from town" },
      { name: "Arthur's Seat & Gent's Seat", description: "Scenic cliffside viewpoints flanking Lady's Seat, perfect for panoramic mountain sunrise and cloud photography.", location: "Near Lady's Seat" }
    ],
    localFood: [
      "Freshly Brewed Shevaroy Arabica & Robusta Coffee",
      "Hot Bajjis & Pepper Tea near the Lake",
      "Traditional Kongu Style Nattu Kozhi Pepper Fry",
      "Fresh Guavas, Jackfruit & Mountain Oranges"
    ],
    shopping: [
      "Pure Yercaud Estate Coffee Powder (Direct from planters)",
      "Essential Oils (Eucalyptus, Lemongrass, Citronella)",
      "Homemade Chocolate Bars & Spices"
    ],
    hotels: [
      { name: "Great Trails Yercaud by GRT Hotels (Luxury Valley View)", price: "₹7,200/night" },
      { name: "Sterling Yercaud (Cliff-hanging Panoramic Resort)", price: "₹5,500/night" },
      { name: "Grand Palace Hotel & Spa (Overlooking the Lake)", price: "₹4,200/night" }
    ],
    restaurants: [
      { name: "Salem Heights at GRT (Multi-Cuisine Panoramic Dining)", cuisine: "Indian & Continental" },
      { name: "Sweet Rascal (Quirky Gourmet Homestyle Continental)", cuisine: "European & Grills" },
      { name: "Saravana Bhavan Elite (Pure Veg Tiffin & Meals)", cuisine: "South Indian Vegetarian" }
    ],
    travelTips: [
      "The 20 hairpin bend drive from Salem to Yercaud takes only 45 minutes on smooth, well-paved tarmac.",
      "Visit Kiliyur Falls immediately after the northeast monsoon (Oct–Dec) when the water flow is at its majestic peak."
    ],
    packingTips: ["Light jacket/cardigan for evenings", "Good walking shoes for Kiliyur falls steps", "Umbrella/raincoat during monsoons"],
    culture: "Yercaud retains a slow, tranquil pace compared to crowded hill stations, preserving coffee plantation estates and Malayali tribal heritage."
  },
  {
    id: "tn-chettinad-01",
    slug: "chettinad",
    name: "Chettinad (Karaikudi)",
    state: "Tamil Nadu",
    country: "India",
    category: "Heritage",
    budget: "Mid-range",
    rating: 4.8,
    reviewCount: 92000,
    coordinates: { lat: 10.0716, lng: 78.7844 },
    altitude: 102,
    coverImage: proxyImg("https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Chettinad_Mansion_Courtyard.jpg/1280px-Chettinad_Mansion_Courtyard.jpg"),
    description: "The land of 10,000 palatial mansions and world-famous fiery cuisine. Home to the affluent mercantile Nagarathar community who built sprawling mansions embellished with Burmese teak, Italian marble, Belgian crystal, and handmade Athangudi tiles.",
    history: "In the 19th and early 20th centuries, the Nattukottai Chettiars traded across Burma, Ceylon, Malaysia, and Vietnam, sending vast wealth back home to construct architectural palaces spanning entire town blocks across 76 villages.",
    bestSeason: "Oct–Mar",
    idealDuration: "2–3 days",
    temperature: "21°C–32°C (Dry, warm, and pleasant winter)",
    nearestAirport: "Madurai Airport (IXM) — 85 km (1.5 hrs) / Tiruchirappalli (TRZ) — 80 km",
    nearestRailwayStation: "Karaikudi Junction (KKDI) — Connected directly to Chennai and Madurai",
    nearestBusStand: "Karaikudi New Bus Stand",
    transport: "Heritage cycling, walking through mansion streets, and local auto-rickshaws or hired taxis between villages.",
    weather: "Warm and dry. Winter months (Nov–Feb) are balmy and ideal for heritage walks.",
    tags: ["10,000 Mansions", "Chettinad Cuisine", "Athangudi Tiles", "Karaikudi", "Burmese Teak", "Heritage Luxury"],
    familyFriendly: true,
    coupleFriendly: true,
    soloFriendly: true,
    adventureScore: 4,
    hiddenGem: true,
    topAttractions: [
      { name: "Kanadukathan Chettinad Palace (Raja's Palace)", description: "Colossal 1912 mansion complex with 1,000 carved Burmese teak pillars, Belgian glass chandeliers, and courtyards that could seat 1,000 guests.", location: "Kanadukathan, 14 km from Karaikudi" },
      { name: "Athangudi Tile Manufacturing Workshops", description: "Watch master craftsmen hand-cast the famous GI-tagged vibrant floral cement floor tiles using glass molds and organic mineral pigments.", location: "Athangudi village" },
      { name: "Chidambara Vilas (110-Year-Old Restored Palace)", description: "Award-winning heritage mansion showcasing master woodwork, antique Belgian mirrors, and authentic Nagarathar interior courtyards.", location: "Kadiapatti village" },
      { name: "Vembaiyur & Kottaiyur Mansion Quarters", description: "Awe-inspiring architectural walk through palatial streets lined with grand facade entrances, brass lion knockers, and ornate gables.", location: "Kottaiyur" },
      { name: "Kundrakudi Shanmughanathar Murugan Temple", description: "1,000-year-old rock-cut temple atop an isolated rocky hillock shaped like a peacock, with historic Chola inscriptions.", location: "10 km from Karaikudi" },
      { name: "Karaikudi Antique Market (Muneeswaran Koil Lane)", description: "Fascinating bazaar where vintage European enamelware, Swedish brass lamps, Tanjore glass paintings, and antique wooden chests are sold.", location: "Central Karaikudi" },
      { name: "Thirumayam Fort & Rock-Cut Cave Temples", description: "40-acre 17th-century fortress built by the King of Ramnad, housing ancient rock-hewn shrines of Vishnu and Shiva carved into the living rock.", location: "18 km north of Karaikudi" },
      { name: "Kaviyoor Ayyanar Sacred Clay Horse Groves", description: "Sacred forest grove filled with hundreds of terracotta votive horses and elephants offered to guardian village deities.", location: "Nemam village" }
    ],
    localFood: [
      "Authentic Chettinad Pepper Chicken (Milagu Kozhi Varuval)",
      "Chettinad Mutton Chukka & Kari Dosai",
      "Kuzhi Paniyaram (Sweet & savory rice-lentil dumplings)",
      "Vellai Paniyaram served with Spicy Tomato-Garlic Chutney",
      "Ennai Kathirikkai (Stuffed baby eggplants in roasted spice gravy)",
      "Seeyam & Kandharappam traditional sweet delicacies",
      "Grand Chettinad 7-Course Wedding Feast on Banana Leaf"
    ],
    shopping: [
      "Handmade GI-Tagged Athangudi Floor Tiles (Custom ordered)",
      "Traditional Chettinad Cotton Kandangi Sarees (Vibrant checks & borders)",
      "Antique Brassware, Urulis & Vintage Kitchenware",
      "Stone-Ground Chettinad Masalas & Cold-Pressed Gingelly Oils"
    ],
    hotels: [
      { name: "Chidambara Vilas (Luxury Palatial Heritage Hotel)", price: "₹9,500/night" },
      { name: "Visalam - CGH Earth (Art Deco Heritage Mansion)", price: "₹11,000/night" },
      { name: "The Bangala Karaikudi (Renowned Culinary Heritage Home)", price: "₹8,000/night" },
      { name: "Chettinadu Court (Affordable Traditional Stay)", price: "₹3,500/night" }
    ],
    restaurants: [
      { name: "The Bangala Dining Hall (World-Acclaimed Chettinad Feast)", cuisine: "Authentic Chettinad Gastronomy" },
      { name: "Meenakshi Bhavan Karaikudi (Crispy Paniyaram & Tiffin)", cuisine: "South Indian Vegetarian" },
      { name: "Hotel Priya (Chettinad Biryani & Pepper Fries)", cuisine: "Chettinad Non-Veg" }
    ],
    travelTips: [
      "Advance booking for lunch at The Bangala is essential as it is recognized globally by chefs and food critics for authentic Chettinad culinary mastery.",
      "Spend a morning in Athangudi to watch tiles being cast by hand and order personalized tile coasters as unique souvenirs."
    ],
    packingTips: ["Light cotton clothing", "Walking sandals", "Camera for mansion architecture", "Sturdy bag for antique market treasures"],
    culture: "Chettinad is an architectural and culinary open-air museum where merchant hospitality, matriarchal traditions, and global trade heritage blend seamlessly."
  },
  {
    id: "tn-valparai-01",
    slug: "valparai",
    name: "Valparai & Anamalai",
    state: "Tamil Nadu",
    country: "India",
    category: "Nature",
    budget: "Budget",
    rating: 4.8,
    reviewCount: 65000,
    coordinates: { lat: 10.3263, lng: 76.9554 },
    altitude: 1193,
    coverImage: proxyImg("https://upload.wikimedia.org/wikipedia/commons/thumb/c/c9/Valparai_Tea_Gardens.jpg/1280px-Valparai_Tea_Gardens.jpg"),
    description: "The hidden, pristine wilderness of the Anamalai Hills. Famous for its 40 thrilling hairpin bends, endless rolling tea carpet slopes, wild elephant corridors, lion-tailed macaques, and roaring forest waterfalls.",
    history: "Originally dense tropical rainforest inhabited by indigenous Kadar tribes. Plantations began in 1864 when Ramaswamy Mudaliyar planted coffee. In 1897, the British cleared tracts for high-altitude tea cultivation.",
    bestSeason: "Oct–May",
    idealDuration: "2–3 days",
    temperature: "14°C–24°C (Crisp and pure mountain air)",
    nearestAirport: "Coimbatore International Airport (CJB) — 120 km (3.5 hrs drive)",
    nearestRailwayStation: "Pollachi Junction (POY) — 64 km (2 hrs drive through ghats)",
    nearestBusStand: "Valparai Town Bus Stand (Frequent state buses from Pollachi)",
    transport: "Private cars or taxis are recommended for traversing the 40 hairpin bends and visiting remote viewpoints and tea factory estates.",
    weather: "Cool, unpolluted, and misty. Heavily drenched during the southwest monsoons (June–August), transforming into a lush emerald wonderland.",
    tags: ["40 Hairpin Bends", "Anamalai Tiger Reserve", "Wild Elephants", "Tea Carpet", "Lion-Tailed Macaques", "Untouched Nature"],
    familyFriendly: true,
    coupleFriendly: true,
    soloFriendly: true,
    adventureScore: 9,
    hiddenGem: true,
    topAttractions: [
      { name: "40 Hairpin Bends Ghat Road", description: "One of the most thrilling road trips in Southern India, climbing from Pollachi (250m) through Aliyar Dam to 1,200m amidst deep canyons and wildlife sightings.", location: "Pollachi-Valparai highway" },
      { name: "Aliyar Dam & Reservoir Gardens", description: "Expansive reservoir at the foot of the Anamalai hills featuring landscaped gardens, boating, a fish aquarium, and mist-veiled mountain views.", location: "Foot of Valparai hills" },
      { name: "Sholayar Dam (Second Deepest Dam in Asia)", description: "Massive hydroelectric reservoir constructed in 1965 amidst thick forests, with deep reservoir waters and scenic boat-launch vistas.", location: "20 km from Valparai" },
      { name: "Chinnakallar Waterfalls (The Cherrapunji of Tamil Nadu)", description: "Raging waterfall situated in one of the highest rainfall regions in India, accessed via an adventurous rope suspension bridge through wet evergreen forest.", location: "15 km from Valparai" },
      { name: "Nallamudi Poonjolai (Valley Viewpoint)", description: "Breathtaking panoramic edge overlooking the dramatic Anamudi peak, deep tribal valleys, and multiple hidden cascading waterfalls.", location: "13 km inside tea estates" },
      { name: "Koolangal River (Pebble River)", description: "Crystal-clear shallow mountain river flowing gently over smooth colorful river pebbles amidst tea gardens, ideal for safe wading and relaxing.", location: "3 km from Valparai town" },
      { name: "Birla Waterfall & Tea Factory", description: "Scenic waterfall tumbling inside private tea estates, coupled with guided tea factory tours revealing orthodox black tea processing.", location: "2 km from town" },
      { name: "Puduthottam Wild Elephant & Macaque Corridor", description: "Protected forest patch where endangered Lion-Tailed Macaques and herds of wild Asian elephants can often be spotted safely from vehicles.", location: "Near Valparai entry" }
    ],
    localFood: [
      "Freshly Picked High-Elevation Anamalai Tea",
      "Authentic Kongu Style Country Chicken (Naatu Kozhi Kulambu)",
      "Hot Kappa (Tapioca) with Spicy Fish Curry",
      "Crispy Hot Banana Bajjis & Ginger Tea at Hairpin Viewpoints",
      "Steaming Idli with Coconut Chutney & Sambar"
    ],
    shopping: [
      "Single-Estate Fresh Black and Green Teas",
      "Pure Cardamom, Black Pepper & Cinnamon from Plantations",
      "Forest Honey & Eucalyptus Oil"
    ],
    hotels: [
      { name: "Briar Tea Bungalows (Heritage British Planter Cottages)", price: "₹8,000/night" },
      { name: "Stanmore Garden Bungalow (Colonial Tea Experience)", price: "₹7,200/night" },
      { name: "Hotel Holiday Break (Central Budget Friendly)", price: "₹2,200/night" }
    ],
    restaurants: [
      { name: "Green Hill Restaurant (Kongu Non-Veg & Indian Meals)", cuisine: "South Indian & Regional" },
      { name: "Hotel Saravana Grand (Pure Vegetarian Tiffin)", cuisine: "South Indian Vegetarian" }
    ],
    travelTips: [
      "Night driving on the Valparai ghat road is restricted between 6:00 PM and 6:00 AM to allow wild elephants and leopards free passage across the forest corridors.",
      "Drive carefully and do not honk aggressively; wildlife (Nilgiri Tahr, elephants, macaques) frequently cross the roads."
    ],
    packingTips: ["Warm layers/fleece", "Binoculars for wildlife viewing", "Motion sickness medicine for 40 hairpin turns", "Sturdy waterproof footwear"],
    culture: "Valparai is an extraordinary ecological sanctuary where conservationists and plantation communities live in harmony with wild elephant herds."
  },
  {
    id: "tn-kolli-01",
    slug: "kolli-hills",
    name: "Kolli Hills (Kolli Malai)",
    state: "Tamil Nadu",
    country: "India",
    category: "Adventure",
    budget: "Budget",
    rating: 4.7,
    reviewCount: 45000,
    coordinates: { lat: 11.2485, lng: 78.3389 },
    altitude: 1300,
    coverImage: proxyImg("https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/Kolli_Hills_Bends.jpg/1280px-Kolli_Hills_Bends.jpg"),
    description: "The 'Mountain of Death' transformed into a biker's paradise with 70 continuous hairpin bends! Famed for the thunderous 300-foot Agaya Gangai waterfall, medicinal herbal forests, pineapple plantations, and ancient Arapaleeswarar Temple.",
    history: "Celebrated in ancient Sangam literature as a magical, sacred mountain guarded by the deity Goddess Kolli Pavai. Renowned as a repository of rare Siddha herbal medicine and healing forest plants.",
    bestSeason: "Sep–Mar",
    idealDuration: "2 days",
    temperature: "14°C–26°C (Cool and invigorating)",
    nearestAirport: "Tiruchirappalli International Airport (TRZ) — 90 km (2.5 hrs)",
    nearestRailwayStation: "Salem Junction (SA) — 85 km / Namakkal (50 km)",
    nearestBusStand: "Semmedu Central Bus Stand (Buses from Namakkal & Salem)",
    transport: "Motorcycles and private cars are the preferred way to conquer the 70 hairpin bends. Taxis are available in Semmedu.",
    weather: "Refreshing mountain climate year-round with cool breezes and misty mornings.",
    tags: ["70 Hairpin Bends", "Agaya Gangai Falls", "Bikers Paradise", "Medicinal Herbs", "Pineapple Valley", "Offbeat Sanctuary"],
    familyFriendly: true,
    coupleFriendly: true,
    soloFriendly: true,
    adventureScore: 10,
    hiddenGem: true,
    topAttractions: [
      { name: "70 Hairpin Bends Mountain Road", description: "One of the most thrilling motorcycle and driving routes in India, tackling 70 continuous hairpins in just 18 km with valley views at every turn.", location: "Kollimalai ghat road" },
      { name: "Agaya Gangai Waterfalls (300 ft Cascade)", description: "Majestic 300-foot roaring waterfall crashing into a mountain pool, reached by descending 1,302 steep stone steps down the deep canyon.", location: "Near Arapaleeswarar Temple" },
      { name: "Arapaleeswarar Temple (1st Century CE)", description: "Ancient Shiva temple built during the Sangam era, nestled in thick forest beside the holy Aiyaru river with fishes that are sacred and fed by devotees.", location: "Valapur Nadu" },
      { name: "Siddhar Caves & Bogar Meditation Cavern", description: "Mystic natural caves where ancient Tamil Siddhars (spiritual alchemists) meditated and studied rare medicinal plants for centuries.", location: "Forest trail near waterfalls" },
      { name: "Seekuparai & Selur Viewpoints", description: "Panoramic cliff edge developed by the forest department offering sweeping bird's-eye views across the emerald valley.", location: "Seekuparai" },
      { name: "Masila Falls (Gentle Family Waterfall)", description: "A gentle 20-foot multi-tiered waterfall cascading through fruit orchards, ideal for a safe natural bath without the strenuous climb of Agaya Gangai.", location: "12 km from Semmedu" },
      { name: "Kolli Hills Botanical & Herbal Garden", description: "Rich botanical garden exhibiting rare mountain herbs, blooming roses, and medicinal plants indigenous to the Eastern Ghats.", location: "Semmedu" },
      { name: "Tampcol Medicinal Herbal Processing Centre", description: "Government Ayurvedic and Siddha center where rare wild herbs, medicinal oils, and wild mountain honey are harvested.", location: "Semmedu" }
    ],
    localFood: [
      "Sweet Kolli Hills Pineapples (Directly from roadside plantations)",
      "Wild Mountain Honey with Spiced Amla (Gooseberry)",
      "Herbal Pepper Soup (Mooligai Rasam made from medicinal mountain herbs)",
      "Traditional Country Chicken Curry (Naatu Kozhi Roast)",
      "Steaming Hot Millet Dosas (Thinai & Kuthiraivali)"
    ],
    shopping: [
      "100% Pure Raw Forest Honey",
      "Indigenous Siddha Herbal Medicines & Pain Oils",
      "Farm Fresh Black Pepper, Cardamom, and Coffee",
      "Sweet Mountain Pineapples & Jackfruit"
    ],
    hotels: [
      { name: "Silverline Retreat Hotel (Hilltop Valley View)", price: "₹3,500/night" },
      { name: "Nallathambi Resort (Family Friendly Semmedu Stay)", price: "₹2,800/night" },
      { name: "Kolli Hills Camp & Homestays (Adventure & Biker Friendly)", price: "₹1,500/night" }
    ],
    restaurants: [
      { name: "Silverline Restaurant (Kongu Meals & Hot Chicken Fry)", cuisine: "South Indian Regional" },
      { name: "Hotel Tamil Nadu (TTDC Simple Homestyle Food)", cuisine: "Traditional Tiffin & Meals" }
    ],
    travelTips: [
      "The descent and climb back from Agaya Gangai Falls involves 1,302 steep stone steps; carry plenty of water and allow 3 hours for the round trip.",
      "Exercise caution on the 70 hairpin bends; keep your vehicle in lower gears and use horns on blind curves."
    ],
    packingTips: ["Trekking shoes with strong grip", "Knee braces if prone to joint pain on steps", "Electrolyte drinks / water", "Comfortable riding gear"],
    culture: "Kolli Hills has remained one of Tamil Nadu's best-kept secrets, fiercely celebrated in ancient Sangam poetry for its untouched herbal purity."
  },
  {
    id: "tn-pichavaram-01",
    slug: "pichavaram-mangroves",
    name: "Pichavaram Mangroves",
    state: "Tamil Nadu",
    country: "India",
    category: "Nature",
    budget: "Budget",
    rating: 4.7,
    reviewCount: 52000,
    coordinates: { lat: 11.4287, lng: 79.7925 },
    altitude: 3,
    coverImage: proxyImg("https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/Pichavaram_Mangrove_Forest_Tamil_Nadu.jpg/1280px-Pichavaram_Mangrove_Forest_Tamil_Nadu.jpg"),
    description: "The world's second-largest mangrove forest ecosystem! A labyrinth of 4,400 canals, 1,100 hectares of stilt-root waterways, and 177 species of migratory birds between the Vellar and Coleroon estuaries.",
    history: "Formed over thousands of years, these resilient mangrove trees acted as a natural tsunami barrier in 2004, saving coastal hamlets from devastation by absorbing the raw kinetic fury of the giant waves.",
    bestSeason: "Oct–Mar",
    idealDuration: "1 day",
    temperature: "22°C–31°C (Warm coastal estuary climate)",
    nearestAirport: "Puducherry Airport (PNY) — 65 km / Chennai (220 km)",
    nearestRailwayStation: "Chidambaram Railway Station (CDM) — 14 km (20 mins auto/bus ride)",
    nearestBusStand: "Chidambaram Bus Stand (Frequent mini-buses to Pichavaram jetty)",
    transport: "Forest Department row boats and motor boats navigate the water canal channels.",
    weather: "Pleasant winter with hundreds of migratory pelicans, storks, and egrets nesting in the canopy.",
    tags: ["World's 2nd Largest Mangrove", "4,400 Water Canals", "Row Boating", "Bird Sanctuary", "Eco Tourism", "Chidambaram"],
    familyFriendly: true,
    coupleFriendly: true,
    soloFriendly: true,
    adventureScore: 7,
    hiddenGem: true,
    topAttractions: [
      { name: "Mangrove Canal Boating (Tunnel of Trees)", description: "Enchanting 2-hour traditional wooden rowboat journey gliding through narrow natural tunnels formed by interlocking Rhizophora stilt roots.", location: "TTDC Pichavaram Boat Jetty" },
      { name: "Bird Watching Watchtower", description: "Elevated wooden watchtower overlooking the vast mangrove canopy, home to pelicans, cormorants, kingfishers, herons, and egrets.", location: "Inside the mangrove reserve" },
      { name: "Chidambaram Nataraja Temple", description: "Magnificent 10th-century Chola temple dedicated to Lord Shiva as Nataraja (Cosmic Dancer), celebrated for the Chidambara Rahasya and gold-plated sanctum roof.", location: "14 km from Pichavaram" },
      { name: "Mudasalodai Fishing Harbour & Beach", description: "Bustling coastal fishing village where local wooden catamarans bring in daily catches of crabs, tiger prawns, and pomfret.", location: "4 km from boat jetty" }
    ],
    localFood: [
      "Freshly Caught Estuary Crab Masala & Fry",
      "Crispy Prawn Pepper Fry with Hot Rice",
      "Authentic Chidambaram Chettinad Meals",
      "Chilled Tender Coconut Water by the Jetty"
    ],
    shopping: [
      "Locally woven reed mats and shell souvenirs",
      "Authentic Chidambaram Temple Souvenirs & Brass Artifacts"
    ],
    hotels: [
      { name: "TTDC Arignar Anna Tourist Complex (Jetty Location)", price: "₹1,800/night" },
      { name: "Grand Park Hotel Chidambaram", price: "₹2,600/night" }
    ],
    restaurants: [
      { name: "TTDC Restaurant Pichavaram (Simple Fresh Seafood)", cuisine: "Coastal Tamil" },
      { name: "Sri Krishna Bhavan Chidambaram (Pure Veg Meals)", cuisine: "South Indian Vegetarian" }
    ],
    travelTips: [
      "Choose a manual wooden rowboat instead of a motorboat; rowboats can enter the narrowest, most magical canopy tunnels where motorboats cannot fit.",
      "Visit early in the morning (8:00 AM) or late afternoon (3:30 PM) for the best bird sightings and to avoid midday sun."
    ],
    packingTips: ["Wide-brim sun hat", "Binoculars for birdwatching", "Insect repellent", "Waterproof pouch for phones/cameras"],
    culture: "An irreplaceable mangrove bio-shield venerated by marine biologists and nature photographers from across the world."
  },
  {
    id: "tn-hogenakkal-01",
    slug: "hogenakkal",
    name: "Hogenakkal Falls",
    state: "Tamil Nadu",
    country: "India",
    category: "Nature",
    budget: "Budget",
    rating: 4.7,
    reviewCount: 88000,
    coordinates: { lat: 12.1182, lng: 77.7766 },
    altitude: 250,
    coverImage: proxyImg("https://upload.wikimedia.org/wikipedia/commons/thumb/0/07/Hogenakkal_Falls_Tamil_Nadu.jpg/1280px-Hogenakkal_Falls_Tamil_Nadu.jpg"),
    description: "The 'Niagara of India' where the sacred Kaveri River splits into multiple roaring cataracts over ancient Carbonatite rocks (the oldest in South Asia). World-famous for traditional round basket boat (Coracle) rides, medicinal oil massages, and fresh river fish fry.",
    history: "The name Hogenakkal translates in Kannada to 'Smoky Rocks' (Hoge = Smoke, Kal = Rock), describing the perpetual white misty spray that rises when the river plunges into the rocky canyon gorge.",
    bestSeason: "Jul–Feb",
    idealDuration: "1–2 days",
    temperature: "22°C–33°C (Invigorating river climate)",
    nearestAirport: "Bangalore International Airport (BLR) — 150 km (3.5 hrs drive)",
    nearestRailwayStation: "Dharmapuri Railway Station (DPJ) — 46 km (1 hr drive)",
    nearestBusStand: "Hogenakkal Bus Station (Buses from Dharmapuri & Bangalore)",
    transport: "Traditional round Coracle boats (Parisal) piloted by expert oarsmen, walking footpaths, and suspension bridges.",
    weather: "Dramatic and roaring during monsoons; crystalline and perfect for bathing in winter.",
    tags: ["Niagara of India", "Coracle Ride", "Kaveri River", "Carbonatite Rocks", "Fresh Fish Fry", "Ayurvedic Massage"],
    familyFriendly: true,
    coupleFriendly: true,
    soloFriendly: true,
    adventureScore: 8,
    hiddenGem: false,
    topAttractions: [
      { name: "Coracle Boat Ride (Parisal) Through the Gorge", description: "Thrilling ride in a circular woven basket boat coated in waterproof resin, swirling right beneath the crashing spray of the waterfalls.", location: "Hogenakkal river jetty" },
      { name: "Main Waterfalls & Hanging Suspension Bridge", description: "A dramatic suspension footbridge suspended high over the canyon chasm, providing jaw-dropping views of cascading cataracts.", location: "River gorge" },
      { name: "Medicinal Herbal Oil Massage by the River", description: "Centuries-old local massage tradition performed by experienced masseurs using herb-infused warm oils right along the river rocks.", location: "River bank rocks" },
      { name: "Carbonatite Rock Formations (Oldest in South Asia)", description: "Precambrian geological rock formations dating back 2.4 billion years, smoothed into surreal natural sculptures by millennia of river currents.", location: "River canyon" },
      { name: "Pennagaram Village & Sandalwood Groves", description: "Traditional rural village famous for terraced farmlands, local pottery, and gateways to the Melagiri hill trails.", location: "15 km from Hogenakkal" }
    ],
    localFood: [
      "Freshly Caught River Fish Fry (Rahu, Katla & Kendai marinated in red chili paste)",
      "Hot Kaveri Fish Curry with Steaming Rice",
      "Traditional South Indian Meals served with Crispy Appalam",
      "Fresh Tender Coconuts by the River"
    ],
    shopping: [
      "Herbal Ayurvedic Massage Oils and Eucalyptus Extracts",
      "Miniature Souvenir Coracle Models made of bamboo",
      "Fresh River Fish direct from fishermen"
    ],
    hotels: [
      { name: "Hotel Tamil Nadu - TTDC Hogenakkal (Best Riverfront Access)", price: "₹2,200/night" },
      { name: "CM Hotel & Resorts Hogenakkal", price: "₹2,800/night" }
    ],
    restaurants: [
      { name: "Riverbank Fresh Fish Stalls (Custom fried on open tawas)", cuisine: "Local River Seafood" },
      { name: "TTDC Restaurant (Clean South Indian Meals)", cuisine: "South Indian" }
    ],
    travelTips: [
      "Negotiate and agree upon the coracle ride duration and route at the official TTDC booking counter to avoid touts.",
      "Wear life jackets at all times on the coracles; the river gorge has deep undercurrents."
    ],
    packingTips: ["Quick-dry clothes & swimwear", "Waterproof bag for mobile and camera", "Rubber footwear with good grip on wet rocks", "Sun hat"],
    culture: "Hogenakkal has been a center of healing hydrotherapy and river worship for centuries along the lifeline of the Kaveri."
  }
];

// Write destinations to disk
console.log(`Writing ${destinations.length} curated Tamil Nadu destinations...`);

const indexList = destinations.map(d => ({
  id: d.id,
  slug: d.slug,
  name: d.name,
  state: d.state,
  country: d.country,
  category: d.category,
  description: d.description,
  rating: d.rating,
  reviewCount: d.reviewCount,
  idealDuration: d.idealDuration,
  bestSeason: d.bestSeason,
  budget: d.budget,
  coverImage: d.coverImage,
  tags: d.tags,
  familyFriendly: d.familyFriendly,
  coupleFriendly: d.coupleFriendly,
  soloFriendly: d.soloFriendly,
  adventureScore: d.adventureScore,
  hiddenGem: d.hiddenGem,
  altitude: d.altitude,
  coordinates: d.coordinates
}));

// 1. Write the new destinations-index.json (ONLY Tamil Nadu)
fs.writeFileSync(indexPath, JSON.stringify(indexList, null, 2));
console.log(`Successfully wrote ${indexList.length} destinations to ${indexPath}`);

// 2. Write each destination detail JSON to India/TamilNadu/<slug>.json
destinations.forEach(d => {
  const filePath = path.join(tnDir, `${d.slug}.json`);
  fs.writeFileSync(filePath, JSON.stringify(d, null, 2));
  console.log(`Wrote detail file: ${filePath}`);
});

console.log("All Tamil Nadu destinations generated successfully!");
