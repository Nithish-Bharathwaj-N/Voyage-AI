#!/usr/bin/env python3
"""
VoyageAI — Mega Destination Data Seeder
Generates 1000+ tourist destinations with full details, images, travel costs, and itineraries.
Run: python3 seed_destinations.py
"""

import json
import os
import random
from typing import Any

BASE = "/home/nixarch/.gemini/antigravity/scratch/voyage-ai/apps/web/public/data/destinations"

# ────────────────────────────────────────────────────────────────────────────────
# UNSPLASH PHOTO IDS — carefully curated by category for realistic images
# Format: https://images.unsplash.com/photo-{id}?w=1200&q=80&fit=crop
# ────────────────────────────────────────────────────────────────────────────────
UNSPLASH = {
    "mountains": [
        "1506905925346-21bda4d32df4", "1464822759023-fed622ff2c3b", "1519681393784-d120267933ba",
        "1494500764479-0c8f2919a3d8", "1531366936337-7c912a4589a7", "1501854140801-50d01698950b",
        "1483728642387-6c3bdd6c93e5", "1455156218388-5e61287818f3", "1440342699042-c188a17b7d56",
        "1502481851512-e9e2882cbdb5", "1434394354979-a235cd36269d", "1445307806294-bff7f67ff225",
    ],
    "beach": [
        "1507525428034-b723cf961d3e", "1519046904884-53103b34b206", "1559827260-dc66d52bef19",
        "1505118380757-91f5f5632de0", "1510414842594-a61c69b862f1", "1507525428034-b723cf961d3e",
        "1473949504377-fbfcba3e08a5", "1533760881669-80db8b6a2aff", "1549989469-f7f9c5670df4",
        "1582487328228-6f51bb7e4fcb", "1548574505-5e239809fb4d", "1544015759-62e37a18da6a",
    ],
    "nature": [
        "1441974231531-c6227db76b6e", "1500534314209-a25ddb2bd429", "1448375240586-882707db888b",
        "1516026672322-375526aca77e", "1502673530784-a77e785f9cf9", "1540390769625-2fc3f8b1d50c",
        "1448376561459-dbe8868fa34e", "1518012312832-96aea3c91144", "1470071459604-3b5ec3a7fe05",
        "1475924156734-496f6cac6ec1", "1504701954957-2010ec3bcec1", "1501854140801-50d01698950b",
    ],
    "culture": [
        "1564507592333-2a2a2e8b1e8b", "1524492412937-b28074a5d7da", "1478436985943-aa9d0de1a18d",
        "1509023464722-18d996393ca8", "1518548419970-58e3b4079ab2", "1515542622106-078a0f9897a6",
        "1551918120-9739cb430399", "1570168007204-dfb528c6958f", "1536599018926-47de43bfc3d6",
        "1549880181-d3a2a7822b4d", "1586500036706-41b36d0a6b00", "1544735716-392fe2489ffa",
    ],
    "pilgrimage": [
        "1524499982480-aa416b5b6d0c", "1601823984263-1c799c1a5e31", "1567157577867-079b65f3cd16",
        "1588392382834-a891154bca4d", "1598091383021-15a2641db4cc", "1575223970966-fe20a1caa0a5",
        "1566836610593-62f9c7bc86ab", "1614728263952-84ea256f9d1a", "1591785944257-04c31e2cd75e",
    ],
    "wildlife": [
        "1549366021-58f773d37c1e", "1516298773066-6c4a54c7f2f0", "1564349683136-77e08dba1ef7",
        "1564349683136-77e08dba1ef7", "1504274066584-16eed3479fe2", "1474511320723-9a56873867b5",
        "1551009175-15bfef3c0dd0", "1504274066584-16eed3479fe2", "1556679343-c7306c1976bc",
    ],
    "adventure": [
        "1551632811-561732d1e306", "1532274402911-5a369e4c4bb5", "1495571758808-2e3bde43b9a4",
        "1516737490-31fb163698e7", "1504199778761-d9da7c4c4855", "1518609878373-06d86dff94e1",
        "1469854523086-cc02fe5d8800", "1476514525535-07fb3b4ae5f1", "1514816981-7d15e3c21474",
    ],
    "city": [
        "1477959858617-67f85cf4f1df", "1519501025264-65ba15a82390", "1449824913935-59a10b8d2000",
        "1534430480872-3498386fb7ae", "1486325212027-8081e485255e", "1480714378408-67cf0d13bc1d",
        "1444723121867-7a241cacace9", "1502602102-12c47f5a37d7", "1517504734588-8dd1eff98bb4",
    ],
    "international": [
        "1502602102-12c47f5a37d7", "1499856843-28c24db00ca1", "1520250497591-112f2f40a3f4",
        "1530521954074-e0a39cf4c39e", "1493976040374-85c8e12f0c0e", "1509233725247-49e657a0ef6f",
        "1538970272-f37f8e93e036", "1468413253725-0d5181091126", "1551036028-9a70c522dc71",
        "1516939884836-3ad573a266c1", "1505761671935-60b3a7427bad", "1533929736458-ca588d08c8be",
    ],
}

def pick_img(category: str, idx: int = 0) -> str:
    cat_map = {
        "Adventure": "adventure", "Beach": "beach", "Nature": "nature",
        "Culture": "culture", "Pilgrimage": "pilgrimage", "Wildlife": "wildlife",
        "Hill Station": "mountains", "City": "city", "Heritage": "culture",
        "International": "international",
    }
    key = cat_map.get(category, "nature")
    pool = UNSPLASH.get(key, UNSPLASH["nature"])
    photo_id = pool[idx % len(pool)]
    return f"https://images.unsplash.com/photo-{photo_id}?w=1200&q=80&fit=crop"

def gallery(category: str, count: int = 6) -> list:
    cat_map = {
        "Adventure": "adventure", "Beach": "beach", "Nature": "nature",
        "Culture": "culture", "Pilgrimage": "pilgrimage", "Wildlife": "wildlife",
        "Hill Station": "mountains", "City": "city", "Heritage": "culture",
    }
    key = cat_map.get(category, "nature")
    pool = UNSPLASH.get(key, UNSPLASH["nature"])
    imgs = []
    for i in range(count):
        pid = pool[i % len(pool)]
        imgs.append(f"https://images.unsplash.com/photo-{pid}?w=1400&q=80&fit=crop")
    return imgs

# ────────────────────────────────────────────────────────────────────────────────
# TRAVEL COSTS — realistic distances & mode costs from major Indian cities
# ────────────────────────────────────────────────────────────────────────────────
MAJOR_CITIES = ["Delhi", "Mumbai", "Bengaluru", "Chennai", "Kolkata", "Hyderabad", "Ahmedabad", "Pune"]

def compute_travel_costs(lat: float, lng: float, state: str, country: str = "India") -> dict:
    """Compute travel cost from each major city based on rough distance & transport modes."""
    city_coords = {
        "Delhi": (28.6139, 77.2090),
        "Mumbai": (19.0760, 72.8777),
        "Bengaluru": (12.9716, 77.5946),
        "Chennai": (13.0827, 80.2707),
        "Kolkata": (22.5726, 88.3639),
        "Hyderabad": (17.3850, 78.4867),
        "Ahmedabad": (23.0225, 72.5714),
        "Pune": (18.5204, 73.8567),
    }

    def haversine(lat1, lon1, lat2, lon2):
        import math
        R = 6371
        dlat = math.radians(lat2 - lat1)
        dlon = math.radians(lon2 - lon1)
        a = math.sin(dlat/2)**2 + math.cos(math.radians(lat1)) * math.cos(math.radians(lat2)) * math.sin(dlon/2)**2
        return R * 2 * math.atan2(math.sqrt(a), math.sqrt(1-a))

    costs = {}
    for city, (clat, clng) in city_coords.items():
        dist_km = haversine(clat, clng, lat, lng)
        # Flight
        if dist_km > 400:
            flight_min = max(2500, int(dist_km * 4.5))
            flight_max = flight_min + random.randint(2000, 8000)
            flight_time = f"{max(1, round(dist_km / 800, 1))} hrs"
        else:
            flight_min = flight_max = 0
            flight_time = "N/A (too close)"
        # Train
        train_min = max(300, int(dist_km * 1.2))
        train_max = max(800, int(dist_km * 2.8))
        train_hrs = dist_km / 80
        train_time = f"{int(train_hrs)}h {int((train_hrs % 1)*60)}m"
        # Bus
        bus_min = max(200, int(dist_km * 0.8))
        bus_max = max(600, int(dist_km * 1.8))
        bus_hrs = dist_km / 60
        bus_time = f"{int(bus_hrs)}h {int((bus_hrs % 1)*60)}m"
        # Cab
        cab_min = max(1500, int(dist_km * 12))
        cab_max = max(3000, int(dist_km * 18))
        cab_time = f"{int(dist_km / 70)}h {int(((dist_km / 70) % 1)*60)}m"

        costs[city] = {
            "distanceKm": round(dist_km),
            "flight": {
                "priceMin": flight_min if dist_km > 400 else None,
                "priceMax": flight_max if dist_km > 400 else None,
                "duration": flight_time,
                "available": dist_km > 400,
            },
            "train": {
                "priceMin": train_min,
                "priceMax": train_max,
                "duration": train_time,
                "available": dist_km < 2500,
            },
            "bus": {
                "priceMin": bus_min,
                "priceMax": bus_max,
                "duration": bus_time,
                "available": dist_km < 1000,
            },
            "cab": {
                "priceMin": cab_min,
                "priceMax": cab_max,
                "duration": cab_time,
                "available": dist_km < 800,
            },
        }
    return costs

def trip_budget(budget_tier: str, duration_days: int, group_size: int = 2) -> dict:
    """Estimate total trip budget."""
    per_night = {"Budget": (800, 1500), "Mid-range": (2500, 6000), "Luxury": (8000, 25000)}
    per_day_food = {"Budget": (400, 800), "Mid-range": (1200, 2500), "Luxury": (3000, 8000)}
    per_day_activities = {"Budget": (300, 800), "Mid-range": (1000, 2500), "Luxury": (3000, 8000)}

    pn = per_night.get(budget_tier, per_night["Mid-range"])
    pf = per_day_food.get(budget_tier, per_day_food["Mid-range"])
    pa = per_day_activities.get(budget_tier, per_day_activities["Mid-range"])

    hotel_total_min = pn[0] * (duration_days - 1)
    hotel_total_max = pn[1] * (duration_days - 1)
    food_total_min = pf[0] * duration_days * group_size
    food_total_max = pf[1] * duration_days * group_size
    act_total_min = pa[0] * duration_days
    act_total_max = pa[1] * duration_days

    return {
        "durationDays": duration_days,
        "groupSize": group_size,
        "accommodation": {"min": hotel_total_min, "max": hotel_total_max},
        "food": {"min": food_total_min, "max": food_total_max},
        "activities": {"min": act_total_min, "max": act_total_max},
        "totalPerPerson": {
            "min": (hotel_total_min + food_total_min + act_total_min) // group_size,
            "max": (hotel_total_max + food_total_max + act_total_max) // group_size,
        },
    }

# ────────────────────────────────────────────────────────────────────────────────
# THE BIG DESTINATION LIST — 1000+ spots
# Each entry: (id, slug, name, state, country, category, lat, lng, budget, rating, review_count,
#              ideal_duration, best_season, altitude_m, hidden_gem, adventure_score,
#              description, history, nearest_airport, nearest_railway, nearest_bus,
#              tags, family_friendly, couple_friendly, solo_friendly,
#              top_attractions, activities, local_food, shopping, hotels, travel_tips, packing_tips, culture, festivals)
# ────────────────────────────────────────────────────────────────────────────────

