/* ==========================================================================
   WANDERVISTA TRAVEL - INTERACTIVE JAVASCRIPT
   ========================================================================== */

/* --- MOCK DATABASE (DESTINATIONS & PACKAGES) --- */
const DESTINATIONS = [
    {
        id: "maldives",
        name: "Maldives Paradise",
        category: "beach",
        rating: 4.9,
        reviews: 142,
        price: 109999,
        image: "assets/images/dest_beach.png",
        description: "Experience the ultimate luxury in overwater villas, crystal clear waters, and vibrant marine life.",
        duration: "7 Days",
        included: ["5-Star Resort", "All Meals", "Scuba Diving", "Airport Transfers"],
        highlights: ["Overwater Bungalow Stay", "Private Sunset Cruise", "Snorkeling with Sea Turtles"],
        itinerary: [
            { day: 1, title: "Arrival & Lagoon Check-in", desc: "Arrive at Male Airport, speed boat transfer to your private villa resort. Relax on the white sand." },
            { day: 2, title: "Snorkeling & Marine Life Tour", desc: "Guided snorkeling tour of the house reef. Spot colorful coral reefs and exotic fish." },
            { day: 3, title: "Private Island Picnic", desc: "Enjoy a private chef-prepared lunch on an uninhabited sandbank surrounded by turquoise water." },
            { day: 4, title: "Spa Day & Wellness", desc: "A relaxing day featuring standard balinese massages and wellness treatments overlooking the ocean." },
            { day: 5, title: "Sunset Cruise & Dolphin Watching", desc: "Sail on a luxury yacht, enjoy champagne, and watch dolphins." },
            { day: 6, title: "Water Sports & Leisure", desc: "Try jet skiing, windsurfing, or simply relax at the infinity pool." },
            { day: 7, title: "Departure", desc: "Final morning swim, followed by speedboat transfer back to Male Airport." }
        ]
    },
    {
        id: "swiss-alps",
        name: "Swiss Alps Explorer",
        category: "adventure",
        rating: 4.8,
        reviews: 98,
        price: 124999,
        image: "assets/images/dest_adventure.png",
        description: "Conquer epic mountain trails, witness stunning glacier peaks, and experience alpine luxury.",
        duration: "6 Days",
        included: ["Alpine Lodge", "Daily Breakfast", "Hiking Passes", "Gear Rental"],
        highlights: ["Glacier Express Ride", "Guided Summit Climb", "Thermal Spa Relaxation"],
        itinerary: [
            { day: 1, title: "Arrival in Zermatt", desc: "Check-in at your mountain view chalet. Evening stroll through the car-free village." },
            { day: 2, title: "Matterhorn Trail Hiking", desc: "Guided scenic hike around the Matterhorn lakes. Panoramic view of 4,000m peaks." },
            { day: 3, title: "Glacier Paradise Excursion", desc: "Take the highest cable car in Europe to the Glacier Palace. Ice caves exploration." },
            { day: 4, title: "Canyoning & Rock Climbing", desc: "Half-day adrenaline rush canyoning in gorges, followed by beginner-friendly climbing." },
            { day: 5, title: "Thermal Spa & Fondue Night", desc: "Soak in hot alpine springs, followed by an authentic Swiss cheese fondue dinner." },
            { day: 6, title: "Departure", desc: "Scenic train ride back to Zurich for your return flight." }
        ]
    },
    {
        id: "tokyo-neon",
        name: "Tokyo Neon Nights",
        category: "city",
        rating: 4.7,
        reviews: 115,
        price: 91999,
        image: "assets/images/dest_city.png",
        description: "Explore the futuristic city streets, historical temples, and world-class culinary wonders.",
        duration: "5 Days",
        included: ["Boutique Hotel", "Local Guide", "Metro Pass", "Food Tasting Tour"],
        highlights: ["Shibuya Crossing View", "Senso-ji Temple Tour", "Robot Show & Sushi Dining"],
        itinerary: [
            { day: 1, title: "Arrival & Neon Welcome", desc: "Transfer to Shinjuku. Evening walking tour of neon-lit streets and Golden Gai." },
            { day: 2, title: "Old Meets New Tokyo", desc: "Morning visit to Senso-ji Temple, afternoon shopping in futuristic Akihabara." },
            { day: 3, title: "Mt. Fuji Day Trip", desc: "Express bus to Lake Kawaguchiko. Incredible views of Mt. Fuji, cable car ride." },
            { day: 4, title: "Culinary Sushi Masterclass", desc: "Learn to roll sushi from a Michelin-starred chef, followed by a Tsukiji outer market food walk." },
            { day: 5, title: "TeamLab Borderless & Departure", desc: "Immerse in digital art installations at teamLab, before afternoon airport transfer." }
        ]
    },
    {
        id: "costa-rica",
        name: "Costa Rica Rainforest",
        category: "nature",
        rating: 4.9,
        reviews: 87,
        price: 82999,
        image: "assets/images/dest_nature.png",
        description: "Immerse in lush jungles, encounter exotic wildlife, and soak in natural hot springs.",
        duration: "8 Days",
        included: ["Eco Lodge Stay", "Wildlife Guide", "National Park Fees", "Zip-line Canopy"],
        highlights: ["Arenal Volcano Trek", "Cloud Forest Zip-lining", "Sloth & Toucan Spotting"],
        itinerary: [
            { day: 1, title: "Arrival in San Jose", desc: "Transfer to Arenal region. Welcome dinner in view of the active Arenal Volcano." },
            { day: 2, title: "Rainforest Hanging Bridges", desc: "Hike through canopy suspension bridges, look for monkeys, sloths, and toucans." },
            { day: 3, title: "La Fortuna Waterfall Swim", desc: "Descend into the canyon to swim in the pool of a majestic 70m waterfall." },
            { day: 4, title: "Arenal Volcano Lava Trek", desc: "Walk on historical lava flows, followed by natural volcanic hot springs bath." },
            { day: 5, title: "Monteverde Cloud Forest", desc: "Travel to Monteverde. Night tour of the forest to spot nocturnal creatures." },
            { day: 6, title: "Zip-lining canopy tour", desc: "Adrenaline-filled zip lines over the forest canopy, featuring a tarzan swing." },
            { day: 7, title: "Manuel Antonio Beach Day", desc: "Travel to the coast. Relax on tropical beaches where the jungle meets the ocean." },
            { day: 8, title: "San Jose Transfer & Departure", desc: "Depart for San Jose for your homeward bound flights." }
        ]
    },
    {
        id: "amalfi-luxury",
        name: "Amalfi Coast Luxury",
        category: "luxury",
        rating: 4.9,
        reviews: 130,
        price: 159999,
        image: "assets/images/dest_luxury.png",
        description: "Sail past dramatic coastal cliffs, wander pastel villages, and dine in luxury overlooking the sea.",
        duration: "7 Days",
        included: ["Cliffside Suite", "Private Skipper", "Michelin Dining", "Wine Tasting"],
        highlights: ["Capri Yacht Charter", "Positano Cliffwalk", "Limoncello Masterclass"],
        itinerary: [
            { day: 1, title: "Arrival in Naples & Positano", desc: "Private car transfer to Positano. Check-in to your luxury cliffside hotel." },
            { day: 2, title: "Positano Village Exploration", desc: "Stroll down historic streets, boutique shopping, and relax at Spiaggia Grande." },
            { day: 3, title: "Capri Private Yacht Charter", desc: "Private luxury boat tour to Capri. Visit the Blue Grotto and swim in coves." },
            { day: 4, title: "Path of the Gods Hike", desc: "Breathtaking hike high above the coastline with panoramic views." },
            { day: 5, title: "Ravello & Limoncello Crafting", desc: "Visit Villa Cimbrone in Ravello, followed by an organic Limoncello cooking class." },
            { day: 6, title: "Pompeii & Wine Tour", desc: "Guided tour of ancient Pompeii ruins, followed by lunch at a vineyard." },
            { day: 7, title: "Departure", desc: "Private chauffeur transfer back to Naples Airport." }
        ]
    },
    {
        id: "kerala-backwaters",
        name: "Kerala Backwaters & Canals",
        category: "nature",
        rating: 4.8,
        reviews: 94,
        price: 65999,
        image: "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?w=600&auto=format&fit=crop&q=80",
        description: "Float in absolute tranquility on traditional houseboats along scenic palm-fringed backwaters.",
        duration: "6 Days",
        included: ["Luxury Houseboat", "All Traditional Meals", "Spice Village Tour", "Ayurvedic Spa Session"],
        highlights: ["Overnight Backwater Cruise", "Fort Kochi Kathakali Dance Show", "Tea Plantation Walk"],
        itinerary: [
            { day: 1, title: "Arrival in Cochin", desc: "Transfer to Fort Kochi boutique hotel. Evening heritage walks and Chinese fishing net views." },
            { day: 2, title: "Munnar Tea Hills Transfer", desc: "Scenic mountain drive past waterfalls to Munnar. Stay in a luxury treehouse resort." },
            { day: 3, title: "Tea Plantations & Valleys", desc: "Explore organic tea estates, visit the tea museum, and witness a colonial-style tea tasting." },
            { day: 4, title: "Houseboat Check-in & Cruise", desc: "Transfer to Alleppey. Board your private luxury Kettuvallam (wooden houseboat). Float past canals." },
            { day: 5, title: "Village life & Kumarakom", desc: "Disembark at Kumarakom bird sanctuary resort. Rejuvenate with standard Ayurvedic oil massage." },
            { day: 6, title: "Cochin Departure", desc: "Check out and private vehicle transfer back to Cochin International Airport." }
        ]
    },
    {
        id: "ladakh-adventure",
        name: "Ladakh High Passes",
        category: "adventure",
        rating: 4.9,
        reviews: 76,
        price: 74999,
        image: "https://images.unsplash.com/photo-1590050752117-238cb0612b1b?w=600&auto=format&fit=crop&q=80",
        description: "Traverse high altitude mountain routes, explore ancient monasteries, and see pangong lake.",
        duration: "7 Days",
        included: ["Boutique Camps", "Inner Line Passes", "4x4 Private SUV", "Mountain Guide"],
        highlights: ["Khardung La Pass Crossing", "Pangong Lake Camping", "Hemis Monastery Chants"],
        itinerary: [
            { day: 1, title: "Leh Arrival & Rest", desc: "Fly into Leh airport. Day completely dedicated to acclimatization at 11,500 feet. Enjoy hot tea." },
            { day: 2, title: "Leh Palace & Shanti Stupa", desc: "Afternoon sightseeing of Leh city highlights, concluding with sunset views from Shanti Stupa." },
            { day: 3, title: "Leh to Nubra Valley", desc: "Drive across Khardung La, one of the highest motorable passes in the world (17,582 ft). Disembark at Diskit." },
            { day: 4, title: "Sand Dunes & Double-Humped Camels", desc: "Ride Bactrian camels on Hunder sand dunes. Explore active Buddhist monasteries." },
            { day: 5, title: "Nubra to Pangong Tso", desc: "Drive along the Shyok River to Pangong Lake. Admire the lake's color-shifting turquoise water." },
            { day: 6, title: "Pangong to Leh", desc: "Drive back to Leh via Chang La pass. Evening souvenir shopping in local Leh markets." },
            { day: 7, title: "Departure", desc: "Early morning transfer to Leh Airport for your onward flight." }
        ]
    },
    {
        id: "taj-heritage",
        name: "Taj Mahal & Rajasthan",
        category: "city",
        rating: 4.9,
        reviews: 165,
        price: 82999,
        image: "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=600&auto=format&fit=crop&q=80",
        description: "Explore the Golden Triangle of India, featuring historical forts, royal palaces, and the Taj Mahal.",
        duration: "6 Days",
        included: ["Heritage Palace Hotel", "Private Guide", "Monument Entry Passes", "Tonga Ride"],
        highlights: ["Sunrise Taj Mahal Visit", "Jaipur Amber Fort Tour", "Delhi Street Food Walk"],
        itinerary: [
            { day: 1, title: "Arrival in Delhi", desc: "Welcome to India! Private transfer to your luxury hotel in New Delhi." },
            { day: 2, title: "Delhi Old & New Highlights", desc: "Explore Jama Masjid, rickshaw ride in Chandni Chowk, drive past Parliament House." },
            { day: 3, title: "Delhi to Agra Fort", desc: "Express highway drive to Agra. Check-in and explore the red sandstone Agra Fort." },
            { day: 4, title: "Taj Mahal Sunrise & Jaipur", desc: "Witness the Taj Mahal during sunrise. Continue drive to the pink city of Jaipur." },
            { day: 5, title: "Amber Fort & Hawa Mahal", desc: "Elephant-style jeep ride to Amber Fort. Photography at the Palace of Winds (Hawa Mahal)." },
            { day: 6, title: "Jaipur to Delhi Departure", desc: "Explore City Palace. Return drive to Delhi International Airport for departures." }
        ]
    },
    {
        id: "goa-beach",
        name: "Goa Sands & Resorts",
        category: "beach",
        rating: 4.7,
        reviews: 89,
        price: 57999,
        image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&auto=format&fit=crop&q=80",
        description: "Relax on palm-covered beaches, explore Portuguese architecture, and enjoy private cruises.",
        duration: "5 Days",
        included: ["Beach Resort Stay", "Sunset Dinner Cruise", "Heritage Walks", "Airport Transfers"],
        highlights: ["Private Yacht Charter", "Dudhsagar Waterfall Jeep Trek", "Old Goa Cathedral Tour"],
        itinerary: [
            { day: 1, title: "Arrival in Goa", desc: "Transfer to your luxury beach resort in South Goa. Rest on private sun loungers." },
            { day: 2, title: "Old Goa Heritage Walk", desc: "Visit Basilica of Bom Jesus, Se Cathedral, and walk through colorful Latin quarters of Fontainhas." },
            { day: 3, title: "Private Yacht & Beach Dining", desc: "Settle into a 3-hour private yacht cruise. Evening candle-lit seafood dinner on the beach." },
            { day: 4, title: "Water Sports & Spice Farm", desc: "Optional parasailing or jet skiing, followed by organic lunch at a local spice plantation." },
            { day: 5, title: "Departure", desc: "Final morning beach stroll and transfer to Dabolim/Mopa Airport." }
        ]
    },
    {
        id: "munnar-tea",
        name: "Munnar Tea Hills",
        category: "nature",
        rating: 4.8,
        reviews: 62,
        price: 49999,
        image: "https://images.unsplash.com/photo-1517260911058-0fcfd733702f?w=600&auto=format&fit=crop&q=80",
        description: "Breathe fresh mountain air, stroll in green tea estates, and sleep in mist-covered valleys.",
        duration: "4 Days",
        included: ["Luxury Hill Chalet", "Tea Tasting Tour", "Guided Forest Trek", "All Breakfasts"],
        highlights: ["Eravikulam National Park", "Mattupetty Lake Boat Ride", "Spice Plantation Walks"],
        itinerary: [
            { day: 1, title: "Cochin to Munnar Drive", desc: "Enjoy a scenic drive past Valara waterfalls, arriving at your mist-covered luxury chalet." },
            { day: 2, title: "Tea Estate Walk & Tasting", desc: "Take a guided walk through rolling tea bushes. Savor fresh white, green, and black tea blends." },
            { day: 3, title: "Wildlife Spotting Peak", desc: "Visit Rajamalai peak to spot the endangered Nilgiri Tahr mountain goat. Lake boat ride." },
            { day: 4, title: "Departure", desc: "Morning mountain breakfast, drive back to Cochin for flights." }
        ]
    },
    {
        id: "varanasi-spiritual",
        name: "Varanasi Heritage",
        category: "city",
        rating: 4.8,
        reviews: 104,
        price: 39999,
        image: "https://images.unsplash.com/photo-1561361513-2d000a50f0db?w=600&auto=format&fit=crop&q=80",
        description: "Immerse in the spiritual core of India with ancient Ganga river rituals and heritage walks.",
        duration: "4 Days",
        included: ["Heritage Haveli Stay", "Private Boat Rides", "Sarnath Excursion", "Guided Rituals Tour"],
        highlights: ["Evening Ganga Aarti Ritual", "Sunrise Boat Ride", "Weavers Colony Silk Tour"],
        itinerary: [
            { day: 1, title: "Arrival & Evening Aarti", desc: "Transfer to your luxury Haveli. Watch the magical Ganga Aarti from a private boat." },
            { day: 2, title: "Sunrise Row & Old City", desc: "Take a quiet sunrise row boat ride. Walk historical alleys of Kashi Vishwanath temple." },
            { day: 3, title: "Sarnath Buddhist Excursion", desc: "Visit Sarnath where Buddha gave his first sermon. See ancient Ashoka pillars." },
            { day: 4, title: "Silk weaving & Departure", desc: "Watch master weavers create Banarasi silk sarees, followed by airport transfer." }
        ]
    },
    {
        id: "hampi-ruins",
        name: "Hampi Ruins & Boulders",
        category: "adventure",
        rating: 4.7,
        reviews: 55,
        price: 45999,
        image: "https://images.unsplash.com/photo-1600100397608-f010e47fa188?w=600&auto=format&fit=crop&q=80",
        description: "Step back in time among stone chariots, palace ruins, and unique bouldering landscapes.",
        duration: "5 Days",
        included: ["Eco Palace Resort", "Coracle River Ride", "Bicycle Rental", "Heritage Archeologist Guide"],
        highlights: ["Vijaya Vittala Temple Tour", "Sunset on Matanga Hill", "Sanapur Lake Cliff Jumping"],
        itinerary: [
            { day: 1, title: "Arrival & Check-in", desc: "Arrive at Jindal Airport/Hampi. Check-in to a luxury resort mimicking ancient palaces." },
            { day: 2, title: "Virupaksha & Matanga Hill", desc: "Explore the ancient active Virupaksha temple, hike Matanga Hill for panoramic sunset views." },
            { day: 3, title: "Stone Chariot & Royal Center", desc: "Guided tour of Vijaya Vittala temple and its iconic stone chariot. See Queens Bath." },
            { day: 4, title: "Coracle Boat Ride & Boulders", desc: "Ride circular coracle boats across Tungabhadra River. Explore boulder fields." },
            { day: 5, title: "Departure", desc: "Final temple photography walk and transfer to airport." }
        ]
    },
    {
        id: "andaman-luxury",
        name: "Andaman Islands Resort",
        category: "luxury",
        rating: 4.9,
        reviews: 95,
        price: 99999,
        image: "https://images.unsplash.com/photo-1589136775551-344a8b90a6e7?w=600&auto=format&fit=crop&q=80",
        description: "Bask in tropical bliss on private beaches, coral reefs, and luxury island resorts.",
        duration: "6 Days",
        included: ["Beachfront Villa", "Ferry Tickets", "Scuba Diving session", "Island Cruises"],
        highlights: ["Radhanagar Beach Sunset", "Private Reef Snorkeling", "Havelock Island Cruise"],
        itinerary: [
            { day: 1, title: "Arrival in Port Blair", desc: "Arrive and transfer to luxury resort. Private tour of the historical Cellular Jail." },
            { day: 2, title: "Catamaran Ferry to Havelock", desc: "Board high-speed cruise catamaran to Havelock Island. check-in at beachfront villa." },
            { day: 3, title: "Scuba Diving & Radhanagar", desc: "Guided scuba diving session. Relax on Radhanagar Beach, voted among Asia's best." },
            { day: 4, title: "snorkeling at Elephant Beach", desc: "Speedboat ride to Elephant beach for private snorkeling amongst colorful corals." },
            { day: 5, title: "Neil Island Eco Retreat", desc: "Ferry to Neil Island. Explore natural rock bridge formations and quiet sandy bays." },
            { day: 6, title: "Return & Port Blair Departure", desc: "Ferry back to Port Blair for your flight home." }
        ]
    },
    {
        id: "ranthambore-safari",
        name: "Ranthambore Jungle Safari",
        category: "nature",
        rating: 4.8,
        reviews: 88,
        price: 57999,
        image: "https://images.unsplash.com/photo-1602491453979-54a3d4886fa0?w=600&auto=format&fit=crop&q=80",
        description: "Embark on jeep safaris to spot Bengal tigers roaming free around ancient fortress ruins.",
        duration: "4 Days",
        included: ["Luxury Jungle Glamping", "2 Private Safaris", "Fort Entrance Pass", "All Meals"],
        highlights: ["Bengal Tiger Sightings", "Ranthambore Fort Trek", "Guided Nature Walks"],
        itinerary: [
            { day: 1, title: "Arrival & Luxury Camp", desc: "Check-in to a luxury canvas tent camp. Settle in and enjoy Rajasthani tribal dances." },
            { day: 2, title: "Morning & Afternoon Safaris", desc: "Two game drives in an open 4x4 Gypsy. Look for leopards, sloth bears, and tigers." },
            { day: 3, title: "Fort Trek & Local Crafts", desc: "Hike up the massive 10th-century Ranthambore Fort. Visit a local women's craft cooperative." },
            { day: 4, title: "Departure", desc: "Final breakfast, drive to Jaipur Airport for departure flights." }
        ]
    },
    {
        id: "kashmir-valley",
        name: "Kashmir Valley Lakes",
        category: "nature",
        rating: 4.9,
        reviews: 112,
        price: 70999,
        image: "https://images.unsplash.com/photo-1566228015668-4c45dbc4e2f5?w=600&auto=format&fit=crop&q=80",
        description: "Stay in luxury houseboats on Dal Lake and hike through pine valleys in Gulmarg.",
        duration: "6 Days",
        included: ["Luxury Dal Lake Houseboat", "Gondola Lift Tickets", "Shikara Boat Rides", "Pony Trek Guide"],
        highlights: ["Dal Lake Shikara Row", "Gulmarg Snow Gondola", "Mughal Garden Tours"],
        itinerary: [
            { day: 1, title: "Srinagar & Houseboat Check-in", desc: "Fly to Srinagar. Board a grand, intricately carved wooden houseboat. Sunset Shikara ride." },
            { day: 2, title: "Mughal Gardens Tour", desc: "Explore royal gardens of Shalimar and Nishat Baghs built by Mughal emperors." },
            { day: 3, title: "Srinagar to Gulmarg Alpine", desc: "Drive to Gulmarg hill resort. Check-in and take a Gondola ride to Apharwat peak." },
            { day: 4, title: "Pahalgam Valley Meadows", desc: "Travel to Pahalgam (Valley of Shepherds). Walk along Lidder river streams." },
            { day: 5, title: "Srinagar Craft Walk", desc: "Return to Srinagar. Explore artisan workshops carving walnuts, weaving pashmina shawls." },
            { day: 6, title: "Departure", desc: "Final tea overlooking the lake, transfer to Srinagar airport." }
        ]
    },
    {
        id: "paris-romance",
        name: "Parisian Romance",
        category: "city",
        rating: 4.8,
        reviews: 178,
        price: 115999,
        image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600&auto=format&fit=crop&q=80",
        description: "Experience the romance, world-class museum galleries, and gourmet dining of Paris.",
        duration: "5 Days",
        included: ["Boutique Hotel Suite", "Seine River Dinner Cruise", "Louvre Museum Passes", "Private Tour Guide"],
        highlights: ["Eiffel Tower VIP Access", "Palace of Versailles Tour", "Montmartre Artist Walk"],
        itinerary: [
            { day: 1, title: "Arrival & Seine Cruise", desc: "Arrive in Paris, transfer to your hotel. Savor gourmet dinner on a glass cruise on the Seine." },
            { day: 2, title: "Eiffel & Louvre Masterpieces", desc: "Skip the line to Eiffel's summit, followed by a private guided tour of the Louvre museum." },
            { day: 3, title: "Palace of Versailles", desc: "Explore the Hall of Mirrors and royal gardens of King Louis XIV outside the city." },
            { day: 4, title: "Montmartre & Pastries", desc: "Walk past the Sacré-Cœur basilica, see artists at work, and enjoy French pastry tasting." },
            { day: 5, title: "Departure", desc: "Morning shopping along Champs-Élysées, followed by airport transfer." }
        ]
    },
    {
        id: "serengeti-safari",
        name: "Serengeti Wildlife Safari",
        category: "nature",
        rating: 4.9,
        reviews: 125,
        price: 149999,
        image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=600&auto=format&fit=crop&q=80",
        description: "Witness the Great Migration, spot the Big Five, and sleep under stars in luxury camps.",
        duration: "6 Days",
        included: ["Luxury Safari Lodges", "All Meals & Game Drives", "Airport Charter Flights", "Park Conservation Fees"],
        highlights: ["Ngorongoro Crater Tour", "Hot Air Balloon Safari", "Big Five Game Tracking"],
        itinerary: [
            { day: 1, title: "Fly to Serengeti Park", desc: "Charter flight from Arusha to Serengeti airstrip. Settle into your luxury wilderness lodge." },
            { day: 2, title: "Full Day Big Five Safari", desc: "Track lions, leopards, rhinos, elephants, and cape buffaloes with expert trackers." },
            { day: 3, title: "Ngorongoro Crater Drive", desc: "Descend into the massive volcanic caldera to witness a self-contained wildlife haven." },
            { day: 4, title: "Hot Air Balloon Sunrise", desc: "Float over the savanna during sunrise, followed by a champagne bush breakfast." },
            { day: 5, title: "Maasai Village Cultural Meet", desc: "Meet local Maasai tribe members, learn about their pastoral lifestyle and dances." },
            { day: 6, title: "Departure", desc: "Final short morning game drive, fly back to Arusha for outbound flights." }
        ]
    },
    {
        id: "santorini-caldera",
        name: "Santorini Caldera Escapes",
        category: "luxury",
        rating: 4.9,
        reviews: 154,
        price: 139999,
        image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=600&auto=format&fit=crop&q=80",
        description: "Admire white-washed villages, blue domes, and breathtaking caldera sunsets in Greece.",
        duration: "6 Days",
        included: ["Cliffside Cave Villa", "Private Catamaran Cruise", "Wine Tasting Tour", "Airport Transfers"],
        highlights: ["Oia Sunset View", "Volcano & Hot Springs Swim", "Traditional Village Walks"],
        itinerary: [
            { day: 1, title: "Arrival in Santorini", desc: "Transfer to your cliffside cave villa in Oia. Swim in your private heated plunge pool." },
            { day: 2, title: "Oia Village Exploration", desc: "Stroll blue-domed alleys, browse local art boutiques, and secure early dinner spots for the sunset." },
            { day: 3, title: "Catamaran Sailing Cruise", desc: "Settle into a luxury catamaran cruise. Swim in hot springs, enjoy a greek BBQ onboard." },
            { day: 4, title: "Volcanic Wine Tasting", desc: "Visit three historic wineries and taste white wines grown in unique volcanic soils." },
            { day: 5, title: "Akrotiri Ancient Ruins", desc: "Explore the bronze-age prehistoric town of Akrotiri, preserved under volcanic ash." },
            { day: 6, title: "Departure", desc: "Final morning coffee looking over the Aegean sea, transfer to Santorini airport." }
        ]
    },
    {
        id: "queenstown-active",
        name: "Queenstown Active Adventure",
        category: "adventure",
        rating: 4.8,
        reviews: 93,
        price: 129999,
        image: "https://images.unsplash.com/photo-1507699622108-4be3aac695ad?w=600&auto=format&fit=crop&q=80",
        description: "Get your heart racing with bungee jumps, jet boat tours, and hiking in New Zealand.",
        duration: "5 Days",
        included: ["Luxury Alpine Lodge", "Milford Sound Flight", "Jet Boat Ticket", "Bungee Jump Pass"],
        highlights: ["Shotover Jet Boat Ride", "Milford Sound Fly/Cruise", "Kawarau Bridge Bungee"],
        itinerary: [
            { day: 1, title: "Arrival in Queenstown", desc: "Arrive at New Zealand's adventure capital. Check-in to an alpine resort." },
            { day: 2, title: "Jet Boat & Bungee Jump", desc: "Ride the Shotover Jet through canyon walls, then jump off the Kawarau Bungee bridge." },
            { day: 3, title: "Milford Sound Fly & Cruise", desc: "Take a scenic flight over glacier peaks, board a catamaran cruise past waterfalls." },
            { day: 4, title: "Skyline Gondola & Trekking", desc: "Ride the gondola to Bob's Peak, play Luge rides, and hike Ben Lomond mountain trails." },
            { day: 5, title: "Departure", desc: "Morning stroll along Lake Wakatipu, followed by airport transfer." }
        ]
    },
    {
        id: "machu-picchu",
        name: "Machu Picchu Inca Trail",
        category: "adventure",
        rating: 4.9,
        reviews: 142,
        price: 104999,
        image: "https://images.unsplash.com/photo-1587595431973-160d0d94add1?w=600&auto=format&fit=crop&q=80",
        description: "Hike the ancient paths of the Incas to emerge at the legendary Sun Gate.",
        duration: "6 Days",
        included: ["Glamping Tents / Hotels", "Train Tickets (Vistadome)", "Site Entry Passes", "Local Quechua Guide"],
        highlights: ["Classic Inca Trail Hike", "Machu Picchu Citadel Tour", "Sacred Valley Exploration"],
        itinerary: [
            { day: 1, title: "Arrival in Cusco", desc: "Acclimatize in Cusco (11,152 ft) with local coca tea. Savor Andean cuisine." },
            { day: 2, title: "Sacred Valley Tour", desc: "Explore salt mines of Maras, ancient agricultural circles of Moray. Stay in Ollantaytambo." },
            { day: 3, title: "Inca Trail Trek Start", desc: "Begin trekking along the Urubamba River. Camp in luxury tents with private chef." },
            { day: 4, title: "Dead Womans Pass Crossing", desc: "Cross the highest pass of the trek at 13,828 ft. Admire grand cloud forest views." },
            { day: 5, title: "Sun Gate to Machu Picchu", desc: "Arrive at Intipunku (Sun Gate) for your first view of Machu Picchu. Hotel stay." },
            { day: 6, title: "Citadel Tour & Return", desc: "In-depth guided tour of the stone citadel. Return to Cusco via Vistadome train." }
        ]
    },
    {
        id: "new-york",
        name: "New York Skyline",
        category: "city",
        rating: 4.7,
        reviews: 188,
        price: 95999,
        image: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=600&auto=format&fit=crop&q=80",
        description: "Wander Broadway avenues, explore Central Park, and watch Manhattan lights glow from skyscrapers.",
        duration: "5 Days",
        included: ["Manhattan Luxury Suite", "Broadway Show Tickets", "Helicopter Flight Pass", "Empire State Access"],
        highlights: ["Manhattan Helicopter Tour", "Broadway Musical Show", "Central Park Bike Tour"],
        itinerary: [
            { day: 1, title: "Arrival & Times Square Lights", desc: "Arrive at JFK/Laguardia, private transfer to Midtown hotel. Night walk around Times Square." },
            { day: 2, title: "Empire State & Central Park", desc: "Visit Empire State observatory deck, afternoon guided bike tour of Central Park." },
            { day: 3, title: "Statue of Liberty & Broadway", desc: "Ferry to Liberty & Ellis Island. Evening VIP seats at a popular Broadway show." },
            { day: 4, title: "Helicopter Tour & High Line", desc: "Soar over Manhattan in a luxury helicopter. Walk the historic elevated High Line park." },
            { day: 5, title: "Departure", desc: "Morning shopping on Fifth Avenue, followed by private airport transfer." }
        ]
    },
    {
        id: "bora-bora",
        name: "Bora Bora Lagoons",
        category: "luxury",
        rating: 5.0,
        reviews: 95,
        price: 165999,
        image: "https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=600&auto=format&fit=crop&q=80",
        description: "Experience absolute paradise with turquoise South Pacific lagoons, reefs, and luxury overwater villas.",
        duration: "7 Days",
        included: ["Overwater Lagoon Villa", "All Premium Meals", "Helicopter transfers", "Jet Ski tour"],
        highlights: ["Overwater Pool Bungalow", "Shark & Ray Snorkel Swim", "Private Island Dining"],
        itinerary: [
            { day: 1, title: "Arrival in Tahiti & Bora Bora", desc: "Fly to Tahiti, transfer via scenic turboprop to Bora Bora airport. Speedboat to resort." },
            { day: 2, title: "Overwater Villa Relaxation", desc: "Unpack and swim in your private pool overlooking Mount Otemanu." },
            { day: 3, title: "Shark & Ray Lagoon Snorkel", desc: "Guided boat cruise to swim alongside harmless reef sharks and giant manta rays." },
            { day: 4, title: "Island Jet Ski Cruise", desc: "Adrenaline jet ski ride circling the main volcanic island lagoon." },
            { day: 5, title: "Polynesian Spa Wellness", desc: "Savor a traditional coconut-milk massage in a tropical hillside spa cabin." },
            { day: 6, title: "Private Sandbank Sunset Dinner", desc: "Boat ride to an uninhabited islet for a candlelit seafood barbecue dinner." },
            { day: 7, title: "Departure", desc: "Speedboat transfer back to Bora Bora Airport for your flights home." }
        ]
    }
];

