// One entry per product. The id is the page address: /products/<id>.
// Details were written from the pack artwork, so please verify them.
// Optional per product: price, mrp, packs, reviews: [{ name, rating, text }] (real customer reviews only).

export const company = { phoneHref: "tel:+918810540823" };

export const enquiryHref = (product, pack) =>
  `/contact?product=${encodeURIComponent(pack ? `${product.name} (${pack})` : product.name)}#contact`;

const groups = {
  tissue: {
    highlights: ["Ultra Soft", "Gentle", "Hygienic & Safe"],
    points: ["Made from quality tissue", "Soft and gentle to use", "Absorbent for everyday needs", "Hygienically packed", "Convenient for home and business"],
    compare: ["Soft & Gentle on Skin", "High Absorbency", "Strong & Tear-Resistant", "Hygienic Packaging", "Multi-Purpose Use"],
    why: ["Softness you can feel", "Strength you can trust", "Hygiene for your family"],
    certs: [["Hygienically", "Processed"], ["Skin", "Friendly"], ["Quality", "Assured"], ["Safe for", "Daily Use"]],
    spaces: [
      { label: "Home", icon: "house", plain: true, pill: [82, 82], tint: "#cfc4b2", image: "/ah_2.webp" },
      { label: "Office", icon: "monitor", pill: [258, 82], tint: "#c9d3c9", image: "/industries/3.webp" },
      { label: "Dining", icon: "package", pill: [435, 82], tint: "#8a8478", image: "/industries/1_.webp" },
      { label: "Healthcare", icon: "medical", pill: [603, 92], tint: "#e3d9c9", image: "/industries/2_.webp" },
    ],
  },
  kitchen: {
    highlights: ["Food Friendly", "Convenient", "Hygienic"],
    features: [["Easy to", "Use"], ["Food", "Friendly"], ["Strong &", "Reliable"], ["Hygienic", "& Safe"], ["Multi", "Purpose"]],
    points: ["Made for everyday kitchen use", "Easy to handle", "Helps keep food covered and clean", "Hygienically packed", "Suitable for home and catering"],
    compare: ["Easy to Use", "Reliable Strength", "Hygienic Packaging", "Suitable for Food Use", "Multi-Purpose Use"],
    why: ["Quality you can see", "Strength you can trust", "Hygiene for your kitchen"],
    certs: [["Hygienically", "Processed"], ["Kitchen", "Friendly"], ["Quality", "Assured"], ["Made for", "Daily Use"]],
    spaces: [
      { label: "Home", icon: "house", plain: true, pill: [82, 82], tint: "#cfc4b2", image: "/images/cat-kitchen_bg.webp" },
      { label: "Restaurant", icon: "package", pill: [253, 92], tint: "#c9d3c9", image: "/images/alu_bg.webp" },
      { label: "Catering", icon: "shield", pill: [433, 86], tint: "#8a8478", image: "/images/cf_bg_.webp" },
      { label: "Bakery", icon: "house", pill: [606, 82], tint: "#e3d9c9", image: "/images/butter_p_bg.webp" },
    ],
  },
};

const range = [
  { id: "facial", name: "Facial Tissue", group: "tissue", image: "/images/cat-facialbg_.webp", text: "Soft, gentle tissues in a box for homes, desks and guest tables.", tags: ["200 pulls"] },
  { id: "napkins", name: "Napkins", group: "tissue", image: "/images/cat-multipurpose_bg.webp", text: "Premium napkins for dining, catering and hospitality.", tags: ["2 ply"] },
  { id: "toilet", name: "Toilet Roll", group: "tissue", image: "/images/cat-toilet_bg.webp", text: "Soft, strong and absorbent rolls for homes and washrooms.", tags: ["2 ply", "Pack of 4"] },
  { id: "multipurpose", name: "Multipurpose Tissue", group: "tissue", image: "/images/cat-multipurpose_.webp", text: "One pack for the car, kitchen, home and quick cleaning.", tags: ["2 ply"] },
  { id: "kitchen", name: "Kitchen Towel", group: "kitchen", image: "/images/cat-kitchen_bg.webp", text: "Durable, highly absorbent towels for everyday kitchen work.", tags: ["4 ply", "Pack of 3"] },
  { id: "aluminium", name: "Aluminium Foil", group: "kitchen", image: "/images/alu_bg.webp", text: "Foil for wrapping, packing and keeping food fresh.", tags: ["72 m", "1 kg"] },
  { id: "clingfilm", name: "Cling Film", group: "kitchen", image: "/images/cf_bg_.webp", text: "Clear film to cover and protect food.", tags: [] },
  { id: "butterpaper", name: "Butter Paper", group: "kitchen", image: "/images/butter_p_bg.webp", text: "Food wrapping paper for rolls, snacks and bakery items.", tags: [] },
];

