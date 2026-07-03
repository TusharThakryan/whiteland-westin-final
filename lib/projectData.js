// Central source of truth for Whiteland Westin Residences content.
// Edit here to update copy, pricing, or images across the entire site.

export const SALES_PHONE_DISPLAY = "+91 98XXX XXXXX";
export const SALES_PHONE_TEL = "+9198XXXXXXXX"; // replace with real number
export const SALES_WHATSAPP = "919800000000"; // replace with real WhatsApp number, no + or spaces
export const SALES_EMAIL = "sales@westinresidences-gurugram.com";

export const IMAGES = {
  hero: "https://whitecollarrealty.com/admin/assets/residential_property/whiteland-westin-residences/20260612174006_slider_image_1_whiteland_westin_residences.webp",
  highlights: "https://whitecollarrealty.com/admin/assets/residential_property/whiteland-westin-residences/20260614192828_highlights_image_whiteland_westin_residences_103_Gurgaon.webp",
  amenity1: "https://whitecollarrealty.com/admin/assets/residential_property/whiteland-westin-residences/20250521155948_slider_image_2_Whiteland_Westin_residences_Amenities.jpg",
  amenity2: "https://whitecollarrealty.com/admin/assets/residential_property/whiteland-westin-residences/20260614185254_slider_image_3_whiteland_westin_residences_amenities.webp",
  apartment1: "https://whitecollarrealty.com/admin/assets/residential_property/whiteland-westin-residences/20250521160226_slider_image_4_Whiteland_Westin_residences_Apartments.jpg",
  exterior1: "https://whitecollarrealty.com/admin/assets/residential_property/whiteland-westin-residences/20260614185254_slider_image_5_whiteland_corporation_luxury_projects_gurgaon.webp",
  exterior2: "https://whitecollarrealty.com/admin/assets/residential_property/whiteland-westin-residences/20260614185254_slider_image_6_whiteland_westin_residences_gurugram.webp",
  exterior3: "https://whitecollarrealty.com/admin/assets/residential_property/whiteland-westin-residences/20260614185254_slider_image_7_whiteland_westin_residences_sector_103_gurgaon.webp",
  floorPlan3bhk: "https://whitecollarrealty.com/admin/assets/residential_property/whiteland-westin-residences/20260618162642_floor_image_1_Whiteland_Westin_Residences_3_BHK_Floor_Plan.webp",
  locationMap: "https://whitecollarrealty.com/admin/assets/residential_property/whiteland-westin-residences/20250521161523_google_location_Whiteland-westin-residences-Sector-103_location.jpg",
  logo: "https://whitecollarrealty.com/admin/assets/residential_property/whiteland-westin-residences/20260603161236_logo_Whiteland_Westin_Residences_103_logo.png",
  brochurePdf: "https://whitecollarrealty.com/admin/assets/residential_property/whiteland-westin-residences/20260608123058_brochure_Westin-Residences-Gurugram-Brochure.pdf",
};

export const PROJECT = {
  name: "Whiteland Westin Residences",
  tagline: "India's first standalone Westin-branded residence",
  location: "Sector 103, Dwarka Expressway, Gurugram",
  developer: "Whiteland Corporation",
  operator: "Marriott International",
  landArea: "21 acres",
  towers: "G+49 storey towers",
  configurations: "3 & 4 BHK",
  sizeRange: "2,673 – 4,328 sq.ft.",
  startingPrice: "₹7 Cr*",
  possession: "2031 (under construction)",
  clubhouse: "1.75 lakh sq.ft. clubhouse",
  paymentPlan: "30:40:30 construction-linked plan",
  rera: "RERA Nos. 65, 66 & 67 of 2024",
  status: "Under Construction",
};