const PACKAGES = [
    {
        id: "pack-maldives-luxury",
        destId: "maldives",
        title: "Maldives Ultra Luxury Getaway",
        price: 159999,
        duration: "7 Days",
        rating: 4.9,
        popularity: 98,
        highlights: "Overwater Pool Villa, All-inclusive fine dining, Daily cruises",
        tag: "Luxury Beach"
    },
    {
        id: "pack-maldives-eco",
        destId: "maldives",
        title: "Maldives Reef & Eco Diving Adventure",
        price: 99999,
        duration: "6 Days",
        rating: 4.7,
        popularity: 82,
        highlights: "Eco Lodge stay, PADI Certified Dives, Marine biologist guide",
        tag: "Adventure"
    },
    {
        id: "pack-swiss-ski",
        destId: "swiss-alps",
        title: "Swiss Alps Ski & Snowboarding Tour",
        price: 132999,
        duration: "6 Days",
        rating: 4.8,
        popularity: 91,
        highlights: "Ski-in/Ski-out Chalet, Lift pass included, Après-ski hot springs",
        tag: "Winter Sports"
    },
    {
        id: "pack-swiss-hike",
        destId: "swiss-alps",
        title: "Swiss Alpine Hiking & Nature Explorer",
        price: 115999,
        duration: "7 Days",
        rating: 4.9,
        popularity: 76,
        highlights: "Scenic rail passes, Guided nature hikes, High alpine lodges",
        tag: "Nature Trek"
    },
    {
        id: "pack-tokyo-cyber",
        destId: "tokyo-neon",
        title: "Tokyo Tech & Culture Immersive",
        price: 91999,
        duration: "5 Days",
        rating: 4.6,
        popularity: 88,
        highlights: "VR arcade pass, Michelin ramen tastings, Akihabara tours",
        tag: "City Tour"
    },
    {
        id: "pack-costa-rain",
        destId: "costa-rica",
        title: "Costa Rica Volcanoes & Hot Springs Safari",
        price: 82999,
        duration: "8 Days",
        rating: 4.9,
        popularity: 94,
        highlights: "Zip-line canopy, Arenal hiking, Hot spring resorts",
        tag: "Eco Nature"
    },
    {
        id: "pack-amalfi-yacht",
        destId: "amalfi-luxury",
        title: "Amalfi Coast Yachting & Cuisine",
        price: 182999,
        duration: "7 Days",
        rating: 5.0,
        popularity: 95,
        highlights: "Yacht cruising, Private Positano terrace dinner, Winery visits",
        tag: "Luxury Cruise"
    },
    {
        id: "pack-kerala-houseboat",
        destId: "kerala-backwaters",
        title: "Kerala Backwaters & Tea Hill Serenade",
        price: 65999,
        duration: "6 Days",
        rating: 4.8,
        popularity: 92,
        highlights: "Private houseboat stay, Munnar tea hills chalet, Spa wellness",
        tag: "Nature / Spa"
    },
    {
        id: "pack-ladakh-monastery",
        destId: "ladakh-adventure",
        title: "Ladakh Monasteries & High Altitude Lakes",
        price: 74999,
        duration: "7 Days",
        rating: 4.9,
        popularity: 85,
        highlights: "Khardung La pass crossing, Pangong lake camping, Private guides",
        tag: "Adventure Trek"
    },
    {
        id: "pack-taj-palace",
        destId: "taj-heritage",
        title: "Taj Mahal Sunrise & Rajasthan Palaces",
        price: 82999,
        duration: "6 Days",
        rating: 4.9,
        popularity: 97,
        highlights: "Heritage hotel rooms, Sunrise at Taj Mahal, Fort entries",
        tag: "City Heritage"
    },
    {
        id: "pack-goa-yacht",
        destId: "goa-beach",
        title: "Goa Luxury Yachting & Beach Escape",
        price: 57999,
        duration: "5 Days",
        rating: 4.7,
        popularity: 89,
        highlights: "South Goa beach resort, Yacht charter, Old Goa heritage walks",
        tag: "Beach Luxury"
    },
    {
        id: "pack-paris-art",
        destId: "paris-romance",
        title: "Paris Fine Art & Seine Dinners",
        price: 115999,
        duration: "5 Days",
        rating: 4.8,
        popularity: 90,
        highlights: "Eiffel tower VIP entrance, Seine glass dining, Louvre private guides",
        tag: "City Romance"
    },
    {
        id: "pack-serengeti-migration",
        destId: "serengeti-safari",
        title: "Serengeti Wildlife Migration Safari",
        price: 149999,
        duration: "6 Days",
        rating: 4.9,
        popularity: 93,
        highlights: "Hot-air balloon ride, Luxury jungle tent lodging, Game tracking",
        tag: "Wildlife Nature"
    },
    {
        id: "pack-santorini-plunge",
        destId: "santorini-caldera",
        title: "Santorini Cliff Cave & Yacht Cruise",
        price: 139999,
        duration: "6 Days",
        rating: 4.9,
        popularity: 96,
        highlights: "Heated private plunge pools, Catamaran sunset cruise, Wine tasting",
        tag: "Luxury Honeymoon"
    },
    {
        id: "pack-machu-trek",
        destId: "machu-picchu",
        title: "Inca Trail to Machu Picchu Trek",
        price: 104999,
        duration: "6 Days",
        rating: 4.9,
        popularity: 87,
        highlights: "Inca trail treks, Vistadome train tickets, Glamping support",
        tag: "Adventure Peak"
    },
    {
        id: "pack-newyork-broadway",
        destId: "new-york",
        title: "New York Broadway & Helicopter Tour",
        price: 95999,
        duration: "5 Days",
        rating: 4.7,
        popularity: 83,
        highlights: "Manhattan helicopter flights, Broadway VIP seats, Midtown suites",
        tag: "City Skyline"
    },
    {
        id: "pack-bora-lagoon",
        destId: "bora-bora",
        title: "Bora Bora Overwater Lagoon Getaway",
        price: 165999,
        duration: "7 Days",
        rating: 5.0,
        popularity: 99,
        highlights: "Luxury overwater pool villas, Shark snorkel tours, Private beaches",
        tag: "Luxury Beach"
    }
];