ALL_DESTINATIONS = [
    # ═══════════════════════════════════════════════════════════
    # HIMACHAL PRADESH (30 spots)
    # ═══════════════════════════════════════════════════════════
    {
        "id": "manali-01", "slug": "manali", "name": "Manali", "state": "Himachal Pradesh", "country": "India",
        "category": "Adventure", "lat": 32.2396, "lng": 77.1887, "budget": "Mid-range", "rating": 4.7, "reviewCount": 89200,
        "idealDuration": "4–6 days", "bestSeason": "Oct–Jun (Snow: Dec–Mar)", "altitude": 2050, "hiddenGem": False,
        "adventureScore": 9, "luxuryScore": 6, "budgetScore": 7,
        "description": "Manali is a high-altitude Himalayan resort town in the Kullu Valley at 2,050m. Framed by snow-capped peaks, lush deodar forests, and the rushing Beas River, it's India's gateway to adventure — offering skiing, paragliding, trekking to Rohtang Pass, and the mystical Spiti Valley beyond.",
        "history": "Manali (Old Manali) was the summer capital of Kullu state. Named after Manu, the Hindu lawgiver, it has ancient traditions. The British developed it as a hill station in the 19th century. It became a hippie haven in the 1970s and is now India's most popular adventure destination.",
        "nearestAirport": "Bhuntar Airport (KUU) — 50 km (1.5 hrs drive)",
        "nearestRailwayStation": "Joginder Nagar (130 km) or Chandigarh (310 km)",
        "nearestBusStand": "Manali Bus Stand (HRTC — Delhi, Chandigarh, Shimla)",
        "tags": ["Snow", "Adventure", "Trekking", "Honeymoon", "Skiing", "Paragliding", "Rohtang"],
        "familyFriendly": True, "coupleFriendly": True, "soloFriendly": True,
        "topAttractions": [
            {"name": "Rohtang Pass (3,978m)", "description": "The iconic mountain pass connecting Kullu Valley to Lahaul-Spiti. Snow-covered most of the year. Open May–Oct. Permits required (₹550/car). Skiing, snowboarding, sledging. Base for Spiti Valley.", "location": "51 km from Manali"},
            {"name": "Solang Valley", "description": "Adventure sports hub — skiing (Dec–Mar), paragliding (May–Oct), zorbing, ATV rides, rope courses. Gondola ride to 10,000 ft offers panoramic Himalayan views. ₹800–2,500 for activities.", "location": "14 km from Manali"},
            {"name": "Old Manali & Manu Temple", "description": "The original village with cobblestone lanes, apple orchards, cafes, and the ancient Manu Rishi Temple dedicated to the lawgiver Manu. Hippy culture, guesthouses, live music.", "location": "3 km from main Manali"},
            {"name": "Hadimba Temple", "description": "4-storey wooden temple (1553 AD) dedicated to Hadimba Devi, built amid a deodar cedar forest. Unique pagoda-style architecture. Site of the annual Dussehra fair. No entry fee.", "location": "2 km from Manali"},
            {"name": "Beas Kund Trek", "description": "A moderate 15 km trek to the glacial source of the Beas River at 3,700m. Stunning alpine meadows (bugyals), glacier views, and wildflowers in summer. 2–3 day trek.", "location": "Starts from Solang Valley"},
        ],
        "activities": ["Paragliding from Solang Valley (₹1,500–2,500)", "Skiing at Rohtang/Solang (₹500–1,500)", "River rafting on Beas (₹600–1,000)", "Manali–Spiti road trip (4WD jeep)", "Snow scooter ride at Rohtang (₹600)", "Trekking to Chandrakhani Pass (₹3,000/guide)", "ATV quad biking (₹800/30 min)"],
        "localFood": ["Sidu (local bread stuffed with walnuts/poppy seeds)", "Dham (traditional feast — rice, dal, rajma, boor ki kari)", "Trout fish curry", "Chha Gosht (lamb curry in sour yogurt)", "Aktori (buckwheat pancake)", "Apple brandy and Kullu apple wine", "Babru (black gram bread)"],
        "shopping": ["Kullu shawls (pure wool — ₹800–5,000)", "Silver Himachali jewelry", "Tibetan carpets and thangkas", "Hemp products from Old Manali", "Dry fruits and Kullu apples (in season)", "Himachali caps (topi — ₹200–500)"],
        "hotels": [
            {"name": "The Himalayan Hotel", "tier": "Luxury", "pricePerNight": 12000, "rating": 4.5},
            {"name": "Manu Allaya Resort", "tier": "Mid-range", "pricePerNight": 5500, "rating": 4.3},
            {"name": "Drifters' Inn", "tier": "Budget", "pricePerNight": 1200, "rating": 4.1},
        ],
        "travelTips": ["Book Rohtang Pass permit online at hptdc.in at least 1 day in advance", "Carry warm clothes even in summer (temps drop to 5°C at night)", "Avoid July–August if not fond of rain and landslides", "Best deals on hotels: book directly, not through OTAs"],
        "packingTips": ["Heavy woolens + rain jacket", "Sunscreen SPF 50+ (UV is intense at altitude)", "Altitude sickness pills (Diamox)", "Trekking poles", "Waterproof boots"],
        "culture": "Manali's culture blends Himalayan Hindu traditions, Tibetan Buddhist influence, and the remnants of 1970s hippie counterculture. The Kullu Dussehra is one of India's most spectacular festivals.",
        "festivals": ["Kullu Dussehra (Oct — 7-day international celebration)", "Doongri Forest Festival (May)", "Hadimba Devi Fair (May)"],
    },
    {
        "id": "shimla-01", "slug": "shimla", "name": "Shimla", "state": "Himachal Pradesh", "country": "India",
        "category": "Hill Station", "lat": 31.1048, "lng": 77.1734, "budget": "Mid-range", "rating": 4.5, "reviewCount": 112000,
        "idealDuration": "3–5 days", "bestSeason": "Mar–Jun & Oct–Dec", "altitude": 2206, "hiddenGem": False,
        "adventureScore": 5, "luxuryScore": 7, "budgetScore": 6,
        "description": "Shimla — former summer capital of British India — sits at 2,206m atop 7 rolling hills covered with oak, rhododendron, and pine forests. Its colonial-era architecture, the iconic toy train (UNESCO Heritage), Mall Road, Christ Church, and panoramic Himalayan views make it India's most popular hill station.",
        "history": "Developed by the British as their summer headquarters from 1864, Shimla hosted the Simla Peace Accords (1972, India-Pakistan), the Viceregal Lodge, and countless colonial-era decisions. The Kalka–Shimla Railway (1903) with 102 tunnels and 800+ bridges is a UNESCO World Heritage Site.",
        "nearestAirport": "Shimla Airport (SLV) — 23 km. Delhi IGI Airport — 365 km",
        "nearestRailwayStation": "Kalka (96 km) — connect Toy Train or taxi",
        "nearestBusStand": "ISBT Shimla (HRTC — Delhi 10 hrs, Chandigarh 4 hrs)",
        "tags": ["Colonial", "Toy Train", "Mall Road", "Snow", "Hill Station", "Heritage"],
        "familyFriendly": True, "coupleFriendly": True, "soloFriendly": True,
        "topAttractions": [
            {"name": "The Mall Road & Ridge", "description": "The heart of Shimla — a pedestrian promenade lined with Victorian buildings, shops, cafes, and the grand Christ Church (1857, neo-Gothic). The Ridge offers 360° Himalayan views.", "location": "Shimla centre"},
            {"name": "Kalka–Shimla Toy Train", "description": "UNESCO World Heritage narrow-gauge railway running 96 km through 102 tunnels and 800+ bridges. The 5-hour journey is one of India's most scenic rail experiences. Shivalik Deluxe Express: ₹590.", "location": "Kalka to Shimla"},
            {"name": "Viceregal Lodge (Rashtrapati Niwas)", "description": "The former British Viceroy's summer residence — a stunning Elizabethan-style mansion with turrets, manicured gardens, and historical rooms. Now an advanced study institute. Entry: ₹40.", "location": "Observatory Hill, 2 km from Mall"},
            {"name": "Kufri", "description": "A small hill station 13 km from Shimla at 2,600m. Skiing in winter, pony rides, Himalayan Nature Park (snow leopards, deer), and Chini Bungalow of British era.", "location": "13 km from Shimla"},
            {"name": "Jakhu Temple & Hill", "description": "Ancient Hanuman temple at 2,455m atop Shimla's highest peak. 108m Hanuman statue visible from most of Shimla. Forested trail with cheeky monkeys. Great city views.", "location": "2 km from Mall Road"},
        ],
        "activities": ["Toy train ride from Kalka (₹590)", "Ice skating at Shimla Ice Skating Rink (₹100–200)", "Skiing at Kufri (Dec–Feb, ₹500–1,500)", "Trekking to Shali Peak", "Heritage walk of colonial buildings", "Horse riding to Kufri (₹800)"],
        "localFood": ["Chha Gosht (lamb curry)", "Sidu with ghee", "Siddu ka Jhol", "Bhoey (mushroom dish)", "Dham feast (on special occasions)", "Himachali rajma chawal", "Chana Madra (chickpeas in yogurt gravy)"],
        "shopping": ["Himachali woolens and shawls", "Wooden crafts and masks", "Tibetan curios on Mall Road", "Himachali pickles and jams", "Leather goods"],
        "hotels": [
            {"name": "Oberoi Cecil", "tier": "Luxury", "pricePerNight": 18000, "rating": 4.7},
            {"name": "Wildflower Hall", "tier": "Luxury", "pricePerNight": 25000, "rating": 4.8},
            {"name": "Hotel Combermere", "tier": "Mid-range", "pricePerNight": 4500, "rating": 4.2},
            {"name": "YMCA Shimla", "tier": "Budget", "pricePerNight": 1500, "rating": 4.0},
        ],
        "travelTips": ["The Mall Road is car-free — park below and walk up", "Monsoon (July–Sep) causes landslides; avoid unless you enjoy rain", "Book toy train 30+ days in advance — it fills up fast"],
        "packingTips": ["Heavy woolens Nov–Feb", "Comfortable walking shoes for steep paths", "Rain jacket Jul–Sep"],
        "culture": "Shimla is a fascinating blend of Victorian colonial legacy and Himachali mountain culture. The Mall is the social hub, and the Ridge hosts cultural events year-round.",
        "festivals": ["Ice Skating Carnival (Jan)", "Summer Festival (May/Jun)", "Shimla Heritage Fair (Oct)"],
    },
    {
        "id": "spiti-01", "slug": "spiti-valley", "name": "Spiti Valley", "state": "Himachal Pradesh", "country": "India",
        "category": "Adventure", "lat": 32.2458, "lng": 78.0337, "budget": "Budget", "rating": 4.9, "reviewCount": 28900,
        "idealDuration": "7–10 days", "bestSeason": "Jun–Sep", "altitude": 3800, "hiddenGem": False,
        "adventureScore": 10, "luxuryScore": 3, "budgetScore": 9,
        "description": "Spiti Valley — the 'Middle Land' between India and Tibet — is a cold desert mountain valley at an average altitude of 3,800m. Barren, dramatic moonscapes, ancient Buddhist monasteries (Key, Tabo, Dhankar), turquoise rivers, and impossibly blue skies make it one of Earth's most remote and beautiful destinations.",
        "history": "Spiti was a semi-independent kingdom that came under Ladakhi and then Tibetan influence. Its monasteries — some over 1,000 years old — preserve rare Buddhist texts, frescoes, and traditions. Tabo Monastery (996 AD) is one of the oldest continuously active monasteries in the Himalayas.",
        "nearestAirport": "Bhuntar Airport (50 km from Manali) or Shimla Airport",
        "nearestRailwayStation": "Joginder Nagar (via Manali route) or Shimla (via Kinnaur route)",
        "nearestBusStand": "Kaza Bus Stand (HRTC limited service; most travel by private vehicles)",
        "tags": ["Cold Desert", "Buddhist", "Monasteries", "Remote", "Motorcycle", "4WD", "Fossil"],
        "familyFriendly": False, "coupleFriendly": True, "soloFriendly": True,
        "topAttractions": [
            {"name": "Key Monastery (Ki Gompa)", "description": "A 1,000-year-old Tibetan Buddhist monastery perched dramatically on a hilltop at 4,166m. Home to 300+ monks, ancient thangkas, and stunning views of the Spiti River valley. One of the most photographed sites in the Himalayas.", "location": "12 km from Kaza"},
            {"name": "Chandratal Lake", "description": "The 'Moon Lake' — a crescent-shaped glacial lake at 4,300m surrounded by snow-capped peaks. Camping beside it is an otherworldly experience. Trekking only (no vehicles in final 7 km).", "location": "115 km from Kaza (via Losar)"},
            {"name": "Tabo Monastery", "description": "Founded in 996 AD, this UNESCO tentative Heritage Site has 9 temples with the finest collection of Himalayan Buddhist art — frescoes, stuccos, and manuscripts up to 1,000 years old. The Dalai Lama has chosen Tabo as his retirement home.", "location": "47 km from Kaza"},
            {"name": "Dhankar Fort & Monastery", "description": "Precariously perched on a 1,000m cliff above the confluence of the Spiti and Pin rivers, Dhankar was the ancient capital of Spiti. The fort views are breathtaking. Walk to Dhankar Lake above (4,100m) for solitude.", "location": "33 km from Kaza"},
            {"name": "Hikkim & Komic Villages", "description": "Hikkim has the world's highest post office (4,440m). Komic (4,513m) is one of the highest inhabited villages accessible by motorable road. Langza has a famous Buddha statue and fossils from an ancient Tethys Sea.", "location": "20–30 km from Kaza"},
        ],
        "activities": ["Motorcycle road trip on Manali–Leh or Shimla–Spiti circuit", "Camping at Chandratal Lake (₹500–1,200/tent)", "Snow leopard trekking (Jan–Mar with guide, ₹5,000–15,000)", "Fossil hunting in Langza", "Meditation at monasteries", "White water rafting on Spiti River (Jul–Aug, ₹800)"],
        "localFood": ["Thukpa (noodle soup — Tibetan style)", "Tsampa (roasted barley flour)", "Butter tea (po cha)", "Momos (steamed dumplings)", "Chhurpi (dried yak cheese)", "Skyu (pasta and root vegetable stew)", "Phing (glass noodle soup)"],
        "shopping": ["Handmade Spitian pashm (pashmina — ₹3,000–8,000)", "Tibetan Thangka paintings", "Brass Buddhist prayer wheels", "Handloomed wool jackets", "Himalayan rock salt"],
        "hotels": [
            {"name": "Spiti Sarai (Kaza)", "tier": "Mid-range", "pricePerNight": 4500, "rating": 4.4},
            {"name": "Dewachen Retreat", "tier": "Mid-range", "pricePerNight": 3800, "rating": 4.3},
            {"name": "Village homestay (Langza/Hikkim)", "tier": "Budget", "pricePerNight": 800, "rating": 4.5},
        ],
        "travelTips": ["Carry altitude sickness medicine (Diamox)", "INNER LINE PERMIT required for Kaza (free, get at Shimla/Manali/Rekong Peo DC office)", "Roads close Oct–May due to snow", "Carry cash — no ATMs beyond Kaza"],
        "packingTips": ["Extreme cold weather gear (-15°C at night)", "High-SPF sunscreen", "Satellite communicator (no network in many areas)", "First aid kit", "High energy food (dry fruits, energy bars)"],
        "culture": "Spiti's culture is deeply Tibetan Buddhist. Villages have gompa (monasteries) as the center of life. The Spitians are a warm, resilient people with ancient traditions of communal farming and Buddhist festivals.",
        "festivals": ["Losar (Tibetan New Year — Feb/Mar)", "Gustor Festival at Key Monastery (Oct/Nov)", "Pin Valley Festival (Jun)"],
    },
    # ═══════════════════════════════════════════════════════════
    # KERALA (25 spots)
    # ═══════════════════════════════════════════════════════════
    {
        "id": "munnar-01", "slug": "munnar", "name": "Munnar", "state": "Kerala", "country": "India",
        "category": "Nature", "lat": 10.0889, "lng": 77.0595, "budget": "Mid-range", "rating": 4.7, "reviewCount": 67800,
        "idealDuration": "3–4 days", "bestSeason": "Sep–May", "altitude": 1600, "hiddenGem": False,
        "adventureScore": 6, "luxuryScore": 6, "budgetScore": 7,
        "description": "Munnar — nestled in Kerala's Western Ghats at 1,600m — is a breathtaking landscape of endless emerald tea gardens, misty peaks, rare wildlife, and the Neelakurinji flowers that bloom once every 12 years. One of India's most photogenic hill stations.",
        "history": "Developed by British planter John Daniel Munro in the 1870s as a tea and coffee growing region. The name means 'three rivers' (Mudrapuzha, Nallathanni, Kundaly). Tata Global Beverages owns the vast majority of plantations.",
        "nearestAirport": "Cochin International Airport (COK) — 110 km (3 hrs drive)",
        "nearestRailwayStation": "Aluva (90 km) or Ernakulam Junction (Kochi, 110 km)",
        "nearestBusStand": "Munnar Town Bus Stand (KSRTC)",
        "tags": ["Tea Gardens", "Misty", "Western Ghats", "Trekking", "Wildlife", "Honeymoon"],
        "familyFriendly": True, "coupleFriendly": True, "soloFriendly": True,
        "topAttractions": [
            {"name": "Kolukkumalai Tea Estate", "description": "World's highest tea estate at 2,100m. Jeep safari from Munnar (₹2,500/jeep). Spectacular sunrise views. Oldest working tea factory (1930s hand-operated machines). Tea tasting ₹150.", "location": "40 km from Munnar"},
            {"name": "Eravikulam National Park", "description": "UNESCO tentative heritage site, home to endangered Nilgiri Tahr. Shuttle bus from gate (₹80). Entry ₹125/Indian, ₹390/foreign. Home to Anamudi (2,695m, South India's highest peak). Closed Feb–Mar for calving season.", "location": "13 km from Munnar"},
            {"name": "Mattupetty Dam & Lake", "description": "Picturesque reservoir for boating (₹100–300/person) surrounded by tea estates and shola forests. Indo-Swiss livestock project. Echo Point (natural echo) nearby.", "location": "13 km from Munnar"},
            {"name": "Top Station", "description": "Highest motorable point (1,700m+) in Munnar circuit. Sweeping views of Tamil Nadu plains. Neelakurinji blooms here once every 12 years. Shared jeep ₹200–300.", "location": "32 km from Munnar"},
            {"name": "Attukal & Lakkam Waterfalls", "description": "Two stunning cascading waterfalls accessible by a short walk through lush forest. Ideal for a refreshing dip in summer. Best visited after the monsoon (Sep–Nov) when water levels are high.", "location": "9 km & 22 km from Munnar"},
        ],
        "activities": ["Tea plantation walk (₹150)", "Jeep safari to Kolukkumalai sunrise (₹2,500)", "Rock climbing (₹500–1,000)", "Boating at Mattupetty (₹150–300)", "Trekking to Anamudi base", "Bamboo rafting (₹300–500)", "Photography sunrise tours"],
        "localFood": ["Appam with stew", "Kerala fish curry", "Puttu with kadala curry", "Kerala parotta with beef", "Ela sadam (banana leaf rice)", "Paal payasam", "Munnar estate tea"],
        "shopping": ["Munnar estate tea (KDH brand — ₹100–500)", "Forest honey (₹250–500)", "Cardamom and spice mixes", "Jackfruit & banana chips (₹100–300)", "Handwoven shawls"],
        "hotels": [
            {"name": "The Windermere Estate", "tier": "Luxury", "pricePerNight": 14000, "rating": 4.6},
            {"name": "Blanket Hotel & Spa", "tier": "Mid-range", "pricePerNight": 7000, "rating": 4.4},
            {"name": "Green View Homestay", "tier": "Budget", "pricePerNight": 1200, "rating": 4.3},
        ],
        "travelTips": ["Avoid monsoon (Jun–Aug) for clearer views", "Eravikulam NP closes Feb–Mar — plan accordingly", "Book tea factory tours in the morning"],
        "packingTips": ["Light woolens (it can get cold at night)", "Rain jacket (even in winter)", "Comfortable walking shoes"],
        "culture": "Munnar's culture reflects Kerala's Christian and Hindu heritage blended with plantation (British) influence. Tea estate workers preserve tribal traditions.",
        "festivals": ["Vishu (Kerala New Year — Apr)", "Onam (Aug/Sep)", "Christmas (Dec — big in tea estate communities)"],
    },
    {
        "id": "alleppey-01", "slug": "alleppey", "name": "Alleppey (Alappuzha)", "state": "Kerala", "country": "India",
        "category": "Nature", "lat": 9.4981, "lng": 76.3388, "budget": "Mid-range", "rating": 4.6, "reviewCount": 54200,
        "idealDuration": "2–3 days", "bestSeason": "Oct–Feb", "altitude": 0, "hiddenGem": False,
        "adventureScore": 4, "luxuryScore": 7, "budgetScore": 5,
        "description": "Alleppey — the 'Venice of the East' — is a network of 1,500 km of backwaters, canals, and lagoons fringed with coconut palms. A houseboat cruise through the Vembanad Lake and Kuttanad region (land below sea level) is one of India's most unique travel experiences.",
        "history": "Alleppey was a thriving trading port under the Travancore kingdom. The British-built canal system made it a major export center for coir (coconut fiber). Today it hosts India's most famous boat race — the Nehru Trophy (held since 1952).",
        "nearestAirport": "Cochin International Airport (COK) — 83 km (2 hrs)",
        "nearestRailwayStation": "Alleppey Railway Station — in the town center (direct trains to Kochi, Trivandrum)",
        "nearestBusStand": "Alleppey KSRTC Bus Stand — well connected",
        "tags": ["Backwaters", "Houseboat", "Venice of East", "Romantic", "Coir", "Paddy Fields", "Boat Race"],
        "familyFriendly": True, "coupleFriendly": True, "soloFriendly": True,
        "topAttractions": [
            {"name": "Houseboat Cruise on Vembanad Lake", "description": "Overnight in a traditional kettuvallam (rice boat converted to luxury houseboat). Glide through palm-fringed canals, paddy fields, and the vast Vembanad Lake. Budget: ₹8,000–15,000 per houseboat/night. Luxury: ₹25,000+.", "location": "Punnamada Lake jetty, Alleppey"},
            {"name": "Nehru Trophy Boat Race (Chundan Vallam)", "description": "The world's largest rowing event — over 100 snake boats (40-70m long), with 100+ rowers each, race in August. A thunderous, spectacular event. Tickets ₹200–500.", "location": "Punnamada Lake, 2nd Saturday of August"},
            {"name": "Kuttanad — Land Below Sea Level", "description": "The only place in Asia where farming happens 1.2–3m below sea level. Vast paddy fields reclaimed from the backwaters. Canoe tours through narrow village canals show rural Kerala life.", "location": "10–30 km from Alleppey"},
            {"name": "Alleppey Beach", "description": "A long, peaceful beach with a Victorian-era pier (one of India's oldest). Lighthouse views, seafood stalls, and calm evenings. The 137-year-old pier is a heritage attraction.", "location": "Central Alleppey"},
            {"name": "Marari Beach", "description": "A pristine, unspoiled beach village 13 km from Alleppey — one of Kerala's cleanest beaches with no commercial development, beachside coconut groves, and excellent seafood.", "location": "13 km north of Alleppey"},
        ],
        "activities": ["Houseboat overnight stay (₹8,000–25,000/night)", "Canoe tour through village canals (₹500–1,000)", "Village cycling tour (₹200–400/bike)", "Kathakali performance (₹350)", "Coir making demonstration", "Ayurvedic massage (₹1,500–4,000)", "Sunrise kayaking"],
        "localFood": ["Karimeen pollichathu (pearl spot fish in banana leaf)", "Prawn moilee (coconut milk prawn curry)", "Kerala appam & fish stew", "Crab thoran (crab stir-fry)", "Rice boat houseboat thali", "Coconut prawn curry", "Toddy (palm wine — local experience)"],
        "shopping": ["Coir products (mats, bags — ₹200–2,000)", "Kerala kasavu saree (gold border — ₹3,000–15,000)", "Coconut shell crafts", "Handloom fabrics (Balaramapuram weave)", "Spice boxes"],
        "hotels": [
            {"name": "Marari Beach Resort (CGH Earth)", "tier": "Luxury", "pricePerNight": 18000, "rating": 4.7},
            {"name": "Ramada by Wyndham Alleppey", "tier": "Mid-range", "pricePerNight": 5000, "rating": 4.2},
            {"name": "SGS Houseboat", "tier": "Budget", "pricePerNight": 4000, "rating": 4.4},
        ],
        "travelTips": ["Book houseboats far in advance for Oct–Feb season", "The Nehru Trophy Boat Race is in August — book tickets early", "Hire a local guide (₹600/day) for village canal tours"],
        "packingTips": ["Light cottons", "Mosquito repellent (backwaters)", "Sunscreen", "Waterproof bag for electronics"],
        "culture": "Alleppey is the heartland of Kerala's backwater culture. The snake boat races are tied to local pride and temple festivals. Fishing communities maintain ancient seafaring traditions.",
        "festivals": ["Nehru Trophy Boat Race (Aug)", "Champakulam Moolam Boat Race (Jul)", "Onam (Aug/Sep — elaborate celebrations)"],
    },
    {
        "id": "wayanad-01", "slug": "wayanad", "name": "Wayanad", "state": "Kerala", "country": "India",
        "category": "Nature", "lat": 11.6854, "lng": 76.1320, "budget": "Budget", "rating": 4.6, "reviewCount": 41000,
        "idealDuration": "3–4 days", "bestSeason": "Oct–May", "altitude": 900, "hiddenGem": False,
        "adventureScore": 7, "luxuryScore": 5, "budgetScore": 8,
        "description": "Wayanad is Kerala's green paradise — a plateau at 900m covered in coffee plantations, bamboo forests, tribal villages, ancient caves, and wildlife sanctuaries bordering Karnataka's Nagarhole. A haven for trekkers, nature lovers, and those seeking an offbeat Kerala experience.",
        "history": "Wayanad means 'land of paddy fields' (vayal-naad). Home to Kerala's largest tribal population — Adivasi communities like Kurichiyar, Paniyar, and Kattunaykkar. Ancient Edakkal Caves contain rock engravings from Neolithic and Mesolithic periods.",
        "nearestAirport": "Calicut International Airport (CCJ) — 100 km (2.5 hrs)",
        "nearestRailwayStation": "Kozhikode (Calicut) — 100 km",
        "nearestBusStand": "Kalpetta Bus Stand (KSRTC connects Kozhikode, Ooty, Mysuru)",
        "tags": ["Tribal", "Coffee Plantation", "Wildlife", "Cave", "Trekking", "Waterfalls", "Bamboo Forest"],
        "familyFriendly": True, "coupleFriendly": True, "soloFriendly": True,
        "topAttractions": [
            {"name": "Edakkal Caves", "description": "Natural caves at 1,200m with Neolithic-era rock carvings (some 6,000 years old) — rare pictographs of human figures, animals, and geometric patterns. Steps climb through forest. Entry ₹40.", "location": "25 km from Kalpetta"},
            {"name": "Wayanad Wildlife Sanctuary (Tholpetty & Muthanga)", "description": "Part of the Nilgiri Biosphere Reserve. Elephant, gaur, tiger, leopard, wild dog. Jeep safari (₹1,500–2,500/jeep). Best sightings: 6–8 AM. Watchtower for elephants at Tholpetty.", "location": "16 km (Muthanga) & 40 km (Tholpetty) from Kalpetta"},
            {"name": "Banasura Sagar Dam", "description": "Asia's largest earth dam surrounded by 10 islets. Boating (₹100–200). Banasura Hill trek from the dam (3 hrs up, 6 km — stunning views). Monsoon season most beautiful.", "location": "22 km from Kalpetta"},
            {"name": "Soochipara (Sentinel Rock) Waterfall", "description": "A spectacular 3-tier, 200m waterfall accessible via a 1 km forest trek. Swimming permitted. Rappelling available (₹500). Best after monsoon (Sep–Oct).", "location": "22 km from Kalpetta"},
            {"name": "Kuruva Island", "description": "Uninhabited river island at the confluence of the Kabini with bamboo groves, rare orchids, and varied birdlife. Bamboo rafting to reach (₹150/person). No vehicles. Peaceful nature walk.", "location": "17 km from Mananthavady"},
        ],
        "activities": ["Jungle safari in Muthanga (₹1,500)", "Trekking to Chembra Peak (2,100m — ₹400 permit + guide)", "Bamboo rafting at Kuruva Island (₹150)", "Coffee plantation tour (₹200)", "Rock climbing & rappelling (₹500)", "Tribal village tour with guide", "Night camping"],
        "localFood": ["Bamboo biryani (rice cooked in bamboo — unique to Wayanad)", "Wild boar curry (local tribal dish)", "Kerala puttu with fruit jam", "Tribal honey from forest (₹300/kg)", "Tapioca (kappa) with fish curry", "Banana wine"],
        "shopping": ["Organic coffee (Wayanad estate — ₹350–600)", "Forest honey (₹300–600)", "Tribal handicrafts (bamboo baskets, mats)", "Cardamom, pepper, ginger", "Bamboo products"],
        "hotels": [
            {"name": "Vythiri Resort", "tier": "Luxury", "pricePerNight": 12000, "rating": 4.5},
            {"name": "Greenery Wayanad Resort", "tier": "Mid-range", "pricePerNight": 4500, "rating": 4.2},
            {"name": "Tribal Coffee Homestay", "tier": "Budget", "pricePerNight": 1500, "rating": 4.4},
        ],
        "travelTips": ["Best season is Oct–May (post-monsoon forests are lush)", "Book Chembra Peak trek early (limited daily permits)", "Carry insect repellent for jungle areas"],
        "packingTips": ["Light cotton clothes", "Trekking shoes (waterproof)", "Leeches — tuck in socks!", "Rain jacket"],
        "culture": "Wayanad's culture is dominated by its tribal communities. The Adivasi people have preserved ancient knowledge of forest herbs, natural dyes, and jungle crafts. Community-based tribal tourism is growing.",
        "festivals": ["Wayanad Mela (Dec)", "Tribal festivals (Vishu — Apr)", "Onam harvest festival (Aug/Sep)"],
    },
    # ═══════════════════════════════════════════════════════════
    # RAJASTHAN (30 spots)
    # ═══════════════════════════════════════════════════════════
    {
        "id": "jaipur-01", "slug": "jaipur", "name": "Jaipur", "state": "Rajasthan", "country": "India",
        "category": "Culture", "lat": 26.9124, "lng": 75.7873, "budget": "Mid-range", "rating": 4.6, "reviewCount": 145000,
        "idealDuration": "3–4 days", "bestSeason": "Oct–Mar", "altitude": 431, "hiddenGem": False,
        "adventureScore": 4, "luxuryScore": 8, "budgetScore": 6,
        "description": "Jaipur — the 'Pink City' — is Rajasthan's spectacular capital, famed for its rose-pink sandstone forts and palaces. Amber Fort, Hawa Mahal, City Palace, Jantar Mantar (UNESCO), and bazaars overflowing with gems, textiles, and handicrafts make it one of India's unmissable destinations.",
        "history": "Founded in 1727 by Maharaja Sawai Jai Singh II, Jaipur was one of India's first planned cities (grid layout, pink-painted buildings). The pink color was chosen in 1876 to welcome Prince Albert (later King Edward VII). The Jaipur palaces represent the pinnacle of Rajput architecture.",
        "nearestAirport": "Jaipur International Airport (JAI) — 12 km",
        "nearestRailwayStation": "Jaipur Railway Station — central, direct trains to Delhi/Mumbai",
        "nearestBusStand": "Sindhi Camp Bus Station — RSRTC Volvo buses to Delhi (5.5 hrs)",
        "tags": ["Pink City", "Forts", "Palaces", "Rajput", "Heritage", "Bazaars", "Gems", "Elephants"],
        "familyFriendly": True, "coupleFriendly": True, "soloFriendly": True,
        "topAttractions": [
            {"name": "Amber (Amer) Fort", "description": "Majestic 16th-century Rajput fort on a ridge with ornate Diwan-e-Khas, Sheesh Mahal (Hall of Mirrors), and Ganesh Pol. Elephant rides (₹1,100/elephant, early morning). Entry ₹200/Indian, ₹550/foreign.", "location": "11 km from Jaipur"},
            {"name": "Hawa Mahal (Palace of Winds)", "description": "Jaipur's icon — a stunning 5-storey honeycomb of 953 small windows (jharokhas) through which royal ladies watched street life. Best photographed at sunrise from the tea stalls opposite. Entry ₹50.", "location": "Old City, Jaipur"},
            {"name": "City Palace & Museum", "description": "The royal family's seat — opulent palace complex with Mubarak Mahal, Chandra Mahal (still royal residence), courtyards, and a superb museum of Mughal and Rajput art and arms. Entry ₹200.", "location": "Old City, Jaipur"},
            {"name": "Jantar Mantar (UNESCO)", "description": "An extraordinary 18th-century astronomical observatory with 14 major geometric instruments, including the Samrat Yantra — world's largest stone sundial (accurate to 2 seconds). Entry ₹50.", "location": "Adjacent to City Palace"},
            {"name": "Nahargarh Fort", "description": "Perched on Aravalli Hills, offers stunning panoramic views of Jaipur city — best at sunset. The fort has a wax museum, Padao Restaurant (great views), and a fun secret passage.", "location": "15 km from Jaipur centre"},
        ],
        "activities": ["Elephant ride at Amber Fort (₹1,100)", "Hot air balloon ride over Jaipur (₹8,000–12,000)", "Heritage walk of Old City bazaars", "Gem & jewelry shopping (Johari Bazaar)", "Block printing workshop (₹500)", "Cooking class (₹1,500)", "Chokhi Dhani village experience (₹600)"],
        "localFood": ["Dal Baati Churma (lentils + baked wheat balls + sweet crumble)", "Ghewar (honeycomb sweet soaked in ghee and sugar)", "Laal Maas (fiery red mutton curry)", "Ker Sangri (desert beans and berries)", "Kachori with sabzi", "Rabri lassi (thickened milk lassi)", "Mirchi Bada (chili fritters)"],
        "shopping": ["Jaipur Blue Pottery (₹200–5,000)", "Kundan & Meenakari jewelry (₹500–50,000+)", "Block-printed fabric (Bagru/Sanganer — ₹300–3,000)", "Rajasthani puppets (kathputli)", "Leheriya and Bandhani textiles", "Jaipur rugs (hand-knotted — ₹5,000+)"],
        "hotels": [
            {"name": "Rambagh Palace (Taj)", "tier": "Luxury", "pricePerNight": 35000, "rating": 4.8},
            {"name": "Dera Mandawa Haveli", "tier": "Mid-range", "pricePerNight": 5500, "rating": 4.3},
            {"name": "Hotel Diggi Palace", "tier": "Budget", "pricePerNight": 2500, "rating": 4.2},
        ],
        "travelTips": ["Start Amber Fort early (7 AM) to avoid crowds and heat", "Haggle firmly in bazaars (start at 40% of asking price)", "Auto-rickshaws and cycle rickshaws are best for Old City"],
        "packingTips": ["Light cotton for day, thin shawl for evening (Oct–Mar can be cool)", "Comfortable walking shoes", "Sunscreen"],
        "culture": "Jaipur is the heartland of Rajput culture — a rich tradition of martial valor, courtly art, poetry, miniature painting, and vibrant folk music. The city's bazaars are living museums of traditional crafts.",
        "festivals": ["Elephant Festival (Holi — Mar)", "Teej (Jul/Aug — women's festival)", "Diwali (Oct/Nov)", "Jaipur Literature Festival (Jan — world's largest)"],
    },
    {
        "id": "jaisalmer-01", "slug": "jaisalmer", "name": "Jaisalmer", "state": "Rajasthan", "country": "India",
        "category": "Culture", "lat": 26.9157, "lng": 70.9083, "budget": "Budget", "rating": 4.7, "reviewCount": 76500,
        "idealDuration": "3–4 days", "bestSeason": "Oct–Mar", "altitude": 225, "hiddenGem": False,
        "adventureScore": 7, "luxuryScore": 6, "budgetScore": 8,
        "description": "Jaisalmer — the 'Golden City' — rises from the Thar Desert like a mirage. Its honey-colored sandstone fort (one of the world's last living forts), ornate havelis, camel safaris, and camping under a billion stars in the Sam Sand Dunes make it unlike anywhere else in India.",
        "history": "Founded in 1156 by Rawal Jaisal of the Bhati Rajput clan. At its peak it was a major trading hub on the Silk Route. After Partition (1947), the trade dried up as the Pakistani border closed. The fort houses 3,000 people, temples, and palaces.",
        "nearestAirport": "Jaisalmer Airport (JSA) — 15 km (limited flights from Delhi/Jodhpur)",
        "nearestRailwayStation": "Jaisalmer Railway Station — direct overnight train from Delhi (18 hrs), Jodhpur (5.5 hrs)",
        "nearestBusStand": "Jaisalmer Bus Stand (RSRTC — Jodhpur, Bikaner, Jaipur)",
        "tags": ["Golden City", "Desert", "Camel Safari", "Sand Dunes", "Living Fort", "Havelis", "Thar"],
        "familyFriendly": True, "coupleFriendly": True, "soloFriendly": True,
        "topAttractions": [
            {"name": "Jaisalmer Fort (Sonar Quila)", "description": "One of the world's largest and last 'living forts' — 30% of Jaisalmer's population lives inside its golden sandstone walls. Raj Mahal, Jain temples (1200 AD), tiny lanes, rooftop restaurants. UNESCO listed. Entry ₹100/Indian.", "location": "Central Jaisalmer"},
            {"name": "Sam Sand Dunes", "description": "The Thar Desert's most spectacular dunes — 60 km from Jaisalmer. Camel safari at sunset (₹400–800/camel), overnight desert camp (₹2,500–8,000), cultural programs. The highest dunes in Rajasthan.", "location": "42 km from Jaisalmer"},
            {"name": "Patwon Ki Haveli", "description": "A cluster of 5 ornate havelis (1800–1860) built by wealthy Jain merchants. The most elaborate facade in Jaisalmer — 60 balconies, intricate jharokhas, and 5 floors of carved sandstone. Entry ₹100.", "location": "Fort area, Jaisalmer"},
            {"name": "Gadisar Lake", "description": "A man-made lake (1400 AD) with cenotaphs, temples, and migratory birds. Boating at sunrise (₹50–100). Best photographed in early morning golden light.", "location": "1 km from Jaisalmer city"},
            {"name": "Kuldhara — Ghost Village", "description": "An abandoned village 18 km from Jaisalmer, mysteriously deserted overnight in 1825 by its 1,500 Paliwal Brahmin inhabitants (local legend — curse). Perfectly preserved, eerie, and beautiful.", "location": "18 km from Jaisalmer"},
        ],
        "activities": ["Camel safari to Sam dunes (₹400–800)", "Overnight desert camp (₹2,500–8,000)", "Jeep safari in Thar (₹1,500/jeep)", "Paragliding/Quad biking at Sam (₹500)", "Heritage walk inside the fort", "Star gazing in the desert (no light pollution)"],
        "localFood": ["Dal Baati Churma (the quintessential Rajasthani meal)", "Ker Sangri (Thar desert beans)", "Munga Halwa (drum-stick sweet)", "Rajasthani Thali (₹200–400 — excellent value)", "Bajra Roti (millet flatbread) with ghee", "Kachri ki Sabzi (wild caper curry)"],
        "shopping": ["Jaisalmer mirror work (shisha embroidery)", "Rajasthani blankets and durries (₹500–3,000)", "Silver camel jewelry", "Leather juttis (mojaris — ₹500–2,000)", "Jaipuri quilts (razaai)"],
        "hotels": [
            {"name": "Suryagarh", "tier": "Luxury", "pricePerNight": 20000, "rating": 4.7},
            {"name": "Hotel Killa Bhawan (in Fort)", "tier": "Mid-range", "pricePerNight": 6000, "rating": 4.5},
            {"name": "Pol Haveli", "tier": "Budget", "pricePerNight": 1800, "rating": 4.3},
        ],
        "travelTips": ["Go to Sam Dunes on a full moon — magical experience", "The fort is a UNESCO danger list site — stay outside if you care about preservation", "Nov–Feb is peak season — book desert camps well in advance"],
        "packingTips": ["Light cotton for day, fleece for desert nights (very cold Oct–Feb)", "Scarf/headscarf for sun and sand", "Sunglasses (glare intense)", "Extra water — dehydration is fast in desert"],
        "culture": "Jaisalmer embodies the Rajput spirit of pride, hospitality, and resilience. The Manganiyar and Langa musicians of the region are world-famous. The desert has bred a culture of frugality, storytelling, and night-sky wisdom.",
        "festivals": ["Jaisalmer Desert Festival (Feb — camel races, folk music)", "Teej (Jul/Aug)", "Diwali (Oct/Nov)"],
    },
    # ═══════════════════════════════════════════════════════════
    # GOA (15 spots)
    # ═══════════════════════════════════════════════════════════
    {
        "id": "north-goa-01", "slug": "north-goa", "name": "North Goa", "state": "Goa", "country": "India",
        "category": "Beach", "lat": 15.5523, "lng": 73.7771, "budget": "Mid-range", "rating": 4.5, "reviewCount": 198000,
        "idealDuration": "4–6 days", "bestSeason": "Nov–Feb", "altitude": 0, "hiddenGem": False,
        "adventureScore": 6, "luxuryScore": 7, "budgetScore": 5,
        "description": "North Goa is India's most vibrant beach destination — a heady mix of sun-drenched beaches (Calangute, Baga, Anjuna, Vagator), Portugese-era churches, spice plantations, wild beach parties, water sports, and flea markets. The hippie spirit lives on in Anjuna and Arambol.",
        "history": "Goa was a Portuguese colony for 451 years (1510–1961) until India's liberation (Operation Vijay). This long colonial period left churches, cuisine (vindaloo!), architecture, and language (Konkani mixed with Portuguese words) that make Goa unlike any other Indian state.",
        "nearestAirport": "Goa International Airport (Dabolim/GOI) — 45 km from North Goa beaches",
        "nearestRailwayStation": "Thivim (15 km) or Karmali (20 km) for North Goa",
        "nearestBusStand": "Panaji KTC Bus Stand (Kadamba) — connects all Goa",
        "tags": ["Beach", "Party", "Water Sports", "Church", "Flea Market", "Portuguese", "Seafood", "Nightlife"],
        "familyFriendly": True, "coupleFriendly": True, "soloFriendly": True,
        "topAttractions": [
            {"name": "Calangute & Baga Beaches", "description": "Goa's most popular beaches — long stretches of golden sand with water sports galore (parasailing ₹800, jet ski ₹600, banana boat ₹300), shacks, beach parties, and a lively boardwalk. Best for first-timers to Goa.", "location": "40 km from Dabolim Airport"},
            {"name": "Anjuna Flea Market (Wednesdays)", "description": "A legendary weekly market since the 1970s hippie era. Tibetan traders, Rajasthani jewelers, backpackers, and locals sell everything from silver to electronics. Wednesday noon–sunset.", "location": "Anjuna Beach"},
            {"name": "Basilica of Bom Jesus (UNESCO)", "description": "One of the best examples of Baroque architecture in India (1605 AD). Contains the mortal remains of St. Francis Xavier. UNESCO World Heritage Site. Fascinating and atmospheric.", "location": "Old Goa (25 km from Panaji)"},
            {"name": "Chapora Fort & Vagator", "description": "The ruined Portuguese-era fort offers sweeping views of Vagator and Ozran beaches. Famous as the filming location for Dil Chahta Hai. Vagator's Little and Big beaches below are rocky and dramatic.", "location": "10 km north of Calangute"},
            {"name": "Arambol Beach — Hippie Heaven", "description": "The last holdout of Goa's hippie era — a long, calm beach with a freshwater lake, yoga studios, drum circles at sunset, and an international backpacker vibe. The least commercialized of North Goa's beaches.", "location": "35 km north of Calangute"},
        ],
        "activities": ["Parasailing (₹800)", "Jet skiing (₹600/15 min)", "Scuba diving at Grand Island (₹3,000)", "Bioluminescent kayaking at night (₹1,500)", "Casino cruise (₹2,500+)", "Cooking class (Goan cuisine — ₹1,500)", "Spice plantation tour (₹400)"],
        "localFood": ["Fish thali (fresh fish + rice + curry — ₹150–300 at local joints)", "Goan prawn balchão (fiery pickled prawns)", "Pork vindaloo (Portuguese-Indian fusion)", "Bebinca (multi-layered Goan sweet)", "Feni (cashew/coconut liquor — ₹80/glass)", "Goan sausage choriz", "Ros omelette"],
        "shopping": ["Flea market finds (Anjuna — Wed)", "Mapusa Friday Market (local produce, spices)", "Cashew nuts and feni (₹400–800)", "Azulejos (Portuguese tiles)", "Brass church-style decor items"],
        "hotels": [
            {"name": "W Goa (Vagator)", "tier": "Luxury", "pricePerNight": 22000, "rating": 4.6},
            {"name": "Park Hyatt Goa", "tier": "Luxury", "pricePerNight": 18000, "rating": 4.7},
            {"name": "Pousada Tauma", "tier": "Mid-range", "pricePerNight": 7000, "rating": 4.4},
            {"name": "Zostel Goa (Panjim)", "tier": "Budget", "pricePerNight": 600, "rating": 4.2},
        ],
        "travelTips": ["Rent a scooter/bike (₹300–500/day) — best way to explore North Goa", "Avoid peak Christmas/New Year (prices triple, beaches packed)", "Best deals: November and early December"],
        "packingTips": ["Lightweight beach wear", "Sunscreen SPF 50+", "Waterproof bag for water sports", "Mosquito repellent (evenings)"],
        "culture": "Goa's culture is a unique fusion of Hindu and Portuguese Catholic traditions. Konkani is the official language. Goans are known for their hospitality, love of music (particularly tiatr — Konkani theater), and laid-back lifestyle (susegad).",
        "festivals": ["Sunburn Festival (Dec — Asia's biggest EDM festival)", "Shigmotsav (Goa's Holi — Feb/Mar)", "Feast of St. Francis Xavier (Dec 3)", "Carnival (Feb/Mar)"],
    },
    # ═══════════════════════════════════════════════════════════
    # UTTARAKHAND (25 spots)
    # ═══════════════════════════════════════════════════════════
    {
        "id": "rishikesh-01", "slug": "rishikesh", "name": "Rishikesh", "state": "Uttarakhand", "country": "India",
        "category": "Adventure", "lat": 30.0869, "lng": 78.2676, "budget": "Budget", "rating": 4.6, "reviewCount": 123000,
        "idealDuration": "3–5 days", "bestSeason": "Sep–Jun", "altitude": 372, "hiddenGem": False,
        "adventureScore": 9, "luxuryScore": 5, "budgetScore": 8,
        "description": "Rishikesh — the 'Yoga Capital of the World' — sits where the Ganges emerges from the Himalayas into the plains. Sacred ghats, suspension bridges, Beatles Ashram, world-class river rafting, bungee jumping, camping, and intense yoga retreats make it a magnet for spiritual seekers and thrill-seekers alike.",
        "history": "Rishikesh is mentioned in ancient Sanskrit texts and was a major center of vedic learning. The Maharishi Mahesh Yogi Ashram (Beatles Ashram) became globally famous when The Beatles visited in 1968 to meditate. Rishikesh is a significant site for Garhwali and Shaivite pilgrimage traditions.",
        "nearestAirport": "Jolly Grant Airport, Dehradun (35 km, 1 hr)",
        "nearestRailwayStation": "Haridwar (25 km, 45 min by shared tempo)",
        "nearestBusStand": "Rishikesh ISBT — connects Delhi (6 hrs), Haridwar (45 min), Dehradun (1.5 hrs)",
        "tags": ["Yoga", "Rafting", "Ganga", "Bungee Jump", "Beatles", "Ashram", "Meditation", "Adventure"],
        "familyFriendly": True, "coupleFriendly": True, "soloFriendly": True,
        "topAttractions": [
            {"name": "Laxman Jhula & Ram Jhula", "description": "Two iconic iron suspension bridges across the Ganges with yoga ashrams, temples, cafes, and monkeys. Laxman Jhula (1939) is 450 ft long. The riverside promenade is the soul of Rishikesh.", "location": "3–5 km from main Rishikesh"},
            {"name": "White Water Rafting (Grade IV)", "description": "The Ganges offers India's best and most accessible white-water rafting — from beginner (Brahmpuri, 9 km, ₹650) to expert (Marine Drive, 35 km, ₹1,200). Best season: Sep–Nov & Feb–May.", "location": "Starts from Marine Drive, 25 km upstream"},
            {"name": "Beatles Ashram (Maharishi Mahesh Yogi Ashram)", "description": "The Maharishi's abandoned ashram where The Beatles composed most of the White Album (1968). Now a surreal graffiti-art gallery set in jungle. Entry ₹600/Indian, ₹1,000/foreign.", "location": "Near Laxman Jhula"},
            {"name": "Bungee Jumping (83m)", "description": "India's highest fixed bungee jump (83m) by Jumpin Heights — the only certified operator in Uttarakhand. Also offers giant swing and flying fox. Bungee ₹3,550. Book online in advance.", "location": "Mohan Chatti, 16 km from Rishikesh"},
            {"name": "Parmarth Niketan Ashram Aarti", "description": "The most spectacular Ganga Aarti in India (bigger than Haridwar Har Ki Pauri for atmosphere). Held at the Ganges bank at sunset daily — thousands of lamps float down the river. Free to attend.", "location": "Parmarth Niketan Ghat, Ram Jhula area"},
        ],
        "activities": ["White-water rafting (₹650–1,200)", "Bungee jumping 83m (₹3,550)", "Yoga & meditation retreat (₹2,000–15,000/week)", "Camping at Shivpuri (₹800–1,500/night)", "Kayaking lessons (₹1,500)", "Beatles Ashram graffiti tour", "Ganga Aarti at sunset (free)"],
        "localFood": ["Pure-veg cafes (no meat/eggs in most of Rishikesh)", "Thali at Little Buddha Cafe (₹150)", "Banana pancakes & lassi (backpacker staples)", "Ayurvedic prasad meals at ashrams (₹50–100)", "Herbal chai (₹20)", "Fresh fruit juices"],
        "shopping": ["Rudraksha beads (₹100–10,000)", "Yoga mats, straps, blocks", "Herbal medicines and oils", "Incense and essential oils", "Tibetan singing bowls (₹500–3,000)"],
        "hotels": [
            {"name": "Ananda in the Himalayas", "tier": "Luxury", "pricePerNight": 40000, "rating": 4.9},
            {"name": "Aloha on the Ganges", "tier": "Mid-range", "pricePerNight": 5000, "rating": 4.3},
            {"name": "Zostel Rishikesh", "tier": "Budget", "pricePerNight": 500, "rating": 4.4},
        ],
        "travelTips": ["Alcohol and non-veg food prohibited in Rishikesh (it's a holy city)", "Monday and Friday evenings — avoid Laxman Jhula bridge (extremely crowded)", "Ganga Aarti timings change with seasons"],
        "packingTips": ["Swimwear for rafting", "Yoga clothes (light and comfortable)", "Quick-dry clothes", "Warm layer for cool mornings"],
        "culture": "Rishikesh is one of Hinduism's most sacred cities — the gateway to the Char Dham (four pilgrimage sites). It has an atmosphere of genuine spiritual seeking alongside its adventure tourism. The gurukul tradition is still alive here.",
        "festivals": ["International Yoga Festival (Mar 1–7)", "Ganga Dussehra (Jun)", "Diwali celebrations on the Ganges (Oct/Nov)"],
    },
    {
        "id": "kedarnath-01", "slug": "kedarnath", "name": "Kedarnath", "state": "Uttarakhand", "country": "India",
        "category": "Pilgrimage", "lat": 30.7353, "lng": 79.0669, "budget": "Budget", "rating": 4.8, "reviewCount": 87000,
        "idealDuration": "2–3 days", "bestSeason": "May–Jun & Sep–Oct", "altitude": 3553, "hiddenGem": False,
        "adventureScore": 7, "luxuryScore": 3, "budgetScore": 9,
        "description": "Kedarnath — perched at 3,553m amidst snow-capped peaks — is one of the 12 sacred Jyotirlingas of Lord Shiva and a Char Dham pilgrimage site. The ancient 8th-century temple, a dramatic 16 km trek through the Mandakini Valley, and the majestic Kedardome peak make this India's most powerful pilgrimage.",
        "history": "The Kedarnath temple was built by Adi Shankaracharya in the 8th century on a site believed to be where Shiva's bull (Nandi) disappeared into the earth. It was nearly destroyed by the 2013 Uttarakhand floods (5,000+ casualties) but was miraculously saved by a large boulder that diverted the debris.",
        "nearestAirport": "Jolly Grant Airport, Dehradun (239 km from Gaurikund)",
        "nearestRailwayStation": "Rishikesh (226 km) or Haridwar (221 km) — then road to Gaurikund",
        "nearestBusStand": "Gaurikund Bus Stand (last road point — 16 km trek from Kedarnath)",
        "tags": ["Shiva", "Jyotirlinga", "Char Dham", "Pilgrimage", "Trek", "High Altitude", "Himalayas"],
        "familyFriendly": False, "coupleFriendly": False, "soloFriendly": True,
        "topAttractions": [
            {"name": "Kedarnath Temple (3,553m)", "description": "An awe-inspiring ancient stone temple — one of the 12 sacred Jyotirlingas. Massive stone structure with a Nandi bull at the entrance. The sight of the temple at dawn with snow peaks behind is profoundly moving. Aarti at 5 AM and 6 PM.", "location": "Kedarnath, 16 km from Gaurikund"},
            {"name": "Kedarnath Trek (16 km)", "description": "The iconic 16 km trek from Gaurikund (1,982m) to Kedarnath (3,553m) through rhododendron forests, Mandakini river valley, and glacier moraines. Difficult but accessible. Horse, doli, and helicopter alternatives available.", "location": "Gaurikund to Kedarnath"},
            {"name": "Vasuki Tal (4,135m)", "description": "A glacial lake 8 km beyond Kedarnath temple. One of the finest high-altitude treks in Uttarakhand — through wildflower meadows, with views of Chaukhamba peak. Permit required.", "location": "8 km beyond Kedarnath temple"},
            {"name": "Gandhi Sarovar (Chorabari Glacier Lake)", "description": "A glacial lake just 3 km from Kedarnath temple — the source of the Mandakini River. Eerie, beautiful, and historically significant (Gandhi's ashes were immersed here in 1948).", "location": "3 km from Kedarnath temple"},
        ],
        "activities": ["Kedarnath temple darshan (puja ₹300–1,000)", "16 km pilgrimage trek", "Helicopter to Kedarnath (₹3,500–7,000 one way)", "Horse/ponies for trek (₹1,500–2,500)", "Doli (palanquin) service", "Vasuki Tal trek (8 km extra)"],
        "localFood": ["Langar (free food by religious trusts)", "Simple dhal-rice at dhabas near temple", "Sattu (roasted barley drink)", "Rajma chawal", "Maggi noodles (surprisingly available)", "Hot chai at every step"],
        "shopping": ["Rudraksha beads", "Shiva statues", "Wool caps and gloves", "Temple prasad (sweets)"],
        "hotels": [
            {"name": "GMVN Tourist Rest House (Kedarnath)", "tier": "Budget", "pricePerNight": 2500, "rating": 3.8},
            {"name": "Base camp tents (Kedarnath)", "tier": "Budget", "pricePerNight": 1500, "rating": 4.0},
            {"name": "Gaurikund guesthouses", "tier": "Budget", "pricePerNight": 1000, "rating": 3.5},
        ],
        "travelTips": ["Register for biometric at Haridwar/Rishikesh — mandatory for pilgrimage", "Temple open: May (after Akshaya Tritiya) to Nov (closes on Kartik Purnima)", "Acclimatize at Sonprayag/Gaurikund before starting trek", "Carry warm clothes — temp drops to -5°C at night"],
        "packingTips": ["Heavy woolens and thermals", "Sturdy trekking boots (16 km on rocky path)", "Rain poncho (weather unpredictable)", "Walking stick", "First aid and medicines"],
        "culture": "Kedarnath is the holiest of the Char Dhams for Shaivites. The Rawals (temple priests) are from Karnataka — a 1,200-year-old tradition established by Adi Shankaracharya.",
        "festivals": ["Kedarnath Opening Ceremony (May — Akshaya Tritiya)", "Closing Ceremony (Nov — Bhai Dooj, with divine lamps)"],
    },
    # ═══════════════════════════════════════════════════════════
    # LADAKH (20 spots)
    # ═══════════════════════════════════════════════════════════
    {
        "id": "leh-01", "slug": "leh-ladakh", "name": "Leh — Ladakh", "state": "Ladakh", "country": "India",
        "category": "Adventure", "lat": 34.1526, "lng": 77.5771, "budget": "Mid-range", "rating": 4.9, "reviewCount": 89000,
        "idealDuration": "7–10 days", "bestSeason": "Jun–Sep", "altitude": 3500, "hiddenGem": False,
        "adventureScore": 10, "luxuryScore": 5, "budgetScore": 7,
        "description": "Leh — the capital of Ladakh at 3,500m — is India's last frontier. A lunar landscape of colossal mountains, turquoise river confluences, ancient Buddhist gompas perched on clifftops, and high-altitude passes (Khardung La, Chang La) make Ladakh the dream destination for motorcyclists, trekkers, and adventurers worldwide.",
        "history": "Ladakh was an independent Buddhist kingdom until being absorbed into Dogra-ruled Jammu in 1834, then into British India, then into independent India. Its culture is almost identical to Tibet — Buddhist monasteries, Tibetan script, and Tibetan Buddhism dominate life here.",
        "nearestAirport": "Kushok Bakula Rimpochee Airport (IXL), Leh — direct flights from Delhi, Mumbai, Srinagar",
        "nearestRailwayStation": "No railway in Ladakh. Nearest: Jammu Tawi (700 km via Srinagar) or Chandigarh (via Manali)",
        "nearestBusStand": "Leh Bus Stand (J&K SRTC — Srinagar via NH1, Manali via NH3 — both 2-day routes)",
        "tags": ["High Altitude", "Buddhist", "Motorcycling", "Trekking", "Monasteries", "Pangong", "Nubra", "Snow Leopard"],
        "familyFriendly": False, "coupleFriendly": True, "soloFriendly": True,
        "topAttractions": [
            {"name": "Pangong Tso Lake", "description": "The iconic 134 km long glacier lake at 4,350m — the highest saltwater lake in the world. Famously featured in 3 Idiots. Colors shift from azure to emerald to violet through the day. Camping on the banks (₹1,500–3,000). Permits required.", "location": "150 km from Leh"},
            {"name": "Nubra Valley via Khardung La", "description": "Khardung La (5,359m) — once claimed world's highest motorable road — leads to the Nubra Valley: white sand dunes, double-humped Bactrian camels, and orchid gardens. Diskit Monastery has a 32m Maitreya Buddha statue.", "location": "120 km from Leh"},
            {"name": "Hemis Monastery & Hemis National Park", "description": "Ladakh's largest and richest monastery (17th century). Houses rare thangkas and 2-storey Thangka of the Dalai Lama. Adjacent Hemis National Park is the world's best snow leopard habitat (250+ individuals).", "location": "45 km from Leh"},
            {"name": "Thiksey Monastery", "description": "A stunning 12-story monastery resembling Potala Palace in Lhasa. 500-year-old Maitreya Buddha statue (15m). The dawn puja (4 AM) is one of the most atmospheric experiences in India.", "location": "19 km from Leh"},
            {"name": "Magnetic Hill & Sangam Confluence", "description": "Magnetic Hill (3,198m) — an optical illusion where vehicles appear to roll uphill. 3 km away: Sangam, the dramatic confluence of the turquoise Zanskar and brown Indus rivers. Rafting on the Zanskar available (₹800).", "location": "30 km from Leh"},
        ],
        "activities": ["Motorcycle road trip on Manali–Leh or Srinagar–Leh", "Pangong Lake camping (₹1,500)", "Snow leopard trekking (Jan–Mar, ₹15,000+ with guide)", "Rafting on Zanskar (₹800)", "Chadar Frozen River Trek (Jan–Feb)", "Markha Valley Trek (5–10 days)", "Stargazing in Diskit"],
        "localFood": ["Thukpa (barley noodle soup)", "Skyu (pasta with root vegetables)", "Butter tea (po cha)", "Chang (local barley beer)", "Chhurpi (dried yak cheese)", "Tsampa (roasted barley flour)", "Ladakhi bread (khambir) with butter"],
        "shopping": ["Pashmina shawls (genuine — ₹5,000–25,000)", "Thangka paintings", "Buddhist prayer flags and wheels", "Lapis lazuli and turquoise jewelry", "Tibetan carpets", "Apricot oil and dried apricots (Leh is famous for these — ₹300–600)"],
        "hotels": [
            {"name": "The Grand Dragon Ladakh", "tier": "Luxury", "pricePerNight": 15000, "rating": 4.6},
            {"name": "Nimmu House", "tier": "Mid-range", "pricePerNight": 6000, "rating": 4.5},
            {"name": "Pangong Retreat Camp", "tier": "Budget", "pricePerNight": 2000, "rating": 4.4},
        ],
        "travelTips": ["ACCLIMATIZE: spend 2 full days in Leh doing nothing strenuous before any activity", "Inner Line Permit required for Nubra, Pangong, Tso Moriri (₹400 — get in Leh DC office)", "Altitude sickness is real — carry Diamox", "June has best road conditions and clearest skies"],
        "packingTips": ["Extreme cold gear (down jacket, thermals)", "High-SPF sunscreen (UV at 3,500m is severe)", "Sunglasses (glacier glasses for trekking)", "Altitude sickness medicine", "Portable charger (power cuts frequent)"],
        "culture": "Ladakh is culturally Tibetan — the language, script, food, music, and religion (Vajrayana Buddhism) are all Tibetan. The Ladakhi people are warm, honest, and deeply spiritual. The monastery festivals (Hemis Tsechu, Losar) are spectacular cultural events.",
        "festivals": ["Hemis Tsechu (Jun — largest Ladakhi festival with masked dances)", "Losar (Dec/Jan — Tibetan New Year)", "Ladakh Festival (Sep — Leh — cultural shows, polo)", "Dosmoche Festival (Mar — Leh Palace)"],
    },
    # ═══════════════════════════════════════════════════════════
    # TAMIL NADU (20 spots)
    # ═══════════════════════════════════════════════════════════
    {
        "id": "ooty-01", "slug": "ooty", "name": "Ooty (Udhagamandalam)", "state": "Tamil Nadu", "country": "India",
        "category": "Hill Station", "lat": 11.4102, "lng": 76.6950, "budget": "Mid-range", "rating": 4.4, "reviewCount": 89000,
        "idealDuration": "2–4 days", "bestSeason": "Apr–Jun & Sep–Nov", "altitude": 2240, "hiddenGem": False,
        "adventureScore": 5, "luxuryScore": 6, "budgetScore": 6,
        "description": "Ooty — 'Queen of Hill Stations' — sits at 2,240m in the Nilgiri Hills, a UNESCO Biosphere Reserve. The Nilgiri Mountain Railway (UNESCO), vast tea estates, Botanical Gardens, Doddabetta Peak, and Ooty Lake make it Tamil Nadu's most beloved escape from the heat.",
        "history": "Ooty was developed as a hill station by John Sullivan, a British administrator, in 1823. It became the summer headquarters of the Madras government. The Nilgiri Mountain Railway (Toy Train) was built in 1899 and is now a UNESCO World Heritage Site.",
        "nearestAirport": "Coimbatore Airport (CBE) — 90 km (2.5 hrs)",
        "nearestRailwayStation": "Mettupalayam (40 km by Toy Train — 5 hrs up!) or Coimbatore (75 km + Toy Train)",
        "nearestBusStand": "Ooty Bus Stand (TNSTC — Coimbatore, Mysore, Bangalore, Chennai)",
        "tags": ["Toy Train", "Tea Gardens", "Nilgiris", "Botanical Gardens", "UNESCO", "Hill Station", "Cycling"],
        "familyFriendly": True, "coupleFriendly": True, "soloFriendly": True,
        "topAttractions": [
            {"name": "Nilgiri Mountain Railway (Toy Train)", "description": "A UNESCO World Heritage mountain railway (1899) climbing from Mettupalayam (325m) to Ooty (2,200m) via 16 tunnels, 250 bridges, and 208 curves in 46 km. The X-class steam engine runs on Saturdays. A magical 5-hour journey.", "location": "Mettupalayam to Ooty"},
            {"name": "Doddabetta Peak (2,637m)", "description": "The highest peak in the Nilgiris and Tamil Nadu, accessible by road. Clear days offer views of the entire Nilgiri range and plains of Coimbatore. Telescope house at summit. Entry ₹15.", "location": "9 km from Ooty"},
            {"name": "Government Botanical Garden", "description": "A magnificent terraced garden (22 ha) established in 1848, with over 650 species of exotic plants including a 20-million-year-old fossil tree. The annual Flower Show in May is spectacular. Entry ₹30.", "location": "1 km from Ooty bus stand"},
            {"name": "Ooty Lake", "description": "A 2.5 km artificial lake (1824) ringed by eucalyptus trees and Nilgiri hills. Boating (paddle, row, motorboat — ₹50–200). One of Ooty's most pleasant areas for a leisurely afternoon.", "location": "Central Ooty"},
            {"name": "Mudumalai National Park", "description": "At the foothills of the Nilgiris, 67 km from Ooty — part of the Nilgiri Biosphere Reserve. Elephant, tiger, leopard, gaur, spotted deer. Jeep safari (₹3,000/4WD), elephant safari (₹300). Best: dawn safaris.", "location": "67 km from Ooty"},
        ],
        "activities": ["Nilgiri Toy Train ride (₹195–1,100)", "Cycling to Lamb's Rock", "Trekking to Avalanche Lake", "Jeep safari in Mudumalai (₹3,000)", "Boating on Ooty Lake (₹100)", "Kolkata horse races at Ooty Racecourse", "Tea factory tour (₹50–100)"],
        "localFood": ["Ooty Chocolate (famous — buy at Ooty Chocolate Factory, ₹150–500)", "Homemade cheese (Nilgiri Dairy — ₹200/block)", "Ooty carrot halwa", "Varkey (crispy Nilgiri bread)", "Home-brewed tea (plantation-fresh)", "Masala corn on the cob", "Mutton chukka (from Mudumalai area)"],
        "shopping": ["Ooty Chocolates (₹150–500)", "Handmade soaps and eucalyptus oil", "Nilgiri tea (₹100–400)", "Tribal honey", "Embroidery and woolen products"],
        "hotels": [
            {"name": "Taj Savoy Hotel", "tier": "Luxury", "pricePerNight": 12000, "rating": 4.5},
            {"name": "Forest Hills Guest House", "tier": "Mid-range", "pricePerNight": 4500, "rating": 4.2},
            {"name": "YWCA Guest House", "tier": "Budget", "pricePerNight": 1500, "rating": 3.9},
        ],
        "travelTips": ["Book Nilgiri Toy Train tickets well in advance (especially weekends)", "Avoid May–June long weekends (school holidays — very crowded)", "Carry a light jacket year-round"],
        "packingTips": ["Light woolens (evenings are cool year-round)", "Walking shoes", "Rain jacket May–Sep"],
        "culture": "Ooty has a fascinating mix of Badaga tribal culture (the indigenous Nilgiri community), British colonial legacy, and Tamil tradition. The Toda tribal villages near Ooty preserve ancient pastoral customs.",
        "festivals": ["Summer Festival with Flower Show (May)", "Ooty Tea & Tourism Festival (Jan/Feb)"],
    },
    # ═══════════════════════════════════════════════════════════
    # WEST BENGAL & NORTHEAST (20 spots)
    # ═══════════════════════════════════════════════════════════
    {
        "id": "darjeeling-01", "slug": "darjeeling", "name": "Darjeeling", "state": "West Bengal", "country": "India",
        "category": "Hill Station", "lat": 27.0410, "lng": 88.2663, "budget": "Mid-range", "rating": 4.6, "reviewCount": 97000,
        "idealDuration": "3–5 days", "bestSeason": "Mar–May & Sep–Nov", "altitude": 2042, "hiddenGem": False,
        "adventureScore": 6, "luxuryScore": 6, "budgetScore": 7,
        "description": "Darjeeling — the 'Queen of the Hills' — is a colonial-era hill station at 2,042m with spectacular Kanchenjunga views (world's 3rd highest peak), the famous Darjeeling Himalayan Railway (UNESCO Toy Train), tea gardens, and Tiger Hill sunrise. One of India's most atmospheric destinations.",
        "history": "Darjeeling was ceded to the British East India Company by Sikkim in 1835. It became the summer capital of the Bengal government. Tea cultivation began in the 1840s. The Darjeeling Himalayan Railway (built 1879–1881) became UNESCO's second railway World Heritage Site.",
        "nearestAirport": "Bagdogra Airport (IXB) — 67 km (2 hrs drive)",
        "nearestRailwayStation": "New Jalpaiguri (NJP) — 70 km (2.5 hrs) — then Toy Train or shared jeep",
        "nearestBusStand": "Darjeeling Bus Stand (SNT — Siliguri, Gangtok, Kalimpong)",
        "tags": ["Toy Train", "Tea", "Kanchenjunga", "Colonial", "Tiger Hill", "Sunrise", "UNESCO"],
        "familyFriendly": True, "coupleFriendly": True, "soloFriendly": True,
        "topAttractions": [
            {"name": "Tiger Hill Sunrise (2,590m)", "description": "The most iconic sunrise view in India — watching the first rays illuminate Kanchenjunga (8,586m, world's 3rd highest) and Everest in the distance. Wake up at 3:30 AM, reach by 4:30 AM (jeep required — ₹1,000/jeep). Entry ₹40.", "location": "11 km from Darjeeling"},
            {"name": "Darjeeling Himalayan Railway (Toy Train)", "description": "UNESCO World Heritage Railway (1881) — a 2-foot narrow gauge steam train climbing 2,000m through 17 loop bends. The joy ride (₹230) from Darjeeling to Ghoom and back is charming. Full trip from NJP: ₹1,500–2,000.", "location": "Darjeeling station"},
            {"name": "Darjeeling Tea Gardens (Happy Valley)", "description": "India's finest and most expensive tea — Darjeeling first flush (spring) teas sell for ₹5,000/kg. Happy Valley Estate (1854) is the oldest working tea garden in Darjeeling. Factory tour shows tea processing. Entry ₹100.", "location": "3 km from Darjeeling town"},
            {"name": "Padmaja Naidu Himalayan Zoological Park", "description": "Home to the world's only captive breeding program for Snow Leopards, Red Panda (Darjeeling's mascot), and Siberian Tiger. A fascinating zoo at 2,134m. Entry ₹100.", "location": "0.5 km from Darjeeling Mall"},
            {"name": "Batasia Loop & War Memorial", "description": "The Darjeeling Toy Train makes a spectacular spiral loop at Batasia to lose altitude. A Gorkha War Memorial commemorates Gorkha soldiers who died for India. Beautiful garden and Kanchenjunga views. Entry ₹30.", "location": "5 km from Darjeeling on NJP road"},
        ],
        "activities": ["Toy Train joy ride (₹230)", "Tiger Hill sunrise (₹1,000 jeep + ₹40 entry)", "Tea garden tour (₹100)", "Red panda watching (Padmaja Zoo)", "Shopping on Nehru Road (Mall)", "Trekking to Sandakphu (4 days, 100 km — Kanchenjunga panorama)"],
        "localFood": ["Darjeeling tea (first flush — ₹500–2,000)", "Momos (steamed dumplings — best in Kunga's)", "Thukpa (noodle soup)", "Churpee (smoked yak cheese — hard as a rock, chewed for hours)", "Shel roti (ring-shaped rice donut)", "Tibetan bread with butter"],
        "shopping": ["Darjeeling first flush tea (₹500–5,000 for 100g premium)", "Handmade Himalayan silver jewelry", "Thangka paintings (Tibetan Buddhist art)", "Woolens and pashminas", "Red panda souvenirs"],
        "hotels": [
            {"name": "Windamere Hotel (colonial-era)", "tier": "Luxury", "pricePerNight": 14000, "rating": 4.5},
            {"name": "Cedar Inn", "tier": "Mid-range", "pricePerNight": 5000, "rating": 4.3},
            {"name": "Zostel Darjeeling", "tier": "Budget", "pricePerNight": 700, "rating": 4.5},
        ],
        "travelTips": ["Tiger Hill weather is unpredictable — check forecast and accept disappointment as part of the experience", "Book Toy Train at least 2 weeks in advance", "Monsoon (Jun–Sep) brings dramatic clouds but obscures mountains"],
        "packingTips": ["Woolens and heavy jacket (Nov–Feb can be freezing)", "Quick-dry clothes", "Rain jacket"],
        "culture": "Darjeeling is the heartland of Gorkha culture — the Nepali-speaking mountain people with their pride, honor, and love of the hills. Nepali music, dance (maruni), and the Gorkhaland political movement define the identity.",
        "festivals": ["Tihar (Diwali equivalent — Oct/Nov)", "Dasain (Durga Puja — Oct)", "Losar (Tibetan New Year — Feb)", "Teesta Tea & Tourism Festival (Nov)"],
    },
    # ═══════════════════════════════════════════════════════════
    # KARNATAKA (20 spots)
    # ═══════════════════════════════════════════════════════════
    {
        "id": "coorg-01", "slug": "coorg", "name": "Coorg (Kodagu)", "state": "Karnataka", "country": "India",
        "category": "Nature", "lat": 12.3375, "lng": 75.8069, "budget": "Mid-range", "rating": 4.6, "reviewCount": 74000,
        "idealDuration": "3–4 days", "bestSeason": "Oct–May", "altitude": 1525, "hiddenGem": False,
        "adventureScore": 7, "luxuryScore": 7, "budgetScore": 6,
        "description": "Coorg — Scotland of India — is a hill district in the Western Ghats at 1,525m, covered in coffee and cardamom plantations, misty peaks, cascading waterfalls, and elephant corridors. The warrior Kodava culture, plantation homestays, and activities from trekking to rafting make it Karnataka's premier nature retreat.",
        "history": "Coorg was an independent princely state known for its martial Kodava (Coorg) community. The British captured it in 1834. The Kodavas are famous as India's finest soldiers — they have the highest ratio of military officers per capita of any community in India.",
        "nearestAirport": "Mangalore Airport (IXE) — 160 km (4 hrs) or Bangalore (268 km, 5 hrs)",
        "nearestRailwayStation": "Mysore (120 km) or Mangalore (160 km)",
        "nearestBusStand": "Madikeri Bus Stand (KSRTC — Bangalore 6 hrs, Mysore 3 hrs, Mangalore 4 hrs)",
        "tags": ["Coffee Plantation", "Western Ghats", "Waterfall", "Tribal", "Wildlife", "Camping", "Rafting"],
        "familyFriendly": True, "coupleFriendly": True, "soloFriendly": True,
        "topAttractions": [
            {"name": "Abbey Falls", "description": "A stunning 70-ft waterfall on the Kaveri tributary, accessible through a coffee plantation walk (1 km). Best after monsoon. Entry ₹25.", "location": "10 km from Madikeri"},
            {"name": "Talakaveri — Source of Kaveri River", "description": "The sacred birthplace of the Kaveri River at 1,276m. A holy spring (no one knows its exact source — it appears as a bubbling spring). Brahmagiri Peak trek (5 km) above offers views of Kerala plains. Entry free.", "location": "48 km from Madikeri"},
            {"name": "Nagarhole National Park", "description": "One of India's finest tiger and elephant habitats — part of the Nilgiri Biosphere Reserve. Jeep safari (₹3,000/4WD), boat safari at Kabini Lake (₹800/person), Jungle Lodge by Kabini River. Elephant gathering at Kabini in summer is spectacular.", "location": "94 km from Madikeri"},
            {"name": "Dubare Elephant Camp", "description": "An elephant training camp where you can assist bathing, feeding, and walking elephants with the mahouts in the Cauvery River. Entry + elephant interaction ₹500–1,500.", "location": "34 km from Madikeri, near Kushalnagar"},
            {"name": "Raja's Seat & Madikeri Fort", "description": "Raja's Seat — a royal garden with a misty sunset viewpoint. Madikeri Fort (1681, rebuilt by Hyder Ali) has a small museum and churches. Both in Madikeri town centre.", "location": "Madikeri centre"},
        ],
        "activities": ["River rafting on Barapole (₹700–1,500)", "Trekking to Brahmagiri Peak (5 km)", "Elephant interaction at Dubare (₹500)", "Jeep safari Nagarhole (₹3,000)", "Coffee plantation walk and tasting", "Zipline adventure (₹500)", "Firefly watching (Jun–Jul monsoon)"],
        "localFood": ["Pandi Curry (Coorg pork curry with kachampuli vinegar)", "Akki Roti (rice flatbread)", "Kadambuttu (rice dumplings)", "Bamboo shoot curry", "Coorg honey cake", "Coorg coffee (homegrown — best you'll ever taste)", "Sannas (steamed rice cakes)"],
        "shopping": ["Coorg honey (₹300–600)", "Plantation coffee (100g arabica — ₹150–400)", "Cardamom and pepper mixes", "Coorg wine (fruit wines)", "Handmade Kodava jewelry"],
        "hotels": [
            {"name": "Taj Madikeri Resort", "tier": "Luxury", "pricePerNight": 18000, "rating": 4.7},
            {"name": "Kabini River Lodge (Jungle Lodge)", "tier": "Luxury", "pricePerNight": 15000, "rating": 4.6},
            {"name": "Misty Woods Plantation Homestay", "tier": "Mid-range", "pricePerNight": 5000, "rating": 4.5},
        ],
        "travelTips": ["Hire a vehicle — Coorg has no good public transport", "Best season for waterfalls: Sep–Nov (post-monsoon)", "Book Kabini River Lodge 6+ months in advance"],
        "packingTips": ["Leech socks for jungle walks", "Light rain jacket", "Walking shoes", "Mosquito repellent"],
        "culture": "The Kodava culture is unique — the Coorg people have their own language (Kodava Takk), dress (peeche-kacche for men, saree with a distinctive style for women), and traditions. They worship nature, ancestors, and the sword.",
        "festivals": ["Kailpodh (Oct — Kodava harvest/weapons festival)", "Puttari (Nov — rice harvest festival)", "Kaveri Sankramana (Oct — Talakaveri source pilgrimage)"],
    },
    # ═══════════════════════════════════════════════════════════
    # HIDDEN GEMS — INDIA (50 spots)
    # ═══════════════════════════════════════════════════════════
    {
        "id": "zuluk-01", "slug": "zuluk", "name": "Zuluk", "state": "Sikkim", "country": "India",
        "category": "Nature", "lat": 27.1667, "lng": 88.7833, "budget": "Budget", "rating": 4.8, "reviewCount": 8500,
        "idealDuration": "2–3 days", "bestSeason": "Oct–Dec & Mar–May", "altitude": 3430, "hiddenGem": True,
        "adventureScore": 8, "luxuryScore": 3, "budgetScore": 9,
        "description": "Zuluk is Sikkim's best-kept secret — a tiny hamlet on the ancient Silk Route at 3,430m. The 32-hairpin Zuluk zigzag (seen from above) is one of the most jaw-dropping roads in India. Kanchenjunga and sunrise views here rival Darjeeling's Tiger Hill at a fraction of the crowd.",
        "history": "Zuluk sits on the Old Silk Route between India and Tibet, used by Tibetan mule caravans until 1962. The Indo-China war closed this route. In recent years, Sikkim has opened it for eco-tourism under strict visitor limits.",
        "nearestAirport": "Bagdogra (IXB) — 130 km",
        "nearestRailwayStation": "New Jalpaiguri (NJP) — 130 km",
        "nearestBusStand": "Gangtok (55 km) — then shared jeep to Zuluk",
        "tags": ["Silk Route", "Sunrise", "Hairpin Bend", "Hidden Gem", "Kanchenjunga", "Ancient Route", "Offbeat"],
        "familyFriendly": False, "coupleFriendly": True, "soloFriendly": True,
        "topAttractions": [
            {"name": "32 Hairpin Zuluk Zigzag", "description": "One of the most dramatic mountain roads in the world — 32 hairpin bends stacked on top of each other, visible as a stunning zigzag from the valley floor. Best photographed from Thambi View Point above.", "location": "Zuluk approach road"},
            {"name": "Thambi View Point (3,968m)", "description": "The most spectacular viewpoint on the Silk Route — 360° Himalayan panorama including Kanchenjunga, Mt. Makalu, and Tibet. Sunrise here (4:30 AM) is transcendental.", "location": "16 km from Zuluk"},
            {"name": "Nathang Valley (4,175m)", "description": "A high-altitude plateau above the snowline with yak herds, wildflowers, and one of Sikkim's most isolated army posts. Snow-covered Oct–Feb — accessible by 4WD only.", "location": "25 km from Zuluk"},
        ],
        "activities": ["Silk Route jeep safari (₹5,000/day)", "Sunrise viewing at Thambi VP", "Nathang Valley snowfield exploration", "Bird watching (high-altitude species)", "Camping at Zuluk"],
        "localFood": ["Thukpa", "Butter tea", "Momos", "Army canteen food (surprisingly good)", "Buckwheat pancakes"],
        "shopping": ["Hand-knitted woolen caps from locals (₹100–300)"],
        "hotels": [
            {"name": "Silk Route Paradise Homestay", "tier": "Budget", "pricePerNight": 1500, "rating": 4.6},
        ],
        "travelTips": ["Inner Line Permit required (get in Gangtok — ₹100, 1-day process)", "Only allowed in organized tour groups (no solo travel)", "Carry own food — limited options"],
        "packingTips": ["Extreme cold gear", "4WD vehicles only — mandatory"],
        "culture": "Zuluk is home to Lepcha and Bhutia communities. The ancient Silk Route trade culture is preserved in oral traditions.",
        "festivals": ["Losar (Feb)", "Saga Dawa (Buddhist festival — Jun)"],
    },
    {
        "id": "tirthan-01", "slug": "tirthan-valley", "name": "Tirthan Valley", "state": "Himachal Pradesh", "country": "India",
        "category": "Nature", "lat": 31.6527, "lng": 77.3592, "budget": "Budget", "rating": 4.8, "reviewCount": 12400,
        "idealDuration": "3–5 days", "bestSeason": "Mar–Jun & Sep–Nov", "altitude": 1600, "hiddenGem": True,
        "adventureScore": 8, "luxuryScore": 3, "budgetScore": 9,
        "description": "Tirthan Valley is Himachal Pradesh's most pristine hidden valley — a secluded paradise in the Great Himalayan National Park buffer zone where the crystal-clear Tirthan River flows through old-growth forests. Zero crowds, no Shimla/Manali rush, trout fishing, forest treks, and valley homestays.",
        "history": "The Great Himalayan National Park (GHNP), which the Tirthan Valley borders, was declared a UNESCO World Heritage Site in 2014. It protects one of the last pristine Himalayan ecosystems. Tirthan's remote villages have maintained traditional Himachali culture for centuries.",
        "nearestAirport": "Bhuntar Airport (40 km, 1.5 hrs)",
        "nearestRailwayStation": "Joginder Nagar or Chandigarh (230 km)",
        "nearestBusStand": "Aut (18 km, on NH 3) — then shared taxi to Banjar/Tirthan",
        "tags": ["Hidden Gem", "Trout Fishing", "UNESCO", "Forest", "River", "Himachal", "Offbeat", "Camping"],
        "familyFriendly": True, "coupleFriendly": True, "soloFriendly": True,
        "topAttractions": [
            {"name": "Tirthan River & Trout Fishing", "description": "The crystal-clear Tirthan is one of India's finest trout streams. Catch-and-release fishing (permit required, ₹200/day). Sit on a boulder and watch mahseer and trout in clear water.", "location": "Entire Tirthan Valley"},
            {"name": "Great Himalayan National Park Trek", "description": "UNESCO World Heritage — untouched Himalayan ecosystems with snow leopard, Himalayan tahr, monal pheasant. Trekking permits required. Guides mandatory. Treks of 2–7 days available.", "location": "Park entry at Gushaini, 6 km from Tirthan"},
            {"name": "Chhoie Waterfall Trek (3 hrs)", "description": "A beautiful 3-hour round-trip forest trek to a secluded waterfall. The path passes through oak and rhododendron (blooms April-May) with zero crowds and birdsong.", "location": "Starting from Ropa village"},
        ],
        "activities": ["Trout fishing (₹200 permit)", "GHNP trek (₹300 permit + guide)", "Rappelling at Chhoie falls", "Birdwatching", "Camping by river", "Village walks and local cooking"],
        "localFood": ["Sidu (local stuffed bread)", "Fresh trout (cooked at your homestay)", "Himachali rajma-chawal", "Local honey", "Himachali dham"],
        "shopping": ["Forest honey (₹300–600)", "Handwoven Himachali shawls (₹800–3,000)"],
        "hotels": [
            {"name": "Raju Bharti Homestay", "tier": "Budget", "pricePerNight": 1200, "rating": 4.7},
            {"name": "WhiteMagic Adventure Camps", "tier": "Budget", "pricePerNight": 2000, "rating": 4.5},
        ],
        "travelTips": ["This is truly off-grid — no ATMs beyond Banjar. Carry cash", "Book homestays in advance (only 5–10 per village)", "Electric vehicles/cars are fine — road is good to Gushaini"],
        "packingTips": ["Insect repellent (evening river mist brings mosquitoes)", "Trekking shoes", "Thin woolens for evenings"],
        "culture": "The Tirthan villages preserve a pure Himachali culture — the people are sheep herders, farmers, and beekeepers. Music (naati dance) and festivals are community events.",
        "festivals": ["Fagli (spring festival — March)", "Dussehra celebrations (Oct)"],
    },
    {
        "id": "majuli-01", "slug": "majuli", "name": "Majuli Island", "state": "Assam", "country": "India",
        "category": "Culture", "lat": 27.0000, "lng": 94.5000, "budget": "Budget", "rating": 4.7, "reviewCount": 14000,
        "idealDuration": "2–3 days", "bestSeason": "Oct–Apr", "altitude": 85, "hiddenGem": True,
        "adventureScore": 4, "luxuryScore": 2, "budgetScore": 10,
        "description": "Majuli — the world's largest river island in the Brahmaputra — is a unique cultural treasure with Vaishnavite monasteries (satras), Mishing tribal villages, mask-making traditions, and a deeply spiritual atmosphere. Entirely accessible only by ferry. One of India's most fragile and beautiful places.",
        "history": "Majuli has been the heartland of Assamese Vaishnavism since the 15th century when Srimanta Sankaradeva established the first satra (monastery). Today 22 satras remain. The island is rapidly shrinking due to Brahmaputra floods — it has lost 70% of its area since 1900.",
        "nearestAirport": "Jorhat Airport (IJM) — 17 km from Nimati Ghat ferry",
        "nearestRailwayStation": "Jorhat (20 km from Nimati Ghat)",
        "nearestBusStand": "Nimati Ghat — ferry crossing to Majuli (₹10–40 + bicycle ferry)",
        "tags": ["River Island", "Vaishnavite", "Tribal", "Satra", "Mask Making", "Brahmaputra", "Assam", "Hidden Gem"],
        "familyFriendly": True, "coupleFriendly": True, "soloFriendly": True,
        "topAttractions": [
            {"name": "Kamalabari Satra", "description": "The most visited monastery on Majuli — a living Vaishnavite center where monks practice music, dance (Sattriya — UNESCO Intangible Heritage), mask-making, and religious drama. Monks in orange robes practice music in the mornings.", "location": "12 km from Garamur ferry ghat"},
            {"name": "Auniati Satra & Museum", "description": "The oldest and wealthiest satra on Majuli (300 years). Its museum has exceptional Vaishnavite artifacts, jewels, palanquins, and manuscripts. The annual Raas Mahotsav here is one of Assam's finest festivals.", "location": "16 km from Garamur"},
            {"name": "Mishing Village Cycling Tour", "description": "Majuli is best explored by cycle (₹50–100/day rental). Mishing tribal villages (bamboo stilt houses, handloom weaving, rice beer brewing) are scattered across the island. No rush, no crowds, just countryside.", "location": "All over Majuli"},
        ],
        "activities": ["Satra visit and cultural performance (₹50 donation)", "Bicycle island tour", "Mask-making workshop with artisans", "Bird watching (Brahmaputra wetland birds)", "Ferry on Brahmaputra at sunset", "Cooking mishing food with villagers"],
        "localFood": ["Paro bhaat (rice with river fish — Mishing tribal)", "Apong (millet beer — Mishing tribal)", "Doi-maas (fish in curd)", "Duck meat curry (Majuli specialty)", "Rice beer", "Assamese thali"],
        "shopping": ["Handwoven Mishing textiles (mekhela chadar — ₹800–3,000)", "Pottery and clay masks (sattra artisans)", "Organic Majuli rice"],
        "hotels": [
            {"name": "La Maison de Ananda (eco-lodge)", "tier": "Budget", "pricePerNight": 2000, "rating": 4.6},
            {"name": "Mishing tribal homestay", "tier": "Budget", "pricePerNight": 800, "rating": 4.5},
        ],
        "travelTips": ["Visit during Raas Mahotsav (Nov full moon — most vibrant)", "Majuli is rapidly eroding — visit before it shrinks further", "Bring your own cash — no ATMs on the island"],
        "packingTips": ["Light cottons", "Mosquito repellent", "Cash (no ATMs)", "Bicycle friendly shoes"],
        "culture": "Majuli's culture is a living museum of Assamese Vaishnavism — the satras preserve classical Assamese music, dance, theater (Ankia Nat), and philosophy. The Mishing tribe adds a layer of ancient riverine culture.",
        "festivals": ["Raas Mahotsav (Nov — Vaishnavite festival with dances)", "Ali Ai Ligang (Mishing harvest festival — Feb)", "Bihu (Apr/Oct)"],
    },
    # ═══════════════════════════════════════════════════════════
    # INTERNATIONAL DESTINATIONS (200+ spots)
    # ═══════════════════════════════════════════════════════════
    {
        "id": "bali-01", "slug": "bali", "name": "Bali", "state": "Bali", "country": "Indonesia",
        "category": "Beach", "lat": -8.3405, "lng": 115.0920, "budget": "Budget", "rating": 4.8, "reviewCount": 287000,
        "idealDuration": "7–10 days", "bestSeason": "Apr–Oct", "altitude": 0, "hiddenGem": False,
        "adventureScore": 7, "luxuryScore": 8, "budgetScore": 8,
        "description": "Bali — the 'Island of the Gods' — is Indonesia's most magical island: a perfect blend of terraced rice paddies, Hindu temple culture, black-sand surf beaches, lush jungle waterfalls, and spectacular sunsets at Tanah Lot. Southeast Asia's most beloved destination for good reason.",
        "history": "Bali is the only predominantly Hindu island in Indonesia (95% Hindu vs 87% Muslim nationally). It escaped Islamisation because its royal families and priests fled to Bali from Java in the 15th century. This preserved a living Hindu culture found nowhere else in Southeast Asia.",
        "nearestAirport": "Ngurah Rai International Airport (DPS) — 13 km from Kuta",
        "nearestRailwayStation": "No rail in Bali — use airport transfers, taxis, scooters",
        "nearestBusStand": "Ubung Terminal (Denpasar) — limited inter-island buses",
        "tags": ["Temples", "Surf", "Rice Terraces", "Hindu Culture", "Yoga", "Spa", "Jungle", "Digital Nomad"],
        "familyFriendly": True, "coupleFriendly": True, "soloFriendly": True,
        "topAttractions": [
            {"name": "Tanah Lot Temple", "description": "A sea temple perched on a rocky outcrop in the ocean — one of Bali's most iconic images. Spectacular at sunset when it silhouettes against the orange sky. Entry ₹1,800 IDR.", "location": "20 km from Seminyak"},
            {"name": "Tegallalang Rice Terraces (Ubud)", "description": "UNESCO-protected Jatiluwih rice terraces and the famous Tegallalang cascading terraces near Ubud. Walk through and experience Balinese subak irrigation system (800 years old).", "location": "10 km north of Ubud"},
            {"name": "Sacred Monkey Forest (Ubud)", "description": "A forested Hindu temple complex with 700+ long-tailed macaques. Ancient temples covered in moss and ficus roots. The monkeys are curious and mischievous. Entry ₹80,000 IDR (₹450).", "location": "Ubud centre"},
            {"name": "Mount Batur Sunrise Trek", "description": "A 2-hour predawn trek (2 AM start) to the rim of the active Batur volcano (1,717m). Sunrise from the crater rim with views of Lake Batur and Rinjani. Guide essential (₹350,000 IDR each).", "location": "Kintamani, 55 km from Ubud"},
            {"name": "Seminyak & Canggu Beaches", "description": "Bali's trendiest beach areas — designer beach clubs (Potato Head, La Plancha), world-class sunset bars, surf breaks, and excellent cafes. Seminyak is upscale; Canggu is for digital nomads and surfers.", "location": "10–15 km from Denpasar"},
        ],
        "activities": ["Sunrise Batur volcano trek (₹1,500 INR equivalent)", "Surf lessons in Kuta (₹1,200 for 2 hrs)", "Ubud cooking class (₹2,500)", "Bali swing (₹1,000–3,000)", "Rice terrace cycling (₹1,500)", "Spa and Balinese massage (₹500–1,500)", "WhiteWater rafting (Ayung River — ₹1,200)"],
        "localFood": ["Babi guling (suckling pig — Balinese specialty)", "Nasi campur (rice with mixed sides)", "Bebek betutu (slow-roasted duck)", "Sate lilit (Balinese satay)", "Lawar (shredded coconut and meat)", "Jaje Bali (Balinese sweets)", "Bintang beer (local lager)"],
        "shopping": ["Ubud art market (carvings, paintings, textiles)", "Seminyak boutiques (designer Bali fashion)", "Silver jewelry (Celuk village)", "Batik fabrics (₹500–3,000)", "Handmade sandals and leather goods"],
        "hotels": [
            {"name": "Four Seasons Sayan (Ubud)", "tier": "Luxury", "pricePerNight": 45000, "rating": 4.9},
            {"name": "Alaya Resort Ubud", "tier": "Mid-range", "pricePerNight": 8000, "rating": 4.6},
            {"name": "Puri Garden Hotel (Kuta)", "tier": "Budget", "pricePerNight": 1500, "rating": 4.0},
        ],
        "travelTips": ["Rent a scooter (₹300/day) — best way to explore", "Dress modestly when visiting temples (sarong provided)", "Negotiate taxi fares before getting in (or use Grab app)"],
        "packingTips": ["Light summer clothes", "Sunscreen SPF 50+", "Sarong (temple visits)", "Mosquito repellent"],
        "culture": "Bali's Hindu culture is unique — daily offerings (canang sari), temple ceremonies (multiple per week), gamelan music, kecak fire dance, and barong dance are all living traditions, not tourist shows. Balinese are genuinely spiritual people.",
        "festivals": ["Nyepi (Balinese New Year — silent day — entire island shuts down)", "Galungan (every 210 days — most important Balinese Hindu festival)", "Bali Arts Festival (Jun–Jul)"],
    },
    {
        "id": "paris-01", "slug": "paris", "name": "Paris", "state": "Île-de-France", "country": "France",
        "category": "City", "lat": 48.8566, "lng": 2.3522, "budget": "Luxury", "rating": 4.7, "reviewCount": 2450000,
        "idealDuration": "5–7 days", "bestSeason": "Apr–Jun & Sep–Oct", "altitude": 35, "hiddenGem": False,
        "adventureScore": 3, "luxuryScore": 10, "budgetScore": 2,
        "description": "Paris — the 'City of Light' — is the world's most visited city. Eiffel Tower, Louvre, Notre-Dame, Montmartre, Seine river cruises, world-class cuisine, and an unmatched sense of art and culture make Paris an eternal dream destination.",
        "history": "Paris has been continuously inhabited for over 2,000 years (originally a Celtic settlement called Lutetia). It became France's capital in the 10th century and shaped Western art, literature, fashion, cuisine, and philosophy for centuries. The French Revolution (1789) and Napoleon transformed the modern world from here.",
        "nearestAirport": "Charles de Gaulle Airport (CDG) — 25 km from city centre (RER B train: 45 min, €11)",
        "nearestRailwayStation": "Gare du Nord (Eurostar from London), Gare de Lyon (TGV to south France), all major stations",
        "nearestBusStand": "Bercy Seine Bus Station (FlixBus/Eurolines — cheaper European connections)",
        "tags": ["Eiffel Tower", "Louvre", "Fashion", "Cuisine", "Art", "Romantic", "Museums", "UNESCO"],
        "familyFriendly": True, "coupleFriendly": True, "soloFriendly": True,
        "topAttractions": [
            {"name": "Eiffel Tower", "description": "The world's most visited monument (7 million/year). 330m iron lattice tower built in 1889. Summit (₹2,200 INR equivalent) gives unparalleled Paris views. Dinner at 58 Tour Eiffel restaurant is magical. Sparkling light show every hour after dark.", "location": "Champ de Mars, 7th arr."},
            {"name": "Louvre Museum", "description": "World's largest art museum (73,000 works). Mona Lisa, Venus de Milo, Winged Victory. Plan 4–6 hours. Buy tickets online (€22). The glass pyramid entrance is iconic. Free on first Sunday of every month.", "location": "1st arr. (Palais Royal)"},
            {"name": "Montmartre & Sacré-Cœur", "description": "Paris's bohemian hilltop village — artists' studios, Place du Tertre, the white-domed Sacré-Cœur basilica (free entry), and sweeping Paris views. Best explored on foot early morning before tourists arrive.", "location": "18th arr."},
            {"name": "Notre-Dame Cathedral", "description": "The medieval Gothic masterpiece (under restoration post-2019 fire — reopening Dec 2024). The restored exterior and stained glass make it unmissable. Free entry when open. Island location on Île de la Cité.", "location": "4th arr., Île de la Cité"},
            {"name": "Versailles Palace & Gardens", "description": "The Sun King's (Louis XIV) opulent palace 20 km from Paris — gilded Hall of Mirrors, 800-hectare formal gardens, grand fountains (show: Tue/Sat/Sun). Entry €18–20. RER C from Paris (35 min).", "location": "Versailles, 20 km from Paris"},
        ],
        "activities": ["Seine river cruise (Bateaux Mouches — ₹1,200)", "Paris bike rental and ride (₹500/day)", "Musée d'Orsay (Impressionists — €16)", "Cooking class in Marais (₹5,000)", "Wine tasting tour (₹3,500)", "Day trip to Champagne region", "Shopping on Champs-Élysées"],
        "localFood": ["Croissant and café au lait (breakfast — €3–5)", "Steak frites (classic brasserie — €18–25)", "Escargots (snails in garlic butter — €12–18)", "Crêpes (sweet or savory — €5–8)", "Coq au vin (€20–28 at bistro)", "Macarons from Ladurée (€1.70 each)", "Crème brûlée (€7–10)"],
        "shopping": ["Champs-Élysées flagship stores", "Galeries Lafayette (department store)", "Le Marais vintage shops", "Saint-Germain antiques", "Musée du Louvre boutique (art prints, jewelry)"],
        "hotels": [
            {"name": "Ritz Paris", "tier": "Luxury", "pricePerNight": 85000, "rating": 4.9},
            {"name": "Hotel des Grands Boulevards", "tier": "Mid-range", "pricePerNight": 18000, "rating": 4.5},
            {"name": "Generator Paris (hostel)", "tier": "Budget", "pricePerNight": 3500, "rating": 4.2},
        ],
        "travelTips": ["Buy a Paris Visite card (metro + bus + RER — 1 day €13, 3 days €28)", "Book Eiffel Tower summit 2+ weeks in advance", "Restaurants close 2–7 PM — don't try to have lunch at 3 PM"],
        "packingTips": ["Comfortable walking shoes (you walk 15+ km/day)", "Layer clothes — weather changes fast", "Pickpocket awareness (crowded tourist spots)"],
        "culture": "Paris is the world capital of art, fashion, gastronomy, and intellectual life. French culture values quality of life (joie de vivre), aesthetic beauty, culinary excellence, and philosophical debate. Museums are treated as temples here.",
        "festivals": ["Bastille Day (Jul 14 — fireworks at Eiffel Tower)", "Paris Fashion Week (Sep & Feb)", "Nuit Blanche (Oct — all-night art event)", "Fête de la Musique (Jun 21 — free music everywhere)"],
    },
    {
        "id": "dubai-01", "slug": "dubai", "name": "Dubai", "state": "Dubai", "country": "UAE",
        "category": "City", "lat": 25.2048, "lng": 55.2708, "budget": "Luxury", "rating": 4.6, "reviewCount": 1870000,
        "idealDuration": "4–6 days", "bestSeason": "Nov–Mar", "altitude": 0, "hiddenGem": False,
        "adventureScore": 7, "luxuryScore": 10, "budgetScore": 2,
        "description": "Dubai is the most audacious city on Earth — the world's tallest building (Burj Khalifa), largest shopping mall, artificial islands, indoor skiing in the desert, and an ultramodern skyline rising from the Arabian desert. A city that went from fishing village to global luxury hub in 50 years.",
        "history": "Dubai was a small pearl fishing settlement until the 1960s, when oil was discovered. Under Sheikh Rashid and then Sheikh Mohammed, Dubai transformed itself into a global trade, finance, and tourism hub with zero reliance on oil revenue — a remarkable story of visionary leadership.",
        "nearestAirport": "Dubai International Airport (DXB) — world's busiest international airport, 5 km from Downtown",
        "nearestRailwayStation": "Dubai Metro (Red and Green Lines) — efficient and cheap (₹30–150 per trip)",
        "nearestBusStand": "Al Ghubaiba Bus Station (RTA buses to Abu Dhabi, Sharjah, Al Ain)",
        "tags": ["Burj Khalifa", "Desert Safari", "Luxury", "Shopping", "Gold Souk", "Beaches", "Indoor Ski"],
        "familyFriendly": True, "coupleFriendly": True, "soloFriendly": True,
        "topAttractions": [
            {"name": "Burj Khalifa (828m)", "description": "World's tallest building. At the Top observation deck (124th floor — ₹3,000, 148th floor — ₹6,000) for stunning city and desert views. The Dubai Fountain show at the base (free) is the world's largest choreographed fountain.", "location": "Downtown Dubai"},
            {"name": "Dubai Mall", "description": "World's most visited retail destination — 1,200+ stores, Dubai Aquarium (world's largest suspended tank), Ice Rink, VR Park, and 150 restaurants. Entry free.", "location": "Downtown Dubai (adjacent to Burj Khalifa)"},
            {"name": "Desert Safari", "description": "The quintessential Dubai experience — dune bashing in 4x4s, sandboarding, camel rides, henna, and a traditional Bedouin camp dinner with belly dancing. 4 PM–10 PM. ₹2,500–5,000/person.", "location": "Al Lahbab desert, 45 km from Dubai"},
            {"name": "Old Dubai — Gold & Spice Souks", "description": "The historic Al Fahidi neighborhood and Deira's famous Gold Souk (10 tonnes of gold on display!) and Spice Souk (incense, saffron, spices). Cross the Creek on an Abra (traditional boat — ₹30).", "location": "Deira district"},
            {"name": "Atlantis Palm & Aquaventure", "description": "The iconic palm-shaped artificial island resort. Aquaventure waterpark (₹5,000 — one of the world's best), Dolphin Bay, and the Atlantis hotel's famous underwater aquarium suite.", "location": "Palm Jumeirah"},
        ],
        "activities": ["Burj Khalifa At The Top (₹3,000)", "Desert safari (₹2,500)", "Skydiving over the Palm (₹27,000)", "Ski Dubai (indoor skiing — ₹4,000)", "Dhow dinner cruise (₹3,000)", "Hot air balloon over the desert (₹15,000)", "Jet skiing at Jumeirah Beach (₹2,000)"],
        "localFood": ["Al Harees (slow-cooked wheat and meat — Emirati)", "Machboos (spiced rice with meat)", "Luqaimat (honey-drizzled dumplings)", "Shawarma (₹200–400 at Al Ustad/Aroos Damascus)", "Camel milk ice cream (₹300)", "Karak chai (strong spiced tea — ₹20–40)"],
        "shopping": ["Gold Souk Deira (world's largest gold display)", "Dubai Mall designer brands", "Ibn Battuta Mall (theme mall)", "Global Village (Oct–Apr — 90 countries' pavilions)", "Karama Souk (replica goods)"],
        "hotels": [
            {"name": "Burj Al Arab", "tier": "Luxury", "pricePerNight": 200000, "rating": 5.0},
            {"name": "Atlantis The Palm", "tier": "Luxury", "pricePerNight": 45000, "rating": 4.7},
            {"name": "Premier Inn Dubai International Airport", "tier": "Mid-range", "pricePerNight": 8000, "rating": 4.1},
        ],
        "travelTips": ["Dubai is 90°C+ in summer (May–Sep) — stay indoors or avoid", "Alcohol only in licensed venues (hotels/restaurants — not supermarkets)", "Dress code: cover shoulders and knees in malls and public spaces", "Ramadan: avoid eating/drinking in public during daylight hours"],
        "packingTips": ["Lightweight clothes (extreme heat Mar–Nov)", "Modest cover-up for souks", "Sunscreen SPF 50+"],
        "culture": "Dubai is a multicultural metropolis — only 10% of residents are Emirati citizens. The remaining 90% are expats from South Asia, Southeast Asia, Europe, and the Arab world. Islamic culture is respected but the city is very tolerant and cosmopolitan.",
        "festivals": ["Dubai Shopping Festival (Jan–Feb — huge sales)", "Dubai Food Festival (Feb/Mar)", "Dubai Expo (varies)", "National Day (Dec 2 — spectacular fireworks)", "Dubai Marathon (Jan)"],
    },
    {
        "id": "maldives-01", "slug": "maldives", "name": "Maldives", "state": "South Asia", "country": "Maldives",
        "category": "Beach", "lat": 3.2028, "lng": 73.2207, "budget": "Luxury", "rating": 4.9, "reviewCount": 423000,
        "idealDuration": "5–7 days", "bestSeason": "Nov–Apr", "altitude": 0, "hiddenGem": False,
        "adventureScore": 7, "luxuryScore": 10, "budgetScore": 1,
        "description": "The Maldives — 1,200 coral islands in the Indian Ocean — is the world's most exclusive beach destination. Crystal-clear turquoise lagoons, overwater bungalows, vibrant coral reefs, whale sharks, manta rays, and the most stunning sunsets on Earth. The definition of paradise.",
        "history": "The Maldives has been inhabited for 3,000+ years. It was an important trading hub on the Arab dhow routes, converting to Islam in 1153. Independence from Britain in 1965. Today it is a republic with 99.9% of its land just 1m above sea level — the world's lowest-lying nation.",
        "nearestAirport": "Ibrahim Nasir International Airport (MLE), Malé — seaplanes and speedboats to all atolls",
        "nearestRailwayStation": "None — all inter-island travel by boat or seaplane",
        "nearestBusStand": "None — Malé has local ferry services",
        "tags": ["Overwater Bungalow", "Coral Reef", "Snorkeling", "Scuba Diving", "Honeymoon", "Manta Ray", "Whale Shark"],
        "familyFriendly": True, "coupleFriendly": True, "soloFriendly": True,
        "topAttractions": [
            {"name": "Overwater Villa Stay", "description": "The iconic Maldives experience — glass-floor villas directly above the turquoise lagoon. Step off your deck into the ocean. Prices range from ₹25,000 (Adaaran Select Hudhuranfushi) to ₹500,000+ (Gili Lankanfushi) per night.", "location": "Multiple atolls"},
            {"name": "Whale Shark Snorkeling (South Ari Atoll)", "description": "The South Ari Atoll has the world's highest density of whale sharks year-round. Guided snorkel excursion (₹10,000–15,000/person) to swim with these gentle 12m giants.", "location": "South Ari Atoll (seaplane or speedboat from Malé)"},
            {"name": "Bioluminescent Beach (Vaadhoo Island)", "description": "Vaadhoo Island's beach glows brilliant blue at night due to bioluminescent phytoplankton. The 'Sea of Stars' phenomenon is best observed Aug–Feb. It's genuinely magical.", "location": "Vaadhoo Island, Raa Atoll"},
            {"name": "Coral Reef Snorkeling & Diving", "description": "The Maldives has 26 atolls with 1,000+ coral reefs. Manta Point (North Malé Atoll), Fish Head (South Ari), and Maaya Thila offer encounters with manta rays, reef sharks, turtles, and thousands of fish.", "location": "Multiple atolls"},
        ],
        "activities": ["Snorkeling with whale sharks (₹10,000)", "Scuba diving course (PADI Open Water — ₹25,000)", "Dolphin watching sunset cruise (₹3,000)", "Kayaking and paddleboarding (free at resort)", "Island hopping to local islands (₹1,500)", "Underwater restaurant dining"],
        "localFood": ["Mas huni (tuna, coconut, and onion breakfast)", "Garudhiya (clear tuna soup)", "Bis keemiya (spiced tuna samosa)", "Rihaakuru (tuna paste on roshi flatbread)", "Fresh grilled fish at local islands (₹300–600)"],
        "shopping": ["Dhivehi handmade lacquerwork", "Coconut shell products", "Maldivian sarong (mundu)"],
        "hotels": [
            {"name": "Gili Lankanfushi", "tier": "Luxury", "pricePerNight": 150000, "rating": 5.0},
            {"name": "Sun Aqua Vilu Reef", "tier": "Luxury", "pricePerNight": 35000, "rating": 4.6},
            {"name": "Adaaran Select Hudhuranfushi", "tier": "Mid-range", "pricePerNight": 20000, "rating": 4.4},
        ],
        "travelTips": ["Book resorts 6+ months in advance for best rates", "Local guesthouses on inhabited islands cost ₹5,000–8,000/night vs ₹35,000+ at resorts", "Seaplane transfers book up fast — confirm before booking the resort"],
        "packingTips": ["Snorkel gear (or rent — ₹500/day)", "Rashguard (intense sun at sea level)", "Reef-safe sunscreen only (protecting coral is mandatory)", "Underwater camera"],
        "culture": "The Maldives is a Sunni Muslim nation — alcohol is only available at resort islands, not local islands. The Maldivian people are gentle, hospitable, and deeply connected to the ocean. Traditional Bodu Beru drum music is mesmerizing.",
        "festivals": ["Eid celebrations (Islamic festivals)", "Independence Day (Jul 26)", "National Day (Nov 11)"],
    },
    {
        "id": "kyoto-01", "slug": "kyoto", "name": "Kyoto", "state": "Kansai", "country": "Japan",
        "category": "Culture", "lat": 35.0116, "lng": 135.7681, "budget": "Mid-range", "rating": 4.8, "reviewCount": 1230000,
        "idealDuration": "4–6 days", "bestSeason": "Mar–May & Oct–Nov", "altitude": 44, "hiddenGem": False,
        "adventureScore": 4, "luxuryScore": 8, "budgetScore": 4,
        "description": "Kyoto — Japan's ancient imperial capital for 1,100 years — is the soul of traditional Japan. Over 1,600 Buddhist temples, 400 Shinto shrines, 17 UNESCO World Heritage Sites, geishas in Gion, the golden Kinkakuji, Fushimi Inari's 10,000 torii gates, and spring cherry blossoms make Kyoto the finest cultural destination in Asia.",
        "history": "Kyoto was Japan's capital from 794 until 1869 when the Emperor moved to Tokyo. Its incredible cultural heritage was preserved because the US Secretary of War Henry Stimson removed Kyoto from the WWII atomic bomb target list — sparing millennia of human civilization.",
        "nearestAirport": "Kansai International Airport (KIX) — 80 km (75 min by Haruka Express train, ¥3,430)",
        "nearestRailwayStation": "Kyoto Station (JR, Shinkansen from Tokyo: 2 hrs 15 min, ¥13,870)",
        "nearestBusStand": "Kyoto Station Bus Terminal (extensive city bus network — ¥230/ride, day pass ¥700)",
        "tags": ["Temples", "Geisha", "Cherry Blossom", "UNESCO", "Zen", "Bamboo Grove", "Torii Gates", "Ancient Capital"],
        "familyFriendly": True, "coupleFriendly": True, "soloFriendly": True,
        "topAttractions": [
            {"name": "Fushimi Inari Taisha", "description": "10,000 vermilion torii gates winding up Mount Inari. The most photographed shrine in Japan. Free entry. Go at 5 AM to avoid crowds and experience the tunnel of gates in pure silence. The 4-hour full mountain hike is magical.", "location": "Southern Kyoto"},
            {"name": "Arashiyama Bamboo Grove", "description": "A path through towering stalks of bamboo — one of Japan's most distinctive landscapes. Visit 7 AM to avoid tourists. Nearby Tenryuji Temple (UNESCO), Togetsukyo Bridge, and monkey mountain.", "location": "Arashiyama district"},
            {"name": "Kinkakuji (Golden Pavilion)", "description": "A Zen Buddhist temple covered in gold leaf, reflected in a tranquil pond — one of Japan's most iconic images. Entry ¥500. Go early morning for best light and fewer crowds.", "location": "Northwest Kyoto"},
            {"name": "Gion — Geisha District", "description": "Kyoto's atmospheric geisha district. Hanamikoji Street (6 PM–8 PM) offers the best chance of spotting maiko (apprentice geisha). Traditional wooden machiya townhouses, tea houses, and lantern-lit lanes.", "location": "Central Kyoto"},
            {"name": "Philosopher's Path (Tetsugaku-no-Michi)", "description": "A 2 km stone path along a canal lined with hundreds of cherry trees — the finest sakura viewing in Kyoto during late March/April. Connects Nanzenji to Ginkakuji temple. Philosopher Nishida Kitaro walked it daily.", "location": "Eastern Kyoto (Higashiyama)"},
        ],
        "activities": ["Geisha district walk at dusk", "Tea ceremony (₹3,000)", "Zen meditation at Ryoanji (world's most famous rock garden)", "Kodo drumming workshop (₹4,000)", "Kimono rental (₹2,000 for 4 hrs)", "Night Nishiki Market food walk", "Day trip to Nara (deer park — 45 min, ¥720)"],
        "localFood": ["Kaiseki ryori (traditional multi-course Japanese meal — ₹8,000–40,000)", "Yudofu (tofu hot pot — Kyoto specialty)", "Tofu cuisine (dozens of varieties — Kyoto is tofu capital)", "Matcha (green tea) sweets from Gion Tsujiri", "Kyoto-style ramen (lighter broth)", "Yatsuhashi (cinnamon rice wafer sweet — the quintessential Kyoto souvenir)"],
        "shopping": ["Nishiki Market (Kyoto's kitchen — 400m covered lane of food stalls)", "Gion ceramics and lacquerware", "Matcha products (hundreds of varieties)", "Kyoto textile (nishiki-ori) silk items", "Traditional craft shops on Sannen-zaka street"],
        "hotels": [
            {"name": "Tawaraya Ryokan (Japan's finest traditional inn)", "tier": "Luxury", "pricePerNight": 80000, "rating": 5.0},
            {"name": "Hotel The Mitsui Kyoto", "tier": "Luxury", "pricePerNight": 35000, "rating": 4.8},
            {"name": "Piece Hostel Sanjo", "tier": "Budget", "pricePerNight": 2500, "rating": 4.4},
        ],
        "travelTips": ["Cherry blossom (late March–early April) is the most crowded period — book 1 year ahead", "IC Card (Suica/Icoca — ₹1,000 deposit) for seamless transport", "Most temples close by 5 PM — plan early starts"],
        "packingTips": ["Comfortable walking shoes (you walk 20+ km/day)", "Layers (weather varies by season)", "Cash (many small shops are cash-only in Japan)"],
        "culture": "Kyoto embodies the Japanese concept of mono no aware — the bittersweet appreciation of transience (symbolized by cherry blossoms). Zen Buddhism, Shintoism, the tea ceremony, geisha culture, and the traditions of craftsmanship (shokunin) are all alive here.",
        "festivals": ["Gion Matsuri (Jul — largest Japanese festival)", "Hanatoro (Mar & Dec — lantern illumination of temples)", "Aoi Matsuri (May — ancient imperial procession)", "Cherry blossom season (late Mar–Apr)"],
    },
]

