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
    guests: 2,
    units: 2,
    bed: "1 king bed",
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
    guests: 2,
    units: 4,
    bed: "1 queen bed",
    size: 22,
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
    bed: "1 king bed",
    size: 36,
    photo: "images/room-premier.jpg",
    gallery: ["images/room-premier.jpg", "images/room-classic.jpg", "images/room-deluxe.jpg"],
    desc: "A bright room with a little more space to settle in.",
    amenities: ["Wi-Fi", "Air conditioning", "Private bathroom", "Mini fridge"],
  },
  {
    id: "R007",
    name: "Garden View Room",
    price: 4200,
    guests: 2,
    units: 3,
    bed: "1 queen bed",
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
    guests: 4,
    units: 2,
    bed: "2 queen beds",
    size: 50,
    photo: "images/room-classic.jpg",
    gallery: ["images/room-classic.jpg", "images/room-premier.jpg", "images/room-deluxe.jpg"],
    desc: "A spacious suite for families and special celebrations.",
    amenities: ["Wi-Fi", "Air conditioning", "Private bathroom", "Sitting area", "Mini fridge"],
  },
];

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
  R011: "tripleroom.png",
  R012: "accessibleroom.png",
  R013: "penthhousesuite.png",
  R014: "presidentialsuite.png",
};
const roomCatalogById = {
  R001: ["Standard Room", 2400, "A bright, neatly furnished room with a comfortable queen bed and a calm neutral look for an easy, restful stay."],
  R002: ["Deluxe Room", 3900, "Settle into a king bed in a warmly finished room with a separate sitting area and soft accent lighting."],
  R003: ["Junior Suite", 8200, "Enjoy a spacious suite with a private sleeping area, generous lounge seating, and sweeping city views."],
  R004: ["Economy Room", 1900, "A simple, compact room with a comfortable bed and a bright, uncluttered layout for budget-friendly stays."],
  R005: ["Twin Room", 2800, "Two separate single beds make this clean, comfortable room a practical choice for friends or colleagues."],
  R006: ["Superior Room", 4200, "A refined room with a plush bed, warm gold details, and an elegant finish for a more comfortable stay."],
  R007: ["Studio Room", 3200, "A self-contained studio with a sleeping area, lounge seating, and a handy kitchenette in one open space."],
  R008: ["Family Room", 5600, "A roomy layout with two beds and space for the family to settle in together."],
  R009: ["Executive Room", 6500, "A polished room with a king bed, work area, and lounge seating suited to business or longer stays."],
  R010: ["Quadruple Room", 4800, "A spacious, light-filled room arranged to sleep four guests comfortably, with room to relax between outings."],
  R011: ["Triple Room", 5200, "A comfortable room with sleeping space for three and a warm, practical layout for small groups."],
  R012: ["Accessible Room", 3400, "An accessible room with clear floor space and an adjoining bathroom designed for easier movement."],
  R013: ["Penthouse Suite", 24000, "A high-floor suite with a separate lounge, premium furnishings, and dramatic city views."],
  R014: ["Presidential Suite", 35000, "An expansive luxury suite with an elegant bedroom, grand lounge, and high-end finishes throughout."],
};
// Keep removed default IDs reserved so future admin-added rooms never reuse booking IDs.
const retiredDefaultRoomIds = ["R015", "R016", "R017", "R018"];

rooms.push(
  {
    id: "R011", name: "Triple Room", price: 5200, guests: 3, units: 1,
    bed: "1 queen bed, 1 single bed", size: 35,
    desc: "A comfortable room with sleeping space for three and a warm, practical layout for small groups.",
    amenities: ["Wi-Fi", "Air conditioning", "Private bathroom"],
  },
  {
    id: "R012", name: "Accessible Room", price: 3400, guests: 2, units: 1,
    bed: "1 queen bed", size: 36,
    desc: "An accessible room with clear floor space and an adjoining bathroom designed for easier movement.",
    amenities: ["Wi-Fi", "Air conditioning", "Accessible bathroom"],
  },
  {
    id: "R013", name: "Penthouse Suite", price: 24000, guests: 3, units: 1,
    bed: "1 king bed", size: 85,
    desc: "A high-floor suite with a separate lounge, premium furnishings, and dramatic city views.",
    amenities: ["Wi-Fi", "Air conditioning", "Private bathroom", "Sitting area", "Balcony", "City view"],
  },
  {
    id: "R014", name: "Presidential Suite", price: 35000, guests: 4, units: 1,
    bed: "1 king bed", size: 120,
    desc: "An expansive luxury suite with an elegant bedroom, grand lounge, and high-end finishes throughout.",
    amenities: ["Wi-Fi", "Air conditioning", "Private bathroom", "Sitting area", "Dining area"],
  },
);

rooms.forEach((r, index) => {
  const [catalogName, catalogPrice, catalogDescription] = roomCatalogById[r.id];
  r.name = catalogName;
  r.price = catalogPrice;
  r.desc = catalogDescription;
  r.roomNumber = String(101 + index);
  r.roomType = r.name;
  r.name = "Room " + r.roomNumber + " - " + r.roomType;
  r.units = 1;
  r.photo = "images/room-thumbnails-import/images/" + roomThumbnailById[r.id];
  r.gallery = [r.photo, "images/rooms/" + r.id.toLowerCase() + "-gallery.jpg"];
  if (r.id === "R001") {
    r.gallery = [
      r.photo,
      "images/rooms/room-101-details-window.jpg",
      "images/rooms/room-101-details-bathroom.png",
    ];
  }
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
