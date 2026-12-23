export const company = {
  name: "Matrix Tissues",
  email: "info@matrixtissues.com",
  phone: "+91 98765 43210",
  address: "Delhi, India",
};

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  {
    href: "/products",
    label: "Products",
    children: [
      { href: "/products/facial", label: "Facial" },
      { href: "/products/napkins", label: "Napkins" },
      { href: "/products/toilet", label: "Toilet" },
      { href: "/products/multipurpose", label: "Multipurpose Tissue" },
      { href: "/products/kitchen", label: "Kitchen" }
    ],
  },
  {
    href: "",
    label: "B2B",
    children: [
      { href: "/b2b-wholesale", label: "B2B Wholesale" },
      { href: "/bulk-order-and-export", label: "Bulk Order & export" },
      // { href: "/bulk-order-and-export", label: "Exports" },
      { href: "/white-label-manufacturing", label: "White label Manufacturing" },
    ],
  },
  { href: "/#reviews", label: "Blogs" },
  { href: "/contact", label: "Contact Us" },
];

export const hero = {
  eyebrow: "Premium Tissue Solutions",
  title: ["Everyday", "Tissues for a", "Cleaner World"],
  text: "Soft, hygienic and reliable tissue products for homes, offices and every industry.",
  cta: { label: "Explore Our Products", href: "/products" },
  highlights: [
    { icon: "leaf", label: ["Soft & Gentle"] },
    { icon: "shield", label: ["Hygienic & Safe"] },
    { icon: "layers", label: ["Strong & Absorbent"] },
  ],
  // Transparent PNGs recommended. Each one sits on the pedestals.
  images: {
    greenBox: "/hero_slide_1.webp",
    pinkBox: "/hero_slide_2.webp",
    roll: "/hero_slide_3.webp",
    napkins: "/hero_slide_5.webp",
  },
  slides: 4,
};

// tone: "green" or "pink" (card colour). Images: transparent PNG recommended.
export const categories = [
  { id: "facial", name: ["Facial", "Tissue"], icon: "facial", tone: "green", image: "/images/cat-facialbg_.webp" },
  { id: "kitchen", name: ["Kitchen", "Towel"], icon: "roll", tone: "pink", image: "/images/cat-kitchen_bg.webp" },
  { id: "napkins", name: ["Napkins"], icon: "layers", tone: "green", image: "/images/cat-multipurpose_bg.webp" },
  { id: "toilet", name: ["Toilet", "Roll"], icon: "roll", tone: "pink", image: "/images/cat-toilet_bg.webp" },
  { id: "clingfilm", name: ["Cling film"], icon: "layers", tone: "green", image: "/images/cf_bg_.webp" },
  { id: "butterpaper", name: ["Butter Paper"], icon: "layers", tone: "green", image: "/images/butter_p_bg.webp" },
  { id: "aluminium", name: ["Aluminium Foil"], icon: "layers", tone: "green", image: "/images/alu_bg.webp" },
];

export const products = [
  { id: "facial", brand: "PAPYRUS®", name: ["Facial Tissue"], image: "/products/product-facial_.webp" },
  { id: "kitchen", brand: "PAPYRUS®", name: ["Kitchen Towel"], image: "/products/cat-kitchen_new.webp" },
  { id: "napkins", brand: "PAPYRUS®", name: ["Napkins"], image: "/products/cat-napkins_new.webp" },
  { id: "aluminium", brand: "PAPYRUS®", name: ["Aluminium Foil", "72 mtr"], image: "/products/product-foil.webp" },
];

export const about = {
  eyebrow: "About Matrix Tissues",
  title: ["A Leading Name in", "Tissue Solutions"],
  text: "Matrix Tissues is committed to delivering premium, hygienic and sustainable tissue products for homes, businesses and industries across India.",
  cta: { label: "Know More About Us", href: "/about" },
  image: "/ah_2.webp",
  stats: [
    { icon: "building", value: "5+", label: "Years of Expertise", tone: "pink" },
    { icon: "layers", value: "50+", label: "Product Variants", tone: "green" },
    { icon: "users", value: "1000+", label: "Happy Clients", tone: "green" },
    { icon: "shield-check", value: "100%", label: "Quality Assurance", tone: "pink" },
  ],
};