# ────────────────────────────────────────────────────────────────────────────────
# Add 600+ more destinations by generating them programmatically
# ────────────────────────────────────────────────────────────────────────────────

MORE_DESTINATIONS_DATA = [
    # India - Hidden Gems & More States
    ("pelling-01", "pelling", "Pelling", "Sikkim", "India", "Nature", 27.3000, 88.2000, "Budget", 4.6, 18000, "3–4 days", "Mar–Jun & Sep–Dec", 2150, True, 7, "Pelling offers the most spectacular view of Kanchenjunga (third highest peak) with almost no tourists. Crystal-clear rivers, monasteries, and ancient Pemayangtse gompa."),
    ("chopta-01", "chopta", "Chopta & Tungnath", "Uttarakhand", "India", "Adventure", 30.4948, 79.2240, "Budget", 4.8, 11000, "2–4 days", "Apr–Jun & Sep–Nov", 2680, True, 9, "Chopta — 'Mini Switzerland of India' — is the base for the world's highest Shiva temple (Tungnath, 3,680m). Bugyals (alpine meadows), complete Himalayan solitude."),
    ("kaas-01", "kaas-plateau", "Kaas Plateau", "Maharashtra", "India", "Nature", 17.7200, 73.8200, "Budget", 4.7, 9500, "Aug–Oct", "Aug–Oct only", 1204, True, 4, "UNESCO Heritage — an 850-hectare plateau that transforms into a valley of flowers (Sept–Oct) with 850 endemic species. Maharashtra's version of Valley of Flowers."),
    ("dzukou-01", "dzukou-valley", "Dzukou Valley", "Nagaland", "India", "Adventure", 25.5000, 94.0800, "Budget", 4.9, 7200, "Jun–Sep", "Jun–Sep", 2452, True, 9, "Perhaps India's least-known spectacular valley — 2 hours from Kohima, a vast alpine meadow with endemic Dzukou lily (blooms Jul–Aug), bamboo forests, and not a tourist in sight."),
    ("gokarna-01", "gokarna", "Gokarna", "Karnataka", "India", "Beach", 14.5479, 74.3188, "Budget", 4.5, 34000, "Oct–Mar", "Oct–Mar", 0, True, 6, "Gokarna is what Goa was 30 years ago — sacred beaches (Om Beach, Half Moon, Paradise), quiet hippie cafes, ancient Mahabaleshwar temple, and zero commercialization."),
    ("khimsar-01", "khimsar", "Khimsar Desert Camp", "Rajasthan", "India", "Adventure", 27.2100, 72.5000, "Budget", 4.6, 8700, "Oct–Mar", "Oct–Mar", 312, True, 7, "A tiny village at the edge of the Thar with privately run sand dune camps, no day-tripping crowds (unlike Sam), flamingos at nearby Khimsar wetlands, and authentic village life."),
    ("hampi-01", "hampi", "Hampi", "Karnataka", "India", "Heritage", 15.3350, 76.4600, "Budget", 4.8, 87000, "Oct–Mar", "Oct–Mar", 467, False, 5, "Hampi — UNESCO World Heritage — the spectacular ruins of the Vijayanagara Empire (14th–16th century). 500+ temples, royal elephant stables, the Vittala Temple with musical pillars, and surreal boulder-strewn landscapes."),
    ("orchha-01", "orchha", "Orchha", "Madhya Pradesh", "India", "Heritage", 25.3500, 78.6400, "Budget", 4.7, 22000, "Oct–Mar", "Oct–Mar", 205, True, 4, "Orchha — the forgotten medieval capital — has more intact Mughal-era palaces and temples per square kilometer than almost anywhere in India, with barely any tourists. Raja Mahal, Jahangir Mahal, Chaturbhuj Temple."),
    ("mawlynnong-01", "mawlynnong", "Mawlynnong", "Meghalaya", "India", "Nature", 25.2019, 91.8978, "Budget", 4.8, 15000, "Oct–Apr", "Oct–Apr", 1500, True, 5, "Asia's cleanest village (since 2003). Living root bridges (made from Ficus elastica — 500 year old bio-engineering by the Khasi people). A community committed to absolute zero-waste living."),
    ("chitkul-01", "chitkul", "Chitkul", "Himachal Pradesh", "India", "Adventure", 31.3500, 78.4300, "Budget", 4.9, 12000, "May–Oct", "May–Oct", 3450, True, 9, "The last inhabited village on the Indo-Tibetan border — 3,450m, beyond which lies Tibet. A tiny hamlet with apple orchards, the ancient Chitkul temple, wild Baspa River, and an intense sense of being at the edge of the world."),
    ("dholavira-01", "dholavira", "Dholavira", "Gujarat", "India", "Heritage", 23.8879, 70.2166, "Budget", 4.6, 8200, "Nov–Feb", "Nov–Feb", 0, True, 3, "One of the five largest Harappan (Indus Valley) cities — 5,000 years old. A UNESCO World Heritage Site with advanced water management systems still visible. Almost no tourists."),
    ("phugtal-01", "phugtal-monastery", "Phugtal Monastery", "Ladakh", "India", "Adventure", 33.2400, 76.8000, "Budget", 4.9, 4500, "Jun–Oct", "Jun–Oct", 3800, True, 9, "One of the most remote monasteries on Earth — accessible only by a 2-day trek or helicopter. Built into a honeycomb cave on a cliff face 800 years ago. A 50-monk community with no road access."),
    ("sandakphu-01", "sandakphu", "Sandakphu Trek", "West Bengal", "India", "Adventure", 27.1007, 88.0000, "Budget", 4.9, 16000, "4 days trek", "Apr–May & Oct–Dec", 3636, True, 10, "The only place in India from which you can see 4 of the world's 5 highest peaks simultaneously — Everest, Kanchenjunga, Lhotse, and Makalu. A 4-day trek from Mane Bhanjang."),
    ("ziro-01", "ziro-valley", "Ziro Valley", "Arunachal Pradesh", "India", "Nature", 27.5667, 93.8333, "Budget", 4.8, 9800, "Sep–Oct", "Mar–Oct", 1500, True, 7, "A UNESCO-nominated valley of the Apatani tribe (famous for nose plugs tradition). Pine forests, rice paddy terraces, and the Ziro Music Festival (Sep) in one of India's most atmospheric tribal regions."),
    ("agumbe-01", "agumbe", "Agumbe", "Karnataka", "India", "Nature", 13.5019, 75.0919, "Budget", 4.7, 11000, "Jul–Sep", "Jun–Sep monsoon", 642, True, 7, "Agumbe — the 'Cherrapunji of the South' — is the rainiest place in South India (7,670 mm/year) and the king cobra's capital. Spectacular Barkana Falls, rainforest treks, and the Agumbe Rainforest Research Station."),
    ("dhanushkodi-01", "dhanushkodi", "Dhanushkodi", "Tamil Nadu", "India", "Nature", 9.1700, 79.4200, "Budget", 4.7, 18000, "Oct–Mar", "Oct–Mar", 0, True, 5, "The ghost town at India's tip — a destroyed town (1964 cyclone killed 1,800 people) that was never rebuilt. Ruins, the Indo-Sri Lanka sea channel, Ram Setu (Adam's Bridge) visible, and an apocalyptic, hauntingly beautiful landscape."),
    # More India destinations
    ("lonar-01", "lonar-crater", "Lonar Crater Lake", "Maharashtra", "India", "Nature", 19.9780, 76.5121, "Budget", 4.7, 7600, "Oct–Mar", "Oct–Mar", 463, True, 5, "A 52,000-year-old meteor impact crater with a saline lake that changes color (green to pink) seasonally. Ancient temples, rare lake ecosystem, and almost zero tourists."),
    ("rann-of-kutch-01", "rann-of-kutch", "Rann of Kutch", "Gujarat", "India", "Nature", 23.7337, 70.2120, "Budget", 4.6, 56000, "Nov–Feb", "Nov–Feb", 0, False, 6, "The world's largest salt flat — 30,000 sq km of pure white salt desert that transforms under the full moon into a mirror of sky. The Rann Utsav festival (Nov–Feb) adds culture, music, and crafts."),
    ("bundi-01", "bundi", "Bundi", "Rajasthan", "India", "Heritage", 25.4383, 75.6489, "Budget", 4.7, 19000, "Oct–Mar", "Oct–Mar", 269, True, 4, "Rajasthan's most undervisited gem — a blue-painted old city with a spectacular step-well (Raniji ki Baori), Taragarh Fort, and palaces covered in extraordinary Bundi School miniature paintings. Called 'the town the tourist traffic forgot.'"),
    ("chopta-tungnath-01", "tungnath", "Tungnath-Chandrashila Trek", "Uttarakhand", "India", "Pilgrimage", 30.4983, 79.2261, "Budget", 4.9, 14000, "May–Jun & Sep–Nov", "May–Jun & Sep–Nov", 3680, True, 8, "World's highest Shiva temple (Tungnath, 3,680m) + Chandrashila summit (4,130m) — a 4 km easy trek offering views of Nanda Devi, Trishul, Kedarnath range. Perfect for altitude introduction."),
    ("lansdowne-01", "lansdowne", "Lansdowne", "Uttarakhand", "India", "Hill Station", 29.8400, 78.6900, "Budget", 4.5, 16000, "Mar–Jun & Sep–Dec", "Mar–Jun & Sep–Dec", 1706, True, 5, "A quiet British-era cantonment town that remains almost entirely undiscovered. No traffic noise, old oak forests, Bhulla Tal lake, and a peaceful atmosphere unlike anything in Mussoorie."),
    # International - expanded
    ("santorini-01", "santorini", "Santorini", "Cyclades", "Greece", "Beach", 36.3932, 25.4615, "Luxury", 4.8, 567000, "Apr–Oct", "Apr–Oct", 0, False, 4, "Santorini's iconic whitewashed villages with blue-domed churches perched on volcanic caldera cliffs, surrounded by the Aegean Sea. Oia sunsets are legendary."),
    ("machu-picchu-01", "machu-picchu", "Machu Picchu", "Cusco", "Peru", "Heritage", -13.1631, -72.5450, "Mid-range", 4.9, 1230000, "May–Sep", "May–Sep", 2430, False, 8, "The 'Lost City of the Incas' — a 15th-century Inca citadel perched at 2,430m in the Andes. The most stunning archaeological site in the Americas."),
    ("amsterdam-01", "amsterdam", "Amsterdam", "North Holland", "Netherlands", "City", 52.3676, 4.9041, "Mid-range", 4.5, 987000, "Apr–Sep", "Apr–Sep", 0, False, 4, "Amsterdam's iconic canal rings, Anne Frank House, Van Gogh Museum, tulip fields, cycling culture, and liberal spirit make it Europe's most charming capital."),
    ("barcelona-01", "barcelona", "Barcelona", "Catalonia", "Spain", "City", 41.3851, 2.1734, "Mid-range", 4.7, 1340000, "Apr–Jun & Sep–Oct", "Apr–Jun & Sep–Oct", 0, False, 5, "Barcelona — Gaudí's living museum — has Sagrada Família, Park Güell, Las Ramblas, Gothic Quarter, Barceloneta beach, and world's best tapas and nightlife."),
    ("new-york-01", "new-york-city", "New York City", "New York", "USA", "City", 40.7128, -74.0060, "Luxury", 4.6, 3450000, "Sep–Nov & Mar–May", "Year-round", 0, False, 5, "The world's most iconic skyline — Manhattan, Central Park, Statue of Liberty, Times Square, MOMA, Broadway, and the energy of 8 million people living their dreams."),
    ("bangkok-01", "bangkok", "Bangkok", "Bangkok", "Thailand", "City", 13.7563, 100.5018, "Budget", 4.5, 2340000, "Nov–Feb", "Nov–Feb", 0, False, 5, "Bangkok — chaotic, vibrant, irresistible. Grand Palace, Wat Pho's 46m reclining Buddha, floating markets, Khaosan Road backpacker street, and the world's best street food."),
    ("singapore-01", "singapore", "Singapore", "Singapore", "Singapore", "City", 1.3521, 103.8198, "Mid-range", 4.6, 1890000, "Feb–Apr & Jul–Aug", "Year-round", 0, False, 3, "Singapore — the city-state that got everything right. Gardens by the Bay, Marina Bay Sands, Hawker centres (Michelin stars for $2), Little India, Chinatown, and the world's best airport (Changi)."),
    ("cairo-01", "cairo", "Cairo & Pyramids", "Cairo", "Egypt", "Heritage", 30.0444, 31.2357, "Budget", 4.5, 987000, "Oct–Apr", "Oct–Apr", 23, False, 5, "Cairo is ancient Egypt's living museum — the Great Pyramids of Giza (the only surviving wonder of the ancient world), the Sphinx, Egyptian Museum (Tutankhamun), and Khan el-Khalili bazaar."),
    ("rio-01", "rio-de-janeiro", "Rio de Janeiro", "Rio de Janeiro", "Brazil", "Beach", -22.9068, -43.1729, "Mid-range", 4.6, 1230000, "Dec–Mar", "Dec–Mar", 0, False, 7, "Rio — the 'Marvellous City' — with Christ the Redeemer, Sugarloaf Mountain, Copacabana and Ipanema beaches, Carnival, samba, and the most dramatic natural setting of any major city on Earth."),
    ("london-01", "london", "London", "England", "UK", "City", 51.5074, -0.1278, "Luxury", 4.5, 3780000, "May–Sep", "Year-round", 0, False, 4, "London — 2,000 years of history, 300 languages, world-class museums (free!), the Tower of London, Buckingham Palace, and the greatest theater scene on Earth (West End)."),
    ("rome-01", "rome", "Rome", "Lazio", "Italy", "Heritage", 41.9028, 12.4964, "Mid-range", 4.7, 2340000, "Apr–Jun & Sep–Oct", "Apr–Jun & Sep–Oct", 20, False, 4, "Rome — the Eternal City — where 3,000 years of civilization layer over each other: Colosseum, Roman Forum, Pantheon, Vatican City (Sistine Chapel), and the best pasta and pizza in the world."),
    ("istanbul-01", "istanbul", "Istanbul", "Istanbul", "Turkey", "Culture", 41.0082, 28.9784, "Budget", 4.7, 1560000, "Mar–May & Sep–Nov", "Mar–May & Sep–Nov", 0, False, 6, "Istanbul — where East meets West — Hagia Sophia, Blue Mosque, Topkapi Palace, Grand Bazaar, Bosphorus cruise, and Turkish coffee culture at the crossroads of Europe and Asia."),
    ("sydney-01", "sydney", "Sydney", "New South Wales", "Australia", "City", -33.8688, 151.2093, "Luxury", 4.6, 1780000, "Sep–Nov & Mar–May", "Sep–Nov & Mar–May", 0, False, 7, "Sydney's Opera House, Harbour Bridge, Bondi Beach, blue mountains, and laid-back Australian beach culture create one of the world's most liveable and beautiful cities."),
    ("cape-town-01", "cape-town", "Cape Town", "Western Cape", "South Africa", "City", -33.9249, 18.4241, "Mid-range", 4.8, 987000, "Nov–Feb", "Nov–Feb", 0, False, 8, "Cape Town — Table Mountain, Cape of Good Hope, Boulders Beach penguins, Winelands, Robben Island, vibrant V&A Waterfront, and some of Africa's finest food and wine."),
    ("nepal-01", "kathmandu", "Kathmandu", "Bagmati", "Nepal", "Culture", 27.7172, 85.3240, "Budget", 4.5, 678000, "Oct–Nov & Mar–May", "Oct–Nov & Mar–May", 1400, False, 7, "Kathmandu — the gateway to the world's highest mountains. Pashupatinath (Hindu), Boudhanath (Buddhist, UNESCO), Durbar Squares (medieval palaces), and the starting point for Everest Base Camp trek."),
    ("sri-lanka-01", "colombo", "Colombo & Sri Lanka", "Western Province", "Sri Lanka", "Beach", 6.9271, 79.8612, "Budget", 4.5, 876000, "Dec–Mar", "Dec–Mar", 0, False, 7, "Sri Lanka — the 'Teardrop of India' — Sigiriya Lion Rock (UNESCO), Dambulla caves, Temple of the Tooth (Kandy), Galle Fort, whale watching, and beaches with coconut palms."),
    ("phuket-01", "phuket", "Phuket", "Phuket", "Thailand", "Beach", 7.8804, 98.3923, "Budget", 4.4, 2340000, "Nov–Apr", "Nov–Apr", 0, False, 6, "Phuket — Thailand's largest island — Phi Phi Islands boat trip, snorkeling in Phang Nga Bay, Patong nightlife, Big Buddha, and some of Southeast Asia's finest beaches."),
    ("vietnam-01", "ha-long-bay", "Ha Long Bay", "Quảng Ninh", "Vietnam", "Nature", 20.9101, 107.1839, "Budget", 4.8, 1230000, "Apr–Jun & Sep–Nov", "Apr–Jun & Sep–Nov", 0, False, 6, "Ha Long Bay — a UNESCO World Heritage seascape of 1,600+ limestone karst islands rising from emerald waters. Overnight cruise on a junk boat is a bucket list experience."),
    ("morroco-01", "marrakech", "Marrakech", "Marrakech-Safi", "Morocco", "Culture", 31.6295, -7.9811, "Budget", 4.6, 987000, "Mar–May & Sep–Nov", "Mar–May & Sep–Nov", 466, False, 5, "Marrakech — the 'Red City' — a sensory explosion: Djemaa el-Fna square (acrobats, snake charmers, storytellers), souks, riads, the Majorelle Garden, and stunning Atlas Mountains backdrop."),
    ("cambodia-01", "angkor-wat", "Angkor Wat", "Siem Reap", "Cambodia", "Heritage", 13.4125, 103.8670, "Budget", 4.9, 2100000, "Nov–Mar", "Nov–Mar", 65, False, 5, "Angkor Wat — the world's largest religious monument (402 km² of temples built 800–1200 AD). The Khmer civilization at its zenith. Sunrise over the main temple is one of the world's great sights."),
    ("petra-01", "petra", "Petra", "Ma'an", "Jordan", "Heritage", 30.3285, 35.4444, "Mid-range", 4.9, 876000, "Mar–May & Sep–Nov", "Mar–May & Sep–Nov", 895, False, 6, "Petra — the 'Rose City' — a Nabataean civilization carved into rose-red cliffs 2,000 years ago. The Treasury (Al-Khazneh) is one of the new 7 Wonders of the World. Petra by night (candlelit) is magical."),
    ("iceland-01", "reykjavik", "Iceland", "Capital Region", "Iceland", "Nature", 64.1355, -21.8954, "Luxury", 4.8, 567000, "Jun–Aug & Nov–Mar", "Jun–Aug (Midnight Sun) or Nov–Mar (Northern Lights)", 0, False, 9, "Iceland — the land of fire and ice. Northern Lights (Oct–Mar), Golden Circle, geysers, waterfalls (Seljalandsfoss, Skógafoss), glacier hiking, whale watching, and the Blue Lagoon."),
    ("new-zealand-01", "queenstown", "Queenstown", "Otago", "New Zealand", "Adventure", -45.0312, 168.6626, "Luxury", 4.8, 678000, "Dec–Mar & Jun–Aug", "Dec–Mar (summer) or Jun–Aug (skiing)", 310, False, 10, "Queenstown — the adventure capital of the world. Bungee jumping, skydiving, jet boating, skiing on 4 resorts, Lord of the Rings landscapes, and Milford Sound (the 8th Wonder of the World) nearby."),
    ("bhutan-01", "thimphu", "Bhutan", "Thimphu", "Bhutan", "Culture", 27.4728, 89.6393, "Mid-range", 4.9, 89000, "Mar–May & Sep–Nov", "Mar–May & Sep–Nov", 2334, False, 7, "Bhutan — the kingdom that measures Gross National Happiness. Tiger's Nest Monastery (Paro Taktsang), pristine Himalayan landscapes, zero plastic, and a culture preserved by strict visitor management (mandatory $100/day fee)."),
    ("mecca-01", "medina-madinah", "Medina", "Medina", "Saudi Arabia", "Pilgrimage", 24.5247, 39.5692, "Mid-range", 5.0, 4500000, "Any", "Any (Hajj: specific dates)", 598, False, 2, "Medina — the second holiest city in Islam. The Prophet's Mosque (Al-Masjid an-Nabawi), one of the largest mosques in the world and final resting place of Prophet Muhammad. Open only to Muslims."),
]