// Extra details per product. Anything set here overrides the group defaults above.
const extras = {
  facial: {
    price: 145, mrp: 160,
    packs: ["200 Pulls", "Pack of 3", "Pack of 6"],
    specs: [["Product Type", "Facial Tissue"], ["Ply", "2 Ply"], ["Pulls per Box", "200"], ["Box Size", "Approx. 22 × 11 × 8 cm"], ["Ideal For", "Home, Office, Travel"]],
    gallery: ["/images/cat-facialbg_.webp", "/products/product-facial_.webp", "/images/cat-facial_.webp"],
  },
  napkins: {
    specs: [["Product Type", "Napkins"], ["Ply", "2 Ply"], ["Ideal For", "Dining, Catering, Hotels"]],
    gallery: ["/images/cat-multipurpose_bg.webp", "/products/cat-napkins_new.webp", "/images/cat-napkins_.webp"],
  },
  toilet: {
    packs: ["Pack of 4"],
    specs: [["Product Type", "Toilet Roll"], ["Ply", "2 Ply"], ["Rolls per Pack", "4"], ["Ideal For", "Homes, Washrooms"]],
    gallery: ["/images/cat-toilet_bg.webp", "/images/cat-toilet_.webp"],
  },
  multipurpose: {
    specs: [["Product Type", "Multipurpose Tissue"], ["Ply", "2 Ply"], ["Ideal For", "Car, Kitchen, Home, Cleaning"]],
    gallery: ["/images/cat-multipurpose_.webp"],
  },
  kitchen: {
    highlights: ["Highly Absorbent", "Durable", "Hygienic"],
    packs: ["Pack of 3"],
    specs: [["Product Type", "Kitchen Towel"], ["Ply", "4 Ply"], ["Rolls per Pack", "3"], ["Ideal For", "Kitchen, Catering"]],
    gallery: ["/images/cat-kitchen_bg.webp", "/products/cat-kitchen_new.webp", "/images/cat-kitchen_.webp"],
  },
  aluminium: {
    packs: ["72 m", "1 kg"],
    specs: [["Product Type", "Aluminium Foil"], ["Sizes", "72 m, 1 kg"], ["Ideal For", "Wrapping, Packing, Storage"]],
    gallery: ["/images/alu_bg.webp", "/products/product-foil.webp", "/images/alu.webp"],
  },
  clingfilm: {
    specs: [["Product Type", "Cling Film"], ["Ideal For", "Covering and storing food"]],
    gallery: ["/images/cf_bg_.webp", "/images/cf.webp"],
  },
  butterpaper: {
    specs: [["Product Type", "Food Wrapping Paper"], ["Ideal For", "Rolls, Snacks, Bakery"]],
    gallery: ["/images/butter_p_bg.webp", "/images/butter_p.webp"],
  },
};

export const productRange = range.map((p) => ({
  ...p,
  intro: p.text,
  details: [p.text, `Part of the Papyrus range by Matrix Tissues.`],
  packs: [],
  reviews: [],
  ...groups[p.group],
  ...extras[p.id],
}));

export const getProduct = (id) => productRange.find((p) => p.id === id);
