// Demo data shared by all pages. Browser-saved records are merged with these defaults in app.js.

// Hotel info shown in the Contact section. Replace with your real details.
const hotelInfo = {
  address: "123 Sample Street, Your City, Philippines",
  phone: "+63 900 000 0000",
  email: "hello@aurest.example",
  hours: "Front desk open 24 hours",
  payTo: "BDO 0000 0000 0000 or GCash 0900 000 0000 (AUREST Hotel, sample details)",
};

// Hardcoded catalog. Each listing is assigned a unique room number below.
// Rooms added by the admin are stored in this browser.
const rooms = [
  {
    id: "R001",
    name: "Classic Room",
    price: 2800,
    guests: 2,
    units: 5,
    bed: "1 queen bed",
    size: 28,
    photo: "images/room-classic.jpg",
    gallery: ["images/room-classic.jpg", "images/room-deluxe.jpg", "images/room-premier.jpg"],
    desc: "A cozy space with everything you need for a restful stay.",
    amenities: ["Wi-Fi", "Air conditioning", "Private bathroom"],
  },
  {
    id: "R002",
    name: "Deluxe Room",
    price: 3900,
    guests: 2,
    units: 4,
    bed: "1 king bed",
    size: 36,
    photo: "images/room-deluxe.jpg",
    gallery: ["images/room-deluxe.jpg", "images/room-classic.jpg", "images/room-premier.jpg"],
    desc: "Extra space and elegant finishes for a little more comfort.",
    amenities: ["Wi-Fi", "Air conditioning", "Private bathroom", "Work desk"],
  },
  {
    id: "R003",
    name: "Premier Suite",
    price: 5600,
    guests: 4,
    units: 2,
    bed: "2 queen beds",
    size: 52,
    photo: "images/room-premier.jpg",
    gallery: ["images/room-premier.jpg", "images/room-classic.jpg", "images/room-deluxe.jpg"],
    desc: "A spacious retreat made for memorable occasions.",
    amenities: ["Wi-Fi", "Air conditioning", "Private bathroom", "Sitting area"],
  },

  {
    id: "R004",
    name: "Cozy Single",
    price: 1900,
    guests: 1,
    units: 4,
    bed: "1 single bed",
    size: 18,
    photo: "images/room-classic.jpg",
    gallery: ["images/room-classic.jpg", "images/room-deluxe.jpg", "images/room-premier.jpg"],
    desc: "A quiet, compact room that is just right for a solo traveler.",
    amenities: ["Wi-Fi", "Air conditioning", "Private bathroom"],
  },
  {
    id: "R005",
    name: "Standard Twin",
    price: 2400,
    guests: 2,
    units: 4,
    bed: "2 single beds",
    size: 26,
    photo: "images/room-deluxe.jpg",
    gallery: ["images/room-deluxe.jpg", "images/room-premier.jpg", "images/room-classic.jpg"],
    desc: "Two comfortable single beds for friends or colleagues on the road.",
    amenities: ["Wi-Fi", "Air conditioning", "Private bathroom"],
  },
  {
    id: "R006",
    name: "Superior Room",
    price: 3200,
    guests: 2,
    units: 3,
    bed: "1 queen bed",
    size: 30,
    photo: "images/room-premier.jpg",
    gallery: ["images/room-premier.jpg", "images/room-classic.jpg", "images/room-deluxe.jpg"],
    desc: "A bright room with a little more space to settle in.",
    amenities: ["Wi-Fi", "Air conditioning", "Private bathroom", "Mini fridge"],
  },
  {
    id: "R007",
    name: "Garden View Room",
    price: 4200,
    guests: 3,
    units: 3,
    bed: "1 queen bed, 1 single bed",
    size: 34,
    photo: "images/room-classic.jpg",
    gallery: ["images/room-classic.jpg", "images/room-premier.jpg", "images/room-deluxe.jpg"],
    desc: "Wake up to calm green views from your own window seat.",
    amenities: ["Wi-Fi", "Air conditioning", "Private bathroom", "Garden view"],
  },
  {
    id: "R008",
    name: "Family Room",
    price: 4800,
    guests: 4,
    units: 3,
    bed: "2 queen beds",
    size: 44,
    photo: "images/room-deluxe.jpg",
    gallery: ["images/room-deluxe.jpg", "images/room-classic.jpg", "images/room-premier.jpg"],
    desc: "Room for everyone, with two beds and space to spread out.",
    amenities: ["Wi-Fi", "Air conditioning", "Private bathroom", "Sitting area"],
  },
  {
    id: "R009",
    name: "Executive Suite",
    price: 6500,
    guests: 3,
    units: 2,
    bed: "1 king bed",
    size: 48,
    photo: "images/room-premier.jpg",
    gallery: ["images/room-premier.jpg", "images/room-deluxe.jpg", "images/room-classic.jpg"],
    desc: "A separate lounge and a work desk for stays that mix rest and business.",
    amenities: ["Wi-Fi", "Air conditioning", "Private bathroom", "Work desk", "Sitting area"],
  },
  {
    id: "R010",
    name: "Family Suite",
    price: 7200,
    guests: 5,
    units: 2,
    bed: "1 king bed, 2 single beds",
    size: 60,
    photo: "images/room-classic.jpg",
    gallery: ["images/room-classic.jpg", "images/room-premier.jpg", "images/room-deluxe.jpg"],
    desc: "A spacious suite for families and special celebrations.",
    amenities: ["Wi-Fi", "Air conditioning", "Private bathroom", "Sitting area", "Mini fridge"],
  },
];

