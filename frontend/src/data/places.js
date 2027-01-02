const kotorFortressImage =
  "https://res.cloudinary.com/kneu7ajr/image/upload/f_auto,q_auto,w_1600/kotor_-panoramic.png";
const perastImage =
  "https://res.cloudinary.com/kneu7ajr/image/upload/f_auto,q_auto,w_1200/perast-1.png";
const lovcenImage =
  "https://res.cloudinary.com/kneu7ajr/image/upload/f_auto,q_auto,w_1200/lovcen-national-park.jpg";
const cetinjeImage =
  "https://res.cloudinary.com/kneu7ajr/image/upload/f_auto,q_auto,w_1200/cetinje.jpg";
const tivatImage =
  "https://res.cloudinary.com/kneu7ajr/image/upload/f_auto,q_auto,w_1200/tivat.jpg";
const budvaImage =
  "https://res.cloudinary.com/kneu7ajr/image/upload/f_auto,q_auto,w_1600/budva-oldtown.png";

const places = [
  {
    id: 1,
    title: "Kotor",
    location: "Kotor",
    category: "Coast",
    image: kotorFortressImage,
    gallery: [
      "https://res.cloudinary.com/kneu7ajr/image/upload/f_auto,q_auto,w_1600/kotor_-panoramic.png",
      "https://res.cloudinary.com/kneu7ajr/image/upload/f_auto,q_auto,w_1600/kotor-fortress.jpg",
      "https://res.cloudinary.com/kneu7ajr/image/upload/f_auto,q_auto,w_1600/kotor-2.jpg",
      "https://res.cloudinary.com/kneu7ajr/image/upload/f_auto,q_auto,w_1600/kotor-3.jpg",
      "https://res.cloudinary.com/kneu7ajr/image/upload/f_auto,q_auto,w_1600/kotor-4.png",
      "https://res.cloudinary.com/kneu7ajr/image/upload/f_auto,q_auto,w_1600/kotor-5.png",
    ],
    description:
      "Inside Kotor’s medieval walls, narrow streets open into lively squares surrounded by churches and stone palaces. St. Tryphon’s Cathedral, consecrated in 1166, is a landmark of a town shaped by centuries of seafaring, trade, and artistic exchange. Explore its sacred art, maritime history, and varied architecture, then pause in a café or climb above the rooftops for views of the bay. Kotor brings history and everyday life together in a compact town full of contrasts.",
    transportAdvice:
      "For local bus journeys around the bay, use Kotor Municipality’s public transport page to find published Blue Line timetables. Check the document’s date and confirm your nearest stop, direction, and return service with the operator or your accommodation before travelling. For taxis, agree on the fare before departure. If driving, confirm parking arrangements with your accommodation before arrival.",

    transportLinks: [
      {
        label: "Local bus timetables — Kotor Municipality",
        url: "https://www.kotor.me/me/javni-prevoz/",
      },
    ],
    accommodationGuide: {
      title: "Choose your base around Kotor",
      intro:
        "Start with how you want to spend your days: exploring historic streets, relaxing beside the water, or travelling around the bay.",
      areas: [
        {
          name: "Old Town",
          description:
            "Stay among Kotor’s historic streets and squares. The properties below are inside the town walls.",
        },
        {
          name: "Dobrota",
          description:
            "Explore waterfront accommodation beside Kotor. Check each property’s walking route to the Old Town, as locations vary.",
        },
        {
          name: "Ljuta and Orahovac",
          description:
            "Consider these villages for a quieter stay beside the bay.",
        },
        {
          name: "Prčanj",
          description:
            "Explore maritime architecture and waterfront walks across the bay from Dobrota.",
        },
        {
          name: "Stoliv",
          description:
            "Choose between time beside the water in Donji Stoliv and exploring the uphill route to Gornji Stoliv.",
        },
      ],
      advice:
        "Open the Around Kotor tab for each village’s guide and accommodation options. Before booking, confirm the exact address, transport connections, and parking if you’re driving. If travelling without a car, check the return journey as well as the outward route.",
    },
    accommodationOptions: [
      {
        name: "Hotel Monte Cristo",
        description:
          "A boutique hotel in a restored historic building on the Maritime Museum square, inside Kotor’s Old Town.",
        url: "https://www.tkqlhce.com/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Fgarni-montecristo.html",
        linkLabel: "View on Booking.com",
        isAffiliate: true,
      },
      {
        name: "Hotel Vardar",
        description:
          "A hotel on the Old Town’s main square, with Kotor’s historic streets and monuments close by.",
        url: "https://www.dpbolvw.net/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Fvardar.html",
        linkLabel: "View on Booking.com",
        isAffiliate: true,
      },
      {
        name: "Apartments Wine House Old Town",
        description:
          "Apartments in an old stone building inside the town walls, with kitchenettes for preparing your own meals.",
        url: "https://www.dpbolvw.net/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Fstari-grad.en-gb.html",
        linkLabel: "View on Booking.com",
        isAffiliate: true,
      },
    ],

    nearbyPlaces: [
      {
        slug: "dobrota",
        title: "Dobrota",
        image:
          "https://res.cloudinary.com/kneu7ajr/image/upload/f_auto,q_auto,w_1600/dobrota.png",
        description:
          "Dobrota stretches along the Bay of Kotor beside Kotor, with waterfront views and historic stone buildings. Explore the shoreline, enjoy photography, and use the map to check the exact location of places you want to visit.",
        stayAdvice:
          "Before choosing accommodation in Dobrota, check its exact location on the map. If you plan to visit Kotor’s Old Town often, compare the walking route from each property. If you are driving, confirm parking availability and any extra charges with your host.",
        transportAdvice:
          "Plan your journeys from your accommodation’s exact address. Check the walking route to Kotor’s Old Town before deciding to walk. For local buses, confirm the nearest stop, direction, and current timetable with your host or the operator. If you choose a taxi, confirm the fare before travelling.",
        transportLinks: [
          {
            label: "Bus timetables — Kotor Municipality",
            url: "https://www.kotor.me/sekretarijat-za-investicije---nadle%C4%B9%C4%BEnosti/javni-prevoz/",
          },
        ],
        accommodationOptions: [
          {
            name: "Forza Mare",
            description:
              "A five-star boutique hotel on the waterfront in Dobrota, with a private beach area beside the Bay of Kotor.",
            url: "https://www.kqzyfj.com/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Fforza-mare-kotor.html",
            linkLabel: "View on Booking.com",
            isAffiliate: true,
          },
          {
            name: "HUMA Kotor Bay Hotel and Villas",
            description:
              "A waterfront hotel in Dobrota, offering rooms and villas with a private beach area beside the Bay of Kotor.",
            url: "https://www.tkqlhce.com/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Fallure-palazzi-kotor-bay.html",
            linkLabel: "View on Booking.com",
            isAffiliate: true,
          },
          {
            name: "Palazzo Radomiri Heritage Boutique Hotel",
            description:
              "A waterfront heritage hotel in Dobrota, with an outdoor swimming pool and a private beach area overlooking the Bay of Kotor.",
            url: "https://www.dpbolvw.net/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Fpalazzo-radomiri.html",
            linkLabel: "View on Booking.com",
            isAffiliate: true,
          },
        ],
      },
      {
        slug: "ljuta",
        title: "Ljuta",
        image:
          "https://res.cloudinary.com/kneu7ajr/image/upload/f_auto,q_auto,w_1600/ljuta.png",
        description:
          "Ljuta is a small, quiet place I recommend for resting beside the bay. Its river emerges at the foot of the mountains and flows roughly 200 metres directly into the sea. After heavy rain, this short river becomes a powerful, rushing torrent—a striking contrast to the village’s peaceful atmosphere.",
        accommodationOptions: [
          {
            name: "Villa Nikčević",
            description:
              "Seafront rooms and apartments with a swimming pool, private beach, restaurant, and free parking.",
            url: "https://www.kqzyfj.com/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Fvila-nikcevic-kotor.html",
            linkLabel: "View on Booking.com",
            isAffiliate: true,
          },
          {
            name: "Apartments Caserma",
            description:
              "Self-catering apartments on Ljuta’s waterfront, with equipped kitchens and access to a private pontoon beside the Bay of Kotor.",
            url: "https://www.dpbolvw.net/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Fapartment-caserma.html",
            linkLabel: "View on Booking.com",
            isAffiliate: true,
          },
          {
            name: "Apartment Radimiri",
            description:
              "A beachfront apartment in Ljuta with two bedrooms, two bathrooms, a garden, and a private beach area beside the Bay of Kotor.",
            url: "https://www.tkqlhce.com/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Fapartman-kotor2.html",
            linkLabel: "View on Booking.com",
            isAffiliate: true,
          },
        ],
      },
      {
        slug: "orahovac",
        title: "Orahovac",
        image:
          "https://res.cloudinary.com/kneu7ajr/image/upload/f_auto,q_auto,w_1600/orahovac.png",
        description:
          "Orahovac is a small, quiet village on the Bay of Kotor—a place I recommend for resting and slowing down. Spend unhurried days by the water, enjoy the mountain views, and settle into the gentle pace of life beside the bay.",
        accommodationOptions: [
          {
            name: "Casa del Mare – Amfora",
            description:
              "A seaside hotel with balcony suites overlooking the bay or mountains, a restaurant, and a beach directly in front.",
            url: "https://www.jdoqocy.com/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Famfora.html",
            linkLabel: "View on Booking.com",
            isAffiliate: true,
          },
          {
            name: "J & P Apartments Orahovac",
            description:
              "Self-catering apartments in Orahovac with kitchenettes, balconies, sea views, and on-site parking.",
            url: "https://www.dpbolvw.net/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Fj-amp-p-apartments-orahovac.html",
            linkLabel: "View on Booking.com",
            isAffiliate: true,
          },
          {
            name: "Apartments Villa Eden",
            description:
              "Self-catering apartments in Orahovac with kitchenettes, a swimming pool, a garden, and terraces, within walking distance of the beach.",
            url: "https://www.kqzyfj.com/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Fapartments-villa-eden.html",
            linkLabel: "View on Booking.com",
            isAffiliate: true,
          },
        ],
      },
      {
        slug: "prcanj",
        title: "Prčanj",
        image:
          "https://res.cloudinary.com/kneu7ajr/image/upload/f_auto,q_auto,w_1600/prcanj.png",
        gallery: [
          "https://res.cloudinary.com/kneu7ajr/image/upload/f_auto,q_auto,w_1600/prcanj.png",
          "https://res.cloudinary.com/kneu7ajr/image/upload/f_auto,q_auto,w_1200/prcanj-2.png",
        ],

        description:
          "Discover Prčanj, a seaside village shaped by generations of sailors and sea captains. The Church of the Nativity of Mary rises above its waterfront, connecting the village’s maritime past with its striking architecture. Bring your camera or sketchbook to explore the buildings and views across the Bay of Kotor.",
        stayAdvice:
          "Prčanj is a place I recommend for a quieter stay by the bay, with waterfront walks, swimming, and mountains rising above the sea. I especially love the feeling of mountain air meeting the Mediterranean. For confident cyclists, exploring toward Kotor or Tivat by bike is another way to enjoy the bay. Check your route and traffic conditions before setting off.",
        transportAdvice:
          "Planning a day in Kotor or Tivat? Before leaving your accommodation in Prčanj, confirm the nearest bus stop, direction, and return service with your host or Blue Line. Check whether your journey requires a connection. For a taxi, agree on the fare before setting off. If you bring a car, ask your accommodation about parking before arrival.",
        transportLinks: [
          {
            label: "Bus timetables — Kotor Municipality",
            url: "https://www.kotor.me/opstinakotor/javni-prevoz/",
          },
        ],
        accommodationOptions: [
          {
            name: "Hotel Libertas",
            description:
              "A hotel in an 18th-century stone house, with an outdoor pool, private beach, and sea-view rooms.",
            url: "https://www.kqzyfj.com/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Flibertas.html",
            linkLabel: "View on Booking.com",
            isAffiliate: true,
          },
          {
            name: "Djurovic Apartments",
            description:
              "Apartments with equipped kitchens and dining areas—a self-catering option to compare with hotel stays.",
            url: "https://www.jdoqocy.com/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Fapartments-durovic-prcanj.html",
            linkLabel: "View on Booking.com",
            isAffiliate: true,
          },
          {
            name: "Villa Old Mariner",
            description:
              "A traditional stone villa in Prčanj. Check availability and prices for your dates on Booking.com.",
            url: "https://www.tkqlhce.com/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Fvilla-old-mariner-kotor.html",
            linkLabel: "View on Booking.com",
            isAffiliate: true,
          },
          {
            name: "Art Galathea",
            description:
              "A hotel in an 18th-century stone building near the beach, combining traditional décor with modern amenities.",
            url: "https://www.dpbolvw.net/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Fgalathea.html",
            linkLabel: "View on Booking.com",
            isAffiliate: true,
          },
        ],
      },

      {
        slug: "stoliv",
        title: "Stoliv",
        image:
          "https://res.cloudinary.com/kneu7ajr/image/upload/f_auto,q_auto,w_1600/stoliv.png",
        description:
          "Stoliv brings together two different sides of the bay: Donji Stoliv along the waterfront and Gornji Stoliv above it on the slopes of Vrmac. Explore the stone buildings beside the sea, or follow the uphill walking route through chestnut woodland to the upper village for views across the Bay of Kotor.",
        accommodationOptions: [
          {
            name: "Hyatt Regency Kotor Bay Resort",
            description:
              "A waterfront resort in Donji Stoliv, home to VRMAC Health & Wellbeing Retreat de’MAR.",
            url: "https://www.kqzyfj.com/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Fblue-kotor-bay-premium-amp-gourmet-resort.html",
            linkLabel: "View on Booking.com",
            isAffiliate: true,
          },
          {
            name: "StOliva Residence with Infinity Pool",
            description:
              "Accommodation in Stoliv with an infinity pool and views across the Bay of Kotor.",
            url: "https://www.anrdoezrs.net/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Fvilla-st-oliva.html",
            linkLabel: "View on Booking.com",
            isAffiliate: true,
          },
          {
            name: "Apartments Đurović",
            description:
              "Self-catering apartments in Stoliv, with a garden and access to a private beach area.",
            url: "https://www.jdoqocy.com/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Fapartmani-stoliv.en-gb.html",
            linkLabel: "View on Booking.com",
            isAffiliate: true,
          },
          {
            name: "Apartment Stoliv Mare",
            description:
              "An apartment in Donji Stoliv, offering a base for a stay beside the Bay of Kotor.",
            url: "https://www.tkqlhce.com/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Fapartment-stoliv-mare.html",
            linkLabel: "View on Booking.com",
            isAffiliate: true,
          },
        ],
      },
    ],
  },
  {
    id: 2,
    title: "Perast",
    location: "Bay of Kotor",
    category: "Coast",
    image: perastImage,
    gallery: [
      "https://res.cloudinary.com/kneu7ajr/image/upload/f_auto,q_auto,w_1200/perast-4.png",
      "https://res.cloudinary.com/kneu7ajr/image/upload/f_auto,q_auto,w_1200/perast-1.png",
      "https://res.cloudinary.com/kneu7ajr/image/upload/f_auto,q_auto,w_1600/perast.jpg",
      "https://res.cloudinary.com/kneu7ajr/image/upload/f_auto,q_auto,w_1600/perast-2.jpg",
      "https://res.cloudinary.com/kneu7ajr/image/upload/f_auto,q_auto,w_1200/perast-3.png",
    ],
    description:
      "Perast’s stone palaces and waterfront churches tell the story of a small town shaped by seafaring. Generations of captains and merchants brought wealth and artistic influences home, leaving a remarkable collection of Baroque buildings along the bay. Walk beneath the bell tower of St. Nicholas, explore the town’s maritime past at the museum in Bujović Palace, or take a boat to Our Lady of the Rocks. With the islands of St. George and Our Lady of the Rocks facing its waterfront, Perast brings architecture, history, and the mountain-framed bay into one memorable view.",
    accommodationOptions: [
      {
        name: "Hotel Conte",
        description:
          "Rooms and apartments in restored stone houses and palaces, with a waterfront restaurant in the heart of Perast.",
        url: "https://www.tkqlhce.com/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Frestoran-conte.html",
        linkLabel: "View on Booking.com",
        isAffiliate: true,
      },
      {
        name: "Heritage Grand Perast",
        description:
          "A luxury hotel in a restored 18th-century palace beside the Bay of Kotor.",
        url: "https://www.tkqlhce.com/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Fiberostar-perast-perast123456789101112131415161718.html",
        linkLabel: "View on Booking.com",
        isAffiliate: true,
      },
      {
        name: "Hotel Leon Coronato",
        description:
          "A waterfront hotel in Perast, offering rooms beside the bay.",
        url: "https://www.dpbolvw.net/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Fleon-coronato.html",
        linkLabel: "View on Booking.com",
        isAffiliate: true,
      },
    ],
    transportAdvice:
      "Before arriving in Perast, ask your accommodation where to park or be dropped off and how to bring in your luggage. If travelling by local bus, confirm the stop, timetable, and return service for your travel date. For taxis, agree on the fare before departure. If visiting Our Lady of the Rocks by boat, confirm the departure point, return crossing, weather arrangements, and whether church or museum admission is included.",
    nearbyPlaces: [
      {
        slug: "risan",
        title: "Risan",
        image:
          "https://res.cloudinary.com/kneu7ajr/image/upload/f_auto,q_auto,w_1600/risan.png",
        gallery: [
          "https://res.cloudinary.com/kneu7ajr/image/upload/f_auto,q_auto,w_1600/risan.png",
          "https://res.cloudinary.com/kneu7ajr/image/upload/f_auto,q_auto,w_1600/risan-mosaic.png",
        ],
        description:
          "Just beyond Perast, Risan sits where steep mountains meet the Bay of Kotor. Known in antiquity as Rhizon, it was an Illyrian stronghold associated with Queen Teuta. Visit the remains of a second-century Roman villa to see its patterned mosaic floors, including one depicting Hypnos, the god of sleep. Then follow the stone paving of old Gabela Street, look for the bell tower of the Church of Saints Peter and Paul, and finish with a walk along the waterfront.",
        websiteUrl: "https://muzejikotor.me/en/home/roman-mosaics/",
        websiteLabel: "Visit the Roman Mosaics — Kotor Museums",
        accommodationOptions: [
          {
            name: "Mövenpick Hotel & Residences Teuta Kotor Bay",
            description:
              "A beachfront hotel in Risan with rooms, suites, and residences overlooking the Bay of Kotor.",
            url: "https://www.dpbolvw.net/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Fmovenpick-teuta-kotor-bay.html",
            linkLabel: "View on Booking.com",
            isAffiliate: true,
          },
          {
            name: "Risan Bay",
            description:
              "One- and two-bedroom apartments steps from Pomodna Beach, with sea-view and garden-view options.",
            url: "https://www.jdoqocy.com/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Frisan-bay.html",
            linkLabel: "View on Booking.com",
            isAffiliate: true,
          },
          {
            name: "Villa Risan Apartments",
            description:
              "Studios and apartments with kitchenettes, a shared garden, and options with terraces or views of the bay.",
            url: "https://www.dpbolvw.net/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Fvilla-risan.html",
            linkLabel: "View on Booking.com",
            isAffiliate: true,
          },
          {
            name: "Apartments Ćuković",
            description:
              "Self-catering apartments in Risan with kitchenettes, balconies, sea views, and free private parking.",
            url: "https://www.jdoqocy.com/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Fapartments-cukovic-risan.html",
            linkLabel: "View on Booking.com",
            isAffiliate: true,
          },
        ],
      },
      {
        slug: "our-lady-of-the-rocks",
        title: "Our Lady of the Rocks",
        image:
          "https://res.cloudinary.com/kneu7ajr/image/upload/f_auto,q_auto,w_1600/lady-of-rock.png",
        description:
          "Just off Perast’s waterfront, Our Lady of the Rocks (Gospa od Škrpjela) stands on an island built by hand. According to local tradition, sailors began laying stones here after finding an icon of the Virgin Mary on a rock in the bay. Inside the church, take time to look at the walls and ceiling: they are decorated with 68 paintings by Tripo Kokolja, a Baroque painter from Perast. His work is a highlight of the visit. Take a boat from Perast and ask before boarding when it returns and whether admission to the church and museum is included.",
      },
      {
        slug: "perast-museum",
        title: "Perast Museum",
        image:
          "https://res.cloudinary.com/kneu7ajr/image/upload/f_auto,q_auto,w_1600/perast-museum.png",
        gallery: [
          "https://res.cloudinary.com/kneu7ajr/image/upload/f_auto,q_auto,w_1600/perast-museum.png",
          "https://res.cloudinary.com/kneu7ajr/image/upload/f_auto,q_auto,w_1600/vicko-bujovic-ship.png",
        ],
        description:
          "Step inside Bujović Palace to see how seafaring shaped Perast. In the Captain’s Salon, look for Tripo Kokolja’s portrait of Vicko Bujović, a sea captain and merchant who once owned the palace. Nearby is a model of the Santa Croce, the ship he commanded. If you’ve seen Kokolja’s paintings at Our Lady of the Rocks, the portrait is a chance to see a different side of his work.",
        websiteUrl:
          "https://muzejikotor.me/en/museum-collections/captains-salon/",
        websiteLabel: "Explore the Captain’s Salon — Kotor Museums",
      },
    ],
  },
  {
    id: 3,
    title: "Lovćen National Park",
    location: "Cetinje",
    category: "Nature",
    image: lovcenImage,
    gallery: [
      "https://res.cloudinary.com/kneu7ajr/image/upload/f_auto,q_auto,w_1600/lovcen-national-park.jpg",
      "https://res.cloudinary.com/kneu7ajr/image/upload/f_auto,q_auto,w_1600/lovcen-2.jpg",
      "https://res.cloudinary.com/kneu7ajr/image/upload/f_auto,q_auto,w_1600/lovcen-3.jpg",
      "https://res.cloudinary.com/kneu7ajr/image/upload/f_auto,q_auto,w_1600/bay-from-lovcen.png",
      "https://res.cloudinary.com/kneu7ajr/image/upload/f_auto,q_auto,w_1600/view.png",
      "https://res.cloudinary.com/kneu7ajr/image/upload/f_auto,q_auto,w_1600/lovcen-wood.jpg",
      "https://res.cloudinary.com/kneu7ajr/image/upload/f_auto,q_auto,w_1600/lovcen-5.png",
      "https://res.cloudinary.com/kneu7ajr/image/upload/f_auto,q_auto,w_1600/lovcen-cave.jpg",
    ],
    description:
      "Lovćen is more than a mountain—it is a symbol of Montenegro’s identity, freedom, and enduring spirit. Rising above the Adriatic, it connects the coastal world of Kotor, Tivat, and Budva with the historic heartland around Cetinje. From the sea, its rocky slopes form a dramatic mountain backdrop; from its heights, the landscape opens towards the bay, coast, and inland mountains. For many Montenegrins, Lovćen holds a place comparable to Olympus for the Greeks. On Jezerski Vrh, the mausoleum of the ruler and poet Petar II Petrović Njegoš brings that connection between mountain, history, and national identity into focus.",
    accommodationGuide: {
      title: "Stay in the mountains or in Cetinje",
      intro:
        "Choose your base around how you want to experience Lovćen: spending more time outdoors or combining a mountain visit with Cetinje’s museums, palaces, and cafés.",
      areas: [
        {
          name: "Ivanova Korita",
          description:
            "Stay inside Lovćen National Park, close to woods, meadows, and walking trails. The properties below are in this area. Ask your accommodation about suitable walks and how to reach the Njegoš Mausoleum.",
        },
        {
          name: "Cetinje",
          description:
            "Stay in town and visit Lovćen as a day trip. This gives you time to explore Cetinje’s cultural sights alongside the mountain landscape.",
        },
      ],
      advice:
        "Staying in the park gives you more time for walking, but reaching the mausoleum still requires planning your route and the final climb of 461 steps. If travelling without a car, confirm transport with your accommodation and arrange the return journey before setting off.",
    },
    accommodationOptions: [
      {
        name: "Hotel Monte Rosa",
        description:
          "A hotel at Ivanova Korita inside Lovćen National Park, with views of the surrounding mountains.",
        url: "https://www.anrdoezrs.net/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Fmonte-rosa.html",
        linkLabel: "View on Booking.com",
        isAffiliate: true,
      },
      {
        name: "Hotel Ivanov Konak",
        description:
          "Rooms and studio apartments at Ivanova Korita, surrounded by beech forest, with a restaurant and nearby walking trails.",
        url: "https://www.jdoqocy.com/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Fivanov-konak.html",
        linkLabel: "View on Booking.com",
        isAffiliate: true,
      },
    ],
    transportAdvice:
      "Plan how you will travel between your accommodation and the places you want to visit in Lovćen. If taking a taxi, agree on the fare, any waiting time, and the return pickup before departure. If driving, check road and weather conditions before setting off. For walking routes, ask locally about the terrain and current trail conditions. Check the separate mausoleum and cable car guides below for visitor information specific to each attraction.",
    nearbyPlaces: [
      {
        slug: "njegos-mausoleum",
        title: "Njegoš Mausoleum",
        image:
          "https://res.cloudinary.com/kneu7ajr/image/upload/f_auto,q_auto,w_1600/mausoleum.png",
        gallery: [
          "https://res.cloudinary.com/kneu7ajr/image/upload/f_auto,q_auto,w_1600/mausoleum.png",
          "https://res.cloudinary.com/kneu7ajr/image/upload/f_auto,q_auto,w_1600/mausoleum-caryatid.png",
          "https://res.cloudinary.com/kneu7ajr/image/upload/f_auto,q_auto,w_1600/njegos-sculpture.jpg",
        ],
        description:
          "Atop Jezerski Vrh on Mount Lovćen stands the mausoleum of Petar II Petrović Njegoš, Montenegro’s prince-bishop and one of the best-known poets in South Slavic literature. Designed by the renowned sculptor Ivan Meštrović, the monument honors the author of The Mountain Wreath (Gorski vijenac). Two stone caryatids depicting women in traditional Montenegrin dress frame the entrance, and inside, Njegoš sits beneath an eagle with outspread wings. After climbing the 461 steps, take time to enjoy the spectacular panorama. On a clear day, Montenegro seems to unfold beneath you, from the Adriatic coast to the mountains of the interior, with Štirovnik, Lovćen’s highest peak, rising nearby.",
        stayAdvice:
          "For a stay in the mountains, base yourself in Ivanova Korita inside Lovćen National Park. Spend time walking through the surrounding woods and meadows, then head to Jezerski Vrh and climb the 461 steps to the Njegoš Mausoleum. If you prefer to stay in town, base yourself in Cetinje and visit Lovćen as a day trip. If you’re travelling without a car, ask your accommodation about transport to the mausoleum and arrange your return ride in advance.",
        accommodationOptions: [
          {
            name: "Ivanova Korita accommodation",
            description:
              "Explore lodging at the Ivanova Korita recreation complex inside Lovćen National Park.",
            url: "https://www.ivanovakorita.com/en/",
          },
        ],
        transportAdvice:
          "You can reach the mausoleum by car or taxi from Cetinje or Kotor. A narrow mountain road leads to the foot of Jezerski Vrh, where the final climb is 461 steps. If you take a taxi, arrange your return ride in advance. The mausoleum closes seasonally, so check the museum’s opening hours and ticket prices before you go.",

        transportLinks: [
          {
            label:
              "Mausoleum opening hours and tickets — National Museum of Montenegro",
            url: "https://en.narodnimuzej.me/posjeta-njegosev-mauzolej/",
          },
        ],
      },
      {
        slug: "kotor-cable-car",
        title: "Kotor–Lovćen Cable Car",
        image:
          "https://res.cloudinary.com/kneu7ajr/image/upload/f_auto,q_auto,w_1200/lovcen-cable-car.png",
        description:
          "Travel between the Adriatic coast and Lovćen’s mountain landscape, with wide views over the Bay of Kotor. The cable car connects Dub, near Kotor, with Kuk on Lovćen, and the ride takes around 11 minutes. You can start from either station, making it possible to experience the journey from the coast or the mountain. Check the official website for operating times, weather updates, and ticket options before setting out.",
        websiteUrl: "https://www.kotorcablecar.me/",
        websiteLabel: "Check operating times and tickets",
        stayUrl: "/places/1",
        stayLabel: "Stay in Kotor",
      },
    ],
  },
  {
    id: 4,
    title: "Cetinje",
    location: "Cetinje",
    category: "Art",
    image: cetinjeImage,
    gallery: [
      "https://res.cloudinary.com/kneu7ajr/image/upload/f_auto,q_auto,w_1600/cetinje.jpg",

      "https://res.cloudinary.com/kneu7ajr/image/upload/f_auto,q_auto,w_1600/cetinje-scadar-lake.png",
      "https://res.cloudinary.com/kneu7ajr/image/upload/f_auto,q_auto,w_1600/cetinje-2.jpg",
      "https://res.cloudinary.com/kneu7ajr/image/upload/f_auto,q_auto,w_1600/cetinje-3.jpg",
      "https://res.cloudinary.com/kneu7ajr/image/upload/f_auto,q_auto,w_1600/nikac.jpg",
      "https://res.cloudinary.com/kneu7ajr/image/upload/f_auto,q_auto,w_1600/rijeka-crnijevica-3.png",
      "https://res.cloudinary.com/kneu7ajr/image/upload/f_auto,q_auto,w_1600/landscape2.jpg",
      "https://res.cloudinary.com/kneu7ajr/image/upload/f_auto,q_auto,w_1600/cetinje-4.png",
    ],
    description:
      "Cetinje’s story is rooted in the struggle to preserve freedom. In 1482, as Ottoman expansion threatened his lands, Ivan Crnojević established his seat beneath Mount Lovćen, founding a monastery here in 1484. Cetinje became a centre of Montenegrin spiritual, political, and cultural life, shaped by mountain traditions and the defence of autonomy. Today, its monasteries, royal palaces, former embassies, and art museums reveal how this small city helped shape a country.",
    accommodationGuide: {
      title: "Choose your base around Cetinje",
      intro:
        "Stay in Cetinje for museums and historic streets, or compare accommodation in Rijeka Crnojevića and Njeguši for a riverside or mountain-village setting.",
      areas: [
        {
          name: "Cetinje",
          description:
            "Choose a town base for exploring museums, royal palaces, cafés, and former embassies. The properties below are in Cetinje. Check each address against the sights you want to reach on foot.",
        },
        {
          name: "Rijeka Crnojevića",
          description:
            "Consider a riverside stay for scenery, photography, and time on the water. Arrange transport separately if you plan to visit Cetinje or Lovćen.",
        },
        {
          name: "Njeguši",
          description:
            "Choose a village setting among the slopes of Lovćen, with traditional food and Njegoš’s birthplace nearby. Check transport arrangements before booking.",
        },
      ],
      advice:
        "Open the Around Cetinje tab for individual guides and accommodation options. Lipa Cave can be visited from a base in Cetinje; check its tour times before planning your day. If travelling without a car, confirm transport to nearby sights and your return journey. If driving, ask your accommodation about parking.",
    },
    accommodationOptions: [
      {
        name: "Hotel Gradska Cetinje",
        description:
          "A hotel in the historic centre, convenient for exploring Cetinje’s museums, palaces, and cafés.",
        url: "https://www.anrdoezrs.net/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Fgradska-cetinje.html",
        linkLabel: "View on Booking.com",
        isAffiliate: true,
      },
      {
        name: "Hotel Dapčević",
        description:
          "A hotel in Cetinje for visitors looking for a town base while exploring the surrounding area.",
        url: "https://www.jdoqocy.com/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Fdapcevic.en-gb.html",
        linkLabel: "View on Booking.com",
        isAffiliate: true,
      },
      {
        name: "Pansion 22",
        description:
          "A guesthouse in Cetinje, offering a base for exploring the town’s museums, palaces, and cafés.",
        url: "https://www.kqzyfj.com/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Fpansion-22-cetinje.html",
        linkLabel: "View on Booking.com",
        isAffiliate: true,
      },
      {
        name: "La Vecchia Casa",
        description:
          "A guesthouse in a historic building in Cetinje, with a garden and terrace.",
        url: "https://www.jdoqocy.com/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Fla-vecchia-casa.html",
        linkLabel: "View on Booking.com",
        isAffiliate: true,
      },
    ],
    transportAdvice:
      "Arriving by bus? Check departures for your travel date through Cetinje’s bus-station information page, and confirm your return journey before setting off. For visits to Njeguši, Lipa Cave, or Rijeka Crnojevića, arrange transport separately and confirm both the pickup and return. If you use a taxi, agree on the fare and any waiting time in advance. If you’re driving, ask your accommodation about parking.",
    transportLinks: [
      {
        label: "Cetinje bus station — information and departures",
        url: "https://komunalnocetinje.me/en/information-about-services/bus-station/",
      },
      {
        label: "Local visitor information — Cetinje Tourism Organisation",
        url: "https://www.cetinje.travel/contactus",
      },
    ],
    nearbyPlaces: [
      {
        slug: "rijeka-crnojevica",
        title: "Rijeka Crnojevića",
        image:
          "https://res.cloudinary.com/kneu7ajr/image/upload/f_auto,q_auto,w_1200/rijeka-crnojevica.png",
        gallery: [
          "https://res.cloudinary.com/kneu7ajr/image/upload/f_auto,q_auto,w_1200/rijeka-crnojevica.png",
          "https://res.cloudinary.com/kneu7ajr/image/upload/f_auto,q_auto,w_1600/rijeka-crnijevica-3.png",
          "https://res.cloudinary.com/kneu7ajr/image/upload/f_auto,q_auto,w_1600/cetinje-rijeka.jpg",
        ],
        description:
          "Rijeka Crnojevića opens onto one of Montenegro’s most beautiful river landscapes, where winding water meets Lake Skadar among green hills. Explore by boat or kayak to experience the scenery from the water, or pause beside the town’s old stone bridge. Once an important trading port, this small riverside town brings together history, nature, and a slower pace of life.",
        transportAdvice:
          "Visit Rijeka Crnojevića by rental car or taxi, arranging your return journey in advance. For fit, experienced walkers, the old trail from Cetinje offers a different way to experience the landscape and the historic paths that connected local communities. Expect uneven, rocky ground and demanding climbs and descents. Go with a local guide who knows the route and its current condition. Cycling is another option for experienced riders on suitable roads, but the walking trail should not be assumed suitable for bicycles.",
        transportLinks: [
          {
            label: "Local visitor information — Cetinje Tourism Organisation",
            url: "https://www.cetinje.travel/contactus",
          },
        ],
        accommodationOptions: [
          {
            name: "Hotel S Family Jovićević",
            description:
              "A hotel with a restaurant, garden, and private parking.",
            url: "https://www.dpbolvw.net/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Fpansion-5.html",
            linkLabel: "View on Booking.com",
            isAffiliate: true,
          },
          {
            name: "Apartment Jovićević",
            description:
              "A three-bedroom apartment with a fully equipped kitchen and a terrace overlooking the river.",
            url: "https://www.jdoqocy.com/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Fapartments-jovicevic.html",
            linkLabel: "View on Booking.com",
            isAffiliate: true,
          },
          {
            name: "Apartment Vujović",
            description:
              "A one-bedroom apartment with a living room, terrace, garden, and private parking.",
            url: "https://www.tkqlhce.com/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Frijeka-crnojevica-apartment-vujovic.html",
            linkLabel: "View on Booking.com",
            isAffiliate: true,
          },
        ],
      },
      {
        slug: "njegusi",
        title: "Njeguši",
        image:
          "https://res.cloudinary.com/kneu7ajr/image/upload/f_auto,q_auto,w_1200/njegusi.jpg",
        description:
          "Surrounded by the rocky slopes of Lovćen, Njeguši brings together mountain scenery, village traditions, and Montenegro’s history. This is the birthplace of Petar II Petrović Njegoš, the ruler and poet whose family home is now a museum. The village is also known for Njeguški pršut and local cheese. Stop for a traditional meal, explore the stone houses, and discover the landscape that shaped generations of Montenegrin life.",
        accommodationOptions: [
          {
            name: "Ethno Village St George",
            description:
              "A village-style accommodation complex offering standard apartments and deluxe suites in Njeguši.",
            url: "https://www.jdoqocy.com/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Fsveti-dorde.lt.html",
            linkLabel: "View on Booking.com",
            isAffiliate: true,
          },
          {
            name: "Njeguši Oasis",
            description:
              "A one-bedroom apartment with a kitchen, terrace, mountain views, and private parking.",
            url: "https://www.jdoqocy.com/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Fnjegusi-oasis-a-place-to-charge-your-batteries.en-gb.html",
            linkLabel: "View on Booking.com",
            isAffiliate: true,
          },
          {
            name: "Kutak prirode",
            description:
              "An apartment in Njeguši with a terrace, private parking, and Wi-Fi.",
            url: "https://www.jdoqocy.com/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Fkutak-prirode.html",
            linkLabel: "View on Booking.com",
            isAffiliate: true,
          },
        ],
      },
      {
        slug: "lipa-cave",
        title: "Lipa Cave",
        image:
          "https://res.cloudinary.com/kneu7ajr/image/upload/f_auto,q_auto,w_1200/lipa-cave.png",
        description:
          "Beneath the countryside near Cetinje, Lipa Cave reveals a different side of Montenegro: underground halls, stone columns, and formations shaped by water over millions of years. A guided visit takes you along a designated path through this hidden landscape, with a small tourist train connecting the parking area to the entrance. Bring a light jacket and closed shoes—the cave stays cool even in summer. Check the official website for tour times before travelling.",
        websiteUrl: "https://lipa-cave.me/",
        websiteLabel: "Check tour times and tickets",
        stayUrl: "/places/4",
        stayLabel: "Stay in Cetinje",
      },
    ],
  },
  {
    id: 5,
    title: "Tivat",
    location: "Bay of Kotor",
    category: "Coast",
    image: tivatImage,
    gallery: [
      "https://res.cloudinary.com/kneu7ajr/image/upload/f_auto,q_auto,w_1600/tivat.jpg",
      "https://res.cloudinary.com/kneu7ajr/image/upload/f_auto,q_auto,w_1600/tivat-2.jpg",
      "https://res.cloudinary.com/kneu7ajr/image/upload/f_auto,q_auto,w_1600/tivat-3.jpg",
    ],
    description:
      "Tivat brings together the Bay of Kotor’s maritime heritage and a modern waterfront. Walk along the Pine promenade and through Porto Montenegro, where yachts and waterfront cafés sit against a backdrop of mountains. Beyond the marina, the Buća–Luković summer residence and its museum and gallery reveal an older cultural landscape, while the Maritime Heritage Collection recalls the town’s naval past. For a different perspective, explore Gornja Lastva above Tivat, a stone village with olive-growing traditions and views across the bay towards Luštica. Between its waterfront, cultural sights, and hillside villages, Tivat offers opportunities for photography, sketching, and discovering the bay at your own pace.",
    accommodationGuide: {
      title: "Where to stay around Tivat",
      intro:
        "Choose your base by deciding where you want to spend most of your time: in town, near the ferry, or on the Luštica peninsula.",
      areas: [
        {
          name: "Central Tivat and Porto Montenegro",
          description:
            "Stay here if you want the Pine promenade, marina, and waterfront dining within walking distance. Hotel Pine and Regent Porto Montenegro are listed below.",
        },
        {
          name: "Donja Lastva",
          description:
            "Choose Donja Lastva for a village setting by the water. Hotel Carrubba is listed below, and the Donja Lastva guide under Around Tivat has two more options. If you plan to go into town often, check the walking route from your accommodation.",
        },
        {
          name: "Lepetane",
          description:
            "Consider staying near the ferry if you plan to cross to Kamenari. Check how far your apartment is from the terminal and how you’ll get to central Tivat.",
        },
        {
          name: "Luštica Bay",
          description:
            "Choose Marina Village for a stay by the marina or compare rentals in Centrale. Confirm the exact neighbourhood and which facilities will be available during your stay.",
        },
        {
          name: "Krašići",
          description:
            "Choose a village on the bay-facing side of Luštica. Check whether your accommodation is by the water or uphill, especially if you’re travelling without a car.",
        },
      ],
      advice:
        "Open Around Tivat for the Lepetane, Luštica Bay, and Krašići guides and their accommodation links. Before booking, check the property’s exact location, parking or drop-off arrangements, and transport for the trips you plan to make.",
    },
    accommodationOptions: [
      {
        name: "Regent Porto Montenegro",
        description:
          "A luxury hotel within Porto Montenegro’s marina village, beside waterfront restaurants and shops.",
        url: "https://www.kqzyfj.com/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Fregent-porto-montenegro.html",
        linkLabel: "View on Booking.com",
        isAffiliate: true,
      },
      {
        name: "Hotel Pine",
        description:
          "A hotel on the Pine waterfront in central Tivat, convenient for exploring the town on foot.",
        url: "https://www.kqzyfj.com/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Fpine.html",
        linkLabel: "View on Booking.com",
        isAffiliate: true,
      },
      {
        name: "Boutique Hotel La Roche",
        description:
          "A boutique hotel on Tivat’s waterfront promenade, with a private beach area and views across the bay.",
        url: "https://www.tkqlhce.com/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Fla-roche.html",
        linkLabel: "View on Booking.com",
        isAffiliate: true,
      },
      {
        name: "Hotel Carrubba",
        description:
          "A waterfront hotel in a restored 19th-century stone building in Donja Lastva, with views across the bay.",
        url: "https://www.tkqlhce.com/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Fseptember.html",
        linkLabel: "View on Booking.com",
        isAffiliate: true,
      },
    ],
    transportAdvice:
      "Plan your arrival around your accommodation’s exact location. If arriving at Tivat Airport, ask your host about transfers or agree on a taxi fare before departure. For bus journeys, confirm the departure point, timetable, and return service for your travel date. If your route includes the Lepetane–Kamenari ferry, check the operator’s current information and allow time for boarding. If driving, confirm parking arrangements with your accommodation before arrival.",
    transportLinks: [
      {
        label: "Bus information — Tivat Tourism Organisation",
        url: "https://tivat.travel/en/city-info/bus/",
      },
      {
        label: "Kamenari–Lepetane ferry — official information",
        url: "https://trajekt.me/",
      },
    ],
    nearbyPlaces: [
      {
        slug: "lepetane",
        title: "Lepetane",
        image:
          "https://res.cloudinary.com/kneu7ajr/image/upload/f_auto,q_auto,w_1600/lepetane.png",
        description:
          "Lepetane sits on the eastern side of the Verige Strait, where the Bay of Kotor narrows between steep hills. Houses rise from the waterfront towards greenery and olive groves, while ferries cross to Kamenari on the opposite shore. Beyond its role as a transport connection, the village offers a setting for discovering the bay’s coastal character and photographing the changing light, passing boats, and mountain-framed water.",
        accommodationOptions: [
          {
            name: "Apartments Villa Serventi",
            description:
              "Apartments in a historic waterfront building in Lepetane, with kitchenettes, sea views, and private parking.",
            url: "https://www.tkqlhce.com/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Fvilla-serventi.html",
            linkLabel: "View on Booking.com",
            isAffiliate: true,
          },
          {
            name: "Apartments Okuka",
            description:
              "Self-catering apartments in Lepetane with kitchenettes, balconies with sea views, and private parking.",
            url: "https://www.tkqlhce.com/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Fapartments-okuka-tivat.html",
            linkLabel: "View on Booking.com",
            isAffiliate: true,
          },
          {
            name: "Apartman Lepetane",
            description:
              "A studio apartment in Lepetane with a kitchenette, a balcony overlooking the sea, and private parking.",
            url: "https://www.dpbolvw.net/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Fapartman-lepetane.html",
            linkLabel: "View on Booking.com",
            isAffiliate: true,
          },
        ],
        transportAdvice:
          "Lepetane is connected with Kamenari by ferry and with Tivat by road. Check the ferry operator’s current timetable and fares before travelling, especially for late departures. If continuing by bus, confirm your stop and onward service separately. If staying in the village, ask your host about parking, luggage drop-off, and the property’s location relative to the ferry terminal.",
        transportLinks: [
          {
            label: "Kamenari–Lepetane ferry — official information",
            url: "https://trajekt.me/",
          },
          {
            label: "Local bus information — Tivat Tourism Organisation",
            url: "https://tivat.travel/en/city-info/bus/",
          },
        ],
      },
      {
        slug: "lustica-bay",
        title: "Luštica Bay",
        image:
          "https://res.cloudinary.com/kneu7ajr/image/upload/f_auto,q_auto,w_1600/lustica-bay.png",
        description:
          "Luštica Bay is a new coastal town taking shape on the Luštica peninsula, overlooking the open Adriatic. In Marina Village, a waterfront promenade connects the marina with restaurants, cafés, and residences whose architecture draws on Montenegro’s coastal traditions. Further inland, Centrale is developing as the town’s residential and community centre. Visit for sea views, waterfront dining, and photography, while remembering that the wider destination is still being built and different neighbourhoods offer different experiences.",
        transportAdvice:
          "Confirm whether your destination is in Marina Village, Centrale, or another part of Luštica Bay before arranging transport. Ask your accommodation or venue about parking, drop-off points, and any available transfers. If taking a taxi, agree on the fare and return arrangements in advance. Check current access and opening information for beaches, restaurants, and activities before travelling.",
        stayAdvice:
          "Before booking, check the property’s exact neighbourhood, its distance from the waterfront, and how you will get around. As development continues, ask whether construction near the property could affect your stay and which facilities will be available on your dates.",
        accommodationOptions: [
          {
            name: "The Chedi Luštica Bay",
            description:
              "A luxury waterfront hotel in Marina Village, offering rooms and suites beside the Adriatic.",
            url: "https://www.kqzyfj.com/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Fthe-chedi-lustica-bay.html",
            linkLabel: "View on Booking.com",
            isAffiliate: true,
          },
          {
            name: "Luštica Bay Vacation Homes",
            description:
              "Holiday accommodation across Luštica Bay, including Marina Village and Centrale. Check the individual property’s location and included facilities before booking.",
            url: "https://www.dpbolvw.net/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Flustica-bay-apartments.html",
            linkLabel: "View on Booking.com",
            isAffiliate: true,
          },
        ],
        websiteUrl: "https://lusticabay.com/",
        websiteLabel: "Explore Luštica Bay — official website",
      },
      {
        slug: "krasici",
        title: "Krašići",
        image:
          "https://res.cloudinary.com/kneu7ajr/image/upload/f_auto,q_auto,w_1600/krasici.png",
        description:
          "Krašići is a fishing village on the bay-facing side of the Luštica peninsula, across the water from Tivat. In Donji Krašići, old stone houses stand alongside summer homes near the shore, while Gornji Krašići lies uphill. The waterfront is mostly rocky, with concrete platforms along parts of the shore. Come for views across the bay, a meal by the water, or to photograph the village from the shoreline.",
        accommodationOptions: [
          {
            name: "Hotel Anderba",
            description:
              "A hotel in Krašići with rooms overlooking the bay, a restaurant, and a sun terrace.",
            url: "https://www.kqzyfj.com/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Fanderba.html",
            linkLabel: "View on Booking.com",
            isAffiliate: true,
          },
          {
            name: "Villa Mare Apartments",
            description: "Holiday apartments in Krašići with an outdoor pool.",
            url: "https://www.anrdoezrs.net/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Fvila-mare.html",
            linkLabel: "View on Booking.com",
            isAffiliate: true,
          },
          {
            name: "Leut Stone Residence",
            description:
              "A beachfront villa in Krašići overlooking the Bay of Tivat.",
            url: "https://www.tkqlhce.com/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Fleut1.html",
            linkLabel: "View on Booking.com",
            isAffiliate: true,
          },
          {
            name: "Rosemary Terrace Krasici",
            description:
              "A private apartment in Krašići with a sea-view balcony and on-site parking.",
            url: "https://www.kqzyfj.com/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Frosemary-terrace-krasici.html",
            linkLabel: "View on Booking.com",
            isAffiliate: true,
          },
        ],
        transportAdvice:
          "If travelling by bus from Tivat, confirm the stop and return service for your travel date. If driving or taking a taxi, check whether your destination is on the waterfront or uphill, and ask your host about parking or drop-off.",
        transportLinks: [
          {
            label: "Local bus information — Tivat Tourism Organisation",
            url: "https://tivat.travel/en/city-info/bus/",
          },
        ],
      },
      {
        slug: "donja-lastva",
        title: "Donja Lastva",
        image:
          "https://res.cloudinary.com/kneu7ajr/image/upload/f_auto,q_auto,w_1600/donja-lastva.png",
        description:
          "Donja Lastva is a waterfront village near Tivat, where old stone houses face the Bay of Kotor. The Church of St. Roch (Sveti Roko) stands right beside the water and is a landmark of the village. From the church, you can look across the bay to the mountains. A visit to Donja Lastva pairs well with a walk through Porto Montenegro and central Tivat.",
        transportAdvice:
          "If you plan to walk between Donja Lastva and central Tivat, check the route from your accommodation. If arriving by car or taxi, ask your host where to park or be dropped off.",
        accommodationOptions: [
          {
            name: "Hotel Carrubba",
            description:
              "A waterfront hotel in a restored 19th-century stone building in Donja Lastva, with views across the bay.",
            url: "https://www.tkqlhce.com/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Fseptember.html",
            linkLabel: "View on Booking.com",
            isAffiliate: true,
          },
          {
            name: "Ollie’s Hotel by the Sea",
            description:
              "A boutique hotel on the Donja Lastva waterfront with a terrace and a restaurant.",
            url: "https://www.tkqlhce.com/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Follies-by-the-sea.html",
            linkLabel: "View on Booking.com",
            isAffiliate: true,
          },
          {
            name: "Zebra",
            description:
              "Accommodation in Donja Lastva with double rooms and one-bedroom suites.",
            url: "https://www.kqzyfj.com/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Fzebra-tivat.html",
            linkLabel: "View on Booking.com",
            isAffiliate: true,
          },
        ],
      },
    ],
  },
  {
    id: 6,
    title: "Budva",
    location: "Budva Riviera",
    category: "Coast",
    image: budvaImage,
    gallery: [
      "https://res.cloudinary.com/kneu7ajr/image/upload/f_auto,q_auto,w_1600/budva-oldtown.png",
      "https://res.cloudinary.com/kneu7ajr/image/upload/f_auto,q_auto,w_1600/budva.png",
      "https://res.cloudinary.com/kneu7ajr/image/upload/f_auto,q_auto,w_1600/budva-2.jpg",
      "https://res.cloudinary.com/kneu7ajr/image/upload/f_auto,q_auto,w_1600/budva-3.jpg",
      "https://res.cloudinary.com/kneu7ajr/image/upload/f_auto,q_auto,w_1600/red-beach2.png",
    ],
    description:
      "Budva and its Riviera offer some of the Mediterranean’s most beautiful coastal scenery, with clear water, sheltered coves, and beaches backed by mountains. Enjoy it your own way: spend a quiet day swimming, explore the coastline by boat, or experience lively waterfront restaurants and nightlife. At its heart, the walled Old Town holds more than 2,500 years of history, with origins linked in Greek legend to Cadmus and Harmonia. Wander its stone streets and small squares, discover churches and art, or simply settle beside the sea.",
    accommodationGuide: {
      title: "Choose your base on the Budva Riviera",
      intro:
        "Think about what you want within walking distance: historic streets, a long beach, or a smaller seaside village. Then compare the property’s exact location and transport options.",
      areas: [
        {
          name: "Budva Old Town and surroundings",
          description:
            "Stay close to historic streets, restaurants, and the waterfront. The properties below are in or near the Old Town.",
        },
        {
          name: "Bečići",
          description:
            "Consider Bečići for beach days and waterfront hotels. Check the walking route to Budva if you plan to visit the Old Town regularly.",
        },
        {
          name: "Pržno",
          description:
            "Choose a small bay setting with waterfront restaurants and access to the coastal scenery around Miločer.",
        },
        {
          name: "Sveti Stefan",
          description:
            "Look at mainland accommodation for views of the island and time beside the sea. Check the route from each property to the beach, including steps and uphill sections.",
        },
        {
          name: "Petrovac",
          description:
            "Consider Petrovac for a seaside town with its own beach and promenade. Plan transport separately if you want to visit Budva.",
        },
        {
          name: "Jaz Beach",
          description:
            "Compare accommodation near the beach if swimming is your priority. Check how you will reach Budva and return to your property.",
        },
      ],
      advice:
        "Open the Around Budva tab for individual guides and accommodation options. Before booking, confirm the exact address, parking, and any extra charges. If travelling without a car, check nearby bus stops and return services for your dates.",
    },
    accommodationOptions: [
      {
        name: "Avala Resort & Villas",
        description:
          "A seaside resort beside Budva’s Old Town walls, overlooking Ricardova Glava Beach.",
        url: "https://www.kqzyfj.com/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Favala-resort-villas.html",
        linkLabel: "View on Booking.com",
        isAffiliate: true,
      },
      {
        name: "Merit Starlit Hotel & Residences",
        description:
          "A luxury hotel a short walk from Budva’s Old Town, with rooms and suites near the waterfront.",
        url: "https://www.tkqlhce.com/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Fmerit-starlit-amp-residences.html",
        linkLabel: "View on Booking.com",
        isAffiliate: true,
      },
      {
        name: "Boutique Hotel Vissi d’Arte",
        description:
          "An upscale boutique hotel near Budva’s marina, a short walk from the Old Town.",
        url: "https://www.kqzyfj.com/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Fvissi-d-39-arte.html",
        linkLabel: "View on Booking.com",
        isAffiliate: true,
      },
      {
        name: "Hotel Slovenska Plaža",
        description:
          "A resort complex near Slovenska Plaža beach in Budva, with standard and premium rooms.",
        url: "https://www.jdoqocy.com/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Fslovenska-plaza-budva1.html",
        linkLabel: "View on Booking.com",
        isAffiliate: true,
      },
      {
        name: "Hotel Astoria Budva",
        description:
          "Rooms and suites inside the Old Town, with its historic streets, restaurants, and cultural sights close by.",
        url: "https://www.jdoqocy.com/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Fastoria.html",
        linkLabel: "View on Booking.com",
        isAffiliate: true,
      },
      {
        name: "Hotel Majestic",
        description:
          "A hotel near the Old Town and beaches, with rooms, suites, and the Hemingway Bar & Restaurant.",
        url: "https://www.anrdoezrs.net/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Fmajestic.html",
        linkLabel: "View on Booking.com",
        isAffiliate: true,
      },
    ],
    transportAdvice:
      "To explore the Riviera, check local bus services towards Sveti Stefan and Petrovac, or towards Jaz, Trsteno, and Ploče. Budva’s tourist organisation lists the central departure point on Mediteranska Street, opposite Perla café. Confirm the current timetable, your nearest stop, and the return service before travelling. For taxis, ask for the fare before departure. If you’re driving, check parking arrangements with your accommodation.",
    transportLinks: [
      {
        label: "Local bus routes and timetables — Budva Tourism",
        url: "https://budva.travel/transport",
      },
    ],
    nearbyPlaces: [
      {
        slug: "becici",
        title: "Bečići",
        image:
          "https://res.cloudinary.com/kneu7ajr/image/upload/f_auto,q_auto,w_1200/becici.png",
        description:
          "With mountains rising behind a long sweep of sand and small pebbles, Bečići is a place to enjoy the Adriatic at your own pace. Its beach received recognition as Europe’s most beautiful at a competition in Paris in 1935. Spend the day swimming and relaxing beside the sea, or follow the coastal promenade past cafés and waterfront restaurants. In one direction, Budva’s Old Town is around a 30–50 minute walk, depending on where you start. In the other, the path leads through Rafailovići and a pedestrian tunnel to Kamenovo Beach, inviting you to explore more of the coast.",
        accommodationOptions: [
          {
            name: "Splendid Conference & Spa Resort",
            description:
              "A beachfront resort with direct beach access, a spa, and restaurants.",
            url: "https://www.tkqlhce.com/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Fsplendid-confetence-spa-resort.html",
            linkLabel: "View on Booking.com",
            isAffiliate: true,
          },
          {
            name: "Eurostars Queen of Montenegro",
            description: "A hotel in Bečići near the beach.",
            url: "https://www.jdoqocy.com/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Fthe-queen-of-montenegro.en-gb.html",
            linkLabel: "View on Booking.com",
            isAffiliate: true,
          },
          {
            name: "Iberostar Waves Bellevue",
            description:
              "A beachfront hotel surrounded by spacious gardens on Bečići Bay.",
            url: "https://www.anrdoezrs.net/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Fbellevue.html",
            linkLabel: "View on Booking.com",
            isAffiliate: true,
          },
          {
            name: "Montenegro Beach Resort",
            description:
              "A seaside resort with a dedicated beach area and all-inclusive stay options.",
            url: "https://www.kqzyfj.com/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Fmontenegro.html",
            linkLabel: "View on Booking.com",
            isAffiliate: true,
          },
          {
            name: "Katamare Hotel",
            description:
              "A four-star hotel near Bečići Beach with sea-view room options.",
            url: "https://www.dpbolvw.net/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Fkatamare.html",
            linkLabel: "View on Booking.com",
            isAffiliate: true,
          },
          {
            name: "Hotel Bono",
            description:
              "A hotel near Bečići Beach with rooms that offer balconies.",
            url: "https://www.tkqlhce.com/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Fbono.html",
            linkLabel: "View on Booking.com",
            isAffiliate: true,
          },
        ],
      },
      {
        slug: "przno",
        title: "Pržno",
        image:
          "https://res.cloudinary.com/kneu7ajr/image/upload/f_auto,q_auto,w_1200/przno.png",
        description:
          "Pržno is the beginning of a remarkable stretch of coast, where a small fishing village, wooded headlands, and sheltered beaches lead towards Miločer and Sveti Stefan. Stone houses and seafood terraces gather around its bay, while nearby Miločer reveals a different landscape: former royal gardens, old olive trees, tall cedars, and coves framed by greenery. Explore the coastal paths towards King’s Beach and the views of Sveti Stefan, or stay in Pržno for a swim and a meal beside the fishing boats. Here, the pleasure is in taking your time and discovering each bay along the way.",
        accommodationOptions: [
          {
            name: "Maestral Resort & Casino",
            description:
              "A beachfront resort in Pržno with rooms and suites, restaurants, and a spa.",
            url: "https://www.kqzyfj.com/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Fmaestral-resort-casino.html",
            linkLabel: "View on Booking.com",
            isAffiliate: true,
          },
          {
            name: "Villa Katarina",
            description:
              "Rooms, studios, and apartments around 120 metres from Pržno Beach, with a seasonal outdoor pool and private parking.",
            url: "https://www.anrdoezrs.net/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Fvilla-katarina-budva12.html",
            linkLabel: "View on Booking.com",
            isAffiliate: true,
          },
          {
            name: "Springs Apartments & Rooms",
            description:
              "Family-run apartments and rooms near the entrance to Miločer Park, around 70 metres from Pržno Beach.",
            url: "https://www.dpbolvw.net/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Fsprings-apartments.html",
            linkLabel: "View on Booking.com",
            isAffiliate: true,
          },
        ],
      },
      {
        slug: "sveti-stefan",
        title: "Sveti Stefan",
        image:
          "https://res.cloudinary.com/kneu7ajr/image/upload/f_auto,q_auto,w_1200/sveti-stefan.png",
        description:
          "Sveti Stefan brings together pink-toned pebble beaches, turquoise water, and a fortified village of stone houses and red roofs, joined to the mainland by a narrow causeway. Its history reaches back to the 15th century, long before it became a celebrated hotel retreat. Take in the island from the shore, enjoy the surrounding beaches, or explore the wooded coastline towards Miločer and Pržno. Here, historic architecture and Mediterranean scenery create one of Montenegro’s most recognisable coastal views.",
        accommodationOptions: [
          {
            name: "Aman Sveti Stefan",
            description:
              "Stay within the historic island village, where restored stone houses, cobbled lanes, and courtyards overlook the Adriatic. Check the official website for seasonal availability.",
            url: "https://www.aman.com/resorts/aman-sveti-stefan",
            linkLabel: "Check availability on Aman",
          },
          {
            name: "Hotel California",
            description:
              "A beachfront hotel facing Sveti Stefan, with a dedicated beach area for guests. Welcomes adults and children over 12.",
            url: "https://www.tkqlhce.com/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Fcalifornia.html",
            linkLabel: "View on Booking.com",
            isAffiliate: true,
          },
          {
            name: "Hotel Azimut",
            description:
              "A hotel overlooking Sveti Stefan, with a spa and restaurant.",
            url: "https://www.anrdoezrs.net/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Fazimut-85315.html",
            linkLabel: "View on Booking.com",
            isAffiliate: true,
          },
          {
            name: "Villa Geba Boutique Hotel",
            description:
              "A boutique hotel in Sveti Stefan with sea-view rooms.",
            url: "https://www.anrdoezrs.net/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Fvilla-geba.html",
            linkLabel: "View on Booking.com",
            isAffiliate: true,
          },
          {
            name: "Hotel Adrović",
            description:
              "A hillside hotel overlooking Sveti Stefan island and the Adriatic.",
            url: "https://www.kqzyfj.com/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Fadrovic-sveti-stefan.html",
            linkLabel: "View on Booking.com",
            isAffiliate: true,
          },
          {
            name: "Vivid Blue Serenity Resort",
            description: "A resort in Reževići, near Sveti Stefan.",
            url: "https://www.tkqlhce.com/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Fvivid-blue-budva.html",
            linkLabel: "View on Booking.com",
            isAffiliate: true,
          },
        ],
      },
      {
        slug: "petrovac",
        title: "Petrovac",
        image:
          "https://res.cloudinary.com/kneu7ajr/image/upload/f_auto,q_auto,w_1200/petrovac.png",
        description:
          "Petrovac sits between green hills and the open Adriatic, with a curved beach and a promenade made for unhurried walks beside the sea. Offshore, Katič and Sveta Neđelja—with its tiny church perched on rock—give the bay its distinctive silhouette. Once known as Lastva, the town preserves traces of Roman life in its mosaics and Venetian history around the 16th-century Kastio fortress above the harbour. Spend a morning swimming, explore the waterfront, or walk to nearby Lučice, a sheltered cove framed by pine and cypress trees. Petrovac invites you to enjoy beach days, coastal scenery, and history within one small seaside town.",
        accommodationOptions: [
          {
            name: "Hotel Riva by Aycon",
            description:
              "A beachfront hotel on Petrovac’s promenade, with a restaurant terrace overlooking the beach.",
            url: "https://www.anrdoezrs.net/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Friva-petrovac-na-moru.html",
            linkLabel: "View on Booking.com",
            isAffiliate: true,
          },
          {
            name: "Hotel AMI Budva Petrovac",
            description:
              "A five-star hotel in Petrovac na Moru with two swimming pools and a spa.",
            url: "https://www.anrdoezrs.net/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Fmelia-budva-petrovac.html",
            linkLabel: "View on Booking.com",
            isAffiliate: true,
          },
          {
            name: "Hotel Palas",
            description:
              "A seafront hotel beside Petrovac’s town beach, convenient for walks along the promenade.",
            url: "https://www.anrdoezrs.net/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Fpalas.html",
            linkLabel: "View on Booking.com",
            isAffiliate: true,
          },
          {
            name: "Vile Oliva Hotel & Resort",
            description:
              "A resort around 80 metres from Petrovac Beach, offering rooms, suites, and swimming pools.",
            url: "https://www.anrdoezrs.net/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Fvile-oliva.html",
            linkLabel: "View on Booking.com",
            isAffiliate: true,
          },
          {
            name: "Hotel Harmony by Aycon",
            description:
              "A hotel in Petrovac with a seasonal outdoor pool, an on-site restaurant, and rooms with furnished terraces.",
            url: "https://www.tkqlhce.com/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Fharmony-petrovac-na-moru.html",
            linkLabel: "View on Booking.com",
            isAffiliate: true,
          },
          {
            name: "Hotel Eleven",
            description:
              "A hotel in Petrovac na Moru with an outdoor pool and an on-site restaurant.",
            url: "https://www.tkqlhce.com/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Feleven.html",
            linkLabel: "View on Booking.com",
            isAffiliate: true,
          },
        ],
      },
      {
        slug: "jaz",
        title: "Jaz Beach",
        image:
          "https://res.cloudinary.com/kneu7ajr/image/upload/f_auto,q_auto,w_1200/jaz-beach.png",
        description:
          "Jaz opens onto a broad Adriatic bay, where a long shore of pebbles and sand meets green hills and rocky headlands. The beach has two distinct sections, offering different settings along the same coastline. Spend the day swimming, walking beside the water, or stopping at a beach café for a leisurely meal. Just outside Budva, Jaz gives you room to enjoy the coastal landscape beyond the town’s waterfront. In 2015, Lonely Planet named it Europe’s best beach.",
        accommodationOptions: [
          {
            name: "Hotel Poseidon",
            description:
              "A beachfront hotel at the eastern end of Jaz, with rooms, apartments, and a shaded restaurant terrace beside the sea.",
            url: "https://www.kqzyfj.com/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Fposeidon-jaz.html",
            linkLabel: "View on Booking.com",
            isAffiliate: true,
          },
          {
            name: "Galija Jaz Apartments",
            description:
              "Studio apartments directly on Jaz Beach, with kitchenettes, terraces, and parking.",
            url: "https://www.dpbolvw.net/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Fgalija-jaz.html",
            linkLabel: "View on Booking.com",
            isAffiliate: true,
          },
          {
            name: "Hotel Odissey Jaz",
            description: "A hotel on Jadranski put near Jaz Beach.",
            url: "https://www.kqzyfj.com/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Fodissey.html",
            linkLabel: "View on Booking.com",
            isAffiliate: true,
          },
          {
            name: "Hotel Opera Jaz",
            description:
              "A hotel in the Jaz area near Jaz Beach, just outside Budva.",
            url: "https://www.tkqlhce.com/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Fopera-jaz.html",
            linkLabel: "View on Booking.com",
            isAffiliate: true,
          },
          {
            name: "Hotel Aruba",
            description:
              "A hotel in Lastva Grbaljska with an outdoor pool, a short drive from Jaz Beach.",
            url: "https://www.jdoqocy.com/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Faruba.html",
            linkLabel: "View on Booking.com",
            isAffiliate: true,
          },
        ],
      },
    ],
  },
  {
    id: 7,
    title: "Skadar Lake",
    location: "Skadar Lake",
    category: "Nature",
    image:
      "https://res.cloudinary.com/kneu7ajr/image/upload/f_auto,q_auto,w_1600/skadar-lake-8.png",
    gallery: [
      "https://res.cloudinary.com/kneu7ajr/image/upload/f_auto,q_auto,w_1600/skadar-lake-8.png",
      "https://res.cloudinary.com/kneu7ajr/image/upload/f_auto,q_auto,w_1600/skadar-lake.png",
      "https://res.cloudinary.com/kneu7ajr/image/upload/f_auto,q_auto,w_1600/skadar-lake-lilys.png",
      "https://res.cloudinary.com/kneu7ajr/image/upload/f_auto,q_auto,w_1600/scadar-lake.jpg",
      "https://res.cloudinary.com/kneu7ajr/image/upload/f_auto,q_auto,w_1600/scadar-lake-2.jpg",
      "https://res.cloudinary.com/kneu7ajr/image/upload/f_auto,q_auto,w_1600/scadar-lake-3.jpg",

      "https://res.cloudinary.com/kneu7ajr/image/upload/f_auto,q_auto,w_1600/landscape3.png",
    ],
    description:
      "Skadar Lake opens onto a landscape of mountains, reed beds, water lilies, and winding waterways. Shared by Montenegro and Albania, it is the largest lake in the Balkans and an important home for birdlife, including Dalmatian pelicans. Explore by boat or kayak, photograph the changing light, or discover the villages and viewpoints around its shores. Virpazar offers a starting point for exploring the lake, while Rijeka Crnojevića brings together river scenery and an old stone bridge. Fishing villages such as Karuč reveal another side of life beside the water. Island monasteries, historic fortresses, local fish dishes, and the vineyards of the surrounding countryside connect the landscape with centuries of culture. Come for the views, but leave time to explore beyond a single viewpoint.",
    accommodationGuide: {
      title: "Choose your base around Skadar Lake",
      intro:
        "Choose where to stay around the part of the lake you want to explore. Consider your transport, planned activities, and the facilities you need.",
      areas: [
        {
          name: "Virpazar",
          description:
            "Consider this village if boat trips and exploring the surrounding wine country are central to your visit. Confirm how far your property is from your activity’s meeting point.",
        },
        {
          name: "Karuč",
          description:
            "Choose a small fishing-village setting for time beside the water and photography. Confirm access, meals, and transport arrangements with your host.",
        },
        {
          name: "Dodoši",
          description:
            "Stay in a waterside village with options for exploring the surrounding landscape and visiting Žabljak Crnojevića. Ask locally about current walking conditions before setting off.",
        },
        {
          name: "Murići",
          description:
            "Consider the southwestern shore for its beach and open lake views. Confirm camping or bungalow availability, facilities, and arrival arrangements directly with the host.",
        },
      ],
      advice:
        "Open the Around Skadar Lake tab for each village’s guide and accommodation links. Before booking, confirm the exact location, access, parking, and meal options. If travelling without a car, arrange transport and your return journey in advance.",
    },
    transportAdvice:
      "Choose which part of Skadar Lake you want to explore before arranging transport. Confirm the exact departure point for any boat or kayaking outing, as different operators use different locations. If taking a taxi, agree on the fare and return pickup in advance. If driving, ask your accommodation or activity provider about access and parking. Before booking a boat trip, confirm its duration, route, and whether the national park entrance fee is included.",
    nearbyPlaces: [
      {
        slug: "virpazar",
        title: "Virpazar",
        image:
          "https://res.cloudinary.com/kneu7ajr/image/upload/f_auto,q_auto,w_1600/Virpazar_Bridge_Between_Village_and_Hotel.png",
        gallery: [
          "https://res.cloudinary.com/kneu7ajr/image/upload/f_auto,q_auto,w_1600/Virpazar_Bridge_Between_Village_and_Hotel.png",
          "https://res.cloudinary.com/kneu7ajr/image/upload/f_auto,q_auto,w_1600/virpazar-monument.png",
        ],
        description:
          "Virpazar is a small settlement and a starting point for exploring Skadar Lake, where bridges, waterside houses, and fishing boats give the village its character. In the centre, a striking bronze monument rises above a rocky outcrop, commemorating the 13 July 1941 uprising against Italian occupation and the people of Crmnica who died during the Second World War. This distinctive landmark connects the village’s peaceful setting with Montenegro’s history of resistance. From Virpazar, boat trips lead into a landscape of waterways, water lilies, and mountain views, while kayaking and birdwatching offer other ways to experience the lake. Leave time to explore the village and discover the surrounding countryside and its wine traditions.",
        accommodationOptions: [
          {
            name: "Hotel De’Andros",
            description:
              "A hotel in Virpazar offering rooms and apartments, including options with lake views.",
            url: "https://www.tkqlhce.com/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Fde-andros-virpazar.html",
            linkLabel: "View on Booking.com",
            isAffiliate: true,
          },
          {
            name: "Hotel Pelikan",
            description:
              "A family hotel in Virpazar with traditionally styled accommodation and a restaurant serving local dishes.",
            url: "https://www.anrdoezrs.net/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Fpelikan.en-gb.html",
            linkLabel: "View on Booking.com",
            isAffiliate: true,
          },
          {
            name: "Skadar Lake Apartments Pajovic",
            description:
              "Apartments in Donja Seoca near Lake Skadar, with free private parking.",
            url: "https://www.tkqlhce.com/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Fpajovic.html",
            linkLabel: "View on Booking.com",
            isAffiliate: true,
          },
          {
            name: "Guesthouse Feel Lake",
            description:
              "A guesthouse in Godinje, near Virpazar and Lake Skadar.",
            url: "https://www.kqzyfj.com/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Ffeel-lake.html",
            linkLabel: "View on Booking.com",
            isAffiliate: true,
          },
        ],
        transportAdvice:
          "If you have booked a boat or kayaking outing, confirm the exact meeting point in Virpazar before travelling. Ask about parking if driving, or arrange your return pickup if arriving by taxi. Before booking, check the route, duration, weather arrangements, and whether the national park entrance fee is included.",
      },
      {
        slug: "karuc",
        title: "Karuč",
        image:
          "https://res.cloudinary.com/kneu7ajr/image/upload/f_auto,q_auto,w_1600/karuc.png",
        description:
          "Karuč is a small fishing village on Skadar Lake, where stone houses and surrounding hills frame views across the water. Its setting invites a slower visit: spend time beside the shore, photograph the landscape, or arrange a boat outing to explore beyond the village. Karuč offers another perspective on the lake, shaped by fishing traditions and everyday life beside the water.",
        accommodationOptions: [
          {
            name: "Karuc Apartments",
            description:
              "Apartments in Karuč with kitchen facilities and terrace or balcony options.",
            url: "https://www.kqzyfj.com/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Fkaruc-apartment.html",
            linkLabel: "View on Booking.com",
            isAffiliate: true,
          },
          {
            name: "Feel the Karuch",
            description:
              "A one-bedroom holiday home in Karuč with a living room, kitchenette, and terrace.",
            url: "https://www.tkqlhce.com/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Ffeel-the-karuch.html",
            linkLabel: "View on Booking.com",
            isAffiliate: true,
          },
        ],
        transportAdvice:
          "Confirm your arrival point and access arrangements before travelling to Karuč. If driving, check parking with your host or boat operator. If arriving by taxi, arrange the return pickup in advance. For a boat outing, confirm the departure point, route, duration, and whether the national park entrance fee is included.",
      },
      {
        slug: "dodosi",
        title: "Dodoši",
        image:
          "https://res.cloudinary.com/kneu7ajr/image/upload/f_auto,q_auto,w_1600/dodosi.png",
        description:
          "Dodoši is an old fishing village in the Skadar Lake landscape, where houses gather beside the water beneath the surrounding hills. Explore the village, photograph fishing boats and reflections, or spend time discovering the nearby waterways. A walk towards Žabljak Crnojevića connects this lakeside setting with Montenegro’s medieval history. The ruined fortified town was once a seat of the Crnojević dynasty, which ruled Zeta before Ottoman expansion forced its rulers to move their centre elsewhere. Its elevated position offers another perspective on the surrounding lake landscape.",
        accommodationOptions: [
          {
            name: "Apartments Pristan",
            description:
              "Apartments in Dodoši with kitchen facilities, a terrace, and parking.",
            url: "https://www.jdoqocy.com/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Fapartmani-most-dodosi.en-gb.html",
            linkLabel: "View on Booking.com",
            isAffiliate: true,
          },
          {
            name: "Stone House Kana–Skadar Lake",
            description:
              "A one-bedroom holiday home in Dodoši with a kitchen, terrace, and private parking.",
            url: "https://www.kqzyfj.com/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Fstone-house-kana-skadar-lake.html",
            linkLabel: "View on Booking.com",
            isAffiliate: true,
          },
          {
            name: "Lake View Apartment Dodosi",
            description:
              "A two-bedroom apartment in Dodoši with a kitchen, terrace, lake views, and private parking.",
            url: "https://www.anrdoezrs.net/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Fvila-studenac.en-gb.html",
            linkLabel: "View on Booking.com",
            isAffiliate: true,
          },
        ],
        transportAdvice:
          "Before travelling to Dodoši, confirm your arrival point with your accommodation or activity provider. If driving, ask about access and parking. If taking a taxi, agree on the fare and return pickup in advance. For boat or kayaking outings, confirm the meeting point, route, duration, and weather arrangements before setting off. For a walk towards Žabljak Crnojevića, ask locally about the route and current access, as the surrounding wetlands and water levels can affect conditions.",
      },
      {
        slug: "murici",
        title: "Murići",
        image:
          "https://res.cloudinary.com/kneu7ajr/image/upload/f_auto,q_auto,w_1600/murici.png",
        gallery: [
          "https://res.cloudinary.com/kneu7ajr/image/upload/f_auto,q_auto,w_1600/murici.png",
          "https://res.cloudinary.com/kneu7ajr/image/upload/f_auto,q_auto,w_1600/murici-beach.png",
        ],

        description:
          "Murići offers a different perspective on Skadar Lake: a pebble beach on its southwestern shore, with broad views across the water towards islands and mountains. Spend time beside the lake, photograph the shoreline, or arrange a boat outing to explore the nearby island monasteries. Beška is among the historic monasteries in this part of the lake, connecting the landscape with centuries of religious and cultural life. Confirm visiting arrangements with your boat operator before setting off.",
        transportAdvice:
          "Plan your journey to Donji Murići in advance. The approach includes narrow, winding roads and a steep descent towards the beach, so allow time and check access with your host or activity provider. If taking a taxi, agree on the fare and return pickup before departure. For boat outings, confirm the departure point, route, weather arrangements, and whether monastery visits and national park entrance fees are included.",
        stayAdvice:
          "For an overnight stay in Murići, check directly with local hosts about camping or bungalow accommodation, opening dates, and available facilities. Confirm meals, drinking water, parking, and arrival arrangements before travelling.",
        accommodationOptions: [
          {
            name: "Konoba Murići — bungalows and camping",
            description:
              "A lakeside property listed with wooden bungalows and camping. Contact the host to confirm opening dates, availability, and facilities.",
            url: "https://www.moja-djelatnost.me/najbolje-izletiste-bar-crna-gora/konoba-murici/MM19MIB0",
            linkLabel: "View contact details",
          },
          {
            name: "Eco-Apartment Ostros Skutarisee",
            description:
              "An apartment in Ćurjan near Ostros, on the Skadar Lake side of Montenegro.",
            url: "https://www.anrdoezrs.net/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Feco-apartment-ostros.html",
            linkLabel: "View on Booking.com",
            isAffiliate: true,
          },
        ],
      },
    ],
  },
  {
    id: 8,
    title: "Herceg Novi",
    location: "Bay of Kotor",
    category: "Coast",
    image:
      "https://res.cloudinary.com/kneu7ajr/image/upload/f_auto,q_auto,w_1200/herceg-novi.png",
    gallery: [
      "https://res.cloudinary.com/kneu7ajr/image/upload/f_auto,q_auto,w_1600/herceg-novi.png",
    ],
    description:
      "Herceg Novi sits where the Bay of Kotor opens to the Adriatic. Stone steps wind through the Old Town, and the walls of Forte Mare rise above the boats in Škver harbor. Down by the water, the Pet Danica promenade is a place to slow down, stop for a coffee, and watch the boats cross the bay.",
    accommodationOptions: [
      {
        name: "Hotel Perla",
        description:
          "A seaside hotel in Savina, beside the Pet Danica promenade, with beach access and views towards the entrance to the bay.",
        url: "https://www.tkqlhce.com/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Fperla.html",
        linkLabel: "View on Booking.com",
        isAffiliate: true,
      },
      {
        name: "Lazure Hotel & Marina",
        description:
          "A waterfront hotel in Meljine, combining a restored historic building with contemporary accommodation, a marina, and a spa.",
        url: "https://www.jdoqocy.com/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Flazure-marina.html",
        linkLabel: "View on Booking.com",
        isAffiliate: true,
      },
      {
        name: "Boutique Hotel Kredo",
        description:
          "A small hotel beside the marina in Meljine, with rooms, suites, and apartments near the seafront promenade.",
        url: "https://www.tkqlhce.com/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Fboutique-kredo.html",
        linkLabel: "View on Booking.com",
        isAffiliate: true,
      },
      {
        name: "Hotel Vila Hedonija",
        description:
          "A beachfront hotel on the Pet Danica promenade, with sea views and a seasonal outdoor pool.",
        url: "https://www.jdoqocy.com/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Fvila-hedonija.html",
        linkLabel: "View on Booking.com",
        isAffiliate: true,
      },
      {
        name: "Stanica B&B",
        description:
          "A waterfront B&B on Herceg Novi’s seaside promenade, with sea-view rooms and a terrace.",
        url: "https://www.anrdoezrs.net/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Faurora-herceg-novi.en-gb.html",
        linkLabel: "View on Booking.com",
        isAffiliate: true,
      },
    ],
    transportAdvice:
      "For local bus journeys around Herceg Novi, check Blue Line’s published timetables. Confirm the timetable’s date, your nearest stop, direction, and return service before travelling. If arriving by intercity bus, check your onward route from the bus station to your accommodation. The Old Town has many steps, so ask about the nearest suitable drop-off point when bringing luggage. For taxis or airport transfers, agree on the full fare before departure. If driving, confirm parking arrangements with your accommodation before arrival.",

    transportLinks: [
      {
        label: "Local bus timetables — Blue Line Herceg Novi",
        url: "https://www.blueline-mne.com/index.php/gradski-prevoz/gradski-prevoz-herceg-novi",
      },
      {
        label: "Getting here — Herceg Novi Tourism Organisation",
        url: "https://hercegnovi.travel/en/useful-informations",
      },
    ],
    nearbyPlaces: [
      {
        slug: "igalo",
        title: "Igalo",
        image:
          "https://res.cloudinary.com/kneu7ajr/image/upload/f_auto,q_auto,w_1600/igalo.png",
        description:
          "Follow the Pet Danica promenade west from Herceg Novi to Igalo, where waterfront cafés and beaches offer places to pause beside the bay. Known for the Dr Simo Milošević Institute and its long tradition of rehabilitation tourism, Igalo also holds a chapter of Yugoslav history at Villa Galeb, a former residence of Josip Broz Tito. Combine a walk along the shore with a guided visit to the villa, checking tour availability before you go.",
        websiteUrl:
          "https://igalospa.com/en/additional-offer/titos-villa-galeb/",
        websiteLabel: "Visiting Villa Galeb — Igalo Institute",

        accommodationOptions: [
          {
            name: "Institut Dr Simo Milošević",
            description:
              "Igalo’s established rehabilitation institute, offering accommodation alongside physical medicine and rehabilitation programmes. Contact the institute to confirm available accommodation, treatment packages, and booking requirements.",
            url: "https://igalospa.com/en/reservation/",
            linkLabel: "Request a reservation",
          },
          {
            name: "Palmon Bay Hotel & Spa",
            description:
              "A waterfront hotel in Igalo, with a spa and access to the seafront for walks beside the bay.",
            url: "https://www.tkqlhce.com/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Fpalmon-bay-spa.en-gb.html",
            linkLabel: "View on Booking.com",
            isAffiliate: true,
          },
          {
            name: "Hotel Lighthouse",
            description:
              "A hotel in central Igalo, near the sea and within reach of the area's cafés, restaurants, and promenade.",
            url: "https://www.tkqlhce.com/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Flighthouse-igalo.html",
            linkLabel: "View on Booking.com",
            isAffiliate: true,
          },
          {
            name: "Hotel Talia",
            description:
              "A hotel in Igalo, a two-minute walk from Talia Beach, with an indoor pool and a spa.",
            url: "https://www.anrdoezrs.net/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Ftalia.html",
            linkLabel: "View on Booking.com",
            isAffiliate: true,
          },
          {
            name: "Iberostar Waves Herceg Novi All Inclusive",
            description:
              "An all-inclusive waterfront resort in Njivice, near Igalo.",
            url: "https://www.anrdoezrs.net/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Fiberostar-herceg-novi.html",
            linkLabel: "View on Booking.com",
            isAffiliate: true,
          },
        ],
      },
      {
        slug: "rose",
        title: "Rose",
        image:
          "https://res.cloudinary.com/kneu7ajr/image/upload/f_auto,q_auto,w_1600/rose.png",
        description:
          "Across the water from Herceg Novi, Rose curves around a small harbour on the Luštica peninsula. Stone houses line the waterfront, with boats moored close to shore and wooded slopes rising behind the village. Walk along the harbour, pause for a meal beside the sea, or spend time swimming and looking across the bay towards Herceg Novi. If arriving by boat, confirm the departure point and return crossing before setting out.",
        accommodationOptions: [
          {
            name: "Forte Rose",
            description:
              "Seaside accommodation in Rose, with stone villas and suites, terraces, and access to the waterfront.",
            url: "https://www.tkqlhce.com/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Fforte-rose.html",
            linkLabel: "View on Booking.com",
            isAffiliate: true,
          },
          {
            name: "Apartments Barižon",
            description:
              "Apartments in Rose with kitchens, outdoor space, and access to the sea, near the small bay of Male Rose.",
            url: "https://www.anrdoezrs.net/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Fapartments-barizon.html",
            linkLabel: "View on Booking.com",
            isAffiliate: true,
          },
          {
            name: "Rose – Apartmani Janovic",
            description:
              "Beachfront apartments in Rose with sea views, a sun terrace, and a private beach area.",
            url: "https://www.dpbolvw.net/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Frose-apartmani-janovic.html",
            linkLabel: "View on Booking.com",
            isAffiliate: true,
          },
        ],
      },
      {
        slug: "zanjice",
        title: "Žanjice",
        image:
          "https://res.cloudinary.com/kneu7ajr/image/upload/f_auto,q_auto,w_1600/zanjice.png",
        description:
          "Near the entrance to the Bay of Kotor, Žanjice offers clear water, a pebble beach, and olive groves behind the shore. It is a place to slow down, swim, and enjoy peaceful evenings, though summer boat excursions bring more visitors during the day. From here, explore nearby Mirište and the coastal fortress of Arza, or take a boat towards the Blue Cave and the island fortress of Mamula. Herceg Novi lies across the water, with boats offering a direct connection. Confirm seasonal departures and return times before setting out.",
        accommodationOptions: [
          {
            name: "Hotel Art Media",
            description:
              "A small seaside hotel in Žanjice, surrounded by pine and olive trees, with accommodation close to the water.",
            url: "https://www.anrdoezrs.net/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Fapartmani-art-media.en-gb.html",
            linkLabel: "View on Booking.com",
            isAffiliate: true,
          },
          {
            name: "Apartments Odiva",
            description:
              "Sea-view apartments a three-minute walk from Žanjice Beach, with a swimming pool and free private parking.",
            url: "https://www.kqzyfj.com/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Fvila-odiva.en-gb.html",
            linkLabel: "View on Booking.com",
            isAffiliate: true,
          },
          {
            name: "Villa Mirista",
            description:
              "A seaside stay in Mirište near Žanjice Beach on the Luštica peninsula.",
            url: "https://www.anrdoezrs.net/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Fvilla-mirista.en-gb.html",
            linkLabel: "View on Booking.com",
            isAffiliate: true,
          },
          {
            name: "Klinci Village Resort",
            description:
              "Apartments with an outdoor pool in Klinci on the Luštica peninsula, about 8 km (5 mi) from Žanjice and Mirište beaches.",
            url: "https://www.tkqlhce.com/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Fklinci-village-resort-lustica-bay-montenegro.en-gb.html",
            linkLabel: "View on Booking.com",
            isAffiliate: true,
          },

          {
            name: "Villa Nautica",
            description:
              "Apartments near Mirište and Žanjice beaches, with kitchens, separate entrances, and terraces.",
            url: "https://www.dpbolvw.net/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Fapartmani-miriste-zanjice.html",
            linkLabel: "View on Booking.com",
            isAffiliate: true,
          },
        ],
      },
      {
        slug: "kumbor-djenovici-baosici",
        title: "Kumbor, Đenovići & Baošići",
        image:
          "https://res.cloudinary.com/kneu7ajr/image/upload/f_auto,q_auto,w_1600/kumbor.png",
        description:
          "East of Herceg Novi, Kumbor, Đenovići, and Baošići follow the shoreline, with small beaches, waterfront houses, and places to stop beside the bay. In Kumbor, Portonovi adds a marina, landscaped squares, and restaurants overlooking the boats. Continue along the coast through Đenovići towards Baošići for swimming, seaside cafés, and views across the water to Luštica. Explore at your own pace, combining time on the shore with a walk through these neighbouring settlements.",
        accommodationOptions: [
          {
            name: "One&Only Portonovi",
            description:
              "A luxury beachfront resort in Portonovi, Kumbor, with rooms, suites, and villas near the marina.",
            url: "https://www.tkqlhce.com/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Fone-amp-only-portonovi.html",
            linkLabel: "View on Booking.com",
            isAffiliate: true,
          },
          {
            name: "Carine Hotel Kumbor",
            description:
              "A beachfront hotel in Kumbor, with indoor and outdoor pools, spa facilities, and views across the Bay of Kotor.",
            url: "https://www.kqzyfj.com/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Fcarine-kumbor.html",
            linkLabel: "View on Booking.com",
            isAffiliate: true,
          },
          {
            name: "Hotel Fiammanti",
            description:
              "A hotel in Đenovići, offering a base for exploring the village and the surrounding Herceg Novi riviera.",
            url: "https://www.anrdoezrs.net/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Ffiammanti.html",
            linkLabel: "View on Booking.com",
            isAffiliate: true,
          },
          {
            name: "Monte Aria Panorama Suites",
            description:
              "Apartment accommodation in Baošići, offering an alternative to a hotel stay along this part of the bay.",
            url: "https://www.jdoqocy.com/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Fmonte-aria.html",
            linkLabel: "View on Booking.com",
            isAffiliate: true,
          },
          {
            name: "Portonovi – Marina Residences Sea View Apartment",
            description:
              "A two-bedroom apartment at the Portonovi marina in Kumbor, with a fully equipped kitchen, a terrace, and access to an outdoor pool.",
            url: "https://www.jdoqocy.com/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Fportonovi-marina-residences-sea-view-apartment.html",
            linkLabel: "View on Booking.com",
            isAffiliate: true,
          },
          {
            name: "Hotel Xanadu",
            description: "A hotel in Kumbor with an outdoor pool.",
            url: "https://www.kqzyfj.com/click-101911682-17370148?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fme%2Fxanadu.html",
            linkLabel: "View on Booking.com",
            isAffiliate: true,
          },
        ],
      },
    ],
  },

  {
    id: 9,
    title: "Durmitor",
    location: "Northern Montenegro",
    category: "Mountain",
    image:
      "https://res.cloudinary.com/kneu7ajr/image/upload/f_auto,q_auto,w_1200/durmitor.png",
    gallery: [
      "https://res.cloudinary.com/kneu7ajr/image/upload/f_auto,q_auto,w_1600/durmitor.png",
      "https://res.cloudinary.com/kneu7ajr/image/upload/f_auto,q_auto,w_1600/tara-canyon.png",
    ],
    description:
      "Durmitor’s landscape stretches from limestone peaks and glacial lakes to the deep canyon carved by the Tara River. Flowing through the national park, the Tara runs far below steep, forested slopes, connecting the mountain landscape with Europe's deepest gorge. Near Žabljak, Black Lake offers another view of Durmitor, with mountain peaks rising above its wooded shores. Together, the mountains, lakes, and river canyon give this part of Montenegro its remarkable character.",
    accommodationOptions: [
      {
        name: "Hotel SOA",
        description:
          "A hotel in Žabljak, offering rooms and suites as a base for exploring Durmitor and Black Lake.",
        url: "https://www.hotelsoa.com/",
      },
      {
        name: "Hotel Polar Star",
        description:
          "A mountain-style hotel in Borje, outside Žabljak, with rooms and apartments surrounded by meadows and mountain scenery.",
        url: "https://www.polarstar.me/en/",
      },
      {
        name: "Hotel Zlatni Bor",
        description:
          "A hotel with a restaurant on the Žabljak–Pljevlja road, around two kilometres from Žabljak’s centre.",
        url: "https://hotelzlatnibor.me/en/home/",
      },
    ],
    transportAdvice:
      "If arriving by bus, check services to Žabljak for your travel date and arrange the onward journey to your accommodation. Staying in Žabljak can make some outings easier without a car, but the Tara Bridge, canyon viewpoints, and more distant trailheads require separate transport planning. Ask your accommodation about local taxis, transfers, or organised excursions, and agree on the full fare and return pickup before departure. If driving, check road and weather conditions before setting out, especially in winter, and confirm access and parking with your accommodation.",
  },

  {
    id: 10,
    title: "Biogradska Gora",
    location: "Northern Montenegro",
    category: "Nature",
    image:
      "https://res.cloudinary.com/kneu7ajr/image/upload/f_auto,q_auto,w_1200/biogradsko-jezero.png",
    gallery: [
      "https://res.cloudinary.com/kneu7ajr/image/upload/f_auto,q_auto,w_1600/biogradsko-jezero.png",
      "https://res.cloudinary.com/kneu7ajr/image/upload/f_auto,q_auto,w_1600/biogradska-gora.png",
      "https://res.cloudinary.com/kneu7ajr/image/upload/f_auto,q_auto,w_1600/biogradska-gora-2.png",
    ],
    description:
      "Biogradska Gora protects one of Europe's last remaining primeval forests, with centuries-old trees surrounding the green waters of Biogradsko Lake. Shaded paths lead through the woods and along the lakeshore, offering peaceful walks beneath the trees and views of the forest reflected in the water. Above the forest, the Bjelasica mountains open into pastures, glacial lakes, and traditional shepherd settlements known as katuns.",
  },
];

export default places;