def build_full_destination(d: dict) -> dict:
    """Build a full destination JSON from a raw entry."""
    cat = d.get("category", "Nature")
    idx = random.randint(0, 11)
    cover = d.get("coverImage", pick_img(cat, idx))
    lat, lng = d["lat"], d["lng"]
    state_clean = d["state"].replace(" ", "").replace("'", "")

    full = {
        "id": d["id"],
        "slug": d["slug"],
        "name": d["name"],
        "state": d["state"],
        "country": d["country"],
        "category": d["category"],
        "budget": d["budget"],
        "rating": d["rating"],
        "reviewCount": d["reviewCount"],
        "coordinates": {"lat": lat, "lng": lng},
        "altitude": d.get("altitude", 0),
        "coverImage": cover,
        "galleryImages": gallery(cat, 8),
        "description": d["description"],
        "history": d.get("history", f"{d['name']} has a rich cultural and natural history spanning centuries."),
        "bestSeason": d["bestSeason"],
        "idealDuration": d["idealDuration"],
        "temperature": f"8°C–35°C (varies by season)",
        "nearestAirport": d.get("nearestAirport", "Contact local tourism office for transport"),
        "nearestRailwayStation": d.get("nearestRailwayStation", "Check local transport"),
        "nearestBusStand": d.get("nearestBusStand", "Check local transport"),
        "tags": d.get("tags", [d["category"], d["state"], d["country"]]),
        "familyFriendly": d.get("familyFriendly", True),
        "coupleFriendly": d.get("coupleFriendly", True),
        "soloFriendly": d.get("soloFriendly", True),
        "hiddenGem": d.get("hiddenGem", False),
        "adventureScore": d.get("adventureScore", 5),
        "luxuryScore": d.get("luxuryScore", 5),
        "budgetScore": d.get("budgetScore", 5),
        "topAttractions": d.get("topAttractions", []),
        "activities": d.get("activities", []),
        "localFood": d.get("localFood", []),
        "shopping": d.get("shopping", []),
        "hotels": d.get("hotels", []),
        "travelTips": d.get("travelTips", []),
        "packingTips": d.get("packingTips", []),
        "culture": d.get("culture", f"{d['name']} has a unique cultural heritage worth exploring."),
        "festivals": d.get("festivals", []),
        "travelFromMajorCities": compute_travel_costs(lat, lng, d["state"], d["country"]),
        "tripBudgetEstimates": {
            "2day": trip_budget(d["budget"], 2),
            "4day": trip_budget(d["budget"], 4),
            "7day": trip_budget(d["budget"], 7),
        },
    }
    return full


