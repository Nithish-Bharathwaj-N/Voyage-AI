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
    category: "Hill Station",
    budget: "Mid-range",
    rating: 4.8,
    reviewCount: 185000,
    coordinates: { lat: 11.4102, lng: 76.6950 },
    altitude: 2240,
    coverImage: proxyImg("https://upload.wikimedia.org/wikipedia/commons/d/db/Ooty_lake.jpg"),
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
    itineraries: [
      {
        type: "2-Day Weekend Highlights",
        durationDays: 2,
        estimatedCost: 6500,
        days: [
          {
            day: 1,
            activities: [
              { time: "07:15 AM", activity: "Nilgiri Mountain Railway (Mettupalayam to Ooty)", description: "Experience the historic UNESCO steam train journey ascending through tunnels and mist-clad valleys.", costEstimate: 205 },
              { time: "12:30 PM", activity: "Botanical Garden & Heritage Glasshouse", description: "Stroll through centuries-old exotic tree avenues and see the 20-million-year-old fossilized tree trunk.", costEstimate: 50 },
              { time: "03:30 PM", activity: "Doddabetta Peak Telescope Summit", description: "Take in breathtaking 360° views from Tamil Nadu's highest summit over the Nilgiris.", costEstimate: 60 },
              { time: "06:30 PM", activity: "Ooty Lake Promenade & Varkey Tasting", description: "Evening stroll around Ooty Lake and sample hot Nilgiri tea with fresh crispy Ooty varkey.", costEstimate: 150 }
            ]
          },
          {
            day: 2,
            activities: [
              { time: "08:30 AM", activity: "Avalanche Lake & Eco-Safari", description: "Take the forest department safari through dense shola forests to the pristine untouched Avalanche waters.", costEstimate: 350 },
              { time: "01:00 PM", activity: "Lunch at Nahar's Sidewalk Café", description: "Wood-fired pizza, steaming pasta, and decadent hot chocolate at an iconic Charring Cross café.", costEstimate: 600 },
              { time: "03:00 PM", activity: "Pykara Lake Speedboating & Cascades", description: "Speedboat across the pine-fringed lake followed by a short forest hike down to Pykara Waterfalls.", costEstimate: 450 },
              { time: "06:00 PM", activity: "Nilgiri Tea & Homemade Chocolate Shopping", description: "Pick up artisanal dark chocolates and single-origin orthodox black tea at Commercial Road.", costEstimate: 500 }
            ]
          }
        ]
      },
      {
        type: "4-Day Explorer & Hidden Gems",
        durationDays: 4,
        estimatedCost: 13500,
        days: [
          {
            day: 1,
            activities: [
              { time: "Morning", activity: "Heritage Toy Train Ride", description: "Board the UNESCO toy train through mist-draped mountain passes.", costEstimate: 205 },
              { time: "Afternoon", activity: "Government Botanical Gardens & Rose Garden", description: "Explore the terraced floral wonders with over 20,000 hybrid rose varieties.", costEstimate: 120 },
              { time: "Evening", activity: "Charing Cross & Colonial Heritage Walk", description: "Walk past St. Stephen's Church (1829) and the Nilgiri Library.", costEstimate: 100 }
            ]
          },
          {
            day: 2,
            activities: [
              { time: "Morning", activity: "Avalanche Sanctuary & Trout Fishery", description: "Explore remote shola woods and trout streams with a licensed forest guide.", costEstimate: 400 },
              { time: "Afternoon", activity: "Emerald Lake Quiet Picnic", description: "Enjoy the pristine silence and emerald-green waters away from mass crowds.", costEstimate: 150 },
              { time: "Evening", activity: "Toda Tribal Village (Mund) Cultural Visit", description: "Learn about Toda pastoral heritage and witness authentic barrel-shaped huts.", costEstimate: 200 }
            ]
          },
          {
            day: 3,
            activities: [
              { time: "Morning", activity: "Doddabetta Peak & Tea Factory Tour", description: "Witness sunrise from the summit and take an interactive tea-processing tour.", costEstimate: 150 },
              { time: "Afternoon", activity: "Glenmorgan Tea Estate & Moyar Valley View", description: "Explore historic rolling plantations and the dramatic Moyar canyon drop.", costEstimate: 250 },
              { time: "Evening", activity: "Fine Dining at Earl's Secret", description: "Colonial dining inside a glass greenhouse with Anglo-Indian recipes.", costEstimate: 900 }
            ]
          },
          {
            day: 4,
            activities: [
              { time: "Morning", activity: "Needle Rock Viewpoint (Gudalur)", description: "360-degree panorama of Mudumalai Tiger Reserve forest canopy.", costEstimate: 150 },
              { time: "Afternoon", activity: "Pykara Falls & Reservoir Boating", description: "Cascading river vistas and speed boating through pine groves.", costEstimate: 400 },
              { time: "Evening", activity: "Ooty Homemade Chocolate & Essential Oil Shopping", description: "Pick up freshly pressed eucalyptus oil, Toda shawls, and spices.", costEstimate: 800 }
            ]
          }
        ]
      }
    ],
    tripBudgetEstimates: {
      "2day": {
        durationDays: 2,
        accommodation: { min: 2500, max: 7000 },
        food: { min: 1000, max: 2500 },
        activities: { min: 600, max: 1800 },
        totalPerPerson: { min: 4100, max: 11300 }
      },
      "4day": {
        durationDays: 4,
        accommodation: { min: 5000, max: 15000 },
        food: { min: 2200, max: 5500 },
        activities: { min: 1500, max: 3800 },
        totalPerPerson: { min: 8700, max: 24300 }
      },
      "7day": {
        durationDays: 7,
        accommodation: { min: 9000, max: 28000 },
        food: { min: 4000, max: 9500 },
        activities: { min: 2800, max: 6500 },
        totalPerPerson: { min: 15800, max: 44000 }
      }
    },
    travelFromMajorCities: {
      "Coimbatore": {
        distanceKm: 88,
        flight: { available: false, priceMin: 0, duration: "N/A" },
        train: { available: true, priceMin: 60, duration: "3h 30m (Toy Train from MTP)" },
        bus: { available: true, priceMin: 110, duration: "3h (Frequent TNSTC/SETC)" },
        cab: { available: true, priceMin: 2200, duration: "2h 30m" }
      },
      "Bangalore": {
        distanceKm: 275,
        flight: { available: false, priceMin: 0, duration: "Fly to CJB (1h) then cab" },
        train: { available: true, priceMin: 280, duration: "7h 30m to Mettupalayam" },
        bus: { available: true, priceMin: 650, duration: "7h (KSRTC Airavat / Sleeper)" },
        cab: { available: true, priceMin: 5500, duration: "6h (via Mysore & Bandipur)" }
      },
      "Chennai": {
        distanceKm: 540,
        flight: { available: true, priceMin: 2800, duration: "1h to Coimbatore + 2.5h cab" },
        train: { available: true, priceMin: 345, duration: "8h 45m (Nilgiri Superfast Exp)" },
        bus: { available: true, priceMin: 850, duration: "11h (SETC AC Sleeper)" },
        cab: { available: true, priceMin: 9500, duration: "9h 30m" }
      },
      "Madurai": {
        distanceKm: 290,
        flight: { available: false, priceMin: 0, duration: "N/A" },
        train: { available: true, priceMin: 210, duration: "5h to Coimbatore" },
        bus: { available: true, priceMin: 380, duration: "7h (TNSTC Direct)" },
        cab: { available: true, priceMin: 5800, duration: "6h" }
      }
    },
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
    category: "Hill Station",
    budget: "Budget",
    rating: 4.8,
    reviewCount: 160000,
    coordinates: { lat: 10.2381, lng: 77.4892 },
    altitude: 2133,
    coverImage: proxyImg("https://thumb.wikimedia.org/wikipedia/commons/thumb/d/da/Boating_in_Kodaikanal_Lake_with_Mist.jpg/1920px-Boating_in_Kodaikanal_Lake_with_Mist.jpg"),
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
    itineraries: [
      {
        type: "2-Day Weekend Escape",
        durationDays: 2,
        estimatedCost: 5800,
        days: [
          {
            day: 1,
            activities: [
              { time: "09:00 AM", activity: "Coaker's Walk & Morning Mist", description: "Pedestrian cliff walk with valley views over the Cumbum valley and cloud banks.", costEstimate: 30 },
              { time: "11:00 AM", activity: "Bryant Park Botanical Stroll", description: "Wander through landscaped rose arbors and the glass greenhouse.", costEstimate: 40 },
              { time: "02:00 PM", activity: "Pillar Rocks & Guna Caves", description: "Marvel at the 400-foot granite monoliths and mystical pine roots.", costEstimate: 50 },
              { time: "04:30 PM", activity: "Star Lake Boating & Cycling", description: "Pedal-boat on the lake and rent a tandem bicycle to ride the perimeter road.", costEstimate: 200 }
            ]
          },
          {
            day: 2,
            activities: [
              { time: "08:00 AM", activity: "Vattakanal Trek to Dolphin's Nose", description: "Hike through eucalyptus woods down to the sheer cliff rock ledge jutting into the canyon.", costEstimate: 50 },
              { time: "12:30 PM", activity: "Shola Café Lunch in Vattakanal", description: "Taste fresh wood-fired pizza and homemade hummus in a bohemian cloud café.", costEstimate: 450 },
              { time: "03:00 PM", activity: "Pine Forest Walk & Moir Point", description: "Walk through the tall pine forest canopy with horse rides and roasted sweet corn.", costEstimate: 100 },
              { time: "05:30 PM", activity: "Silver Cascade Waterfalls Stop", description: "Catch the thunderous spray of Silver Cascade before heading down the ghats.", costEstimate: 0 }
            ]
          }
        ]
      },
      {
        type: "4-Day Complete Wilderness & Meadow Trail",
        durationDays: 4,
        estimatedCost: 12500,
        days: [
          {
            day: 1,
            activities: [
              { time: "Morning", activity: "Arrival & Coaker's Walk", description: "Take in morning views of the southern plains from the ridge.", costEstimate: 30 },
              { time: "Afternoon", activity: "Kodaikanal Lake Boating & Horse Riding", description: "Classic pedal boating and riding around the star lake.", costEstimate: 300 },
              { time: "Evening", activity: "PT Road Café Hopping & Chocolate Tasting", description: "Indulge in artisanal chocolate truffles and hot cocoa.", costEstimate: 350 }
            ]
          },
          {
            day: 2,
            activities: [
              { time: "Morning", activity: "Pillar Rocks, Guna Caves & Moir Point", description: "Explore the vertical granite cliffs and mist-filled chasms.", costEstimate: 100 },
              { time: "Afternoon", activity: "Pine Forest Photography Walk", description: "Stroll through the century-old pine tree plantation.", costEstimate: 50 },
              { time: "Evening", activity: "Kurinji Andavar Temple Sunset View", description: "Panoramic sunset view over the Palani Hills valley.", costEstimate: 20 }
            ]
          },
          {
            day: 3,
            activities: [
              { time: "Morning", activity: "Mannavanur Meadow & Eco Lake", description: "Drive through terraced garlic hills to the rolling sheep farm and lake.", costEstimate: 300 },
              { time: "Afternoon", activity: "Coracle Boating in Mannavanur", description: "Ride circular coracles on the pristine highland water.", costEstimate: 200 },
              { time: "Evening", activity: "Poombarai Village Terraced Valley Viewpoint", description: "Overlook the iconic 3,000-year-old terraced farming amphitheater.", costEstimate: 0 }
            ]
          },
          {
            day: 4,
            activities: [
              { time: "Morning", activity: "Berijam Lake Safari (Forest Permit)", description: "Exclusive morning safari into the protected reserve forest.", costEstimate: 400 },
              { time: "Afternoon", activity: "Dolphin's Nose & Echo Rock Trek", description: "Clifftop adrenaline rush over a 6,600-foot chasm.", costEstimate: 50 },
              { time: "Evening", activity: "Herbal Oil, Homemade Chocolate & Spices Shopping", description: "Buy eucalyptus oil, cardamom, and mountain garlic.", costEstimate: 600 }
            ]
          }
        ]
      }
    ],
    tripBudgetEstimates: {
      "2day": {
        durationDays: 2,
        accommodation: { min: 2000, max: 6000 },
        food: { min: 800, max: 2200 },
        activities: { min: 400, max: 1400 },
        totalPerPerson: { min: 3200, max: 9600 }
      },
      "4day": {
        durationDays: 4,
        accommodation: { min: 4500, max: 13000 },
        food: { min: 1800, max: 4800 },
        activities: { min: 1200, max: 3200 },
        totalPerPerson: { min: 7500, max: 21000 }
      },
      "7day": {
        durationDays: 7,
        accommodation: { min: 7500, max: 24000 },
        food: { min: 3200, max: 8500 },
        activities: { min: 2200, max: 5500 },
        totalPerPerson: { min: 12900, max: 38000 }
      }
    },
    travelFromMajorCities: {
      "Madurai": {
        distanceKm: 120,
        flight: { available: false, priceMin: 0, duration: "N/A" },
        train: { available: true, priceMin: 70, duration: "2h to Kodai Road + bus" },
        bus: { available: true, priceMin: 140, duration: "3h 30m (Direct TNSTC)" },
        cab: { available: true, priceMin: 2800, duration: "3h" }
      },
      "Coimbatore": {
        distanceKm: 175,
        flight: { available: false, priceMin: 0, duration: "N/A" },
        train: { available: true, priceMin: 120, duration: "3h to Dindigul + bus" },
        bus: { available: true, priceMin: 210, duration: "4h 30m (TNSTC/SETC)" },
        cab: { available: true, priceMin: 3800, duration: "4h" }
      },
      "Chennai": {
        distanceKm: 525,
        flight: { available: true, priceMin: 2600, duration: "1h to Madurai + 3h cab" },
        train: { available: true, priceMin: 320, duration: "8h 15m (Pandian Exp to Kodai Rd)" },
        bus: { available: true, priceMin: 750, duration: "10h 30m (SETC AC Sleeper)" },
        cab: { available: true, priceMin: 8500, duration: "9h" }
      },
      "Bangalore": {
        distanceKm: 460,
        flight: { available: true, priceMin: 2900, duration: "1h to Madurai + cab" },
        train: { available: true, priceMin: 295, duration: "9h to Dindigul + bus" },
        bus: { available: true, priceMin: 800, duration: "9h (KSRTC Airavat Sleeper)" },
        cab: { available: true, priceMin: 7800, duration: "8h" }
      }
    },
    localFood: [
      "Kodaikanal Homemade Dark Chocolates (Fudge, Rum & Raisin, Almond)",
      "Organic Hill-Grown Avocados & Guacamole",
      "Wood-Fired Thin Crust Pizza at Vattakanal Cafes",
      "Kodaikanal Spiced Mountain Corn on Cob",
      "Tibetan Steamed Momos & Thukpa Noodle Soup",
      "Chettinad Pepper Chicken with Steaming Malabar Parotta",
      "Fresh Carrot Halwa & Steaming Filter Coffee"
    ],
    shopping: [
      "Artisanal Homemade Chocolates from Chocolate Factory",
      "Locally Harvested Eucalyptus Oil & Pain Relief Oils",
      "Kodaikanal Hill Garlic (Malai Poondu - GI Tagged)",
      "Warm Woolen Shawls, Beanies & Handmade Sweaters",
      "Spices: Green Cardamom, Cloves, Star Anise & Cinnamon"
    ],
    hotels: [
      { name: "The Tamara Kodai (Heritage Luxury in Pine Forest)", price: "₹16,000/night" },
      { name: "Sterling Kodai Lake (Lakefront Resort)", price: "₹6,800/night" },
      { name: "Villa Retreat (Boutique Heritage near Coaker's Walk)", price: "₹5,200/night" },
      { name: "Zostel Kodaikanal (Vattakanal Backpacker Haven)", price: "₹1,100/night" }
    ],
    restaurants: [
      { name: "Altaf's Café Vattakanal (Middle Eastern & Valley Views)", cuisine: "Falafel, Shakshuka & Chai" },
      { name: "Cloud Street (Wood-Fired Pizza & Lemon Meringue Pie)", cuisine: "Italian & European Bakery" },
      { name: "Tava (Homestyle North Indian Rotis & Curries)", cuisine: "North Indian Vegetarian" },
      { name: "Muncheez (Wraps, Burgers & Fresh Rolls)", cuisine: "Continental Fast Casual" }
    ],
    travelTips: [
      "To visit Berijam Lake, obtain an entry permit early morning (from 8:30 AM) from the District Forest Office near the lake.",
      "Vattakanal to Dolphin's Nose involves slippery tree roots; wear shoes with sturdy rubber grip.",
      "Rent a bicycle to circle Kodaikanal lake in the early morning before tourist crowds arrive."
    ],
    packingTips: ["Trekking shoes with traction", "Fleece jacket / windcheater", "Rain poncho", "Camera with zoom lens", "Backpack for hikes"],
    culture: "Kodaikanal blends indigenous Palaiyar hill-tribe heritage, American missionary architecture (exemplified by Kodaikanal International School founded in 1901), and a vibrant bohemian backpacker culture in Vattakanal."
  },
  {
    id: "tn-chennai-01",
    slug: "chennai",
    name: "Chennai (Madras)",
    state: "Tamil Nadu",
    country: "India",
    category: "City",
    budget: "Mid-range",
    rating: 4.7,
    reviewCount: 320000,
    coordinates: { lat: 13.0827, lng: 80.2707 },
    altitude: 6,
    coverImage: proxyImg("https://upload.wikimedia.org/wikipedia/commons/3/32/Chennai_Central.jpg"),
    description: "The cultural gateway of South India and capital of Tamil Nadu. Renowned for Marina Beach (one of the world's longest urban beaches), ancient Dravidian temple architecture, Carnatic classical music, and colonial British history.",
    history: "Originating around the fishing village of Madraspatnam, Chennai was leased to the British East India Company in 1639, who constructed Fort St. George. It grew into the premier administrative and cultural hub of South India while preserving ancient temple traditions in Mylapore and Triplicane.",
    bestSeason: "Nov–Feb",
    idealDuration: "3–4 days",
    temperature: "22°C–31°C (Warm tropical, pleasant winter)",
    nearestAirport: "Chennai International Airport (MAA) — In the city (Metro connected)",
    nearestRailwayStation: "Chennai Central (MAS) & Chennai Egmore (MS)",
    nearestBusStand: "Puratchi Thalaivar Dr. MGR Bus Terminus (KILAMBAKKAM / CMBT)",
    transport: "Chennai Metro Rail connects airport, Central, and key hubs. City buses (MTC), local suburban EMU trains, and auto-rickshaws (Ola/Uber) provide extensive connectivity.",
    weather: "Tropical maritime climate. Pleasantly breezy during November to February; warm and humid during summer; northeast monsoon brings coastal rains in October-November.",
    tags: ["Gateway of South India", "Marina Beach", "Mylapore Heritage", "Carnatic Music", "Dravidian Temples", "Filter Coffee"],
    familyFriendly: true,
    coupleFriendly: true,
    soloFriendly: true,
    adventureScore: 5,
    hiddenGem: false,
    topAttractions: [
      { name: "Marina Beach & Lighthouse", description: "The world's second-longest natural urban beach, spanning 13 km along the Bay of Bengal, famous for sundown walks, fried fish stalls, and the Chennai Lighthouse elevator view.", location: "Kamarajar Salai, Marina" },
      { name: "Kapaleeshwarar Temple (Mylapore)", description: "Magnificent 7th-century Dravidian temple dedicated to Lord Shiva, featuring a 37-meter rainbow gopuram, peacock legend carvings, and a sacred water tank.", location: "Mylapore" },
      { name: "Fort St. George & Museum", description: "The first English fortress constructed in India (1644), housing St. Mary's Church (the oldest Anglican church in the East) and rare colonial artifacts.", location: "Rajaji Salai" },
      { name: "San Thome Basilica", description: "Neo-Gothic Roman Catholic cathedral built over the tomb of St. Thomas the Apostle, one of only three churches worldwide erected over an apostle's relics.", location: "Santhome High Road" },
      { name: "Government Museum & National Art Gallery (Egmore)", description: "India's second-oldest museum, housing the world's most exquisite collection of Chola bronze sculptures including the iconic Nataraja, alongside rare Roman coins.", location: "Pantheon Road, Egmore" },
      { name: "Guindy National Park & Snake Park", description: "One of the very few national parks situated entirely within city limits, preserving tropical dry evergreen scrub, free-roaming spotted deer, blackbucks, and rare reptiles.", location: "Guindy" },
      { name: "Besant Nagar (Elliot's) Beach", description: "Clean, relaxed seaside promenade featuring the Karl Schmidt Memorial, vibrant coastal cafes, and sunrise yoga gatherings.", location: "Besant Nagar" },
      { name: "DakshinaChitra Heritage Museum", description: "Living history museum showcasing 18 authentic reconstructed ancestral houses representing the crafts, architecture, and performing arts of South India.", location: "East Coast Road (Muttukadu)" },
      { name: "Kalakshetra Foundation", description: "Renowned classical academy founded by Rukmini Devi Arundale in 1936, preserving pure Bharatanatyam dance, Carnatic music, and traditional handloom weaving.", location: "Thiruvanmiyur" },
      { name: "Theosophical Society International Headquarters & 450-yr Banyan Tree", description: "Lush 260-acre peaceful woodland retreat on the Adyar River estuary, featuring migratory birds and the legendary Adyar Banyan Tree spanning 40,000 sq ft.", location: "Adyar" },
      { name: "Parthasarathy Temple (Triplicane)", description: "8th-century Vaishnavite shrine celebrated for its inscriptions and five distinct avatar forms of Lord Krishna, displaying original Pallava stone architecture.", location: "Triplicane" },
      { name: "Cholamandal Artists' Village", description: "India's largest self-supporting artists' commune founded in 1966 along the scenic East Coast Road, displaying contemporary Indian sculptures and paintings.", location: "Injambakkam, ECR" }
    ],
    itineraries: [
      {
        type: "2-Day City & Coastal Highlights",
        durationDays: 2,
        estimatedCost: 5200,
        days: [
          {
            day: 1,
            activities: [
              { time: "07:30 AM", activity: "Mylapore Temple Walk & Filter Coffee", description: "Seek blessings at Kapaleeshwarar Temple and enjoy authentic filter coffee and crispy ghee roast at Rayar's Mess.", costEstimate: 120 },
              { time: "10:30 AM", activity: "San Thome Cathedral & Museum", description: "Visit the tomb of St. Thomas Apostle and explore the neo-gothic coastal basilica.", costEstimate: 0 },
              { time: "02:00 PM", activity: "Government Museum Egmore Bronze Gallery", description: "Admire the world's finest Chola bronze sculptures, including the cosmic dancer Nataraja.", costEstimate: 50 },
              { time: "05:00 PM", activity: "Marina Beach Promenade & Lighthouse", description: "Take the elevator to the top of Chennai Lighthouse for an aerial view of the coastline, then sample sundal and chili bhajji on the sand.", costEstimate: 150 }
            ]
          },
          {
            day: 2,
            activities: [
              { time: "09:00 AM", activity: "Fort St. George & St. Mary's Church", description: "Tour the 17th-century British bastion and oldest British building in India.", costEstimate: 25 },
              { time: "11:30 AM", activity: "DakshinaChitra Cultural Village (ECR)", description: "Immerse in traditional South Indian wooden homes, pottery, and silk weaving.", costEstimate: 175 },
              { time: "02:30 PM", activity: "Chettinad Feast at Anjappar or Raintree", description: "Relish spicy Chettinad chicken, mutton chukka, and flaky parotta.", costEstimate: 600 },
              { time: "05:30 PM", activity: "Besant Nagar (Elliot's Beach) Sunset & Cafes", description: "Relax at Elliot's beach by Karl Schmidt Memorial and enjoy sea-view gelatos.", costEstimate: 250 }
            ]
          }
        ]
      },
      {
        type: "4-Day Deep Heritage & Cultural Immersion",
        durationDays: 4,
        estimatedCost: 11000,
        days: [
          {
            day: 1,
            activities: [
              { time: "Morning", activity: "Heritage Mylapore & Kapaleeshwarar Temple", description: "Sacred Dravidian towers, temple tank, and heritage street markets.", costEstimate: 50 },
              { time: "Afternoon", activity: "Traditional Banana Leaf Lunch at Murugan Idli Shop", description: "Podi idlis drenched in ghee, onion uthappam, and 4 varieties of chutney.", costEstimate: 300 },
              { time: "Evening", activity: "Marina Beach Sunset & Lighthouse Observation Deck", description: "Panoramic coastlines and street seafood on the sands.", costEstimate: 100 }
            ]
          },
          {
            day: 2,
            activities: [
              { time: "Morning", activity: "Fort St. George, Clive House & St. Mary's", description: "Colonial origins of Madras and East India Company museum.", costEstimate: 50 },
              { time: "Afternoon", activity: "Egmore Museum Chola Bronzes & Amaravati Sculptures", description: "Rare historical archaeological artifacts and Chola bronzes.", costEstimate: 100 },
              { time: "Evening", activity: "Shopping at T. Nagar (Ranganathan Street)", description: "Shop for Kanchipuram silk sarees, temple jewelry, and brass lamps.", costEstimate: 500 }
            ]
          },
          {
            day: 3,
            activities: [
              { time: "Morning", activity: "Theosophical Society Gardens & Adyar Banyan Tree", description: "Tranquil green sanctuary with a 450-year-old sprawling banyan.", costEstimate: 0 },
              { time: "Afternoon", activity: "Kalakshetra Classical Dance Academy Tour", description: "Witness Bharatanatyam students practicing under banyan canopies.", costEstimate: 150 },
              { time: "Evening", activity: "Besant Nagar Beach & Seaside Dinner", description: "Evening stroll along Elliot's Beach and fresh seafood dining.", costEstimate: 700 }
            ]
          },
          {
            day: 4,
            activities: [
              { time: "Morning", activity: "DakshinaChitra Heritage Village (ECR)", description: "Hands-on heritage craft workshops and folk dance performances.", costEstimate: 200 },
              { time: "Afternoon", activity: "Cholamandal Artists' Village & Art Galleries", description: "Modern Indian sculpture gardens and painter studios.", costEstimate: 50 },
              { time: "Evening", activity: "Carnatic Music Concert at The Music Academy", description: "Attend an evening classical Carnatic vocal or veena recital.", costEstimate: 400 }
            ]
          }
        ]
      }
    ],
    tripBudgetEstimates: {
      "2day": {
        durationDays: 2,
        accommodation: { min: 2400, max: 8000 },
        food: { min: 1000, max: 2800 },
        activities: { min: 400, max: 1500 },
        totalPerPerson: { min: 3800, max: 12300 }
      },
      "4day": {
        durationDays: 4,
        accommodation: { min: 4800, max: 16000 },
        food: { min: 2200, max: 6000 },
        activities: { min: 1000, max: 3200 },
        totalPerPerson: { min: 8000, max: 25200 }
      },
      "7day": {
        durationDays: 7,
        accommodation: { min: 8400, max: 28000 },
        food: { min: 3800, max: 10500 },
        activities: { min: 1800, max: 5500 },
        totalPerPerson: { min: 14000, max: 44000 }
      }
    },
    travelFromMajorCities: {
      "Bangalore": {
        distanceKm: 345,
        flight: { available: true, priceMin: 2200, duration: "1h" },
        train: { available: true, priceMin: 180, duration: "4h 30m (Vande Bharat / Shatabdi)" },
        bus: { available: true, priceMin: 550, duration: "6h (KSRTC Flybus / Private)" },
        cab: { available: true, priceMin: 4800, duration: "5h 30m" }
      },
      "Coimbatore": {
        distanceKm: 505,
        flight: { available: true, priceMin: 2800, duration: "1h 10m" },
        train: { available: true, priceMin: 275, duration: "6h (Vande Bharat Express)" },
        bus: { available: true, priceMin: 650, duration: "8h (SETC AC Sleeper)" },
        cab: { available: true, priceMin: 7500, duration: "7h 30m" }
      },
      "Madurai": {
        distanceKm: 460,
        flight: { available: true, priceMin: 2900, duration: "1h 15m" },
        train: { available: true, priceMin: 245, duration: "5h 30m (Tejas Express)" },
        bus: { available: true, priceMin: 600, duration: "7h 30m" },
        cab: { available: true, priceMin: 6800, duration: "6h 45m" }
      },
      "Trichy": {
        distanceKm: 330,
        flight: { available: true, priceMin: 2400, duration: "55m" },
        train: { available: true, priceMin: 190, duration: "4h (Rockfort Express)" },
        bus: { available: true, priceMin: 420, duration: "5h 30m" },
        cab: { available: true, priceMin: 4800, duration: "5h" }
      }
    },
    localFood: [
      "Madras Filter Coffee (Degree Kaapi in brass dabara-tumbler)",
      "Mylapore Rayar's Mess Ghee Podi Idli & Crispy Medu Vada",
      "Murugan Idli Shop 4-Chutney Platter with Ghee Roast Dosa",
      "Authentic Chettinad Pepper Chicken & Mutton Chukka",
      "Marina Beach Fresh Sundal (Tempered Spiced Chickpeas)",
      "Crispy Hot Chili and Plantain Bajjis on the Beach",
      "Thalappakatti Mutton Biryani (Seeraga Samba Rice)",
      "Traditional South Indian Banana Leaf Meals with Rasam & Payasam"
    ],
    shopping: [
      "Authentic Kanchipuram Pure Mulberry Silk Sarees (Nalli, Kumaran)",
      "Mylapore Temple Tank Brass Diyas, Bronze Statues & Tanjore Art",
      "Traditional Kumbakonam Degree Coffee Powder (Chicory blend)",
      "DakshinaChitra Handmade Terracotta Pottery & Handlooms",
      "Carnatic Music Instruments & Classical Silk Dhotis"
    ],
    hotels: [
      { name: "Taj Connemara (1891 Colonial Heritage Luxury)", price: "₹11,000/night" },
      { name: "The Leela Palace Chennai (Sea-facing Ultra Luxury)", price: "₹16,500/night" },
      { name: "Clarion Hotel President (Central Mylapore Comfort)", price: "₹4,200/night" },
      { name: "Zostel Chennai (Central Solo Backpacker)", price: "₹1,000/night" }
    ],
    restaurants: [
      { name: "Rayar's Mess (Mylapore's 1935 Legend for Idlis & Ghee Pongal)", cuisine: "Traditional Tamil Breakfast" },
      { name: "Murugan Idli Shop (Iconic Idli & Chutneys)", cuisine: "South Indian Vegetarian" },
      { name: "Annalakshmi Restaurant (Spiritual Fine Dining Meals)", cuisine: "Pure South Indian Thali" },
      { name: "Dakshin at Crowne Plaza (Master Chefs of South India)", cuisine: "Coastal & Heritage South Indian" }
    ],
    travelTips: [
      "Use Chennai Metro Rail directly from Airport terminals into Central, Egmore, and AG-DMS to avoid peak highway traffic.",
      "Dress conservatively with shoulders and knees covered when visiting Kapaleeshwarar and Parthasarathy temples; footwear must be left at the temple token counters.",
      "Visit Marina Beach either at sunrise (6 AM for peaceful walks) or after 5 PM for the lively evening carnival atmosphere."
    ],
    packingTips: ["Lightweight cotton apparel", "Comfortable slip-on walking sandals", "Sun hat and sunglasses", "Umbrella for sudden coastal showers", "Reusable water bottle"],
    culture: "Chennai is the world capital of Carnatic classical music and Bharatanatyam dance, peaking each December-January during the legendary 'Margazhi Music Season' with over 2,000 live performances across sabhas."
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
    coverImage: proxyImg("https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f4/Meenakshi_Amman_West_Tower.jpg/1920px-Meenakshi_Amman_West_Tower.jpg"),
    description: "The 'Athens of the East' and one of the oldest continuously inhabited cities in the world. Crowned by the awe-inspiring Meenakshi Amman Temple, famed for midnight food culture, fragrant jasmine flowers, and Nayak dynasty palaces.",
    history: "Dating back to the Sangam era (3rd century BCE), Madurai was the glorious capital of the Pandyan kings. It was celebrated in ancient Greek and Roman travelogues by Megasthenes. In the 16th-17th centuries, Thirumalai Nayak transformed the city into an architectural marvel.",
    bestSeason: "Oct–Mar",
    idealDuration: "2–3 days",
    temperature: "21°C–33°C (Tropical inland)",
    nearestAirport: "Madurai International Airport (IXM) — 12 km from city center",
    nearestRailwayStation: "Madurai Junction (MDU) — Major Southern Railway hub",
    nearestBusStand: "Mattuthavani Integrated Bus Terminus (MIBT) & Arappalayam Bus Stand",
    transport: "Auto-rickshaws, shared autos, and city buses connect all major sights. The temple heritage precinct around the 4 Chithirai streets is best explored on foot.",
    weather: "Warm and dry throughout the year; winter months (November to February) are mild, breezy, and the most comfortable for temple exploration.",
    tags: ["Meenakshi Amman Temple", "Athens of the East", "Thirumalai Nayak Palace", "Jigarthanda", "Madurai Malli", "Pandyan Dynasty"],
    familyFriendly: true,
    coupleFriendly: true,
    soloFriendly: true,
    adventureScore: 6,
    hiddenGem: false,
    topAttractions: [
      { name: "Meenakshi Amman Temple (14 Gopurams)", description: "Architectural wonder of the world spanning 14 acres with 14 towering gopurams encrusted with thousands of painted mythological figures, the Hall of 1000 Pillars, and golden lotus tank.", location: "Heart of Madurai old town" },
      { name: "Thirumalai Nayakkar Mahal", description: "1636 CE Indo-Saracenic palace renowned for its colossal 82-foot stucco pillars, painted dome ceilings, and the evening Light & Sound show narrating King Thirumalai's reign.", location: "2 km from Meenakshi Temple" },
      { name: "Gandhi Memorial Museum (Tamukkam Palace)", description: "Housed in the 17th-century palace of Rani Mangammal, exhibiting the blood-stained dhoti Mahatma Gandhi wore when assassinated, and tracing India's freedom struggle.", location: "Tamukkam" },
      { name: "Alagar Kovil (Kallazhagar Temple)", description: "Historic Vishnu hill temple nestled at the foot of Alagar Hills, famous for gold-plated sanctum roofs and thousands of wild monkeys.", location: "21 km north of Madurai" },
      { name: "Vandiyur Mariamman Teppakulam (Giant Tank)", description: "Sprawling 16-acre sacred square temple reservoir connected to the Vaigai River via underground stone channels, with a central Mandapam.", location: "East Madurai" },
      { name: "Samanar Jain Rock-Cut Hills (Keelakuyilkudi)", description: "Ancient 9th-century Jain rock-cut caves with bas-relief sculptures of Tirthankaras and Brahmi inscriptions perched atop granite boulders.", location: "15 km west of Madurai" },
      { name: "Pazhamudircholai Murugan Temple", description: "The last and 6th sacred abode (Arupadai Veedu) of Lord Murugan, set amidst lush green fruit orchards in the Alagar mountain range.", location: "4 km uphill from Alagar Kovil" },
      { name: "Puthu Mandapam 16th-Century Arcade", description: "Vast stone hall built in 1635 with sculpted pillars depicting Pandyan and Nayak rulers, now a bustling bazaar of traditional tailors and brass artisans.", location: "Opposite Meenakshi East Tower" },
      { name: "Koodal Azhagar Temple", description: "Ancient Dravidian temple where Lord Vishnu is represented in three cosmic postures: seated, standing, and reclining on three tiers.", location: "Near Madurai Junction" },
      { name: "Vilakkuthoon (Lamp Post) & Night Food Street", description: "Historic 19th-century iron lantern junction famous for non-stop street food, piping hot parottas, and the original Famous Jigarthanda stalls.", location: "South Masi Street" }
    ],
    itineraries: [
      {
        type: "2-Day Heritage & Culinary Trail",
        durationDays: 2,
        estimatedCost: 4500,
        days: [
          {
            day: 1,
            activities: [
              { time: "06:30 AM", activity: "Meenakshi Amman Temple Morning Darshan", description: "Experience morning rituals at the Golden Lotus Tank and explore the Thousand Pillar Hall.", costEstimate: 50 },
              { time: "09:30 AM", activity: "Traditional Breakfast at Murugan Idli Shop", description: "Soft steaming idlis with tomato, coconut, coriander, and mint chutneys.", costEstimate: 120 },
              { time: "11:00 AM", activity: "Puthu Mandapam Tailors & Brass Bazaar", description: "Walk through the 400-year-old carved stone arcade filled with textile artisans.", costEstimate: 0 },
              { time: "03:00 PM", activity: "Thirumalai Nayakkar Palace", description: "Marvel at the giant pillars, stucco archways, and royal throne courtyard.", costEstimate: 50 },
              { time: "06:30 PM", activity: "Famous Jigarthanda & Night Parotta Feast", description: "Savor the legendary cold drink made of almond gum, nannari, and basundi, followed by Bun Parotta.", costEstimate: 250 }
            ]
          },
          {
            day: 2,
            activities: [
              { time: "08:00 AM", activity: "Alagar Kovil & Pazhamudircholai Hills", description: "Scenic morning drive up to Lord Murugan's 6th abode surrounded by dense forests.", costEstimate: 100 },
              { time: "12:30 PM", activity: "Madurai Non-Veg Lunch at Amma Mess", description: "Iconic Bone Marrow Omelette, Kari Dosa, and Mutton Chukka.", costEstimate: 500 },
              { time: "03:00 PM", activity: "Gandhi Memorial Museum & Freedom Gallery", description: "Reflect on history at Tamukkam Palace where Gandhi made his decision to wear only khadi.", costEstimate: 20 },
              { time: "05:30 PM", activity: "Vandiyur Teppakulam Sunset & Jasmine Bazaar", description: "Watch sunset over the huge water tank and buy fragrant Madurai Malli garlands.", costEstimate: 150 }
            ]
          }
        ]
      },
      {
        type: "3-Day Deep Ancient Temple & Rock Cut Trail",
        durationDays: 3,
        estimatedCost: 7500,
        days: [
          {
            day: 1,
            activities: [
              { time: "Morning", activity: "Meenakshi Amman Temple Deep Exploration", description: "Marvel at all 4 main gateway gopurams and the celestial wedding hall.", costEstimate: 50 },
              { time: "Afternoon", activity: "Thirumalai Nayakkar Palace Stucco Walk", description: "Examine Indo-Saracenic ceiling murals and Italian stone arches.", costEstimate: 50 },
              { time: "Evening", activity: "Meenakshi Night Ceremony (Palliarai Puja)", description: "Witness the sacred night procession where Lord Shiva is carried to Meenakshi's chamber.", costEstimate: 50 }
            ]
          },
          {
            day: 2,
            activities: [
              { time: "Morning", activity: "Samanar Hills Jain Rock Cut Caves", description: "Hike up the granite hill for ancient 9th-century carved Jain bas-reliefs.", costEstimate: 30 },
              { time: "Afternoon", activity: "Koodal Azhagar 3-Tier Temple", description: "Ascend the 3 levels of the sanctum to witness standing, seated, and reclining Vishnu.", costEstimate: 20 },
              { time: "Evening", activity: "Chithirai Street Sungudi Saree Shopping", description: "Shop authentic tie-and-dye Sungudi cotton sarees directly from weaving guilds.", costEstimate: 600 }
            ]
          },
          {
            day: 3,
            activities: [
              { time: "Morning", activity: "Alagar Hills Forest & Pazhamudircholai Shrine", description: "Sacred mountain stream Noopura Gangai and jungle temple.", costEstimate: 80 },
              { time: "Afternoon", activity: "Gandhi Memorial Museum", description: "Explore the historic palace museum and freedom gallery.", costEstimate: 20 },
              { time: "Evening", activity: "Simmakkal Street Food Trail & Jigarthanda", description: "Bun parotta, mutton kola urundai, and cold basundi Jigarthanda.", costEstimate: 400 }
            ]
          }
        ]
      }
    ],
    tripBudgetEstimates: {
      "2day": {
        durationDays: 2,
        accommodation: { min: 1800, max: 5500 },
        food: { min: 800, max: 2000 },
        activities: { min: 300, max: 1000 },
        totalPerPerson: { min: 2900, max: 8500 }
      },
      "4day": {
        durationDays: 4,
        accommodation: { min: 3600, max: 12000 },
        food: { min: 1600, max: 4200 },
        activities: { min: 700, max: 2200 },
        totalPerPerson: { min: 5900, max: 18400 }
      },
      "7day": {
        durationDays: 7,
        accommodation: { min: 6500, max: 21000 },
        food: { min: 2800, max: 7500 },
        activities: { min: 1400, max: 4000 },
        totalPerPerson: { min: 10700, max: 32500 }
      }
    },
    travelFromMajorCities: {
      "Chennai": {
        distanceKm: 460,
        flight: { available: true, priceMin: 2800, duration: "1h 10m" },
        train: { available: true, priceMin: 245, duration: "5h 30m (Tejas / Pandian Superfast)" },
        bus: { available: true, priceMin: 550, duration: "7h 30m (SETC AC Sleeper)" },
        cab: { available: true, priceMin: 6500, duration: "6h 30m" }
      },
      "Bangalore": {
        distanceKm: 435,
        flight: { available: true, priceMin: 2900, duration: "1h 15m" },
        train: { available: true, priceMin: 260, duration: "7h (Tuticorin Exp)" },
        bus: { available: true, priceMin: 700, duration: "8h (KSRTC Airavat Sleeper)" },
        cab: { available: true, priceMin: 6800, duration: "7h" }
      },
      "Coimbatore": {
        distanceKm: 215,
        flight: { available: false, priceMin: 0, duration: "N/A" },
        train: { available: true, priceMin: 120, duration: "3h 45m" },
        bus: { available: true, priceMin: 230, duration: "4h 30m" },
        cab: { available: true, priceMin: 3400, duration: "3h 45m" }
      },
      "Trichy": {
        distanceKm: 135,
        flight: { available: false, priceMin: 0, duration: "N/A" },
        train: { available: true, priceMin: 85, duration: "2h" },
        bus: { available: true, priceMin: 140, duration: "2h 30m" },
        cab: { available: true, priceMin: 2200, duration: "2h" }
      }
    },
    localFood: [
      "Famous Jigarthanda (Iconic rich cold dessert with badam pisin, nannari syrup & ice cream)",
      "Madurai Bun Parotta (Fluffy, multi-layered spiral bread crisped in hot ghee)",
      "Kari Dosa (Thick crispy dosa crowned with spicy minced mutton and egg)",
      "Kola Urundai (Spiced melt-in-mouth mutton meatballs)",
      "Idiyappam with Coconut Milk and spicy tomato kurma",
      "Kalkandu Bath (Sweet jaggery-candy infused temple rice pudding)",
      "Vellai Appam & Chettinad Mutton Chukka"
    ],
    shopping: [
      "Madurai Sungudi Sarees (Traditional handloom tie-and-dye cotton with zari borders)",
      "Madurai Malli (GI-tagged Sambac jasmine flowers with intoxicating perfume)",
      "Puthu Mandapam Handcrafted Brass & Bronze Diyas",
      "Wood Carvings & Antique Chola Sculptures",
      "Chettinad Masala Powders & Cold-Pressed Sesame Oil"
    ],
    hotels: [
      { name: "Heritage Madurai (Geoffrey Bawa Architecture Luxury)", price: "₹9,500/night" },
      { name: "The Gateway Hotel Pasumalai (Hilltop Peacock Sanctuary)", price: "₹7,200/night" },
      { name: "Courtyard by Marriott Madurai (Modern Central Comfort)", price: "₹5,000/night" },
      { name: "Astoria Hotels (Walking Distance to Temple)", price: "₹2,400/night" }
    ],
    restaurants: [
      { name: "Famous Jigarthanda (Original 1977 Bazzar Outlet on South Masi)", cuisine: "Iconic Madurai Desserts" },
      { name: "Amma Mess (Famed for Kari Dosa & Bone Marrow Omelette)", cuisine: "Madurai Non-Vegetarian" },
      { name: "Murugan Idli Shop (Original Branch on West Masi St)", cuisine: "South Indian Vegetarian" },
      { name: "Modern Restaurant (1930 Heritage South Indian Meals)", cuisine: "Traditional Vegetarian Thali" }
    ],
    travelTips: [
      "Strict security at Meenakshi Amman Temple: Mobile phones and cameras are prohibited inside; free digital lockers are available outside each tower.",
      "Dress code for temple: Men must wear dhotis or trousers; women must wear sarees or churidars (shorts and sleeveless tops not permitted).",
      "Witness the Palliarai Puja (Lord Sundareswarar night procession to Meenakshi shrine) held every night at 9:30 PM."
    ],
    packingTips: ["Cotton dhotis / traditional modest attire", "Easy slip-off sandals", "Sun hat and wet wipes", "Hand sanitizer", "Camera for palace & streets"],
    culture: "Madurai is the historical nursery of the Tamil language, hosting all three ancient Tamil Sangams (literary assemblies). The annual Chithirai Festival in April draws over one million pilgrims celebrating Meenakshi's divine wedding."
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
    reviewCount: 145000,
    coordinates: { lat: 12.6269, lng: 80.1927 },
    altitude: 12,
    coverImage: proxyImg("https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/A_collage_of_Mamallapuram_town_Tamil_Nadu_India.jpg/1920px-A_collage_of_Mamallapuram_town_Tamil_Nadu_India.jpg"),
    description: "UNESCO World Heritage seaside sanctuary of the 7th-century Pallava dynasty. Renowned for monolithic rock-cut cave temples, the coastal Shore Temple, Arjuna's Penance bas-relief, and a thriving granite sculpting and surfing culture.",
    history: "Flourishing under Pallava king Narasimhavarman I (Mamalla) in the 7th century, Mahabalipuram served as the premier maritime port connecting ancient India to Southeast Asia, Persia, and the Roman Empire. The rock-cut monuments established early Dravidian temple architecture.",
    bestSeason: "Nov–Feb",
    idealDuration: "2 days",
    temperature: "22°C–31°C (Coastal maritime)",
    nearestAirport: "Chennai International Airport (MAA) — 55 km (1.2 hrs along ECR)",
    nearestRailwayStation: "Chengalpattu Junction (CGL) — 29 km / Chennai Central (60 km)",
    nearestBusStand: "Mahabalipuram Bus Stand (Frequent buses from Chennai CMBT & Broadway)",
    transport: "Easily walkable; bicycle and scooter rentals are widely available for traveling between the Shore Temple, Krishna's Butterball, and the beach.",
    weather: "Breezy coastal weather; best visited from November to February during the annual Mamallapuram Indian Dance Festival.",
    tags: ["UNESCO World Heritage", "Shore Temple", "Pancha Rathas", "Rock Cut Architecture", "Pallava Dynasty", "Surfing"],
    familyFriendly: true,
    coupleFriendly: true,
    soloFriendly: true,
    adventureScore: 7,
    hiddenGem: false,
    topAttractions: [
      { name: "UNESCO Shore Temple", description: "Iconic 8th-century granite temple standing directly on the shores of the Bay of Bengal, built during King Rajasimha's reign to withstand oceanic salt sprays and tsunamis.", location: "Beach Road" },
      { name: "Pancha Rathas (Five Chariots)", description: "Five monolithic stone temples carved out of single pink granite boulders in the 7th century, named after the Pandavas and Draupadi, flanked by monolithic elephant and lion statues.", location: "1 km south of town center" },
      { name: "Arjuna's Penance (Descent of the Ganges)", description: "The world's largest open-air stone bas-relief (96 ft x 43 ft), depicting celestial beings, elephants, and ascetics celebrating the descent of the sacred river Ganges.", location: "West of main road" },
      { name: "Krishna's Butterball", description: "A gigantic 250-ton granite boulder balancing precariously on a 45-degree smooth rock slope for over 1,200 years, defying gravity.", location: "Town Monument Complex" },
      { name: "Mahishasuramardini Cave Temple", description: "Rock-cut cave sanctuary containing extraordinary carvings of Goddess Durga slaying the buffalo demon Mahishasura, regarded as the pinnacle of Indian relief sculpture.", location: "Lighthouse hill" },
      { name: "Tiger Cave (Saluvankuppam)", description: "Secluded 8th-century coastal rock-cut mandapa crowned by an elaborate amphitheater of 11 carved tiger heads, surrounded by casuarina groves.", location: "5 km north of Mahabalipuram" },
      { name: "Olakkannesvara Temple & Historic Lighthouse", description: "Historic 1887 circular stone lighthouse and 8th-century clifftop shrine offering panoramic views over the Coromandel coastline.", location: "Lighthouse hill" },
      { name: "Mahabalipuram Beach & Surf School", description: "Golden sand beach with consistent right-hand point breaks, making it one of India's premier surfing and paddleboarding destinations.", location: "Shore Temple beach" }
    ],
    itineraries: [
      {
        type: "2-Day Weekend Coastal & Rock Art Trail",
        durationDays: 2,
        estimatedCost: 5500,
        days: [
          {
            day: 1,
            activities: [
              { time: "08:00 AM", activity: "Shore Temple Sunrise & Coastal Walk", description: "Watch golden sunrise lighting up the granite towers against the crashing waves of Bay of Bengal.", costEstimate: 40 },
              { time: "10:30 AM", activity: "Arjuna's Penance & Krishna's Butterball", description: "Admire the massive open-air relief carvings and pose under the gravity-defying boulder.", costEstimate: 40 },
              { time: "01:00 PM", activity: "Seafood Lunch at Moonrakers", description: "Grilled jumbo tiger prawns, calamari fry, and crab masala with garlic naan.", costEstimate: 650 },
              { time: "03:30 PM", activity: "Pancha Rathas Monolithic Chariot Tour", description: "Examine five monolithic rock temples carved from single granite outcroppings.", costEstimate: 40 },
              { time: "05:30 PM", activity: "Historic Lighthouse View & Sunset", description: "Climb the active 1887 masonry lighthouse for a 360-degree ocean and monument view.", costEstimate: 20 }
            ]
          },
          {
            day: 2,
            activities: [
              { time: "07:00 AM", activity: "Surfing Lesson at Mumu Surf School", description: "Catch point-break waves on the Coromandel coast with certified surf instructors.", costEstimate: 1200 },
              { time: "10:30 AM", activity: "Tiger Cave Coastal Excursion (Saluvankuppam)", description: "Explore the rock-cut tiger pavilion and seaside casuarina pine grove.", costEstimate: 0 },
              { time: "02:00 PM", activity: "Sculptors' Street Stone Carving Workshop", description: "Watch master granite sculptors chiseling temple deities using traditional chisel and hammer.", costEstimate: 100 },
              { time: "05:00 PM", activity: "Beachside Sunset Café & Fresh Coconut Water", description: "Relax at a rooftop seaside shack watching fishing catamarans return with the daily catch.", costEstimate: 250 }
            ]
          }
        ]
      }
    ],
    tripBudgetEstimates: {
      "2day": {
        durationDays: 2,
        accommodation: { min: 2500, max: 7500 },
        food: { min: 1200, max: 3000 },
        activities: { min: 600, max: 2000 },
        totalPerPerson: { min: 4300, max: 12500 }
      },
      "4day": {
        durationDays: 4,
        accommodation: { min: 5000, max: 15000 },
        food: { min: 2400, max: 6200 },
        activities: { min: 1400, max: 4000 },
        totalPerPerson: { min: 8800, max: 25200 }
      },
      "7day": {
        durationDays: 7,
        accommodation: { min: 9000, max: 26000 },
        food: { min: 4200, max: 11000 },
        activities: { min: 2500, max: 7000 },
        totalPerPerson: { min: 15700, max: 44000 }
      }
    },
    travelFromMajorCities: {
      "Chennai": {
        distanceKm: 55,
        flight: { available: false, priceMin: 0, duration: "N/A" },
        train: { available: false, priceMin: 0, duration: "Suburban to Chengalpattu + bus" },
        bus: { available: true, priceMin: 45, duration: "1h 45m (Frequent ECR buses)" },
        cab: { available: true, priceMin: 1400, duration: "1h 15m along East Coast Road" }
      },
      "Bangalore": {
        distanceKm: 350,
        flight: { available: true, priceMin: 2200, duration: "Fly to Chennai + 1h cab" },
        train: { available: true, priceMin: 180, duration: "5h to Chennai + cab" },
        bus: { available: true, priceMin: 600, duration: "7h" },
        cab: { available: true, priceMin: 5500, duration: "6h" }
      },
      "Pondicherry": {
        distanceKm: 95,
        flight: { available: false, priceMin: 0, duration: "N/A" },
        train: { available: false, priceMin: 0, duration: "N/A" },
        bus: { available: true, priceMin: 85, duration: "2h (Direct ECR bus)" },
        cab: { available: true, priceMin: 1800, duration: "1h 45m" }
      },
      "Coimbatore": {
        distanceKm: 510,
        flight: { available: true, priceMin: 2800, duration: "Fly to Chennai + cab" },
        train: { available: true, priceMin: 275, duration: "7h to Chennai" },
        bus: { available: true, priceMin: 700, duration: "9h" },
        cab: { available: true, priceMin: 7800, duration: "8h" }
      }
    },
    localFood: [
      "Fresh Bay of Bengal Grilled Tiger Prawns with Garlic Butter",
      "Coromandel Fish Fry (Tawa fried vanjaram / seer fish with spicy marinade)",
      "Crab Pepper Masala with Hot Malabar Parotta",
      "Traditional South Indian Filter Coffee & Crispy Ghee Dosa",
      "Chilled Tender Coconut Water from roadside groves",
      "Seaside Shakshuka & Vegan Smoothie Bowls at Surf Cafes"
    ],
    shopping: [
      "Hand-chiseled Granite & Soapstone Sculptures (Ganesha, Buddha, Nataraja)",
      "Traditional Sea-shell Wind Chimes & Decor",
      "Handmade Leather Sandals & Bohemian Summer Beachwear",
      "Handloom Silk Cotton Kurtas & Batik Printed Scarves"
    ],
    hotels: [
      { name: "Radisson Blu Resort Temple Bay (Beachfront Luxury)", price: "₹12,000/night" },
      { name: "InterContinental Chennai Mahabalipuram Resort", price: "₹15,500/night" },
      { name: "Grande Bay Resort and Spa (Boutique Poolside)", price: "₹6,500/night" },
      { name: "Mumu Surf Ashram / Homestay (Budget Surfer Haven)", price: "₹1,200/night" }
    ],
    restaurants: [
      { name: "Moonrakers Restaurant (Legendary 1980s Seafood Destination)", cuisine: "Seafood & Coastal" },
      { name: "The Wharf at Radisson Blu (Fine Coastal Dining over Waves)", cuisine: "Grilled Seafood & Wine" },
      { name: "Searock Restaurant (Oceanfront Catch-of-the-Day)", cuisine: "Tandoori & South Indian Fish" },
      { name: "Santana Beach Shack (Chilled Shakes & Continental)", cuisine: "Cafe & Continental" }
    ],
    travelTips: [
      "One single composite ticket from ASI covers the Shore Temple, Pancha Rathas, and the monument complex on the same day.",
      "Early mornings (before 8 AM) are the best time to photograph the Shore Temple and Arjuna's Penance before tour buses arrive.",
      "The East Coast Road (ECR) between Chennai and Mahabalipuram is one of India's most scenic coastal driving routes."
    ],
    packingTips: ["Swimwear / rashguard for beach & surf", "Sunscreen SPF 50+", "Wide-brim hat", "Slip-on walking shoes for rocks", "Sunglasses"],
    culture: "Every January-February, the Department of Tourism organizes the Mamallapuram Dance Festival, where exponents of Bharatanatyam, Kuchipudi, Kathakali, and Odissi perform against the floodlit backdrop of Arjuna's Penance."
  },
  {
    id: "tn-ramesh-01",
    slug: "rameshwaram",
    name: "Rameshwaram & Dhanushkodi",
    state: "Tamil Nadu",
    country: "India",
    category: "Pilgrimage",
    budget: "Budget",
    rating: 4.9,
    reviewCount: 195000,
    coordinates: { lat: 9.2876, lng: 79.3129 },
    altitude: 10,
    coverImage: proxyImg("https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/Rameswaram_Morning.jpg/1920px-Rameswaram_Morning.jpg"),
    description: "Sacred island sanctuary in the Gulf of Mannar. Celebrated for Ramanathaswamy Temple's record-breaking third corridor of 1,212 carved pillars, the engineering marvel Pamban Sea Bridge, and the haunting ghost town of Dhanushkodi where the Indian Ocean meets the Bay of Bengal.",
    history: "According to the Ramayana, Lord Rama built the Ram Setu (Adam's Bridge) from Dhanushkodi to Lanka to rescue Sita. In 1914, India's first sea bridge—the Pamban rail bridge—was opened. The thriving port town of Dhanushkodi was submerged during the devastating 1964 cyclone.",
    bestSeason: "Oct–Apr",
    idealDuration: "2–3 days",
    temperature: "23°C–31°C (Coastal sea breeze)",
    nearestAirport: "Madurai International Airport (IXM) — 175 km (3.5 hrs)",
    nearestRailwayStation: "Rameswaram Railway Station (RMM) / Mandapam",
    nearestBusStand: "Rameshwaram Central Bus Station (Direct buses from Chennai, Madurai, Trichy)",
    transport: "Auto-rickshaws and state buses ply across the island. 4x4 tourist jeeps and buses take travelers along the sand spit to Dhanushkodi ruins and Arichal Munai.",
    weather: "Breezy oceanic weather. Pleasantly mild during winter months; dramatic winds and blue water along the Adam's bridge sandbar.",
    tags: ["Char Dham Pilgrimage", "Pamban Sea Bridge", "Dhanushkodi Ghost Town", "Longest Corridor", "Ram Setu", "Dr APJ Abdul Kalam"],
    familyFriendly: true,
    coupleFriendly: true,
    soloFriendly: true,
    adventureScore: 7,
    hiddenGem: false,
    topAttractions: [
      { name: "Ramanathaswamy Temple & 22 Theerthams", description: "One of the 12 sacred Jyotirlinga shrines, renowned for the world's longest pillared corridor (1,212 intricately carved stone pillars) and 22 sacred wells with distinct water tastes.", location: "Island Center" },
      { name: "Pamban Sea Bridge (Cantilever Rail Bridge)", description: "India's legendary 2-km railway bridge over the turquoise ocean, featuring a Scherzer rolling lift span that opens to let ocean ships pass beneath.", location: "Connecting mainland Mandapam to Pamban Island" },
      { name: "Dhanushkodi Ghost Town Ruins", description: "Haunting ruins of the railway station, church, post office, and water tank submerged by the catastrophic 1964 cyclone, frozen in sand dunes.", location: "18 km south of Rameshwaram" },
      { name: "Arichal Munai (Southern Tip / End of India)", description: "The dramatic sand spit point where the turbulent waves of the Indian Ocean meet the calm waters of the Bay of Bengal; Sri Lanka lies just 18 miles across.", location: "Tip of Dhanushkodi" },
      { name: "Agni Theertham Holy Beach", description: "Sacred calm sea bay located opposite the eastern gopuram of Ramanathaswamy Temple, where pilgrims take holy purification dips before entering.", location: "East Gate, Rameshwaram" },
      { name: "Dr. A.P.J. Abdul Kalam National Memorial", description: "Grand architectural mausoleum honoring India's 'Missile Man' and former President, exhibiting his personal possessions, missile replicas, and hand-written letters.", location: "Peikarumbu, 4 km from town" },
      { name: "Kothandaramaswamy Temple", description: "500-year-old temple surrounded by shallow turquoise lagoons, the sole standing structure to survive the devastating 1964 Dhanushkodi cyclone intact.", location: "Enroute to Dhanushkodi" },
      { name: "Lakshmana Theertham & Floating Stones", description: "Sacred temple pond holding famous porous volcanic limestone 'floating stones' believed to have been used to construct Rama's bridge to Lanka.", location: "1 km from main temple" },
      { name: "Gulf of Mannar Marine National Park (Kurushadai Island)", description: "Biodiverse marine reserve supporting endangered sea cows (Dugongs), coral reefs, sea turtles, and pristine shallow sandbanks.", location: "Mandapam coast" }
    ],
    itineraries: [
      {
        type: "2-Day Sacred Island & Ghost Town Trail",
        durationDays: 2,
        estimatedCost: 4800,
        days: [
          {
            day: 1,
            activities: [
              { time: "06:00 AM", activity: "Agni Theertham Holy Dip & 22 Wells Purification", description: "Take a sacred sea dip followed by bathing in all 22 holy freshwater temple wells.", costEstimate: 50 },
              { time: "08:30 AM", activity: "Ramanathaswamy Temple & 1,212-Pillar Corridor", description: "Wander through the breathtaking 400-foot-long sculpted Dravidian stone corridor.", costEstimate: 0 },
              { time: "12:30 PM", activity: "Traditional South Indian Brahmin Meals", description: "Relish hot sambar, rasam, kootu, and appalam at Gujarati / Tamil Bhojanalayas.", costEstimate: 150 },
              { time: "03:30 PM", activity: "Dr. APJ Abdul Kalam National Memorial", description: "Explore the tributes, missile models, and library dedicated to India's beloved president.", costEstimate: 0 },
              { time: "05:30 PM", activity: "Pamban Bridge Sunset & Train Spotting", description: "Watch a train chugging across the cantilever rail bridge with fishermen boats beneath.", costEstimate: 0 }
            ]
          },
          {
            day: 2,
            activities: [
              { time: "07:00 AM", activity: "Early Drive to Dhanushkodi & Arichal Munai", description: "Drive down the dramatic marine highway flanked by sea on both sides to the end of India.", costEstimate: 100 },
              { time: "09:30 AM", activity: "Explore the Ghost Town Church & Railway Ruins", description: "Walk through the wind-swept sand dunes and brick arches of the submerged town.", costEstimate: 0 },
              { time: "12:00 PM", activity: "Kothandaramaswamy Temple in the Lagoon", description: "Visit the island shrine where Vibhishana surrendered to Lord Rama.", costEstimate: 0 },
              { time: "02:30 PM", activity: "Fresh Coastal Fish Fry / Vegetarian Thali", description: "Sample locally seasoned seer fish fry or traditional banana leaf meal.", costEstimate: 300 },
              { time: "04:30 PM", activity: "Floating Stones & Sea Shell Souvenir Market", description: "Witness the buoyant limestone rocks and buy conch shells and pearl ornaments.", costEstimate: 350 }
            ]
          }
        ]
      }
    ],
    tripBudgetEstimates: {
      "2day": {
        durationDays: 2,
        accommodation: { min: 1800, max: 5000 },
        food: { min: 700, max: 1800 },
        activities: { min: 300, max: 1000 },
        totalPerPerson: { min: 2800, max: 7800 }
      },
      "4day": {
        durationDays: 4,
        accommodation: { min: 3600, max: 11000 },
        food: { min: 1500, max: 3800 },
        activities: { min: 700, max: 2200 },
        totalPerPerson: { min: 5800, max: 17000 }
      },
      "7day": {
        durationDays: 7,
        accommodation: { min: 6500, max: 20000 },
        food: { min: 2600, max: 7000 },
        activities: { min: 1200, max: 3800 },
        totalPerPerson: { min: 10300, max: 30800 }
      }
    },
    travelFromMajorCities: {
      "Madurai": {
        distanceKm: 175,
        flight: { available: false, priceMin: 0, duration: "N/A" },
        train: { available: true, priceMin: 95, duration: "3h 15m (RMM Passenger / Exp)" },
        bus: { available: true, priceMin: 180, duration: "3h 45m (Frequent TNSTC)" },
        cab: { available: true, priceMin: 3200, duration: "3h" }
      },
      "Chennai": {
        distanceKm: 560,
        flight: { available: true, priceMin: 2800, duration: "Fly to Madurai + 3h cab" },
        train: { available: true, priceMin: 340, duration: "11h (Rameswaram Express via Pamban)" },
        bus: { available: true, priceMin: 750, duration: "12h (SETC AC Sleeper)" },
        cab: { available: true, priceMin: 8500, duration: "10h" }
      },
      "Trichy": {
        distanceKm: 230,
        flight: { available: false, priceMin: 0, duration: "N/A" },
        train: { available: true, priceMin: 140, duration: "4h 30m" },
        bus: { available: true, priceMin: 250, duration: "5h" },
        cab: { available: true, priceMin: 4200, duration: "4h" }
      },
      "Bangalore": {
        distanceKm: 600,
        flight: { available: true, priceMin: 2900, duration: "Fly to Madurai + cab" },
        train: { available: true, priceMin: 385, duration: "14h" },
        bus: { available: true, priceMin: 850, duration: "12h (KSRTC Sleeper)" },
        cab: { available: true, priceMin: 9500, duration: "11h" }
      }
    },
    localFood: [
      "Traditional South Indian Temple Prasadam (Curd Rice, Puliyodarai, Sakkarai Pongal)",
      "Fresh Rameswaram Tawa Fried Fish (Seer, Parai, Pomfret caught by local fishermen)",
      "Piping Hot Idli, Vada, and Crispy Ghee Roast with Spicy Coconut Chutney",
      "Authentic Madurai Style Jigarthanda & Nannari Sarbath at Temple Bazaar",
      "Fresh Palm Fruit (Nungu) and Sweet Palm Candy (Panakarkandu)",
      "Steaming Filter Coffee in brass dabara"
    ],
    shopping: [
      "Sacred Natural Conch Shells (Valampuri & Idampuri Shankh)",
      "Handcrafted Pearl Necklaces & Coral Ornaments from the Gulf of Mannar",
      "Palm-Leaf Handwoven Baskets & Home Decor",
      "Porous Volcanic 'Floating Stones' Replicas",
      "Spices and Traditional Tamil Cooking Herbs"
    ],
    hotels: [
      { name: "Daiwik Hotels Rameswaram (Holistic Luxury & Spa)", price: "₹5,200/night" },
      { name: "Hyatt Place Rameswaram (Modern Premium Comfort)", price: "₹6,800/night" },
      { name: "Hotel MCM Towers (Central Location near Temple)", price: "₹2,200/night" },
      { name: "Hotel Tamil Nadu - TTDC (Beachfront Heritage)", price: "₹2,600/night" }
    ],
    restaurants: [
      { name: "Ahaan Restaurant at Daiwik (Multi-Cuisine Vegetarian)", cuisine: "South & North Indian Thali" },
      { name: "Sri Murugan Mess (Famous for Authentic Tamil Meals)", cuisine: "Traditional Vegetarian" },
      { name: "The Curry at Hyatt Place (Refined Indian Flavours)", cuisine: "Regional & Coastal" },
      { name: "Ambiga Mess (Popular Seafood & Fish Fry)", cuisine: "Fresh Local Seafood" }
    ],
    travelTips: [
      "Dress code for Ramanathaswamy Temple: Traditional attire is strictly enforced (dhotis/pyjamas for men; sarees/salwars for women).",
      "To bathe in the 22 holy wells (Theerthams), hire a temple helper inside who will pour water from each well sequentially using small buckets.",
      "Carry water, hats, and sunscreen when visiting Dhanushkodi as there are no trees or shelters on the open sand bar."
    ],
    packingTips: ["Extra set of dry clothes for the 22 wells bath", "Quick-dry towel", "Sun hat and sunglasses", "Modest temple apparel", "Waterproof pouch for phone/money"],
    culture: "Rameswaram is one of the four cardinal Char Dham pilgrimage shrines in Hinduism and the only one located in South India. It is traditionally considered incomplete to visit Kashi (Varanasi) without completing the pilgrimage in Rameswaram."
  },
  {
    id: "tn-kanya-01",
    slug: "kanyakumari",
    name: "Kanyakumari (Cape Comorin)",
    state: "Tamil Nadu",
    country: "India",
    category: "Coastal",
    budget: "Budget",
    rating: 4.8,
    reviewCount: 210000,
    coordinates: { lat: 8.0883, lng: 77.5385 },
    altitude: 10,
    coverImage: proxyImg("https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/Vivekananda_Rock_Memorial%2C_Kanyakumari.jpg/1920px-Vivekananda_Rock_Memorial%2C_Kanyakumari.jpg"),
    description: "The southernmost tip of the Indian subcontinent where the Arabian Sea, the Indian Ocean, and the Bay of Bengal converge (Triveni Sangam). Famous for magical simultaneous sunrises and sunsets, the colossal 133-foot Thiruvalluvar Statue, and the Vivekananda Rock Memorial.",
    history: "Known as Cape Comorin during British rule, the city is steeped in the legend of Goddess Kanya Kumari, a virgin incarnation of Parvati who performed penance to slay the demon Banasura. Swami Vivekananda meditated on the offshore rock in December 1892 before his historic Chicago address.",
    bestSeason: "Oct–Mar",
    idealDuration: "2 days",
    temperature: "24°C–32°C (Pleasant ocean breeze)",
    nearestAirport: "Trivandrum International Airport (TRV) — 90 km (2.5 hrs)",
    nearestRailwayStation: "Kanyakumari Railway Station (CAPE) — Southernmost terminus in India",
    nearestBusStand: "Kanyakumari State Central Bus Stand",
    transport: "Sightseeing within town is easily covered on foot or by auto-rickshaw. Government ferry boats operate continuously between the mainland and the offshore rock memorials.",
    weather: "Tropical maritime climate; coastal breezes keep it comfortable throughout the year. Full moon evenings (Chitra Pournami) reveal the sun setting and moon rising simultaneously.",
    tags: ["Southernmost Tip", "Triveni Sangam", "Vivekananda Rock", "Thiruvalluvar Statue", "Simultaneous Sunset-Sunrise", "Padmanabhapuram Palace"],
    familyFriendly: true,
    coupleFriendly: true,
    soloFriendly: true,
    adventureScore: 6,
    hiddenGem: false,
    topAttractions: [
      { name: "Vivekananda Rock Memorial", description: "Sacred monument erected on two offshore rocky islands in 1970 where Swami Vivekananda attained enlightenment; features the Shripada Mandapam and meditation hall.", location: "500m off the mainland shore (ferry ride)" },
      { name: "133-ft Thiruvalluvar Statue", description: "Colossal 133-foot stone statue dedicated to Tamil saint-philosopher Thiruvalluvar, representing the 133 chapters of the ancient ethical treatise 'Thirukkural'.", location: "Offshore rock adjacent to Vivekananda Memorial" },
      { name: "Triveni Sangam Confluence", description: "The sacred confluence where the waters of the Arabian Sea, Bay of Bengal, and Indian Ocean meet with distinct oceanic color bands.", location: "Main beach point" },
      { name: "Padmanabhapuram Wooden Palace", description: "Exquisite 16th-century wooden palace of the Travancore kings, showcasing intricate teakwood carvings, Chinese carved thrones, and polished Belgian mirrors.", location: "35 km northwest in Thuckalay" },
      { name: "Sunset View Point & Hidden Beach", description: "Scenic coastal viewpoint providing an unhindered horizon view of the glowing evening sun dipping directly into the ocean.", location: "1.5 km southwest of main temple" },
      { name: "Bhagavathy Amman Temple (3,000-year-old Shrine)", description: "Ancient seashore temple dedicated to the virgin goddess Kanya Kumari, famed for her sparkling diamond nose-ring that once guided ships at sea.", location: "Seashore, Kanyakumari" },
      { name: "Vattakottai Circular Coastal Fort", description: "18th-century granite coastal fort built by Dutch Captain Eustachius De Lannoy for the Travancore kingdom, featuring cannons overlooking the sea.", location: "6 km north along the coast" },
      { name: "Mathur Hanging Trough (Aqueduct)", description: "One of the longest and highest hanging aqueducts in Asia (1,240 ft long, 115 ft high), carrying irrigation water across a lush jungle river valley.", location: "45 km from Kanyakumari" }
    ],
    itineraries: [
      {
        type: "2-Day Lands End Coastal Discovery",
        durationDays: 2,
        estimatedCost: 4600,
        days: [
          {
            day: 1,
            activities: [
              { time: "06:00 AM", activity: "Triveni Sangam Sunrise", description: "Watch the golden sun rise over the three merging oceans from the rocky shoreline.", costEstimate: 0 },
              { time: "08:00 AM", activity: "Bhagavathy Amman Temple Darshan", description: "Visit the 3,000-year-old seaside shrine and see the goddess's sparkling diamond nose ring.", costEstimate: 20 },
              { time: "09:30 AM", activity: "Ferry Ride to Vivekananda Rock & Thiruvalluvar Statue", description: "Board the government ferry and meditate inside the serene Dhyana Mandapam on the rock.", costEstimate: 50 },
              { time: "02:00 PM", activity: "Coastal Fish Curry Meals at Saravana or TTDC", description: "Taste fresh coastal fish curry with unpolished red Kerala rice and avial.", costEstimate: 250 },
              { time: "05:00 PM", activity: "Sunset Viewpoint & Gandhi Memorial Mandapam", description: "Visit the pink Gandhi memorial where the sun illuminates his ashes urn every Oct 2.", costEstimate: 20 },
              { time: "06:30 PM", activity: "Sea Shell & Conch Market Shopping", description: "Browse thousands of multi-colored sea shells, mirrors, and personalized conch engravings.", costEstimate: 250 }
            ]
          },
          {
            day: 2,
            activities: [
              { time: "08:30 AM", activity: "Drive to Padmanabhapuram Wooden Palace", description: "Marvel at the antique black granite floors, secret escape tunnels, and ornate teak carvings.", costEstimate: 50 },
              { time: "01:00 PM", activity: "Mathur Hanging Aqueduct & Valley Walk", description: "Walk high above the lush green rubber plantations and coconut tree canopy.", costEstimate: 30 },
              { time: "04:30 PM", activity: "Vattakottai Circular Fort & Black Sand Beach", description: "Explore the 18th-century granite sea bastion and watch sunset over the Western Ghats.", costEstimate: 25 }
            ]
          }
        ]
      }
    ],
    tripBudgetEstimates: {
      "2day": {
        durationDays: 2,
        accommodation: { min: 1800, max: 5000 },
        food: { min: 700, max: 1800 },
        activities: { min: 300, max: 1000 },
        totalPerPerson: { min: 2800, max: 7800 }
      },
      "4day": {
        durationDays: 4,
        accommodation: { min: 3600, max: 10500 },
        food: { min: 1500, max: 3800 },
        activities: { min: 600, max: 2000 },
        totalPerPerson: { min: 5700, max: 16300 }
      },
      "7day": {
        durationDays: 7,
        accommodation: { min: 6500, max: 19000 },
        food: { min: 2600, max: 6800 },
        activities: { min: 1100, max: 3500 },
        totalPerPerson: { min: 10200, max: 29300 }
      }
    },
    travelFromMajorCities: {
      "Trivandrum": {
        distanceKm: 90,
        flight: { available: false, priceMin: 0, duration: "N/A" },
        train: { available: true, priceMin: 60, duration: "2h (Frequent trains)" },
        bus: { available: true, priceMin: 95, duration: "2h 30m" },
        cab: { available: true, priceMin: 2200, duration: "2h" }
      },
      "Madurai": {
        distanceKm: 245,
        flight: { available: false, priceMin: 0, duration: "N/A" },
        train: { available: true, priceMin: 145, duration: "4h (Ananthapuri Exp)" },
        bus: { available: true, priceMin: 260, duration: "4h 30m" },
        cab: { available: true, priceMin: 3800, duration: "3h 45m" }
      },
      "Chennai": {
        distanceKm: 700,
        flight: { available: true, priceMin: 3100, duration: "Fly to Trivandrum + 2h cab" },
        train: { available: true, priceMin: 395, duration: "12h (Kanyakumari Superfast)" },
        bus: { available: true, priceMin: 850, duration: "13h (SETC AC Sleeper)" },
        cab: { available: true, priceMin: 11000, duration: "11h" }
      },
      "Bangalore": {
        distanceKm: 665,
        flight: { available: true, priceMin: 3200, duration: "Fly to Trivandrum + cab" },
        train: { available: true, priceMin: 390, duration: "14h (Island Express)" },
        bus: { available: true, priceMin: 900, duration: "12h" },
        cab: { available: true, priceMin: 10500, duration: "10h 30m" }
      }
    },
    localFood: [
      "Kanyakumari Red Banana (Sevvaazhai - GI-tagged sweet aromatic red bananas)",
      "Nagercoil Special Fish Curry with Cassava (Tapioca / Maravalli Kizhangu)",
      "Traditional Kerala-Tamil Fusion Sadya on Banana Leaf (Avial, Thoran, Sambaram)",
      "Fresh Seashore Fried Fish (Seer, Squid, Anchovies seasoned with chili garlic)",
      "Crispy Pazham Pori (Golden ripe banana fritters) with Evening Cardamom Tea",
      "Kothu Parotta tossed with eggs, spiced chicken, and salna gravy"
    ],
    shopping: [
      "Natural Multi-Color Sea Shells, Chanks & Custom Engraved Shell Souvenirs",
      "Handcrafted Palm Leaf Baskets and Decorative Wall Mats",
      "Spices from the Western Ghats: Nutmeg, Clove, Cinnamon & Black Pepper",
      "Authentic Nagercoil Gold-Plated Temple Jewelry",
      "Bunches of Sweet Red Mountain Bananas (Sevvaazhai)"
    ],
    hotels: [
      { name: "Anantya by the Lake (Chittar Lake Eco Luxury)", price: "₹8,500/night" },
      { name: "Sparsa Resort Kanyakumari (Eco-friendly Seafront)", price: "₹5,400/night" },
      { name: "Hotel Seaface (Right Opposite Sunrise Point)", price: "₹3,200/night" },
      { name: "Hotel Tamil Nadu - TTDC (Direct View of Vivekananda Rock)", price: "₹2,400/night" }
    ],
    restaurants: [
      { name: "The Ocean Restaurant at Sparsa (Multi-Cuisine Seafood)", cuisine: "South Indian & Coastal" },
      { name: "Hotel Saravana Pure Veg (Authentic Tamil Breakfast)", cuisine: "Vegetarian South Indian" },
      { name: "Triveni Restaurant (Catch-of-the-day Fish Curry)", cuisine: "Regional Coastal Seafood" },
      { name: "Archana Restaurant (Budget Vegetarian Meals)", cuisine: "Thali & Dosa" }
    ],
    travelTips: [
      "To avoid long queues for the Vivekananda Rock ferry, arrive at the ticket counter by 7:30 AM before tourist coaches arrive.",
      "Dress code for Bhagavathy Amman Temple: Men must remove their shirts; women must be in sarees or modest salwar kameez.",
      "Plan your visit around Chitra Pournami (Full Moon in April/May) to see the sun setting and the full moon rising simultaneously from the same ocean horizon."
    ],
    packingTips: ["Cotton breezy clothing", "Sturdy slip-on walking sandals", "Sun hat and SPF 50+ sunscreen", "Binoculars for offshore views", "Camera with polarized lens"],
    culture: "Kanyakumari embodies a harmonious synthesis of Tamil and Travancore-Malayalam cultures. It is celebrated as the meeting point of India's spiritual journey, where Vivekananda meditated and where Mahatma Gandhi's ashes were immersed in the Triveni Sangam."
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
    reviewCount: 165000,
    coordinates: { lat: 10.7870, lng: 79.1378 },
    altitude: 57,
    coverImage: proxyImg("https://thumb.wikimedia.org/wikipedia/commons/thumb/8/81/Thanjavur_2.jpg/1920px-Thanjavur_2.jpg"),
    description: "The imperial capital of the Great Chola Empire and cultural heartland of Tamil Nadu. Famous for the 1,000-year-old UNESCO Brihadisvara Temple (Big Temple), world-renowned Tanjore gold leaf paintings, bronze casting, and the Saraswathi Mahal Library.",
    history: "Rising to imperial prominence under Emperor Raja Raja Chola I (reigned 985–1014 CE), Thanjavur was the political and artistic powerhouse of South India. The Cholas constructed the monolithic Brihadisvara Temple entirely from granite, leaving behind architectural wonders that continue to baffle engineers today.",
    bestSeason: "Oct–Mar",
    idealDuration: "2 days",
    temperature: "21°C–32°C (Pleasant winter months)",
    nearestAirport: "Tiruchirappalli International Airport (TRZ) — 55 km (1 hr drive)",
    nearestRailwayStation: "Thanjavur Junction (TJ) — Well-connected to Chennai and Madurai",
    nearestBusStand: "Thanjavur New Bus Stand & Old Bus Stand",
    transport: "Auto-rickshaws, cycle rickshaws around the palace quarters, and local city buses connect all major heritage monuments.",
    weather: "Tropical inland plains; summers are warm, monsoons enrich the fertile Cauvery delta, and winters are mild, green, and perfect for walking tours.",
    tags: ["UNESCO World Heritage", "Brihadisvara Temple", "Chola Bronzes", "Tanjore Paintings", "Maratha Palace", "Cauvery Delta"],
    familyFriendly: true,
    coupleFriendly: true,
    soloFriendly: true,
    adventureScore: 5,
    hiddenGem: false,
    topAttractions: [
      { name: "Brihadisvara Temple (The Big Temple)", description: "UNESCO World Heritage marvel completed in 1010 CE by Raja Raja Chola I, featuring a 216-foot vimana tower crowned by an 80-ton single granite dome and a monolithic 20-ton Nandi bull.", location: "Membalam Road, Thanjavur" },
      { name: "Thanjavur Maratha Palace Complex", description: "Vast 16th-century palace complex developed by Nayak and Maratha rulers, housing royal courtyards, the 7-story bell tower, and the ornate Durbar Hall.", location: "East Main Street" },
      { name: "Saraswathi Mahal Ancient Library", description: "One of the oldest libraries in Asia, preserving over 60,000 rare palm-leaf and paper manuscripts written in Sanskrit, Tamil, Marathi, and Telugu.", location: "Inside Palace Complex" },
      { name: "Royal Art Gallery & Chola Bronzes", description: "Houses the world's most valuable collection of 9th-13th century Chola bronze sculptures, including the timeless Nataraja, Ardhanarishvara, and Raja Raja Chola portraits.", location: "Inside Palace Complex" },
      { name: "Sivaganga Little Fort & Water Tank", description: "Built by Sevappa Nayak in the 16th century, containing a scenic pleasure garden and a sacred stone water reservoir supplying fresh water to the temple.", location: "Opposite Big Temple" },
      { name: "Punnainallur Mariamman Temple", description: "Famous 17th-century temple established by Maratha king Venkoji, dedicated to Goddess Mariamman whose idol is crafted from anthill mud and sacred herbs.", location: "5 km east of Thanjavur" },
      { name: "Sangeetha Mahal (Acoustic Music Hall)", description: "17th-century acoustic auditorium constructed by Nayak kings with curved vaulted roofs designed to amplify and balance musical frequencies without echo.", location: "Inside Palace Complex" },
      { name: "Schwartz Church (1779 CE)", description: "Historic Danish-missionary church constructed by Maratha Raja Serfoji II in tribute to Rev. Christian Friedrich Schwarz, displaying fine marble carvings by John Flaxman.", location: "Sivaganga Park" }
    ],
    itineraries: [
      {
        type: "2-Day Imperial Chola Art & Temple Trail",
        durationDays: 2,
        estimatedCost: 4400,
        days: [
          {
            day: 1,
            activities: [
              { time: "06:30 AM", activity: "Brihadisvara Temple Morning Heritage Exploration", description: "Marvel at the giant granite tower bathed in golden morning light before crowds arrive.", costEstimate: 0 },
              { time: "09:30 AM", activity: "Traditional South Indian Breakfast & Filter Coffee", description: "Savor crispy ghee roast dosa and hot filter coffee at Hotel Gnanam.", costEstimate: 120 },
              { time: "11:00 AM", activity: "Maratha Palace & Saraswathi Mahal Library", description: "Inspect thousand-year-old palm-leaf astrological treatises and anatomical atlas drawings.", costEstimate: 50 },
              { time: "02:00 PM", activity: "Royal Art Gallery Chola Bronze Masterpieces", description: "Gaze at the legendary bronze icons of Nataraja and Shiva-Parvati.", costEstimate: 50 },
              { time: "04:30 PM", activity: "Tanjore Gold Foil Painting Atelier Visit", description: "Watch artisans apply 22k gold foil, Jaipur semi-precious stones, and natural dyes to teak panels.", costEstimate: 0 },
              { time: "06:30 PM", activity: "Big Temple Evening Illumination & Nandi Darshan", description: "Witness the majestic golden floodlights illuminating the 216-foot vimana tower at dusk.", costEstimate: 0 }
            ]
          },
          {
            day: 2,
            activities: [
              { time: "08:30 AM", activity: "Sivaganga Park & Historic Fort Walk", description: "Pleasant stroll through the 16th-century fortress gardens and stone water moats.", costEstimate: 20 },
              { time: "11:00 AM", activity: "Bronze Casting Foundry in Swamimalai (Excursion)", description: "Witness the ancient 'lost wax' (cire perdue) bronze casting technique practiced since Chola times.", costEstimate: 150 },
              { time: "02:00 PM", activity: "Authentic Delta Vegetarian Feast (Thanjavur Meals)", description: "Banana leaf lunch with Thanjavur sambar, rasam, kootu, and payasam.", costEstimate: 200 },
              { time: "04:30 PM", activity: "Punnainallur Mariamman Temple", description: "Visit the revered Maratha royal shrine with its unique herbal sanctum.", costEstimate: 30 }
            ]
          }
        ]
      }
    ],
    tripBudgetEstimates: {
      "2day": {
        durationDays: 2,
        accommodation: { min: 1800, max: 5000 },
        food: { min: 700, max: 1800 },
        activities: { min: 250, max: 900 },
        totalPerPerson: { min: 2750, max: 7700 }
      },
      "4day": {
        durationDays: 4,
        accommodation: { min: 3600, max: 10500 },
        food: { min: 1500, max: 3800 },
        activities: { min: 600, max: 1800 },
        totalPerPerson: { min: 5700, max: 16100 }
      },
      "7day": {
        durationDays: 7,
        accommodation: { min: 6500, max: 19000 },
        food: { min: 2600, max: 6800 },
        activities: { min: 1000, max: 3200 },
        totalPerPerson: { min: 10100, max: 29000 }
      }
    },
    travelFromMajorCities: {
      "Trichy": {
        distanceKm: 55,
        flight: { available: false, priceMin: 0, duration: "N/A" },
        train: { available: true, priceMin: 45, duration: "45m (Frequent express trains)" },
        bus: { available: true, priceMin: 60, duration: "1h (Every 10 minutes)" },
        cab: { available: true, priceMin: 1400, duration: "50m" }
      },
      "Chennai": {
        distanceKm: 345,
        flight: { available: true, priceMin: 2400, duration: "Fly to Trichy + 1h cab" },
        train: { available: true, priceMin: 220, duration: "6h (Uzhavan / Cholan Exp)" },
        bus: { available: true, priceMin: 450, duration: "6h 30m" },
        cab: { available: true, priceMin: 4800, duration: "5h 30m" }
      },
      "Madurai": {
        distanceKm: 190,
        flight: { available: false, priceMin: 0, duration: "N/A" },
        train: { available: true, priceMin: 110, duration: "3h 30m" },
        bus: { available: true, priceMin: 210, duration: "3h 45m" },
        cab: { available: true, priceMin: 3200, duration: "3h" }
      },
      "Bangalore": {
        distanceKm: 410,
        flight: { available: true, priceMin: 2600, duration: "Fly to Trichy + cab" },
        train: { available: true, priceMin: 260, duration: "8h (Mysuru-Mayiladuthurai Exp)" },
        bus: { available: true, priceMin: 650, duration: "8h" },
        cab: { available: true, priceMin: 6200, duration: "7h" }
      }
    },
    localFood: [
      "Thanjavur Royal Banana Leaf Meals with Drumstick Sambar & Mor Kuzhambu",
      "Thanjavur Ash Gourd Halwa (Kasi Halwa glistening with pure ghee & cashews)",
      "Traditional Kumbakonam Degree Filter Coffee brewed with chicory-rich blend",
      "Kavuni Arisi (Royal black rice sweet pudding enriched with coconut milk)",
      "Crispy Ghee Roast Masala Dosa with tangy shallot sambar",
      "Madurai Style Mutton Chukka & Flaky Parotta at non-veg messes"
    ],
    shopping: [
      "Authentic Tanjore Gold Foil Paintings with 22k gold leaf & semi-precious gems",
      "Thanjavur Dancing Dolls (Thalaiyatti Bommai - oscillating gravity-balanced clay dolls)",
      "Bronze Statues sculpted using the Chola lost-wax technique",
      "Thanjavur Handloom Silk Sarees & Brass Lamps (Kuthu Vilakku)",
      "Traditional Tanjore Veena musical instruments carved from jackfruit wood"
    ],
    hotels: [
      { name: "Svatma - Relais & Châteaux (Heritage Luxury & Wellness)", price: "₹14,000/night" },
      { name: "Great Trails River View Thanjavur by GRT", price: "₹5,200/night" },
      { name: "Hotel Gnanam (Comfortable Downtown Choice)", price: "₹2,600/night" },
      { name: "Hotel Tamil Nadu - TTDC (Near Big Temple)", price: "₹2,100/night" }
    ],
    restaurants: [
      { name: "Aaharam at Svatma (Traditional Vegetarian Chola Delta Cuisine)", cuisine: "Heritage Tamil Gourmet" },
      { name: "Hotel Gnanam Sri Saravana (Famous for Ghee Dosa & Filter Coffee)", cuisine: "South Indian Vegetarian" },
      { name: "Sathars Restaurant (Legendary 1970 Non-Veg Destination)", cuisine: "Mughlai & Biryani" },
      { name: "Diwan E Khas (Royal North & South Indian Curries)", cuisine: "Indian Multi-Cuisine" }
    ],
    travelTips: [
      "The granite stones of Brihadisvara Temple heat up rapidly under direct sun; visit between 6:30 AM–9:00 AM or after 4:30 PM to walk comfortably barefoot on the stones.",
      "Check out the Saraswathi Mahal Library museum inside the palace; it houses micro-calligraphy and original 18th-century medical illustrations.",
      "Thanjavur is the best base for exploring the Great Living Chola Temples circuit: Gangaikonda Cholapuram (70 km) and Airavatesvara Temple in Darasuram (35 km)."
    ],
    packingTips: ["Cotton clothing for walking", "Slip-on footwear for temple entry", "Socks (useful for walking on warm stone courtyards)", "Sun hat", "Camera with wide-angle lens"],
    culture: "Thanjavur is the cradle of classical South Indian culture: it perfected Bharatanatyam dance under the Tanjore Quartet, nurtured the Trinity of Carnatic Music (Tyagaraja, Muthuswami Dikshitar, Syama Sastri), and gave birth to the distinctive Thanjavur painting style."
  },
  {
    id: "tn-yercaud-01",
    slug: "yercaud",
    name: "Yercaud",
    state: "Tamil Nadu",
    country: "India",
    category: "Hill Station",
    budget: "Budget",
    rating: 4.6,
    reviewCount: 95000,
    coordinates: { lat: 11.7753, lng: 78.2093 },
    altitude: 1515,
    coverImage: proxyImg("https://upload.wikimedia.org/wikipedia/commons/0/0e/Yercaud_lake.jpg"),
    description: "The 'Jewel of the South' perched in the Shevaroy Hills of the Eastern Ghats. Famed for its tranquil emerald lake, fragrant orange groves, sprawling coffee plantations, 32 hairpin bends, and panoramic valley viewpoints.",
    history: "Inhabited by the indigenous Malayali tribal people, Yercaud was introduced as a cool retreat in 1842 by Sir David Cockburn, the Scottish Collector of Salem. He established the first commercial coffee and spice estates, importing Arabica coffee plants directly from Africa.",
    bestSeason: "Oct–Jun",
    idealDuration: "2 days",
    temperature: "13°C–25°C (Mild and salubrious hill climate)",
    nearestAirport: "Trichy International Airport (TRZ) — 165 km / Bangalore (220 km)",
    nearestRailwayStation: "Salem Junction (SA) — 32 km (1 hr drive through 20 hairpin bends)",
    nearestBusStand: "Yercaud Bus Stand (Buses every 15 minutes from Salem New Bus Stand)",
    transport: "Auto-rickshaws, rental scooters, and taxis easily navigate the 32-km loop road connecting all scenic viewpoints.",
    weather: "Pleasantly cool throughout the year; never reaches extreme cold like Ooty, making it ideal for relaxed family getaways.",
    tags: ["Jewel of the South", "Shevaroy Hills", "Emerald Lake", "Coffee Plantations", "Killiyur Falls", "Eastern Ghats"],
    familyFriendly: true,
    coupleFriendly: true,
    soloFriendly: true,
    adventureScore: 6,
    hiddenGem: true,
    topAttractions: [
      { name: "Yercaud Emerald Lake & Boathouse", description: "Scenic natural hill lake enclosed by rolling gardens and tall pine trees, featuring self-driven paddle boats and rowing boats.", location: "Town Center" },
      { name: "Pagoda Point (Pyramid Point)", description: "Vantage viewpoint named after 4 stones piled in pyramids by local tribes, offering panoramic vistas over Salem city and the eastern plains.", location: "5 km east of town" },
      { name: "Lady's Seat & Lantern Rock", description: "Natural rock platform overlooking the winding ghat road with 32 hairpin turns, equipped with a telescope tower for night viewing of twinkling city lights.", location: "2 km from lake" },
      { name: "Killiyur Waterfalls", description: "A dramatic 300-foot cascading waterfall situated inside a secluded forest gorge, reached via a steep 300-step stone stairway trek.", location: "4 km from lake" },
      { name: "Shevaroy Temple (Servarayan Temple)", description: "Ancient cave temple located at the highest point of Shevaroy Hills (1,623m), dedicated to Lord Servarayan and Goddess Kaveri.", location: "7 km from town" },
      { name: "National Orchidarium & Botanical Garden", description: "India's third-largest orchidarium housing over 250 species of rare exotic orchids, the insectivorous Pitcher Plant, and endangered flora.", location: "Near Lady's Seat" },
      { name: "Karadiyur Viewpoint (Bear Hill)", description: "Offbeat cliff edge viewpoint named after wild sloth bears that once roamed here, providing an unhindered sunset vista over the Mettur Dam reservoir.", location: "12 km from town" },
      { name: "Tipperary Viewpoint & Estate", description: "The southernmost viewpoint on the ridge, built on a historic 1930s colonial estate offering vistas of the elephant-shaped rocks.", location: "Near Lady's Seat" }
    ],
    itineraries: [
      {
        type: "2-Day Weekend Coffee & Ridge Trail",
        durationDays: 2,
        estimatedCost: 4200,
        days: [
          {
            day: 1,
            activities: [
              { time: "09:00 AM", activity: "Yercaud Emerald Lake Boating", description: "Paddle-boat across the serene lake surrounded by weeping willows.", costEstimate: 150 },
              { time: "11:00 AM", activity: "National Orchidarium & Glasshouse", description: "Walk through rare blooming orchids, pitcher plants, and spice nurseries.", costEstimate: 40 },
              { time: "02:00 PM", activity: "Lunch at The Brook Luxury Restaurant", description: "Fresh continental and regional Kongunadu chicken curry.", costEstimate: 450 },
              { time: "03:30 PM", activity: "Lady's Seat & Telescope House", description: "Watch Salem city emerge from the clouds and look through the telescope.", costEstimate: 30 },
              { time: "05:30 PM", activity: "Pagoda Point Sunset View", description: "Watch the sun set over the cliff edge with spicy roasted corn.", costEstimate: 50 }
            ]
          },
          {
            day: 2,
            activities: [
              { time: "08:30 AM", activity: "Killiyur Falls Forest Hike", description: "Descend the 300 stone steps through misty woods to the base of the 300-ft waterfall.", costEstimate: 50 },
              { time: "12:00 PM", activity: "Servarayan Cave Temple Summit (1,623m)", description: "Visit the highest peak in Shevaroy Hills and enter the ancient sacred cavern.", costEstimate: 20 },
              { time: "02:30 PM", activity: "Coffee Estate & Spice Garden Walk", description: "Learn how Arabica coffee beans, black pepper, and nutmeg are cultivated.", costEstimate: 100 },
              { time: "04:30 PM", activity: "Salem Ghat Road Drive (32 Hairpin Bends)", description: "Scenic drive down through the green hills stopping at hairpin viewpoints.", costEstimate: 0 }
            ]
          }
        ]
      }
    ],
    tripBudgetEstimates: {
      "2day": {
        durationDays: 2,
        accommodation: { min: 1800, max: 5000 },
        food: { min: 700, max: 1800 },
        activities: { min: 300, max: 900 },
        totalPerPerson: { min: 2800, max: 7700 }
      },
      "4day": {
        durationDays: 4,
        accommodation: { min: 3600, max: 10500 },
        food: { min: 1500, max: 3800 },
        activities: { min: 600, max: 1800 },
        totalPerPerson: { min: 5700, max: 16100 }
      },
      "7day": {
        durationDays: 7,
        accommodation: { min: 6500, max: 19000 },
        food: { min: 2600, max: 6800 },
        activities: { min: 1000, max: 3200 },
        totalPerPerson: { min: 10100, max: 29000 }
      }
    },
    travelFromMajorCities: {
      "Salem": {
        distanceKm: 32,
        flight: { available: false, priceMin: 0, duration: "N/A" },
        train: { available: false, priceMin: 0, duration: "Train to Salem Jn" },
        bus: { available: true, priceMin: 40, duration: "1h (Every 15 mins)" },
        cab: { available: true, priceMin: 1100, duration: "45m" }
      },
      "Bangalore": {
        distanceKm: 220,
        flight: { available: false, priceMin: 0, duration: "N/A" },
        train: { available: true, priceMin: 140, duration: "3h 30m to Salem + bus" },
        bus: { available: true, priceMin: 350, duration: "5h (KSRTC Direct)" },
        cab: { available: true, priceMin: 3800, duration: "4h 30m via Hosur-Dharmapuri" }
      },
      "Chennai": {
        distanceKm: 365,
        flight: { available: true, priceMin: 2200, duration: "Fly to Salem (SXV) + cab" },
        train: { available: true, priceMin: 210, duration: "4h 45m (Kovai / Vande Bharat to Salem)" },
        bus: { available: true, priceMin: 500, duration: "7h (SETC AC)" },
        cab: { available: true, priceMin: 5500, duration: "6h" }
      },
      "Coimbatore": {
        distanceKm: 195,
        flight: { available: false, priceMin: 0, duration: "N/A" },
        train: { available: true, priceMin: 110, duration: "2h 30m to Salem" },
        bus: { available: true, priceMin: 220, duration: "4h" },
        cab: { available: true, priceMin: 3400, duration: "3h 30m" }
      }
    },
    localFood: [
      "Shevaroy Shade-Grown Arabica Fresh Brewed Coffee",
      "Kongunadu Mutton Pallipalayam (Dry roasted chicken/mutton with coconut slivers & red chillies)",
      "Hot Masala Vadai and Milagai Bajji near Yercaud Lake",
      "Fresh Sweet Organic Pears, Oranges, and Guavas from local orchards",
      "Traditional Salem Thali with Ghee Dosa & Coconut Chutney",
      "Sweet Black Pepper Corn Tea"
    ],
    shopping: [
      "Organic Single-Estate Arabica Coffee Beans & Ground Powder",
      "Pure Natural Eucalyptus Oil, Rosemary Oil, and Clove Tincture",
      "Locally Harvested Rock Honey & Fig Preserve",
      "Fresh Black Pepper, Cardamom, and Cinnamon Bark",
      "Handmade Natural Herbal Soaps & Lotions"
    ],
    hotels: [
      { name: "Great Trails Yercaud by GRT Hotels (Valley View Luxury)", price: "₹6,800/night" },
      { name: "Sterling Yercaud (Clifftop Panoramic Resort)", price: "₹5,500/night" },
      { name: "Grand Palace Hotel & Spa (Overlooking Lake)", price: "₹4,200/night" },
      { name: "Yercaud Rock Perch (Boutique Valley Homestay)", price: "₹2,200/night" }
    ],
    restaurants: [
      { name: "Salem Heights at GRT (Panoramic Valley Dining)", cuisine: "Multi-Cuisine & Regional" },
      { name: "The Grange Restaurant (Historic 1820s Estate Cafe)", cuisine: "Anglo-Indian & Coffee" },
      { name: "Sweet Rascal (Quirky Gourmet Dining - Advance booking only)", cuisine: "Italian & Fusion Continental" },
      { name: "Hotel Sri Saravana Bhavan (Lakefront Vegetarian)", cuisine: "South Indian Breakfast & Meals" }
    ],
    travelTips: [
      "The 300-step trek down to Killiyur Falls is steep and slippery; wear shoes with good rubber grip and avoid visiting after heavy downpours.",
      "The 32-km loop road is scenic and well-paved; renting a two-wheeler from the town center is the best way to explore.",
      "Visit Lady's Seat around 6:30 PM to see the twinkling streetlights of Salem city shining 1,000 meters below."
    ],
    packingTips: ["Light jacket / cardigan for evenings", "Hiking shoes for Killiyur Falls trek", "Umbrella", "Reusable water bottle", "Camera"],
    culture: "Yercaud's indigenous Malayali tribal heritage is centered around the sacred Servarayan cave temple, where the annual 7-day tribal festival takes place every May, celebrating the bounty of the mountain harvest."
  },
  {
    id: "tn-chettinad-01",
    slug: "chettinad",
    name: "Chettinad (Karaikudi)",
    state: "Tamil Nadu",
    country: "India",
    category: "Culture",
    budget: "Mid-range",
    rating: 4.8,
    reviewCount: 78000,
    coordinates: { lat: 10.0734, lng: 78.7732 },
    altitude: 82,
    coverImage: proxyImg("https://upload.wikimedia.org/wikipedia/commons/d/d0/The_Chettinad_palace_karaikudi_2013-09-07_00-11.jpg"),
    description: "The opulent heritage territory of the Nagarathar (Nattukottai Chettiar) merchant bankers. Famous for palatial mansions with 1,000 windows, handmade Athangudi patterned tiles, antique teakwood bazaars, and world-renowned fiery Chettinad cuisine.",
    history: "Chettiars were prosperous maritime trading tycoons in the 19th and early 20th centuries, financing enterprises across Burma, Ceylon, Malaysia, and Vietnam. They channeled their wealth into building colossal mansions featuring Italian marble, Burmese teak pillars, Belgian crystal mirrors, and handcrafted Athangudi floor tiles.",
    bestSeason: "Oct–Mar",
    idealDuration: "2 days",
    temperature: "22°C–32°C (Pleasant dry winter)",
    nearestAirport: "Tiruchirappalli International Airport (TRZ) — 85 km (1.5 hrs) / Madurai (90 km)",
    nearestRailwayStation: "Karaikkudi Junction (KKDI) — Connected to Chennai and Rameswaram",
    nearestBusStand: "Karaikudi New Bus Stand",
    transport: "Auto-rickshaws, rental cars, and bicycles for leisurely rides through the quiet mansion lanes of Kanadukathan and Kottaiyur.",
    weather: "Tropical dry climate; winter months (October to March) offer pleasant temperatures and mild sunny days.",
    tags: ["Heritage Mansions", "Chettinad Cuisine", "Athangudi Tiles", "Nagarathar Heritage", "Antiques", "Burmese Teak"],
    familyFriendly: true,
    coupleFriendly: true,
    soloFriendly: true,
    adventureScore: 5,
    hiddenGem: true,
    topAttractions: [
      { name: "Kanadukathan 1000-Window Palace (Raja's Palace)", description: "The crown jewel of Chettinad architecture, featuring 1,000 windows, Italian marble floors, Burmese teak pillared courtyards, and Belgian chandeliers.", location: "Kanadukathan village" },
      { name: "Athangudi Handcrafted Tile Workshops", description: "Traditional artisanal studios where colorful floral and geometric cement floor tiles are created individually by hand using glass plates and colored oxide slurries.", location: "Athangudi village, 10 km from Karaikudi" },
      { name: "Chettinad Antique Street (Muneeswaran Koil St)", description: "Bustling heritage market lined with antique emporiums selling salvaged Burmese teak furniture, Swedish enamel tiffins, Tanjore paintings, and brass kitchenware.", location: "Karaikudi town" },
      { name: "Vairavanpatti Temple", description: "Magnificent 19th-century Nagarathar clan temple dedicated to Lord Bhairava, featuring rare 200-year-old vegetable-dye Ramayana wall frescoes.", location: "15 km from Karaikudi" },
      { name: "Chidambara Vilas Heritage Palace", description: "A meticulously restored 110-year-old heritage palace in Kadiapatti showcasing authentic Chettinad luxury living and architectural museum tours.", location: "Kadiapatti" },
      { name: "Aayiram Jannal Veedu (1000 Windows House)", description: "Famous 1941 palatial mansion in Karaikudi boasting exactly 1,000 carved windows and 20 teak wood double-doors, built without a single iron nail.", location: "Karaikudi" },
      { name: "Kavuni Arisi & Chettinad Culinary Trail", description: "Hands-on culinary demonstration learning the secrets of hand-pounded Chettinad spices, kalpaasi (stone flower), and authentic clay pot cooking.", location: "Local heritage homestays" },
      { name: "Kundrakudi Shanmughanathar Hill Temple", description: "Historic 11th-century Murugan shrine perched atop a scenic granite hillock resembling a peacock, offering views across the Chettinad scrublands.", location: "12 km west of Karaikudi" }
    ],
    itineraries: [
      {
        type: "2-Day Palaces, Crafts & Feast Trail",
        durationDays: 2,
        estimatedCost: 5500,
        days: [
          {
            day: 1,
            activities: [
              { time: "09:00 AM", activity: "Kanadukathan Heritage Mansion Walking Tour", description: "Stroll along the grand avenues of Kanadukathan exploring palatial facades and inner teak courtyards.", costEstimate: 100 },
              { time: "11:30 AM", activity: "Athangudi Tile Workshop Experience", description: "Watch master craftsmen pour natural mineral oxides into patterned brass stencils to create tiles.", costEstimate: 50 },
              { time: "01:00 PM", activity: "Grand Chettinad Banana Leaf Feast at The Bangala", description: "Experience the world-renowned 7-course Chettinad feast featuring pepper chicken and crab masala.", costEstimate: 1100 },
              { time: "03:30 PM", activity: "Chettinad Antique Bazaar Hunt", description: "Browse antique shops on Muneeswaran Koil Street for vintage brass tiffins and teak mirrors.", costEstimate: 0 },
              { time: "05:30 PM", activity: "Evening Tea & Seepu Seedai at Heritage Verandah", description: "Taste crispy Chettinad snacks like Seepu Seedai and Murukku with hot filter coffee.", costEstimate: 120 }
            ]
          },
          {
            day: 2,
            activities: [
              { time: "08:30 AM", activity: "Vairavanpatti Ancient Fresco Temple", description: "Examine 200-year-old organic vegetable-dye Ramayana murals and rock carvings.", costEstimate: 20 },
              { time: "11:00 AM", activity: "Kandangi Handloom Cotton Saree Weaving Center", description: "Watch weavers make the vibrant checked and striped GI-tagged Kandangi cotton sarees.", costEstimate: 0 },
              { time: "01:30 PM", activity: "Authentic Chettinad Non-Veg Lunch at Friends Mess", description: "Savor mutton chukka, nandu (crab) roast, and spicy parotta.", costEstimate: 450 },
              { time: "04:30 PM", activity: "Kundrakudi Peacock Hill Temple Sunset", description: "Climb the steps to the hill temple for panoramic golden-hour views over the scrublands.", costEstimate: 30 }
            ]
          }
        ]
      }
    ],
    tripBudgetEstimates: {
      "2day": {
        durationDays: 2,
        accommodation: { min: 2500, max: 8000 },
        food: { min: 1200, max: 3000 },
        activities: { min: 300, max: 1000 },
        totalPerPerson: { min: 4000, max: 12000 }
      },
      "4day": {
        durationDays: 4,
        accommodation: { min: 5000, max: 16000 },
        food: { min: 2400, max: 6200 },
        activities: { min: 600, max: 2000 },
        totalPerPerson: { min: 8000, max: 24200 }
      },
      "7day": {
        durationDays: 7,
        accommodation: { min: 9000, max: 28000 },
        food: { min: 4200, max: 11000 },
        activities: { min: 1100, max: 3500 },
        totalPerPerson: { min: 14300, max: 42500 }
      }
    },
    travelFromMajorCities: {
      "Trichy": {
        distanceKm: 85,
        flight: { available: false, priceMin: 0, duration: "N/A" },
        train: { available: true, priceMin: 65, duration: "1h 15m (Frequent trains)" },
        bus: { available: true, priceMin: 90, duration: "1h 45m" },
        cab: { available: true, priceMin: 1800, duration: "1h 20m" }
      },
      "Madurai": {
        distanceKm: 90,
        flight: { available: false, priceMin: 0, duration: "N/A" },
        train: { available: true, priceMin: 70, duration: "1h 30m" },
        bus: { available: true, priceMin: 95, duration: "2h" },
        cab: { available: true, priceMin: 1900, duration: "1h 30m" }
      },
      "Chennai": {
        distanceKm: 410,
        flight: { available: true, priceMin: 2400, duration: "Fly to Trichy + 1.2h cab" },
        train: { available: true, priceMin: 240, duration: "7h (Rameswaram Exp to Karaikudi)" },
        bus: { available: true, priceMin: 550, duration: "7h 30m" },
        cab: { available: true, priceMin: 5800, duration: "6h 30m" }
      },
      "Bangalore": {
        distanceKm: 425,
        flight: { available: true, priceMin: 2600, duration: "Fly to Trichy + cab" },
        train: { available: true, priceMin: 275, duration: "8h 30m" },
        bus: { available: true, priceMin: 680, duration: "8h 30m" },
        cab: { available: true, priceMin: 6400, duration: "7h 30m" }
      }
    },
    localFood: [
      "Authentic Chettinad Pepper Chicken (Kozhi Milagu Masala cooked in hand-ground spices)",
      "Mutton Uppu Kari (Succulent dry mutton braised with whole red chillies and shallots)",
      "Chettinad Crab Curry (Nandu Masala rich in freshly roasted coriander and fennel)",
      "Vellai Paniyaram (Pillow-soft fermented rice-urad dumplings fried in ghee)",
      "Kavuni Arisi (Royal black glutinous rice pudding with cardamom and grated coconut)",
      "Crispy Seepu Seedai and Chettinad Kai Murukku"
    ],
    shopping: [
      "Handmade Athangudi Patterned Floor Tiles (Custom order or decorative single tiles)",
      "Chettinad Kandangi Handloom Cotton Sarees (GI Tagged)",
      "Salvaged Burmese Teakwood Furniture, Mirrors & Antique Brass Urulis",
      "Authentic Hand-Pounded Chettinad Masala Powders & Dry Spices (Kalpasi, Marathi Mokku)",
      "Traditional Palm Leaf Woven Baskets (Kottan - UNESCO recognized craft)"
    ],
    hotels: [
      { name: "The Bangala Karaikudi (India's Pioneer Heritage Hotel)", price: "₹8,500/night" },
      { name: "Visalam - CGH Earth (1930s Restored Chettiar Mansion)", price: "₹10,500/night" },
      { name: "Chidambara Vilas (Luxury Heritage Palace Hotel)", price: "₹9,200/night" },
      { name: "Chettinadu Court (Traditional Homestay in Kanadukathan)", price: "₹3,400/night" }
    ],
    restaurants: [
      { name: "The Bangala Dining Room (World Renowned Chettinad Feast)", cuisine: "Chettinad Heritage Gourmet" },
      { name: "Visalam Restaurant (Organic Farm-to-Table Traditional Meals)", cuisine: "Chettinad Vegetarian & Non-Veg" },
      { name: "Friends Mess Karaikudi (Famed for Mutton Chukka & Biryani)", cuisine: "Local Mess Dining" },
      { name: "Priya Mess (Authentic Banana Leaf Meals)", cuisine: "South Indian Homestyle" }
    ],
    travelTips: [
      "Hire a bicycle in Kanadukathan to explore the quiet heritage village streets; you will see dozens of towering mansion facades.",
      "The antique shops on Muneeswaran Koil Street in Karaikudi bargain; inspect wood joints and brass stamps carefully.",
      "Book your lunch at The Bangala at least 24 hours in advance, as seats for the multi-course meal fill up daily."
    ],
    packingTips: ["Light cotton clothing (linen/cotton)", "Walking shoes", "Camera with wide-angle lens for mansion courtyards", "Sun hat and sunglasses"],
    culture: "Chettinad's architectural grandeur was made possible by the Nagarathar community's global mercantile trade. Their joint-family palatial homes were built with central open courtyards designed for monsoon rainwater harvesting, cooling natural ventilation, and lavish multi-day weddings."
  },
  {
    id: "tn-valparai-01",
    slug: "valparai",
    name: "Valparai",
    state: "Tamil Nadu",
    country: "India",
    category: "Hill Station",
    budget: "Budget",
    rating: 4.8,
    reviewCount: 62000,
    coordinates: { lat: 10.3267, lng: 76.9554 },
    altitude: 1193,
    coverImage: proxyImg("https://thumb.wikimedia.org/wikipedia/commons/thumb/1/12/Tea_Estates_in_Valparai.jpg/1920px-Tea_Estates_in_Valparai.jpg"),
    description: "The emerald tea paradise of the Anamalai Tiger Reserve in the Western Ghats. Famous for 40 thrilling hairpin bends, endless rolling tea carpet hills, roaming wild Asian elephants, and the endangered Nilgiri Tahr.",
    history: "Covered by dense tropical rainforests until 1864 when the British pioneer Ramaswamy Mudaliar established the first commercial coffee plantation. The Carnatic National Bank subsequently cleared land for expansive tea plantations in 1897, preserving wildlife corridors between Tamil Nadu and Kerala.",
    bestSeason: "Sep–May",
    idealDuration: "2–3 days",
    temperature: "15°C–24°C (Pleasant, misty, cool breeze)",
    nearestAirport: "Coimbatore International Airport (CJB) — 115 km (3.5 hrs)",
    nearestRailwayStation: "Pollachi Junction (POY) — 64 km / Coimbatore (105 km)",
    nearestBusStand: "Valparai Bus Stand (Regular buses from Pollachi across the 40 hairpin bends)",
    transport: "Taxis, self-drive cars, or rental motorcycles from Pollachi. The ghat drive features 40 numbered hairpin turns with stunning vistas at each bend.",
    weather: "Receives torrential rainfall during the southwest monsoon (earning it the name 'Cherrapunji of Tamil Nadu'); winters and summers are delightfully cool, misty, and scenic.",
    tags: ["40 Hairpin Bends", "Anamalai Tiger Reserve", "Tea Plantations", "Wild Elephants", "Nilgiri Tahr", "Offbeat Hill Station"],
    familyFriendly: true,
    coupleFriendly: true,
    soloFriendly: true,
    adventureScore: 8,
    hiddenGem: true,
    topAttractions: [
      { name: "40 Hairpin Bends Mountain Ghat Road", description: "Spectacular 64-km scenic ghat road climbing from Pollachi plains up to 1,200 meters through 40 numbered hairpin turns with valley vistas.", location: "Pollachi to Valparai Highway" },
      { name: "Sholayar Dam (Second Deepest in Asia)", description: "Majestic hydroelectric reservoir dam holding back 160 feet of water amidst dense evergreen rainforests, with panoramic boat vistas.", location: "20 km from Valparai town" },
      { name: "Nallamudi Poonjolai (Nallamudi Viewpoint)", description: "Stunning clifftop viewpoint overlooking deep gorges, thunderous waterfalls falling into Kerala, and tribal settlements in the deep valleys.", location: "15 km from town (through tea estate)" },
      { name: "Loam's Viewpoint (Hairpin Bend 9)", description: "Iconic scenic stop at the 9th hairpin bend offering a dramatic aerial view of Aliyar Dam reservoir and the coconut groves of Pollachi plains.", location: "9th Hairpin Bend" },
      { name: "Aliyar Dam & Reservoir Park", description: "Picturesque foothill dam surrounded by Anamalai mountains, featuring manicured gardens, aquarium, and boating.", location: "Foothills of Valparai ghats" },
      { name: "Koolangal River (Pebble River)", description: "Shallow, crystal-clear mountain stream flowing over smooth colorful pebbles through tea estates, ideal for relaxed wading and family picnics.", location: "4 km from town" },
      { name: "Balaji Temple (Karumalai)", description: "Private temple dedicated to Lord Venkateshwara set inside a pristine tea estate valley; vehicles are stopped 500m away to preserve silence.", location: "10 km from Valparai" },
      { name: "Monkey Falls (Chinnakallar)", description: "Natural waterfall cascading along the entrance ghat road, popular for refreshing cold dips before beginning the mountain climb.", location: "Near Aliyar checkpost" }
    ],
    itineraries: [
      {
        type: "2-Day Hairpin Bends & Tea Wilderness Trail",
        durationDays: 2,
        estimatedCost: 4500,
        days: [
          {
            day: 1,
            activities: [
              { time: "08:00 AM", activity: "Aliyar Dam & Monkey Falls", description: "Stop at the foothills for photos of Aliyar reservoir and the cool cascade.", costEstimate: 50 },
              { time: "09:30 AM", activity: "Drive Through 40 Hairpin Bends", description: "Ascend through 40 hairpin turns, stopping at Loam's Viewpoint (Bend 9) and Carver Marsh statue.", costEstimate: 0 },
              { time: "01:00 PM", activity: "Kongunadu Lunch in Valparai Town", description: "Hot rice with spiced country chicken (nattu kozhi) and fish curry.", costEstimate: 250 },
              { time: "03:30 PM", activity: "Koolangal River Pebble Walk", description: "Wade into the gentle crystal mountain stream flowing through tea hills.", costEstimate: 0 },
              { time: "05:30 PM", activity: "Nallamudi Poonjolai Sunset Viewpoint", description: "Walk through green tea bushes to the cliff edge overlooking misty Kerala waterfalls.", costEstimate: 30 }
            ]
          },
          {
            day: 2,
            activities: [
              { time: "08:30 AM", activity: "Drive to Sholayar Dam", description: "Scenic drive through tea estates and elephant corridors to the vast reservoir.", costEstimate: 20 },
              { time: "11:30 AM", activity: "Balaji Temple & Karumalai Tea Valley", description: "Peaceful nature walk through manicured tea bushes to the hilltop shrine.", costEstimate: 0 },
              { time: "02:30 PM", activity: "Tea Factory Tour & Fresh Pekoe Tasting", description: "See fresh green leaves converted to black orthodox and CTC tea.", costEstimate: 50 },
              { time: "04:30 PM", activity: "Wildlife Spotting on Return Ghat Drive", description: "Keep watch for Lion-Tailed Macaques, Nilgiri Tahrs, and wild elephants crossing the road.", costEstimate: 0 }
            ]
          }
        ]
      }
    ],
    tripBudgetEstimates: {
      "2day": {
        durationDays: 2,
        accommodation: { min: 1800, max: 4800 },
        food: { min: 700, max: 1800 },
        activities: { min: 200, max: 700 },
        totalPerPerson: { min: 2700, max: 7300 }
      },
      "4day": {
        durationDays: 4,
        accommodation: { min: 3600, max: 10000 },
        food: { min: 1400, max: 3600 },
        activities: { min: 500, max: 1500 },
        totalPerPerson: { min: 5500, max: 15100 }
      },
      "7day": {
        durationDays: 7,
        accommodation: { min: 6500, max: 18000 },
        food: { min: 2500, max: 6500 },
        activities: { min: 900, max: 2800 },
        totalPerPerson: { min: 9900, max: 27300 }
      }
    },
    travelFromMajorCities: {
      "Pollachi": {
        distanceKm: 64,
        flight: { available: false, priceMin: 0, duration: "N/A" },
        train: { available: false, priceMin: 0, duration: "Train to Pollachi Jn" },
        bus: { available: true, priceMin: 55, duration: "2h 30m (Regular TNSTC)" },
        cab: { available: true, priceMin: 1800, duration: "2h across 40 bends" }
      },
      "Coimbatore": {
        distanceKm: 105,
        flight: { available: false, priceMin: 0, duration: "N/A" },
        train: { available: true, priceMin: 75, duration: "1h 15m to Pollachi + bus" },
        bus: { available: true, priceMin: 110, duration: "3h 45m" },
        cab: { available: true, priceMin: 2800, duration: "3h" }
      },
      "Chennai": {
        distanceKm: 580,
        flight: { available: true, priceMin: 2800, duration: "Fly to Coimbatore + 3h cab" },
        train: { available: true, priceMin: 320, duration: "8h to Pollachi (Palani Exp)" },
        bus: { available: true, priceMin: 750, duration: "11h" },
        cab: { available: true, priceMin: 8500, duration: "9h 30m" }
      },
      "Bangalore": {
        distanceKm: 450,
        flight: { available: true, priceMin: 2900, duration: "Fly to Coimbatore + cab" },
        train: { available: true, priceMin: 280, duration: "7h to Coimbatore" },
        bus: { available: true, priceMin: 700, duration: "9h to Pollachi" },
        cab: { available: true, priceMin: 7200, duration: "8h" }
      }
    },
    localFood: [
      "Valparai High-Elevation Organic Green & Black Orthodox Tea",
      "Kongunadu Nattu Kozhi Curry (Free-range country chicken with shallots & pepper)",
      "Steaming Hot Flaky Parotta with Spicy Salna Gravy",
      "Hot Masala Vadais and Banana Fritters at Ghat Viewpoint Kiosks",
      "Crispy Dosa with Fresh Coconut and Tomato Chutneys",
      "Traditional South Indian Thali with Hot Rasam & Buttermilk"
    ],
    shopping: [
      "Single-Origin High Elevation Valparai Tea (Estate Factory Direct)",
      "Pure Cardamom, Black Peppercorns, and Nutmeg from plantation shops",
      "Wild Forest Honey gathered by Kadar tribal people",
      "Cold-Pressed Eucalyptus and Lemongrass Essential Oils",
      "Home-made Dark Chocolates and Spiced Cashews"
    ],
    hotels: [
      { name: "Briar Tea Bungalows (Historic 1910 British Colonial Luxury)", price: "₹9,500/night" },
      { name: "Sinna Dorai's Bungalow (Heritage Tea Estate Sanctuary)", price: "₹12,000/night" },
      { name: "Stanmore Garden Bungalow (Surrounded by Wildlife Corridors)", price: "₹7,200/night" },
      { name: "Hotel Green Hill Valparai (Town Center Budget Choice)", price: "₹2,200/night" }
    ],
    restaurants: [
      { name: "Hotel Green Hill Restaurant (Multi-Cuisine Non-Veg)", cuisine: "Kongunadu & South Indian" },
      { name: "Sri Lakshmi Mess (Authentic Vegetarian Banana Leaf Meals)", cuisine: "South Indian Vegetarian" },
      { name: "Valparai Tea Point (Fresh Tea & Hot Snacks)", cuisine: "Tea & Bakery" },
      { name: "Woodbriar Dining Hall (Plantation Colonial Cuisine)", cuisine: "Anglo-Indian & Regional" }
    ],
    travelTips: [
      "Driving after 6:00 PM is restricted by the Forest Department across the ghat section for wildlife safety.",
      "Valparai is an active elephant corridor; never honk, never step out of your vehicle near wild elephants, and give them right of way.",
      "Check vehicle brakes, coolant, and tire pressure before starting the 40 hairpin bend climb from Pollachi."
    ],
    packingTips: ["Rain jacket / poncho (sudden showers are frequent)", "Warm sweater for evenings", "Binoculars for wildlife spotting", "Camera with zoom lens", "Motion sickness medicine for hairpin curves"],
    culture: "Valparai is located inside the Anamalai Tiger Reserve and is home to six indigenous tribes: the Kadars, Malasars, Malai Malasars, Muduvars, Pulaiyars, and Eravalars, who hold ancient knowledge of the medicinal forest flora."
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
    coordinates: { lat: 11.2485, lng: 78.3387 },
    altitude: 1300,
    coverImage: proxyImg("https://upload.wikimedia.org/wikipedia/commons/b/bf/Kollimalai_milagu_Thottam.JPG"),
    description: "The 'Mountain of Death' renowned for India's most thrilling mountain drive of 70 continuous hairpin bends. A mystical wilderness famed for the thunderous 300-foot Agaya Gangai waterfall, ancient Siddha medicine lore, and sacred Arapaleeswarar Temple.",
    history: "Celebrated in ancient Sangam literature (Silappathikaram) for its guardian spirit 'Kolli Paavai' (Maiden of Kolli Hills), the hills were ruled by the benevolent king Valvil Ori, famed for his archery prowess. The mountains have been a revered retreat for Siddha medical sages for centuries.",
    bestSeason: "Sep–Mar",
    idealDuration: "2 days",
    temperature: "14°C–26°C (Cool, refreshing, misty)",
    nearestAirport: "Trichy International Airport (TRZ) — 95 km (2.5 hrs)",
    nearestRailwayStation: "Salem Junction (SA) — 85 km / Namakkal (55 km)",
    nearestBusStand: "Semmedu Bus Stand (Kolli Hills) — Direct buses from Namakkal & Salem",
    transport: "Motorcycles and private cars are popular for conquering the 70 hairpin bends. Taxis can be hired at Namakkal or Semmedu.",
    weather: "Unspoiled and cool throughout the year; monsoons fill the waterfalls with roaring cascades; winters bring morning mist across the valley.",
    tags: ["70 Hairpin Bends", "Agaya Gangai Waterfalls", "Siddha Medicine", "Valvil Ori", "Arapaleeswarar Temple", "Trekking"],
    familyFriendly: false,
    coupleFriendly: true,
    soloFriendly: true,
    adventureScore: 9,
    hiddenGem: true,
    topAttractions: [
      { name: "70 Hairpin Bends Mountain Ghat Road", description: "India's ultimate motorbiking and driving challenge, traversing 70 continuous, numbered hairpin turns over 35 km of steep mountain ascent.", location: "Karavalli to Semmedu Highway" },
      { name: "Agaya Gangai Waterfalls (300 ft)", description: "A thunderous 300-foot waterfall cascading into a deep rocky gorge in the Aiyaru River, reached via a challenging descent of 1,200 steep stone steps.", location: "Near Arapaleeswarar Temple" },
      { name: "Arapaleeswarar Temple", description: "Ancient 12th-century Shiva temple built by Valvil Ori with sacred fish ponds, where feeding sacred fish with puffed rice is believed to cure illnesses.", location: "Valavanthinadu, Kolli Hills" },
      { name: "Seekuparai & Medu Viewpoint", description: "State government watchtower constructed on a sheer rocky ridge, offering sweeping panoramic views over the forest canopy and plains.", location: "Near Semmedu" },
      { name: "Masila Falls", description: "A gentle 40-foot waterfall surrounded by banana orchards and medicinal plants, ideal for safe bathing for families.", location: "12 km from Semmedu" },
      { name: "Selur Viewpoint & Banana Plantations", description: "The highest motorable point in Kolli Hills, offering views of the Valvil Ori fortress ruins and valleys dotted with pineapple farms.", location: "Selur Nadu" },
      { name: "Botanical Garden & Herbal Park", description: "Expansive government garden showcasing rare indigenous Siddha medicinal plants, rose gardens, and a herbal wellness shop.", location: "Semmedu" },
      { name: "Tampcol Medicinal Farm", description: "State medicinal plant farm producing authentic Siddha herbs, cold-pressed oils, and traditional natural supplements.", location: "Semmedu" }
    ],
    itineraries: [
      {
        type: "2-Day 70-Hairpin Adrenaline & Waterfall Trail",
        durationDays: 2,
        estimatedCost: 3800,
        days: [
          {
            day: 1,
            activities: [
              { time: "08:00 AM", activity: "Conquering the 70 Hairpin Bends", description: "Drive up the legendary 70 hairpin curves with stops at hairpin viewpoints.", costEstimate: 0 },
              { time: "11:30 AM", activity: "Arapaleeswarar Temple & Sacred Fish Pond", description: "Seek blessings at the ancient Shiva temple and feed the sacred fish in the river.", costEstimate: 20 },
              { time: "01:00 PM", activity: "Local Hill Lunch at Semmedu", description: "Authentic country chicken curry with fresh rice and herbal rasam.", costEstimate: 200 },
              { time: "02:30 PM", activity: "Agaya Gangai 1,200 Steps Trek", description: "Trek down 1,200 steep stone steps into the gorge to the base of the roaring 300-ft waterfall.", costEstimate: 50 },
              { time: "06:00 PM", activity: "Seekuparai Viewpoint Sunset", description: "Watch sunset over the deep valleys from the government watchtower.", costEstimate: 20 }
            ]
          },
          {
            day: 2,
            activities: [
              { time: "08:30 AM", activity: "Masila Falls Morning Bath", description: "Enjoy a safe, refreshing splash under the cascade surrounded by lush greenery.", costEstimate: 30 },
              { time: "11:00 AM", activity: "Selur Viewpoint & King Valvil Ori Fort Ruins", description: "Take in 360-degree views from the highest point in Kolli Hills.", costEstimate: 20 },
              { time: "01:30 PM", activity: "Botanical Garden & Herbal Medicine Shopping", description: "Buy authentic mountain honey, black pepper, and herbal pain oils at the Tampcol farm.", costEstimate: 300 },
              { time: "04:00 PM", activity: "Descent through the Ghats", description: "Drive down the scenic ghats stopping for fresh mountain pineapples.", costEstimate: 50 }
            ]
          }
        ]
      }
    ],
    tripBudgetEstimates: {
      "2day": {
        durationDays: 2,
        accommodation: { min: 1400, max: 4000 },
        food: { min: 600, max: 1500 },
        activities: { min: 200, max: 600 },
        totalPerPerson: { min: 2200, max: 6100 }
      },
      "4day": {
        durationDays: 4,
        accommodation: { min: 2800, max: 8000 },
        food: { min: 1200, max: 3200 },
        activities: { min: 400, max: 1200 },
        totalPerPerson: { min: 4400, max: 12400 }
      },
      "7day": {
        durationDays: 7,
        accommodation: { min: 5000, max: 14000 },
        food: { min: 2200, max: 5500 },
        activities: { min: 800, max: 2200 },
        totalPerPerson: { min: 8000, max: 21700 }
      }
    },
    travelFromMajorCities: {
      "Namakkal": {
        distanceKm: 55,
        flight: { available: false, priceMin: 0, duration: "N/A" },
        train: { available: false, priceMin: 0, duration: "Train to Namakkal" },
        bus: { available: true, priceMin: 45, duration: "2h (Direct buses to Semmedu)" },
        cab: { available: true, priceMin: 1600, duration: "1h 30m" }
      },
      "Salem": {
        distanceKm: 85,
        flight: { available: false, priceMin: 0, duration: "N/A" },
        train: { available: true, priceMin: 65, duration: "Train to Salem Jn" },
        bus: { available: true, priceMin: 85, duration: "2h 45m" },
        cab: { available: true, priceMin: 2200, duration: "2h" }
      },
      "Trichy": {
        distanceKm: 95,
        flight: { available: false, priceMin: 0, duration: "N/A" },
        train: { available: true, priceMin: 70, duration: "1h to Namakkal + bus" },
        bus: { available: true, priceMin: 110, duration: "3h" },
        cab: { available: true, priceMin: 2500, duration: "2h 15m" }
      },
      "Chennai": {
        distanceKm: 395,
        flight: { available: true, priceMin: 2400, duration: "Fly to Trichy + 2h cab" },
        train: { available: true, priceMin: 240, duration: "6h to Salem/Namakkal" },
        bus: { available: true, priceMin: 550, duration: "8h" },
        cab: { available: true, priceMin: 6000, duration: "7h" }
      }
    },
    localFood: [
      "Authentic Kolli Hills Country Chicken Curry (Naatu Kozhi Varuval)",
      "Sweet Kolli Mountain Pineapples (Exceptionally sweet and juicy)",
      "Fresh Jackfruit and Mountain Bananas (Sevvaazhai)",
      "Herbal Pepper Rasam brewed with mountain medicinal leaves",
      "Piping hot milagai bajjis and tea at Agaya Gangai entrance",
      "Traditional South Indian Thali with steaming rice and sambar"
    ],
    shopping: [
      "Pure Wild Rock Honey harvested from deep forest beehives",
      "Tampcol Authentic Siddha Medicinal Oils & Herbal Formulations",
      "Hill-Grown Black Pepper, Cardamom, and Cinnamon Bark",
      "Organic Fresh Farm Pineapples and Jackfruit",
      "Coffee Beans from smallholder hill estates"
    ],
    hotels: [
      { name: "Silverline Retreat Hotel (Valley Facing Resort)", price: "₹3,500/night" },
      { name: "Nallathambi Resort (Pioneer Resort in Semmedu)", price: "₹2,800/night" },
      { name: "Kolli Hills Resort (Eco Cottages)", price: "₹2,200/night" },
      { name: "PA Resort (Budget Hill Stay)", price: "₹1,400/night" }
    ],
    restaurants: [
      { name: "Silverline In-House Restaurant (Country Chicken & Thali)", cuisine: "Kongu & South Indian" },
      { name: "Nallathambi Dining Hall (Traditional Homestyle Meals)", cuisine: "South Indian Vegetarian & Non-Veg" },
      { name: "Semmedu Local Mess (Famed for Pepper Chicken)", cuisine: "Local Tamil Mess" },
      { name: "Agaya Gangai Tea Stalls (Snacks & Hot Beverages)", cuisine: "Tea & Snacks" }
    ],
    travelTips: [
      "The trek to Agaya Gangai waterfall involves 1,200 steep stone steps each way; climbing back up is physically demanding and not recommended for elderly travelers or people with knee problems.",
      "Conquering the 70 hairpin bends requires careful low-gear driving; avoid overtaking on blind curves.",
      "Fuel stations in Kolli Hills are scarce; fill your vehicle tank completely at Namakkal or Karavalli foothills before ascending."
    ],
    packingTips: ["Trekking shoes with solid grip", "Energy bars & hydration pack for Agaya Gangai climb", "Sweater / windcheater", "Knee braces if prone to knee strain", "First aid kit with band-aids"],
    culture: "Kolli Hills has preserved its rich tribal Sangam-era folklore. It is celebrated as the ancestral home of King Valvil Ori, who was immortalized by ancient Tamil poets for his legendary skill of killing an elephant, a tiger, a deer, and a wild boar with a single arrow."
  },
  {
    id: "tn-pichavaram-01",
    slug: "pichavaram-mangroves",
    name: "Pichavaram Mangrove Forest",
    state: "Tamil Nadu",
    country: "India",
    category: "Nature",
    budget: "Budget",
    rating: 4.7,
    reviewCount: 42000,
    coordinates: { lat: 11.4285, lng: 79.7820 },
    altitude: 3,
    coverImage: proxyImg("https://upload.wikimedia.org/wikipedia/commons/d/d1/Pichavaram-Pno.png"),
    description: "The world's second-largest mangrove forest ecosystem, spanning 1,100 hectares between the Vellar and Coleroon estuaries. Famous for peaceful rowboat journeys through 4,400 intricate tidal water canals under a canopy of stilt-rooted Rhizophora mangroves.",
    history: "Formed over millennia by the estuarine deposits of the Cauvery delta, Pichavaram features 177 species of birds and 20 mangrove species. The forest gained international attention during the 2004 tsunami when its dense stilt root network shielded coastal fishing hamlets from the catastrophic waves.",
    bestSeason: "Nov–Feb",
    idealDuration: "1–2 days",
    temperature: "22°C–31°C (Coastal estuarine breeze)",
    nearestAirport: "Puducherry Airport (PNY) — 65 km / Chennai (220 km)",
    nearestRailwayStation: "Chidambaram Railway Station (CDM) — 15 km (25 mins)",
    nearestBusStand: "Chidambaram Central Bus Stand (Direct town buses to Pichavaram every 30 mins)",
    transport: "Government TTDC boats (row boats and motor boats) navigate the mangrove canals. Local auto-rickshaws connect Chidambaram town to the boat jetty.",
    weather: "Breezy and pleasant during winter months (November to February) when thousands of migratory waterfowl from Siberia and Central Asia arrive.",
    tags: ["World Second Largest Mangrove", "Canal Boating", "Chidambaram Temple", "Bird Watching", "Rhizophora Roots", "Eco Tourism"],
    familyFriendly: true,
    coupleFriendly: true,
    soloFriendly: true,
    adventureScore: 7,
    hiddenGem: true,
    topAttractions: [
      { name: "Pichavaram Mangrove Canal Boat Safari", description: "Tranquil rowboat or motorboat tour through dense arched mangrove tunnels where tree branches meet overhead like living botanical cathedrals.", location: "TTDC Pichavaram Boat House" },
      { name: "Chidambaram Nataraja Golden Roof Temple", description: "One of the 5 Pancha Bhoota Shiva temples representing Space (Akasha), famous for its gold-plated sanctum roof, Chidambara Rahasyam, and 108 Bharatanatyam posture carvings.", location: "Chidambaram (15 km from Pichavaram)" },
      { name: "Pichavaram Waterfowl Bird Sanctuary", description: "Wetland haven hosting over 177 species of resident and migratory birds including painted storks, pelicans, white ibis, and kingfishers.", location: "Mangrove wetland reserve" },
      { name: "Killai Backwaters & Coastal Mudusalodai Beach", description: "Peaceful sandbar beach where the mangrove channels meet the Bay of Bengal, famous for fresh crab and fish auctioning by local fishermen.", location: "5 km east of Pichavaram" }
    ],
    itineraries: [
      {
        type: "2-Day Mangrove Canals & Cosmic Dance Trail",
        durationDays: 2,
        estimatedCost: 3900,
        days: [
          {
            day: 1,
            activities: [
              { time: "07:30 AM", activity: "Chidambaram Nataraja Temple Morning Puja", description: "Witness the sacred Spatika Lingam morning crystal abhishekam under the golden roof.", costEstimate: 20 },
              { time: "10:00 AM", activity: "Drive to Pichavaram TTDC Boat House", description: "Scenic 15-km rural drive past paddy fields and coastal estuaries.", costEstimate: 0 },
              { time: "11:00 AM", activity: "2-Hour Row Boat Tunnel Safari", description: "Row deep into the narrowest natural canopy tunnels where motor boats cannot reach.", costEstimate: 350 },
              { time: "01:30 PM", activity: "Seafood Lunch at Chidambaram / Pichavaram", description: "Taste fresh mud crabs, prawns, and parotta with spicy seafood gravy.", costEstimate: 350 },
              { time: "04:30 PM", activity: "Watchtower Bird Watching & Sunset", description: "Climb the forest department watchtower to observe flocks of egrets and storks returning to roost.", costEstimate: 20 }
            ]
          },
          {
            day: 2,
            activities: [
              { time: "08:30 AM", activity: "Killai Estuary & Mudusalodai Fishing Wharf", description: "Watch local fishermen bringing in fresh catches of mud crabs and sea fish.", costEstimate: 0 },
              { time: "11:00 AM", activity: "Annamalai University Marine Biology Aquarium", description: "Explore the coastal research facility and rare marine specimens.", costEstimate: 30 },
              { time: "01:30 PM", activity: "Traditional Banana Leaf Lunch", description: "Homestyle South Indian meals with rasam and appalam.", costEstimate: 150 },
              { time: "04:00 PM", activity: "Thillai Kali Amman Temple Visit", description: "Explore the ancient guardian temple on the northern edge of Chidambaram.", costEstimate: 20 }
            ]
          }
        ]
      }
    ],
    tripBudgetEstimates: {
      "2day": {
        durationDays: 2,
        accommodation: { min: 1400, max: 4200 },
        food: { min: 600, max: 1600 },
        activities: { min: 300, max: 900 },
        totalPerPerson: { min: 2300, max: 6700 }
      },
      "4day": {
        durationDays: 4,
        accommodation: { min: 2800, max: 8500 },
        food: { min: 1200, max: 3200 },
        activities: { min: 500, max: 1800 },
        totalPerPerson: { min: 4500, max: 13500 }
      },
      "7day": {
        durationDays: 7,
        accommodation: { min: 5000, max: 15000 },
        food: { min: 2200, max: 5800 },
        activities: { min: 900, max: 3000 },
        totalPerPerson: { min: 8100, max: 23800 }
      }
    },
    travelFromMajorCities: {
      "Chidambaram": {
        distanceKm: 15,
        flight: { available: false, priceMin: 0, duration: "N/A" },
        train: { available: false, priceMin: 0, duration: "Train to Chidambaram Jn" },
        bus: { available: true, priceMin: 20, duration: "30m (Regular town buses)" },
        cab: { available: true, priceMin: 450, duration: "25m" }
      },
      "Pondicherry": {
        distanceKm: 65,
        flight: { available: false, priceMin: 0, duration: "N/A" },
        train: { available: false, priceMin: 0, duration: "N/A" },
        bus: { available: true, priceMin: 65, duration: "1h 45m" },
        cab: { available: true, priceMin: 1600, duration: "1h 20m" }
      },
      "Chennai": {
        distanceKm: 225,
        flight: { available: false, priceMin: 0, duration: "N/A" },
        train: { available: true, priceMin: 145, duration: "4h (Cholan Express to Chidambaram)" },
        bus: { available: true, priceMin: 280, duration: "5h along ECR" },
        cab: { available: true, priceMin: 3800, duration: "4h 30m" }
      },
      "Trichy": {
        distanceKm: 150,
        flight: { available: false, priceMin: 0, duration: "N/A" },
        train: { available: true, priceMin: 110, duration: "3h to Chidambaram" },
        bus: { available: true, priceMin: 180, duration: "3h 30m" },
        cab: { available: true, priceMin: 2800, duration: "2h 45m" }
      }
    },
    localFood: [
      "Fresh Pichavaram Mangrove Mud Crab Roast (Nandu Varuval)",
      "Estuarine Fried Jumbo Prawns (Iral Thokku with curry leaves & shallots)",
      "Traditional Chidambaram Steaming Ghee Idlis and Crispy Medu Vadas",
      "Fresh Seer Fish (Vanjaram) Fry marinated in coastal spices",
      "Traditional South Indian Banana Leaf Thali with Mor Kuzhambu",
      "Cold Tender Coconut Water straight from coastal groves"
    ],
    shopping: [
      "Authentic Chidambaram Bronze Nataraja Statues",
      "Fresh Dry Fish and Prawns from coastal Mudusalodai fishing wharf",
      "Handcrafted Palm Leaf Hats (ideal for boat rides)",
      "Handloom Cotton Dhotis and Sarees from Chidambaram weavers"
    ],
    hotels: [
      { name: "TTDC Pichavaram Arignar Anna Complex (Jetty-Side Resort)", price: "₹2,200/night" },
      { name: "Hotel Saradharam Chidambaram (Central City Comfort)", price: "₹2,600/night" },
      { name: "The Grand Park Chidambaram (Modern Hotel near Temple)", price: "₹2,400/night" },
      { name: "Vandayar Hotel Chidambaram (Budget Friendly)", price: "₹1,600/night" }
    ],
    restaurants: [
      { name: "TTDC Restaurant Pichavaram (Seafood & Meals)", cuisine: "South Indian & Fresh Fish" },
      { name: "Sri Krishna Bhavan Chidambaram (Pure Vegetarian Meals)", cuisine: "Traditional Tamil Vegetarian" },
      { name: "Gopi Non-Veg Restaurant (Famous for Crab Masala)", cuisine: "Coastal Non-Vegetarian" },
      { name: "Hotel Saradharam Restaurant (Multi-Cuisine)", cuisine: "Indian & Tandoori" }
    ],
    travelTips: [
      "Opt for the manual rowboat instead of the motorboat; rowboats can enter the narrow, shallow mangrove tunnels where tree branches meet overhead.",
      "Morning hours between 7:30 AM–10:00 AM offer the best bird-watching opportunities and cooler weather inside the canopy.",
      "Carry water, a sun hat, and mosquito repellent; wearing life jackets provided at the TTDC counter is mandatory."
    ],
    packingTips: ["Sun hat / cap (essential for open boat sections)", "Sunscreen SPF 50+", "Binoculars for bird watching", "Camera with zoom lens", "Insect repellent spray"],
    culture: "Pichavaram is internationally acclaimed by marine biologists as a prime bio-shield mangrove forest that protects the inland delta from catastrophic sea surges. Combined with Chidambaram's 1,000-year-old cosmic dance philosophy, it offers a blend of natural ecology and ancient spirituality."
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
    coverImage: proxyImg("https://upload.wikimedia.org/wikipedia/commons/5/52/Hogenakkal_Falls_Close.jpg"),
    description: "The 'Niagara of India' where the sacred Kaveri River splits into multiple roaring cascades dropping into a deep rocky canyon. Famous for thrilling round coracle boat rides, carbonatite rock formations, fresh river fish fry, and herbal oil massages.",
    history: "The name Hogenakkal translates in Kannada to 'Smoking Rocks' (Hoge = Smoke, Kal = Rock), referring to the mist that rises from the canyon like white smoke. Geologically, it is famous for containing carbonatite rocks that are among the oldest in South Asia, dating back over 2.4 billion years.",
    bestSeason: "Oct–Mar",
    idealDuration: "1–2 days",
    temperature: "20°C–32°C (Pleasant river gorge climate)",
    nearestAirport: "Bangalore Kempegowda International Airport (BLR) — 150 km (3.5 hrs)",
    nearestRailwayStation: "Dharmapuri Railway Station (DPJ) — 46 km / Salem (85 km)",
    nearestBusStand: "Hogenakkal Bus Stand (Direct buses every 30 minutes from Dharmapuri)",
    transport: "Walking within the gorge area. Traditional circular coracle boats (parisal) piloted by licensed boatmen transport visitors directly beneath the roaring cascades.",
    weather: "Post-monsoon (October to February) is the peak season with gushing water and pleasant breezes; summers are warm with lower water levels suitable for safe bathing.",
    tags: ["Niagara of India", "Coracle Boat Ride", "Kaveri River", "Herbal Massage", "Hanging Bridge", "River Fish Fry"],
    familyFriendly: true,
    coupleFriendly: true,
    soloFriendly: true,
    adventureScore: 8,
    hiddenGem: false,
    topAttractions: [
      { name: "Kaveri Gorge Coracle Boat Safari (Parisal)", description: "Thrilling ride in a traditional circular bamboo-and-plastic coracle boat spinning gently through narrow canyon walls right beneath the roaring falls.", location: "Hogenakkal Boat Jetty" },
      { name: "Hogenakkal Main Roaring Waterfalls", description: "Spectacular series of stepped waterfalls where the Kaveri River plunges 20 meters over ancient dark carbonatite rocks generating perpetual mist.", location: "River Gorge" },
      { name: "Pedestrian Hanging Suspension Bridge", description: "Suspension footbridge spanning across the roaring river canyon, providing aerial panoramic vistas of the cascading falls and spinning coracles.", location: "Near TTDC Complex" },
      { name: "Fresh River Fish Fry Stalls", description: "Famous riverside fish stalls where freshly caught Kaveri carp, rohu, and catla fish are spiced with chili-ginger masala and fried in front of you.", location: "Riverside Market" },
      { name: "Traditional Medicinal Herbal Oil Massages", description: "Ancient generational masseurs using warm herbal sesame oils and deep acupressure techniques beside the rushing river waters.", location: "Bathing Ghats" }
    ],
    itineraries: [
      {
        type: "1-Day Thrill & River Gorge Escape",
        durationDays: 1,
        estimatedCost: 2200,
        days: [
          {
            day: 1,
            activities: [
              { time: "09:00 AM", activity: "Arrival & Hanging Suspension Bridge Walk", description: "Take in the grand view of the smoking waterfall canyon from the suspension footbridge.", costEstimate: 20 },
              { time: "10:30 AM", activity: "Traditional Coracle Boat Ride (Parisal)", description: "Board a circular coracle to spin through the canyon directly beneath spray of the cascades.", costEstimate: 750 },
              { time: "01:00 PM", activity: "Riverside Fresh Kaveri Fish Fry Feast", description: "Savor crispy spiced river fish served with hot rice, rasam, and fresh lime.", costEstimate: 350 },
              { time: "02:30 PM", activity: "Relaxing Herbal Oil Massage", description: "Rejuvenate with a 45-minute traditional oil massage beside the gushing river.", costEstimate: 400 },
              { time: "04:30 PM", activity: "Cini Waterfalls & Evening Walk", description: "Safe natural bathing spot with mild water flow before heading back.", costEstimate: 20 }
            ]
          }
        ]
      }
    ],
    tripBudgetEstimates: {
      "2day": {
        durationDays: 2,
        accommodation: { min: 1400, max: 3800 },
        food: { min: 600, max: 1500 },
        activities: { min: 600, max: 1800 },
        totalPerPerson: { min: 2600, max: 7100 }
      },
      "4day": {
        durationDays: 4,
        accommodation: { min: 2800, max: 7500 },
        food: { min: 1200, max: 3000 },
        activities: { min: 900, max: 2500 },
        totalPerPerson: { min: 4900, max: 13000 }
      },
      "7day": {
        durationDays: 7,
        accommodation: { min: 4800, max: 13500 },
        food: { min: 2100, max: 5200 },
        activities: { min: 1400, max: 3800 },
        totalPerPerson: { min: 8300, max: 22500 }
      }
    },
    travelFromMajorCities: {
      "Bangalore": {
        distanceKm: 150,
        flight: { available: false, priceMin: 0, duration: "N/A" },
        train: { available: true, priceMin: 95, duration: "2h 30m to Dharmapuri + bus" },
        bus: { available: true, priceMin: 220, duration: "3h 45m (Direct KSRTC)" },
        cab: { available: true, priceMin: 2900, duration: "3h via Hosur & Dharmapuri" }
      },
      "Salem": {
        distanceKm: 85,
        flight: { available: false, priceMin: 0, duration: "N/A" },
        train: { available: true, priceMin: 60, duration: "1h to Dharmapuri" },
        bus: { available: true, priceMin: 90, duration: "2h 30m" },
        cab: { available: true, priceMin: 2200, duration: "2h" }
      },
      "Chennai": {
        distanceKm: 340,
        flight: { available: false, priceMin: 0, duration: "N/A" },
        train: { available: true, priceMin: 210, duration: "5h to Dharmapuri" },
        bus: { available: true, priceMin: 450, duration: "7h" },
        cab: { available: true, priceMin: 5200, duration: "6h" }
      },
      "Coimbatore": {
        distanceKm: 220,
        flight: { available: false, priceMin: 0, duration: "N/A" },
        train: { available: true, priceMin: 140, duration: "3h 30m to Salem" },
        bus: { available: true, priceMin: 260, duration: "5h" },
        cab: { available: true, priceMin: 3800, duration: "4h 30m" }
      }
    },
    localFood: [
      "Kaveri River Fresh Fried Fish (Catla, Rohu, Keluthi coated in fiery masala)",
      "Traditional Fish Curry Meal (Meen Kuzhambu served on banana leaves with steaming rice)",
      "Hot Country Chicken Biryani (Nattu Kozhi Biryani)",
      "Crispy Hot Bajjis and Tea at the Gorge Stalls",
      "Fresh Tender Coconut Water from riverside groves",
      "Traditional South Indian Filter Coffee"
    ],
    shopping: [
      "Natural Herbal Massage Oils and Ayurvedic Tinctures",
      "Handmade Palm-Sugar Candy (Panakarkandu)",
      "Freshly Catch Dried Fish (Karuvadu)",
      "Handicrafts made of bamboo and river reeds"
    ],
    hotels: [
      { name: "Hotel Tamil Nadu - TTDC Hogenakkal (Best Gorge Viewpoint)", price: "₹2,200/night" },
      { name: "CM Hotel Hogenakkal (Budget Comfort)", price: "₹1,600/night" },
      { name: "Dharmapuri Valley Resorts (Luxury Retreat on Highway)", price: "₹3,800/night" },
      { name: "Prabhu Lodge (Backpacker Friendly)", price: "₹1,000/night" }
    ],
    restaurants: [
      { name: "TTDC In-House Restaurant (South Indian & Fresh Fish)", cuisine: "South Indian Vegetarian & Non-Veg" },
      { name: "Riverside Fish Stalls (Custom Fresh Catch Fry)", cuisine: "Local River Seafood" },
      { name: "Sri Murugan Bhavan (Vegetarian Meals & Tiffins)", cuisine: "South Indian Vegetarian" },
      { name: "Annapoorna Hotel (Breakfast Idli & Poori)", cuisine: "Tamil Breakfast" }
    ],
    travelTips: [
      "Always hire coracles only from the official TTDC ticketing counter to ensure standard rates and approved life jackets.",
      "During peak monsoons (July-August), boat rides may be temporarily suspended if river discharge exceeds safe safety limits.",
      "Negotiate the price for herbal massages and fish preparation upfront before starting."
    ],
    packingTips: ["Extra change of dry clothes", "Quick-dry towel", "Waterproof dry pouch for phone & wallet", "Slip-resistant sandals/crocs for wet rocks", "Sunscreen and sunglasses"],
    culture: "Hogenakkal is steeped in Kaveri river reverence. In Tamil culture, the Kaveri is revered as 'Kaveri Thaai' (Mother Kaveri), whose life-giving waters have sustained agriculture and civilization across the Tamil plains for over two millennia."
  }
];

// Write destinations-index.json
const indexList = destinations.map(d => ({
  id: d.id,
  slug: d.slug,
  name: d.name,
  state: d.state,
  country: d.country,
  category: d.category,
  budget: d.budget,
  rating: d.rating,
  reviewCount: d.reviewCount,
  coverImage: d.coverImage,
  description: d.description,
  tags: d.tags,
  familyFriendly: d.familyFriendly,
  coupleFriendly: d.coupleFriendly,
  soloFriendly: d.soloFriendly,
  adventureScore: d.adventureScore,
  hiddenGem: d.hiddenGem,
  coordinates: d.coordinates
}));

console.log(`Writing ${destinations.length} curated Tamil Nadu destinations...`);
fs.writeFileSync(indexPath, JSON.stringify(indexList, null, 2), 'utf8');
console.log(`Successfully wrote ${destinations.length} destinations to ${indexPath}`);

// Write individual detail files
destinations.forEach(dest => {
  const filePath = path.join(tnDir, `${dest.slug}.json`);
  fs.writeFileSync(filePath, JSON.stringify(dest, null, 2), 'utf8');
  console.log(`Wrote detail file: ${filePath}`);
});

console.log('All Tamil Nadu destinations generated successfully!');
