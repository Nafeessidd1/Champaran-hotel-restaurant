// ============================================
//  CHAMPARAN VILLA — WEBSITE CONFIGURATION
// ============================================
//  Edit this file to update your website content.
//  No coding knowledge needed — just change the values!
//  After editing, save the file and redeploy.
// ============================================

const CONFIG = {

  // ───── HOTEL INFO ─────
  hotel: {
    name: "Champaran Villa",
    tagline: "Stay · Dine · Celebrate",
    description:
      "Experience the perfect blend of luxury, comfort, and authentic Champaran hospitality at our boutique hotel and restaurant in the heart of Lucknow.",
    shortDescription:
      "A luxury boutique hotel & restaurant in Gomtinagar, Lucknow",
    established: "2026",
    heroImage: "images/dining-area.jpg",
    aboutImage: "images/dining-area.jpg",
  },

  // ───── CONTACT ─────
  contact: {
    phone: "+91 98394 78668",
    phoneRaw: "+919839478668",
    whatsapp: "919839478668",
    email: "info@champaranvilla.com",
    address:
      "Velvet House, Vinay Khand 3, Gomtinagar, Lucknow, Uttar Pradesh",
    mapEmbedUrl:
      "https://maps.google.com/maps?q=26.8552399,81.0090401&z=17&output=embed",
    mapLink:
      "https://www.google.com/maps/place/Velvet+House/@26.8552399,81.0064652,17z/data=!3m1!4b1!4m6!3m5!1s0x399be37837ec2fed:0x583cedd6cdf95ecd!8m2!3d26.8552399!4d81.0090401!16s%2Fg%2F11ywp_z7xp",
  },

  // ───── SOCIAL MEDIA ─────
  social: {
    instagram: "https://instagram.com/champaranvilla",
    facebook: "https://facebook.com/champaranvilla",
    youtube: "",
    twitter: "",
  },

  // ───── BOOKING PLATFORMS (add your links when ready) ─────
  platforms: {
    zomato: "",
    swiggy: "",
    airbnb: "",
    bookingcom: "",
    cleartrip: "",
  },

  // ───── ANNOUNCEMENT BANNER ─────
  announcement: {
    enabled: false,
    text: "🎉 Grand Inauguration — 29th November 2026! Join us for a celebration of luxury & hospitality.",
    link: "#contact",
  },

  // ───── SPECIAL OFFERS (New Year, Festive & Seasonal Deals) ─────
  offers: {
    enabled: true,
    subtitle: "Festive & Seasonal Deals",
    title: "Special Offers",
    description:
      "Celebrate New Year & special occasions with exclusive packages on stays, dining, and events.",
    items: [
      {
        badge: "New Year Special",
        icon: "fa-champagne-glasses",
        discount: "Flat 20% OFF",
        title: "New Year Stay & Dine Package",
        description:
          "Book our Deluxe Room this New Year week and enjoy 20% off your stay plus complimentary morning breakfast for two.",
        code: "NEWYEAR2027",
        validTill: "Valid till 5th Jan 2027",
        featured: true,
        whatsappMessage:
          "Hi! I'd like to claim the *New Year Stay & Dine Package (20% OFF)* with code *NEWYEAR2027* at Champaran Villa. 🏨🎉",
      },
      {
        badge: "Dining Offer",
        icon: "fa-utensils",
        discount: "15% OFF + Dessert",
        title: "New Year Family Feast",
        description:
          "Reserve a table for 4 or more guests and get 15% off your total dining bill along with a complimentary dessert.",
        code: "FEAST15",
        validTill: "Valid till 10th Jan 2027",
        featured: false,
        whatsappMessage:
          "Hi! I'd like to reserve a table using the *New Year Family Feast (15% OFF + Dessert)* offer (code *FEAST15*). 🍽️✨",
      },
      {
        badge: "Celebration Deal",
        icon: "fa-gift",
        discount: "Save ₹3,000",
        title: "Grand Hall Party Package",
        description:
          "Book The Grand Hall for New Year parties, birthdays, or corporate get-togethers and get ₹3,000 off on hall & décor.",
        code: "PARTY2027",
        validTill: "Valid for Jan 2027 bookings",
        featured: false,
        whatsappMessage:
          "Hi! I'm interested in the *Grand Hall Party Package (Save ₹3,000)* with code *PARTY2027*. Please share availability. 🎉",
      },
    ],
  },

  // ───── ROOMS ─────
  rooms: [
    {
      name: "Deluxe Room",
      description:
        "Our signature premium accommodation — spacious, tastefully furnished with a plush king-size bed, dedicated seating & workspace, warm ambient lighting, and modern amenities for an unforgettable stay.",
      price: "₹1,999",
      priceNote: "per night",
      image: "images/deluxe-room.jpg",
      amenities: [
        "King Bed",
        "AC",
        "Free Wi-Fi",
        "LED TV",
        "Work Desk",
        "Seating Area",
        "Room Service",
        "Attached Bath",
      ],
      capacity: "2 Guests",
    },
  ],

  // ───── RESTAURANT MENU ─────
  menu: {
    categories: [
      {
        name: "Champaran Specials",
        icon: "fa-fire",
        items: [
          { name: "Champaran Meat", price: "₹450", description: "Slow-cooked in earthen pot with traditional spices", veg: false, bestseller: true },
          { name: "Champaran Chicken", price: "₹350", description: "Rustic clay-pot chicken with aromatic Champaran masala", veg: false, bestseller: true },
          { name: "Champaran Mutton Curry", price: "₹500", description: "Tender mutton in authentic Champaran-style gravy", veg: false, bestseller: false },
        ],
      },
      {
        name: "Biryani",
        icon: "fa-bowl-rice",
        items: [
          { name: "Chicken Biryani", price: "₹299", description: "Fragrant basmati rice layered with spiced chicken", veg: false, bestseller: true },
          { name: "Mutton Biryani", price: "₹399", description: "Royal mutton biryani with saffron & whole spices", veg: false, bestseller: false },
          { name: "Veg Biryani", price: "₹199", description: "Aromatic vegetable biryani with fresh garden vegetables", veg: true, bestseller: false },
          { name: "Paneer Biryani", price: "₹249", description: "Creamy paneer biryani with mint & spices", veg: true, bestseller: false },
        ],
      },
      {
        name: "Chicken Curries",
        icon: "fa-drumstick-bite",
        items: [
          { name: "Butter Chicken", price: "₹320", description: "Creamy tomato-based curry with tender chicken tikka", veg: false, bestseller: true },
          { name: "Chicken Tikka Masala", price: "₹300", description: "Grilled chicken in rich onion-tomato masala", veg: false, bestseller: false },
          { name: "Kadai Chicken", price: "₹310", description: "Spicy chicken with bell peppers in kadai masala", veg: false, bestseller: false },
          { name: "Chicken Do Pyaza", price: "₹290", description: "Chicken cooked with generous amount of onions & spices", veg: false, bestseller: false },
        ],
      },
      {
        name: "Paneer Specials",
        icon: "fa-cheese",
        items: [
          { name: "Paneer Butter Masala", price: "₹260", description: "Cottage cheese in creamy tomato-butter gravy", veg: true, bestseller: true },
          { name: "Kadai Paneer", price: "₹250", description: "Paneer with capsicum in spicy kadai masala", veg: true, bestseller: false },
          { name: "Paneer Tikka", price: "₹240", description: "Grilled paneer marinated in tandoori spices", veg: true, bestseller: false },
          { name: "Shahi Paneer", price: "₹270", description: "Royal paneer in rich cashew & cream gravy", veg: true, bestseller: false },
          { name: "Paneer Fried Rice", price: "₹220", description: "Wok-tossed rice with paneer & fresh vegetables", veg: true, bestseller: false },
        ],
      },
      {
        name: "Breakfast",
        icon: "fa-mug-hot",
        items: [
          { name: "Poori Sabzi", price: "₹120", description: "Fluffy pooris served with spiced potato curry", veg: true, bestseller: false },
          { name: "Chole Bhature", price: "₹140", description: "Crispy bhature with spiced chickpea curry", veg: true, bestseller: true },
          { name: "Aloo Paratha", price: "₹100", description: "Stuffed potato paratha with curd & pickle", veg: true, bestseller: false },
          { name: "Masala Omelette", price: "₹90", description: "Fluffy masala omelette with buttered toast", veg: false, bestseller: false },
          { name: "Idli Sambar", price: "₹110", description: "Soft steamed idli with sambar & coconut chutney", veg: true, bestseller: false },
        ],
      },
    ],
  },

  // ───── PARTY HALL ─────
  partyHall: {
    name: "The Grand Hall",
    description:
      "An exquisite banquet hall designed for memorable celebrations. From intimate gatherings to grand weddings, our versatile space transforms to match your vision.",
    capacity: "50 – 200 Guests",
    priceRange: "Starting from ₹15,000",
    image: "images/party-hall.jpg",
    features: [
      "Elegant Décor & Lighting",
      "Premium Sound System",
      "Dedicated Event Coordinator",
      "Customizable Catering Menu",
      "Complimentary Parking",
      "Full AC & Climate Control",
    ],
    events: [
      "Weddings & Receptions",
      "Corporate Events",
      "Birthday Parties",
      "Anniversary Celebrations",
      "Kitty Parties",
      "Private Dining",
    ],
  },

  // ───── GALLERY ─────
  gallery: [
    { image: "images/dining-area.jpg", caption: "Courtyard Dining Area", category: "dining" },
    { image: "images/party-hall.jpg", caption: "The Grand Hall", category: "events" },
    { image: "images/deluxe-room.jpg", caption: "Deluxe Room", category: "rooms" },
    { image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80", caption: "Warm Dining Ambiance", category: "dining" },
    { image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800&q=80", caption: "Signature Biryani", category: "dining" },
    { image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=800&q=80", caption: "Paneer Specials", category: "dining" },
  ],

  // ───── TESTIMONIALS ─────
  testimonials: [
    {
      name: "Rajesh Kumar",
      location: "Lucknow",
      rating: 5,
      text: "Absolutely wonderful experience! The Champaran Chicken was out of this world, and the room was spotlessly clean and luxurious. Will definitely visit again.",
    },
    {
      name: "Priya Sharma",
      location: "Delhi",
      rating: 4,
      text: "We hosted our anniversary dinner here and it was magical. The ambiance, the food, and the staff — everything was perfect. Highly recommended!",
    },
    {
      name: "Amit Verma",
      location: "Lucknow",
      rating: 5,
      text: "Best biryani in Gomtinagar! The hotel rooms are very comfortable with great amenities. The staff is incredibly courteous and helpful.",
    },
    {
      name: "Sneha Gupta",
      location: "Kanpur",
      rating: 5,
      text: "Booked the party hall for my daughter's birthday. The decoration and catering were beyond expectations. Thank you Champaran Villa team!",
    },
  ],

  // ───── OPERATING HOURS ─────
  hours: {
    restaurant: { weekday: "11:00 AM – 11:00 PM", weekend: "11:00 AM – 11:30 PM" },
    breakfast: "7:00 AM – 10:30 AM",
    checkIn: "12:00 PM",
    checkOut: "11:00 AM",
  },

  // ───── WHATSAPP PRE-FILLED MESSAGES ─────
  whatsappMessages: {
    roomBooking:
      "Hi! I'd like to book a room at Champaran Villa. Please share availability and details. 🏨",
    tableReservation:
      "Hi! I'd like to reserve a table at Champaran Villa Restaurant. Please confirm availability. 🍽️",
    partyHallBooking:
      "Hi! I'm interested in booking the Party Hall at Champaran Villa for an event. Please share details and pricing. 🎉",
    general:
      "Hi! I'd like to know more about Champaran Villa Hotel & Restaurant. 🙏",
  },

  // ───── SEO (Search Engine Optimization) ─────
  seo: {
    title: "Champaran Villa — Luxury Hotel & Restaurant | Lucknow",
    description:
      "Experience luxury at Champaran Villa Hotel & Restaurant in Gomtinagar, Lucknow. Book rooms, reserve tables, and celebrate events at our premium venue. Stay · Dine · Celebrate.",
    keywords:
      "Champaran Villa, hotel in Lucknow, restaurant Gomtinagar, party hall Lucknow, Champaran food, biryani Lucknow, luxury hotel Lucknow, banquet hall Lucknow",
    ogImage: "images/dining-area.jpg",
  },

  // ───── STATS (shown in About section) ─────
  stats: [
    { number: "50+", label: "Luxury Rooms" },
    { number: "100+", label: "Menu Items" },
    { number: "200+", label: "Happy Guests" },
    { number: "5★", label: "Rated Service" },
  ],
};