export const why = {
  eyebrow: "Why Choose Us",
  title: ["More Than Just", "Tissues"],
  text: "A perfect blend of quality, hygiene, performance and sustainability.",
  items: [
    { icon: "gem", title: ["Premium", "Quality"], text: "Soft, strong and highly absorbent.", shape: "hex", tone: "pink" },
    { icon: "shield", title: ["Hygienic & Safe"], text: "Manufactured with strict hygiene standards.", shape: "shield", tone: "white" },
    { icon: "leaf", title: ["Sustainable", "Approach"], text: "Eco-conscious materials and responsible production.", shape: "house", tone: "white" },
    { icon: "cubes", title: ["Versatile Range"], text: "Suitable for homes, offices and multiple industries.", shape: "shield", tone: "white" },
    { icon: "handshake", title: ["Trusted Partner"], text: "Preferred by businesses across India.", shape: "hex", tone: "pink" },
  ],
};

export const industries = {
  eyebrow: "Industries We Serve",
  title: ["Tissue Solutions", "for Every Industry"],
  text: "Reliable, hygienic and efficient tissue products tailored to diverse sectors.",
  cta: { label: "View All Industries", href: "#industries" },
  items: [
    { name: ["Hotels &", "Restaurants"], icon: "dining", image: "/images/ind-hotels.jpg", tint: "peach" },
    { name: ["Corporate", "Offices"], icon: "office", image: "/images/ind-offices.jpg", tint: "teal" },
    { name: ["Hospitals &", "Healthcare"], icon: "hospital", image: "/images/ind-hospitals.jpg", tint: "teal" },
    { name: ["Retail &", "Malls"], icon: "retail", image: "/images/ind-retail.jpg", tint: "peach" },
    { name: ["Industries &", "Manufacturing"], icon: "factory", image: "/images/ind-manufacturing.jpg", tint: "sage" },
    { name: ["Schools &", "Institutions"], icon: "school", image: "/images/ind-schools.jpg", tint: "peach" },
  ],
};

export const reviews = [
  {
    quote: "Excellent quality and very soft tissues. Perfect for our restaurant chain. The supply and service are also very reliable.",
    name: "Rohit Sharma",
    role: "Restaurant Owner",
    rating: 5,
    avatar: "/images/reviewer-1.jpg",
  },
  {
    quote: "Consistent quality on every bulk order. Our offices have been using Matrix Tissues for over a year without any complaint.",
    name: "Neha Verma",
    role: "Facility Manager",
    rating: 5,
    avatar: "/images/reviewer-1.jpg",
  },
  {
    quote: "Hygienic, well packed and delivered on time. The napkins are a favourite with our guests.",
    name: "Amit Khanna",
    role: "Hotel Operations Head",
    rating: 5,
    avatar: "/images/reviewer-1.jpg",
  },
];

export const faqs = [
  {
    q: "Are Matrix Tissues safe for sensitive skin?",
    a: "Yes. Our tissues are made from soft, gentle fibres and manufactured under strict hygiene standards.",
  },
  {
    q: "Do you offer bulk or B2B supplies?",
    a: "Yes. We supply hotels, offices, hospitals, retail chains and institutions. Contact us with your monthly requirement for a quote.",
  },
  {
    q: "Are your tissue products eco-friendly?",
    a: "We use eco-conscious materials and responsible production practices across our range.",
  },
  {
    q: "Where can I buy Matrix Tissues products?",
    a: "Reach out through the Contact Us section and our team will guide you to the nearest supply option.",
  },
];

export const connect = {
  title: "Let’s Connect",
  text: "Get in touch for product details, bulk enquiries or partnership opportunities.",
  cta: { label: "Contact Us", href: "mailto:info@matrixtissues.com" },
};