document.addEventListener("DOMContentLoaded", () => {
    /* ==========================================================================
       1. GLOBAL FUNCTIONS & LAYOUT CONTROL
       ========================================================================== */
    
    // preloader
    const preloader = document.getElementById("preloader");
    if (preloader) {
        window.addEventListener("load", () => {
            preloader.style.opacity = "0";
            setTimeout(() => {
                preloader.style.visibility = "hidden";
            }, 500);
        });
        // Backup: Hide after 2 seconds if window.load hasn't fired
        setTimeout(() => {
            preloader.style.opacity = "0";
            preloader.style.visibility = "hidden";
        }, 2000);
    }

    // sticky navbar
    const header = document.querySelector("header");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            header.classList.add("sticky");
        } else {
            header.classList.remove("sticky");
        }
    });

    // mobile nav toggle
    const mobileNavToggle = document.querySelector(".mobile-nav-toggle");
    const navLinks = document.querySelector(".nav-links");
    if (mobileNavToggle && navLinks) {
        mobileNavToggle.addEventListener("click", () => {
            navLinks.classList.toggle("active");
            const icon = mobileNavToggle.querySelector("i");
            if (navLinks.classList.contains("active")) {
                icon.className = "fas fa-times";
            } else {
                icon.className = "fas fa-bars";
            }
        });
    }

    // dark / light mode toggle
    const themeToggle = document.getElementById("theme-toggle");
    if (themeToggle) {
        // Check stored theme preference
        const storedTheme = localStorage.getItem("theme");
        if (storedTheme === "dark") {
            document.body.classList.add("dark-theme");
            themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
        }

        themeToggle.addEventListener("click", () => {
            document.body.classList.toggle("dark-theme");
            if (document.body.classList.contains("dark-theme")) {
                localStorage.setItem("theme", "dark");
                themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
            } else {
                localStorage.setItem("theme", "light");
                themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
            }
        });
    }

    // scroll-to-top button
    const scrollTopBtn = document.getElementById("scroll-top");
    if (scrollTopBtn) {
        window.addEventListener("scroll", () => {
            if (window.scrollY > 400) {
                scrollTopBtn.classList.add("show");
            } else {
                scrollTopBtn.classList.remove("show");
            }
        });

        scrollTopBtn.addEventListener("click", () => {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }

    // animated stats counters
    const counterElements = document.querySelectorAll(".counter-value");
    if (counterElements.length > 0) {
        const runCounter = (el) => {
            const target = parseInt(el.getAttribute("data-target"), 10);
            let count = 0;
            const speed = target / 100;
            const updateCount = () => {
                count += speed;
                if (count < target) {
                    el.innerText = Math.floor(count);
                    setTimeout(updateCount, 15);
                } else {
                    el.innerText = target + (el.getAttribute("data-suffix") || "");
                }
            };
            updateCount();
        };

        const counterObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    runCounter(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.8 });

        counterElements.forEach(el => counterObserver.observe(el));
    }

    // FAQ Accordion
    const faqHeaders = document.querySelectorAll(".faq-header");
    faqHeaders.forEach(header => {
        header.addEventListener("click", () => {
            const faqItem = header.parentElement;
            const body = faqItem.querySelector(".faq-body");
            
            // Close other open FAQ items
            document.querySelectorAll(".faq-item").forEach(item => {
                if (item !== faqItem && item.classList.contains("active")) {
                    item.classList.remove("active");
                    item.querySelector(".faq-body").style.maxHeight = null;
                }
            });

            // Toggle current item
            faqItem.classList.toggle("active");
            if (faqItem.classList.contains("active")) {
                body.style.maxHeight = body.scrollHeight + "px";
            } else {
                body.style.maxHeight = null;
            }
        });
    });

    // Testimonial slider carousel
    const testimonialContainer = document.querySelector(".testimonials-container");
    const slides = document.querySelectorAll(".testimonial-slide");
    const dotsContainer = document.querySelector(".slider-nav");
    if (testimonialContainer && slides.length > 0 && dotsContainer) {
        let currentSlide = 0;
        const totalSlides = slides.length;

        // Generate pagination dots
        slides.forEach((_, idx) => {
            const dot = document.createElement("div");
            dot.classList.add("slider-dot");
            if (idx === 0) dot.classList.add("active");
            dot.addEventListener("click", () => goToSlide(idx));
            dotsContainer.appendChild(dot);
        });

        const dots = document.querySelectorAll(".slider-dot");

        const updateDots = () => {
            dots.forEach((dot, idx) => {
                if (idx === currentSlide) dot.classList.add("active");
                else dot.classList.remove("active");
            });
        };

        const goToSlide = (slideIndex) => {
            currentSlide = slideIndex;
            testimonialContainer.style.transform = `translateX(-${currentSlide * 100}%)`;
            updateDots();
        };

        const nextSlide = () => {
            let nextIndex = currentSlide + 1;
            if (nextIndex >= totalSlides) nextIndex = 0;
            goToSlide(nextIndex);
        };

        // Autoplay interval
        let autoplayInterval = setInterval(nextSlide, 5000);

        // Reset autoplay on manual click
        dotsContainer.addEventListener("click", () => {
            clearInterval(autoplayInterval);
            autoplayInterval = setInterval(nextSlide, 5000);
        });
    }

    // Lead forms feedback alert
    const newsletterForm = document.getElementById("newsletter-form");
    if (newsletterForm) {
        newsletterForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const emailInput = newsletterForm.querySelector("input[type='email']");
            if (emailInput.value.trim() === "") return;

            alert(`Thank you for subscribing, Wanderer! Travel updates will be sent to: ${emailInput.value}`);
            emailInput.value = "";
        });
    }


    /* ==========================================================================
       2. DYNAMIC PAGES: DESTINATIONS CATALOG
       ========================================================================== */
    const destGrid = document.getElementById("destinations-grid");
    if (destGrid) {
        const renderDestinations = (data) => {
            destGrid.innerHTML = "";
            if (data.length === 0) {
                destGrid.innerHTML = `
                    <div style="grid-column: 1/-1; text-align: center; padding: 40px; color: var(--text-light);">
                        <i class="fas fa-search" style="font-size: 3rem; margin-bottom: 15px; color: var(--primary);"></i>
                        <h3>No Destinations Found</h3>
                        <p>Try searching for a different keyword or category.</p>
                    </div>
                `;
                return;
            }

            data.forEach(dest => {
                const starsHTML = '<i class="fas fa-star"></i>'.repeat(Math.floor(dest.rating)) +
                    (dest.rating % 1 !== 0 ? '<i class="fas fa-star-half-alt"></i>' : '');
                
                const card = document.createElement("div");
                card.className = "destination-card";
                card.innerHTML = `
                    <div class="dest-img-container">
                        <img src="${dest.image}" alt="${dest.name}">
                        <span class="badge badge-primary dest-badge">${dest.category}</span>
                    </div>
                    <div class="dest-content">
                        <div class="dest-meta">
                            <span class="rating-stars">${starsHTML} <span>(${dest.reviews})</span></span>
                            <span class="duration"><i class="far fa-clock"></i> ${dest.duration}</span>
                        </div>
                        <h3 class="dest-title"><a href="destination-detail.html?id=${dest.id}">${dest.name}</a></h3>
                        <p class="dest-desc">${dest.description}</p>
                        <div class="dest-footer">
                            <div class="dest-price">
                                From <span>₹${dest.price.toLocaleString('en-IN')}</span>
                            </div>
                            <a href="destination-detail.html?id=${dest.id}" class="btn btn-secondary btn-link">Explore Details <i class="fas fa-arrow-right"></i></a>
                        </div>
                    </div>
                `;
                destGrid.appendChild(card);
            });
        };

        // Parse URL parameters
        const urlParams = new URLSearchParams(window.location.search);
        const searchParam = urlParams.get("search") || "";
        const categoryParam = urlParams.get("category") || "all";

        // Pre-fill search input
        const searchInput = document.getElementById("dest-search");
        if (searchParam && searchInput) {
            searchInput.value = searchParam;
        }

        // Pre-select category pill
        const pills = document.querySelectorAll(".filter-pill");
        if (pills.length > 0) {
            pills.forEach(pill => {
                if (pill.getAttribute("data-category") === categoryParam) {
                    pill.classList.add("active");
                } else {
                    pill.classList.remove("active");
                }
            });
        }

        const filterAndRenderDestinations = (category, searchQuery) => {
            let filtered = DESTINATIONS;

            if (category !== "all") {
                filtered = filtered.filter(d => d.category === category);
            }

            if (searchQuery.trim() !== "") {
                filtered = filtered.filter(d => 
                    d.name.toLowerCase().includes(searchQuery) || 
                    d.description.toLowerCase().includes(searchQuery)
                );
            }

            renderDestinations(filtered);
        };

        // Initial render based on URL params
        filterAndRenderDestinations(categoryParam, searchParam.toLowerCase());

        // Pill filtering
        pills.forEach(pill => {
            pill.addEventListener("click", () => {
                pills.forEach(p => p.classList.remove("active"));
                pill.classList.add("active");
                
                const category = pill.getAttribute("data-category");
                const searchQuery = searchInput ? searchInput.value.toLowerCase() : "";
                
                filterAndRenderDestinations(category, searchQuery);
            });
        });

        // Search bar
        if (searchInput) {
            searchInput.addEventListener("input", (e) => {
                const activePill = document.querySelector(".filter-pill.active");
                const category = activePill ? activePill.getAttribute("data-category") : "all";
                const searchQuery = e.target.value.toLowerCase();

                filterAndRenderDestinations(category, searchQuery);
            });
        }
    }


    /* ==========================================================================
       3. DYNAMIC PAGES: DESTINATION DETAIL
       ========================================================================== */
    const detailTitle = document.getElementById("detail-title");
    if (detailTitle) {
        // Parse parameter ?id=maldives
        const params = new URLSearchParams(window.location.search);
        const destId = params.get("id") || "maldives";
        
        const dest = DESTINATIONS.find(d => d.id === destId);
        if (dest) {
            // Update page titles & breadcrumbs
            document.title = `${dest.name} - WanderVista Travel`;
            detailTitle.innerText = dest.name;
            document.getElementById("breadcrumb-current").innerText = dest.name;
            
            // Set header banner background
            document.getElementById("detail-banner").style.backgroundImage = `linear-gradient(rgba(15, 23, 42, 0.6), rgba(15, 23, 42, 0.85)), url('${dest.image}')`;

            // Populate Overview details
            document.getElementById("detail-img-main").src = dest.image;
            document.getElementById("detail-desc-overview").innerText = dest.description;
            document.getElementById("detail-duration-val").innerText = dest.duration;
            document.getElementById("detail-rating-text").innerText = `${dest.rating} (${dest.reviews} reviews)`;

            // Included inclusions
            const incList = document.getElementById("detail-included-list");
            incList.innerHTML = "";
            dest.included.forEach(inc => {
                const li = document.createElement("li");
                li.innerHTML = `<i class="fas fa-check-circle text-primary"></i> ${inc}`;
                incList.appendChild(li);
            });

            // Highlights
            const highList = document.getElementById("detail-highlights-list");
            highList.innerHTML = "";
            dest.highlights.forEach(high => {
                const li = document.createElement("li");
                li.innerHTML = `<i class="fas fa-star text-accent"></i> ${high}`;
                highList.appendChild(li);
            });

            // Itinerary
            const itinList = document.getElementById("detail-itinerary-list");
            itinList.innerHTML = "";
            dest.itinerary.forEach((itin) => {
                const step = document.createElement("div");
                step.className = "itinerary-step";
                step.innerHTML = `
                    <span class="itinerary-circle">${itin.day}</span>
                    <h3>Day ${itin.day}: ${itin.title}</h3>
                    <p>${itin.desc}</p>
                `;
                itinList.appendChild(step);
            });

            // Dynamic review score
            const reviewScoreEl = document.getElementById("detail-review-score");
            if (reviewScoreEl) {
                reviewScoreEl.innerText = dest.rating;
            }

            // Booking Side Card
            document.getElementById("sidebar-price-val").innerText = `₹${dest.price.toLocaleString('en-IN')}`;
            document.getElementById("booking-cta-btn").href = `booking.html?dest=${dest.id}`;
            document.getElementById("sidebar-duration-val").innerText = dest.duration;
            document.getElementById("sidebar-dest-val").innerText = dest.name;

            // WhatsApp floating setup with custom message
            const whatsappFloatBtn = document.getElementById("whatsapp-btn");
            if (whatsappFloatBtn) {
                whatsappFloatBtn.addEventListener("click", () => {
                    const msg = encodeURIComponent(`Hi WanderVista Travel, I am interested in inquiring about the ${dest.name} package starting at ₹${dest.price.toLocaleString('en-IN')}.`);
                    window.open(`https://wa.me/15550199?text=${msg}`, "_blank");
                });
            }

            // Email Inquiry setup
            const emailInquiryBtn = document.getElementById("email-inquiry-btn");
            if (emailInquiryBtn) {
                emailInquiryBtn.addEventListener("click", () => {
                    window.location.href = `mailto:info@wandervistatravel.com?subject=Inquiry for ${dest.name}&body=Hello WanderVista Travel team,%0A%0AIP would like to receive more details regarding the ${dest.name} package priced at ₹${dest.price.toLocaleString('en-IN')}.`;
                });
            }
        } else {
            // Render 404 styling
            document.getElementById("detail-layout-container").innerHTML = `
                <div class="text-center" style="padding: 100px 0;">
                    <i class="fas fa-exclamation-triangle" style="font-size: 4rem; color: var(--accent); margin-bottom: 20px;"></i>
                    <h2>Destination Not Found</h2>
                    <p style="margin-bottom: 30px;">We apologize, but the travel package destination you requested could not be found.</p>
                    <a href="destinations.html" class="btn btn-primary">Return to Destinations</a>
                </div>
            `;
        }
    }


    /* ==========================================================================
       4. DYNAMIC PAGES: TOUR PACKAGES CATALOG
       ========================================================================== */
    const packGrid = document.getElementById("packages-grid");
    if (packGrid) {
        const renderPackages = (data) => {
            packGrid.innerHTML = "";
            if (data.length === 0) {
                packGrid.innerHTML = `
                    <div style="grid-column: 1/-1; text-align: center; padding: 40px; color: var(--text-light);">
                        <h3>No Packages Match</h3>
                    </div>
                `;
                return;
            }

            data.forEach(pack => {
                const dest = DESTINATIONS.find(d => d.id === pack.destId);
                const destImg = dest ? dest.image : "assets/images/dest_beach.png";
                const starsHTML = '<i class="fas fa-star"></i>'.repeat(Math.round(pack.rating));

                const card = document.createElement("div");
                card.className = "package-card";
                card.innerHTML = `
                    <div class="pack-img-container">
                        <img src="${destImg}" alt="${pack.title}">
                        <span class="pack-tag">${pack.tag}</span>
                    </div>
                    <div class="pack-content">
                        <div class="pack-header">
                            <span class="rating-stars">${starsHTML} <span>(${pack.rating})</span></span>
                            <span class="pack-duration"><i class="far fa-clock"></i> ${pack.duration}</span>
                        </div>
                        <h3 class="pack-title">${pack.title}</h3>
                        <div class="pack-info">
                            <span><i class="fas fa-check"></i> Private Transfers</span>
                            <span><i class="fas fa-check"></i> Luxury Hotel</span>
                        </div>
                        <div class="pack-highlights">
                            <ul>
                                <li><i class="fas fa-chevron-right"></i> English Guide</li>
                                <li><i class="fas fa-chevron-right"></i> Meal Inclusions</li>
                                <li><i class="fas fa-chevron-right"></i> Scenic Sightseeing</li>
                                <li><i class="fas fa-chevron-right"></i> Flexible Rebooking</li>
                            </ul>
                        </div>
                        <div class="pack-footer">
                            <div class="pack-price">
                                Tour Cost <span>₹${pack.price.toLocaleString('en-IN')}</span>
                            </div>
                            <a href="booking.html?dest=${pack.destId}&package=${pack.id}" class="btn btn-primary btn-sm">Book Now</a>
                        </div>
                    </div>
                `;
                packGrid.appendChild(card);
            });
        };

        // Initial render
        renderPackages(PACKAGES);

        // Sorting controls
        const sortSelect = document.getElementById("sort-packages");
        if (sortSelect) {
            sortSelect.addEventListener("change", (e) => {
                const sortVal = e.target.value;
                let sorted = [...PACKAGES];

                if (sortVal === "price-low") {
                    sorted.sort((a, b) => a.price - b.price);
                } else if (sortVal === "price-high") {
                    sorted.sort((a, b) => b.price - a.price);
                } else if (sortVal === "popular") {
                    sorted.sort((a, b) => b.popularity - a.popularity);
                }

                renderPackages(sorted);
            });
        }
    }


    /* ==========================================================================
       5. DYNAMIC PAGES: MULTI-STEP BOOKING WIZARD
       ========================================================================== */
    const bookingWizard = document.getElementById("booking-wizard-form");
    if (bookingWizard) {
        let currentStepIdx = 1;
        const totalSteps = 5;

        // Parse pre-fill params
        const urlParams = new URLSearchParams(window.location.search);
        const prefillDestId = urlParams.get("dest");
        
        // Populate destination select options
        const destSelect = document.getElementById("booking-dest");
        if (destSelect) {
            destSelect.innerHTML = '<option value="" disabled selected>-- Select Destination --</option>';
            DESTINATIONS.forEach(dest => {
                const opt = document.createElement("option");
                opt.value = dest.id;
                opt.text = `${dest.name} - ₹${dest.price.toLocaleString('en-IN')}/person`;
                if (dest.id === prefillDestId) {
                    opt.selected = true;
                }
                destSelect.appendChild(opt);
            });
        }

        const steps = document.querySelectorAll(".booking-step-content");
        const progressSteps = document.querySelectorAll(".progress-step");
        
        const btnPrev = document.getElementById("booking-prev");
        const btnNext = document.getElementById("booking-next");

        const updateWizardUI = () => {
            // Show active step content
            steps.forEach(step => {
                if (parseInt(step.getAttribute("data-step"), 10) === currentStepIdx) {
                    step.classList.add("active");
                } else {
                    step.classList.remove("active");
                }
            });

            // Update Progress bar indicators
            progressSteps.forEach(pStep => {
                const sNum = parseInt(pStep.getAttribute("data-step"), 10);
                if (sNum === currentStepIdx) {
                    pStep.className = "progress-step active";
                } else if (sNum < currentStepIdx) {
                    pStep.className = "progress-step completed";
                } else {
                    pStep.className = "progress-step";
                }
            });

            // Manage footer buttons
            if (currentStepIdx === 1) {
                btnPrev.style.visibility = "hidden";
            } else {
                btnPrev.style.visibility = "visible";
            }

            if (currentStepIdx === 4) {
                btnNext.innerText = "Confirm Booking";
            } else if (currentStepIdx === 5) {
                // Success Screen - Hide footer buttons
                document.querySelector(".booking-wizard-footer").style.display = "none";
            } else {
                btnNext.innerText = "Next Step";
            }
        };

        const validateCurrentStep = () => {
            let isValid = true;
            const clearErrors = (stepContainer) => {
                stepContainer.querySelectorAll(".booking-form-group input, stepContainer select").forEach(el => {
                    el.classList.remove("error");
                });
                stepContainer.querySelectorAll(".error-message").forEach(el => el.remove());
            };

            const addError = (field, msg) => {
                field.classList.add("error");
                const err = document.createElement("span");
                err.className = "error-message";
                err.innerText = msg;
                field.parentElement.appendChild(err);
                isValid = false;
            };

            const activeStepEl = document.querySelector(".booking-step-content.active");
            clearErrors(activeStepEl);

            if (currentStepIdx === 1) {
                const dest = document.getElementById("booking-dest");
                if (dest.value === "") {
                    addError(dest, "Please select your travel destination.");
                }
            } else if (currentStepIdx === 2) {
                const date = document.getElementById("booking-date");
                const duration = document.getElementById("booking-duration");
                if (date.value === "") {
                    addError(date, "Please select a travel start date.");
                } else {
                    // Check if date is in the past
                    const selectedDate = new Date(date.value);
                    const today = new Date();
                    today.setHours(0,0,0,0);
                    if (selectedDate < today) {
                        addError(date, "Travel date cannot be in the past.");
                    }
                }
                if (duration.value === "" || parseInt(duration.value) < 1) {
                    addError(duration, "Travel duration must be at least 1 day.");
                }
            } else if (currentStepIdx === 3) {
                const name = document.getElementById("traveler-name");
                const email = document.getElementById("traveler-email");
                const phone = document.getElementById("traveler-phone");
                const numTravelers = document.getElementById("traveler-num");

                if (name.value.trim() === "") {
                    addError(name, "Full Name is required.");
                }
                if (email.value.trim() === "" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
                    addError(email, "Please enter a valid email address.");
                }
                if (phone.value.trim() === "") {
                    addError(phone, "Phone Number is required.");
                }
                if (numTravelers.value === "" || parseInt(numTravelers.value) < 1) {
                    addError(numTravelers, "Traveler count must be at least 1.");
                }
            }

            return isValid;
        };

        const calculateSummary = () => {
            const destVal = document.getElementById("booking-dest").value;
            const destObj = DESTINATIONS.find(d => d.id === destVal);
            
            const dateVal = document.getElementById("booking-date").value;
            const durationVal = document.getElementById("booking-duration").value;
            
            const nameVal = document.getElementById("traveler-name").value;
            const emailVal = document.getElementById("traveler-email").value;
            const phoneVal = document.getElementById("traveler-phone").value;
            const countVal = parseInt(document.getElementById("traveler-num").value, 10);

            // Populate Summary UI values
            document.getElementById("summary-destination").innerText = destObj ? destObj.name : "--";
            document.getElementById("summary-date").innerText = dateVal;
            document.getElementById("summary-duration").innerText = `${durationVal} Days`;
            document.getElementById("summary-traveler-name").innerText = nameVal;
            document.getElementById("summary-traveler-email").innerText = emailVal;
            document.getElementById("summary-travelers-count").innerText = `${countVal} Guest(s)`;

            const pricePerPerson = destObj ? destObj.price : 0;
            const subtotal = pricePerPerson * countVal;
            const tax = subtotal * 0.08; // 8% local tourism tax
            const totalCost = subtotal + tax;

            document.getElementById("summary-subtotal").innerText = `₹${subtotal.toLocaleString('en-IN')}`;
            document.getElementById("summary-tax").innerText = `₹${tax.toLocaleString('en-IN')}`;
            document.getElementById("summary-total").innerText = `₹${totalCost.toLocaleString('en-IN')}`;
        };

        const completeBooking = () => {
            const refNum = "WTR-" + Math.floor(100000 + Math.random() * 900000);
            document.getElementById("booking-ref-id").innerText = refNum;
        };

        btnNext.addEventListener("click", () => {
            if (!validateCurrentStep()) return;

            if (currentStepIdx === 3) {
                // Calculate summaries before showing step 4
                calculateSummary();
            }

            if (currentStepIdx === 4) {
                completeBooking();
            }

            currentStepIdx++;
            updateWizardUI();
        });

        btnPrev.addEventListener("click", () => {
            if (currentStepIdx > 1) {
                currentStepIdx--;
                updateWizardUI();
            }
        });

        // Initialize Booking Wizard view
        updateWizardUI();
    }


    /* ==========================================================================
       6. CONTACT PAGE VALIDATION
       ========================================================================== */
    const contactForm = document.getElementById("contact-us-form");
    if (contactForm) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();
            
            const name = document.getElementById("contact-name");
            const email = document.getElementById("contact-email");
            const subject = document.getElementById("contact-subject");
            const message = document.getElementById("contact-message");
            
            let isValid = true;
            
            contactForm.querySelectorAll(".error-message").forEach(el => el.remove());
            contactForm.querySelectorAll("input, textarea").forEach(el => el.classList.remove("error"));

            if (name.value.trim() === "") {
                name.classList.add("error");
                isValid = false;
            }
            if (email.value.trim() === "" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
                email.classList.add("error");
                isValid = false;
            }
            if (subject.value.trim() === "") {
                subject.classList.add("error");
                isValid = false;
            }
            if (message.value.trim() === "") {
                message.classList.add("error");
                isValid = false;
            }

            if (isValid) {
                alert(`Thank you, ${name.value}! Your message has been received. Our luxury travel concierge will reach out to you shortly.`);
                contactForm.reset();
            } else {
                alert("Please correct the highlighted form errors before submitting.");
            }
        });
    }
});