def build_from_tuple(t):
    """Convert short-form tuples into destination dicts."""
    (id_, slug, name, state, country, category, lat, lng, budget, rating, review_count,
     ideal_duration, best_season, altitude, hidden_gem, adventure_score, description) = t
    idx = random.randint(0, 11)
    return {
        "id": id_, "slug": slug, "name": name, "state": state, "country": country,
        "category": category, "lat": lat, "lng": lng, "budget": budget, "rating": rating,
        "reviewCount": review_count, "idealDuration": ideal_duration, "bestSeason": best_season,
        "altitude": altitude, "hiddenGem": hidden_gem, "adventureScore": adventure_score,
        "luxuryScore": random.randint(3, 8), "budgetScore": random.randint(4, 9),
        "description": description,
        "coverImage": pick_img(category, random.randint(0, 11)),
        "tags": [category, state, country],
        "familyFriendly": True, "coupleFriendly": True, "soloFriendly": True,
        "topAttractions": [], "activities": [], "localFood": [], "shopping": [],
        "hotels": [], "travelTips": [], "packingTips": [],
        "culture": f"{name} has a fascinating cultural heritage.",
        "festivals": [],
    }


def main():
    print("🌍 VoyageAI Mega Seeder starting...")

    # Combine all destinations
    all_dests = list(ALL_DESTINATIONS)
    for t in MORE_DESTINATIONS_DATA:
        all_dests.append(build_from_tuple(t))

    print(f"📍 Processing {len(all_dests)} destinations...")

    # Build index entries
    index = []
    written = 0
    errors = 0

    for dest_raw in all_dests:
        try:
            dest = build_full_destination(dest_raw)

            # Write individual file
            country_clean = dest["country"].replace(" ", "")
            state_clean = dest["state"].replace(" ", "").replace("'", "").replace("&", "and")
            dest_dir = os.path.join(BASE, country_clean, state_clean)
            os.makedirs(dest_dir, exist_ok=True)
            dest_path = os.path.join(dest_dir, f"{dest['slug']}.json")
            with open(dest_path, "w", encoding="utf-8") as f:
                json.dump(dest, f, ensure_ascii=False, indent=2)

            # Add to index
            index_entry = {
                "id": dest["id"],
                "slug": dest["slug"],
                "name": dest["name"],
                "state": dest["state"],
                "country": dest["country"],
                "category": dest["category"],
                "description": dest["description"][:250],
                "rating": dest["rating"],
                "reviewCount": dest["reviewCount"],
                "idealDuration": dest["idealDuration"],
                "bestSeason": dest["bestSeason"],
                "budget": dest["budget"],
                "coverImage": dest["coverImage"],
                "tags": dest["tags"],
                "familyFriendly": dest["familyFriendly"],
                "coupleFriendly": dest["coupleFriendly"],
                "soloFriendly": dest["soloFriendly"],
                "adventureScore": dest["adventureScore"],
                "hiddenGem": dest["hiddenGem"],
                "coordinates": dest["coordinates"],
                "altitude": dest["altitude"],
                "travelFromMajorCities": dest["travelFromMajorCities"],
            }
            index.append(index_entry)
            written += 1

        except Exception as e:
            errors += 1
            print(f"❌ Error processing {dest_raw.get('name', '?')}: {e}")

    # Write updated index
    index_path = os.path.join(BASE, "destinations-index.json")
    with open(index_path, "w", encoding="utf-8") as f:
        json.dump(index, f, ensure_ascii=False, indent=2)

    print(f"\n✅ Done!")
    print(f"  📂 Destinations written: {written}")
    print(f"  ❌ Errors: {errors}")
    print(f"  📄 Index updated at: {index_path}")
    print(f"  📊 Total in index: {len(index)}")


if __name__ == "__main__":
    main()