export const HIGHLIGHTS = [
  {
    title: "Westin-Managed, Day One",
    body: "Every residence - not just the lobby - is delivered to Westin fit-out standards and run by Marriott International from handover.",
  },
  {
    title: "21 Acres, G+49 Towers",
    body: "Among the tallest residential towers in Gurugram, set on a sprawling 21-acre address on Dwarka Expressway.",
  },
  {
    title: "1.75 Lakh Sq.Ft. Clubhouse",
    body: "One of the largest clubhouses in Delhi NCR - spa, private theatre, multi-cuisine dining and over 100 lifestyle amenities.",
  },
  {
    title: "Zero-Debt Developer",
    body: "Whiteland Corporation delivers on a zero-debt balance sheet, backing a construction-linked 30:40:30 payment plan.",
  },
  {
    title: "5-Tier Security",
    body: "Round-the-clock CCTV surveillance, concierge services and 8 high-speed elevators in every tower.",
  },
  {
    title: "RERA Registered",
    body: "Fully compliant under RERA Nos. 65, 66 & 67 of 2024 - transparent and verifiable on the state portal.",
  },
];

export const AMENITIES = [
  { name: "Multi-Cuisine Restaurant", group: "Dine" },
  { name: "Gastro Pub & Bar", group: "Dine" },
  { name: "Spacious Banquet Hall", group: "Gather" },
  { name: "Private Theatre", group: "Unwind" },
  { name: "Spa & Salon", group: "Unwind" },
  { name: "Serene Library", group: "Unwind" },
  { name: "Indoor Gym & Fitness Studio", group: "Move" },
  { name: "Jogging Track", group: "Move" },
  { name: "Table Tennis & Billiards", group: "Play" },
  { name: "Indoor Kids Play Area", group: "Family" },
  { name: "Kids Zone", group: "Family" },
  { name: "Well-Equipped Meeting Rooms", group: "Work" },
];

export const AMENITY_GROUPS = ["Dine", "Unwind", "Move", "Play", "Family", "Work"];

export const FLOOR_PLANS = [
  {
    type: "3 BHK Apartment",
    size: "2,673 – 2,939 sq.ft.",
    price: "₹7 Cr*",
    image: IMAGES.floorPlan3bhk,
  },
  {
    type: "4 BHK Apartment",
    size: "3,726 – 4,328 sq.ft.",
    price: "₹10 Cr* onwards",
    image: IMAGES.apartment1,
  },
];

export const LOCATION_POINTS = [
  { label: "IGI Airport", time: "15 min", angle: -55 },
  { label: "Diplomatic Enclave II", time: "10 min", angle: -10 },
  { label: "Golf Course Extn. Rd.", time: "10 min", angle: 35 },
  { label: "NH-48 (Delhi–Gurgaon Expwy)", time: "Direct", angle: 80 },
  { label: "Cyber City / Udyog Vihar", time: "20 min", angle: 130 },
  { label: "DPS, Sector 103", time: "Adjacent", angle: -100 },
];

export const FAQS = [
  {
    q: "Who is the developer of Whiteland Westin Residences?",
    a: "Whiteland Corporation, in partnership with Marriott International, developed Whiteland Westin Residences in Sector 103 along Dwarka Expressway - India's first standalone Westin-branded residential project.",
  },
  {
    q: "What is the starting price?",
    a: "Prices start from ₹7 Cr* for 3 BHK apartments and go up to approximately ₹11.9 Cr* for 4 BHK, depending on floor and configuration.",
  },
  {
    q: "What is the payment plan?",
    a: "A construction-linked 30:40:30 plan - 30% on booking, 40% during construction milestones, and 30% at possession, expected in 2031.",
  },
  {
    q: "Is the project RERA registered?",
    a: "Yes. Whiteland Westin Residences is registered under RERA Nos. 65, 66 & 67 of 2024.",
  },
  {
    q: "What amenities are included?",
    a: "A 1.75 lakh sq.ft. clubhouse with a multi-cuisine restaurant, private theatre, spa & salon, library, gym, banquet hall, kids zone, jogging track, and over 100 lifestyle amenities maintained to Marriott's hospitality benchmark.",
  },
  {
    q: "When is possession expected?",
    a: "Possession is targeted for 2031, subject to construction progress and regulatory approvals.",
  },
];