// Additional premium rooms; generated photos are assigned by room ID below.
rooms.push(
  ...[
    [
      "R011",
      "Junior Suite",
      8200,
      2,
      65,
      "1 king bed",
      "A generous lounge and a quiet bedroom for longer escapes.",
    ],
    [
      "R012",
      "Honeymoon Suite",
      9800,
      2,
      72,
      "1 king bed",
      "A romantic retreat with a private terrace and soaking tub.",
    ],
    [
      "R013",
      "Panorama Suite",
      11500,
      3,
      85,
      "1 king bed, 1 sofa bed",
      "Wide views, a private balcony and room to unwind.",
    ],
    [
      "R014",
      "Two-bedroom Residence",
      14500,
      6,
      110,
      "2 king beds, 2 single beds",
      "Two bedrooms and a dining area for families travelling together.",
    ],
    [
      "R015",
      "Pool Villa",
      18000,
      4,
      130,
      "2 king beds",
      "A secluded villa with a private plunge pool and outdoor lounge.",
    ],
    [
      "R016",
      "Penthouse Suite",
      24000,
      4,
      165,
      "2 king beds",
      "Top-floor comfort with a spacious terrace and private dining area.",
    ],
    [
      "R017",
      "Presidential Suite",
      35000,
      6,
      220,
      "3 king beds",
      "Three bedrooms, an expansive lounge and space for special occasions.",
    ],
    [
      "R018",
      "Royal Residence",
      48000,
      8,
      300,
      "4 king beds",
      "A four-bedroom residence for an exceptional group getaway.",
    ],
  ].map(([id, name, price, guests, size, bed, desc]) => ({
    id,
    name,
    price,
    guests,
    size,
    bed,
    desc,
    units: 2,
    photo: "images/room-premier.jpg",
    gallery: ["images/room-premier.jpg", "images/room-deluxe.jpg"],
    amenities: ["Wi-Fi", "Air conditioning", "Private bathroom", "Sitting area"],
  })),
);

// Each catalog card now identifies one physical room. Existing booking IDs remain valid.
const roomThumbnailById = {
  R001: "standardroom.png",
  R002: "deluxeroom.png",
  R003: "juniorsuite.png",
  R004: "economyroom.png",
  R005: "twinroom.png",
  R006: "superiorroom.png",
  R007: "studioroom.png",
  R008: "familyroom.png",
  R009: "executiveroom.png",
  R010: "quadrupleroom.png",
  R011: "juniorsuite.png",
  R012: "accessibleroom.png",
  R013: "penthhousesuite.png",
  R014: "quadrupleroom.png",
  R015: "deluxeroom.png",
  R016: "penthhousesuite.png",
  R017: "presidentialsuite.png",
  R018: "familyroom.png",
};

rooms.forEach((r, index) => {
  r.roomNumber = String(101 + index);
  r.roomType = r.name;
  r.name = "Room " + r.roomNumber + " - " + r.roomType;
  r.units = 1;
  r.photo = "images/room-thumbnails-import/images/" + roomThumbnailById[r.id];
  r.gallery = [r.photo, "images/rooms/" + r.id.toLowerCase() + "-gallery.jpg"];
  const extras = {
    R012: ["Private terrace", "Soaking tub"],
    R013: ["Balcony", "City view"],
    R014: ["Dining area"],
    R015: ["Private pool"],
    R016: ["Private terrace", "Dining area"],
    R017: ["Dining area"],
    R018: ["Dining area"],
  };
  r.amenities.push(...(extras[r.id] || []));
});
// Demo accounts for testing. New guest accounts are saved in the browser by register.html.
const users = [
  {
    name: "Juan Dela Cruz",
    username: "demo",
    email: "demo@aurest.com",
    password: "demo1234",
    role: "guest",
  },
  {
    name: "AUREST Admin",
    username: "admin",
    email: "admin@aurest.com",
    password: "admin1234",
    role: "admin",
  },
];

// Guest lists and reservations come from saved bookings.
const guests = [];
const seedBookings = [];
