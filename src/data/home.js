// All home page content lives here.
// PLACEHOLDER: company details, models and specifications are samples.
// Replace them with real data before publishing.

export const company = {
  name: "Industrial",
  email: "sales@example.com",
  phone: "+00 00000 00000",
  address: "Your street address, city",
};

export const navLinks = [
  { href: "#categories", label: "Categories" },
  { href: "#machines", label: "Machines" },
  { href: "#services", label: "Services" },
  { href: "#sizing", label: "Sizing guide" },
  { href: "#faq", label: "FAQ" },
];

export const categories = [
  {
    id: "press",
    image: "/machines/press.jpg",
    name: "Hydraulic presses",
    use: "Forming, bending, punching and press-fitting metal parts.",
    askFor: "Tonnage, bed size, stroke",
  },
  {
    id: "lathe",
    image: "/machines/lathe.jpg",
    name: "Lathes",
    use: "Turning shafts, bushes, flanges and threaded parts.",
    askFor: "Swing, distance between centres, spindle bore",
  },
  {
    id: "compressor",
    image: "/machines/compressor.jpg",
    name: "Air compressors",
    use: "Compressed air for pneumatic tools and production lines.",
    askFor: "Air delivery, working pressure, duty cycle",
  },
  {
    id: "conveyor",
    image: "/machines/conveyor.jpg",
    name: "Conveyors",
    use: "Moving cartons, parts and bulk material between stations.",
    askFor: "Length, belt width, load per metre",
  },
];

// Images are 3D renders. Replace them in public/machines with product photos (4:3).
export const machines = [
  {
    model: "Sample press HP-100",
    type: "press",
    specs: [["Capacity", "100 t"], ["Stroke", "300 mm"], ["Motor", "7.5 kW"]],
  },
  {
    model: "Sample lathe LT-1500",
    type: "lathe",
    specs: [["Swing", "460 mm"], ["Between centres", "1500 mm"], ["Motor", "5.5 kW"]],
  },
  {
    model: "Sample compressor SC-30",
    type: "compressor",
    specs: [["Air delivery", "4.8 m³/min"], ["Pressure", "8 bar"], ["Motor", "30 kW"]],
  },
  {
    model: "Sample conveyor RC-6",
    type: "conveyor",
    specs: [["Length", "6 m"], ["Belt or roller width", "600 mm"], ["Motor", "0.75 kW"]],
  },
];

export const buyingSteps = [
  { title: "Tell us the job", text: "Share the material, part size and output you need per shift." },
  { title: "Compare a quote", text: "Get matching models with specifications, price and delivery time." },
  { title: "Confirm the order", text: "Agree on power supply, foundation and tooling before dispatch." },
  { title: "Install and train", text: "Commission the machine on your floor and train your operators." },
];

// PLACEHOLDER: keep only the services you actually offer.
export const services = [
  { title: "Installation", text: "Positioning, levelling, power hook-up and a trial run on your floor." },
  { title: "Operator training", text: "Safe start-up, daily checks and routine settings for your team." },
  { title: "Maintenance", text: "Planned servicing to catch wear before it stops production." },
  { title: "Spare parts", text: "Seals, belts, filters and tooling matched to your model." },
];

// General guidance on what to work out before asking for a price.
export const sizing = {
  press: [
    ["Force needed", "Depends on material, thickness and the length of the bend or cut."],
    ["Bed size", "Larger than your biggest part and its tooling."],
    ["Stroke and daylight", "Enough to load the part and remove it after forming."],
  ],
  lathe: [
    ["Swing", "The largest diameter you will turn, with clearance over the bed."],
    ["Distance between centres", "Longer than your longest shaft."],
    ["Spindle bore", "Wide enough for bar stock that feeds through the headstock."],
  ],
  compressor: [
    ["Air delivery", "Add up what your tools use at the same time, then allow a margin."],
    ["Working pressure", "Set by the tool that needs the most, plus losses in the piping."],
    ["Duty cycle", "Continuous use and occasional use call for different compressor types."],
  ],
  conveyor: [
    ["Length and height", "The distance between stations and the working height at each end."],
    ["Width", "Wider than your largest item."],
    ["Load", "The heaviest weight on one metre, and on the whole run."],
  ],
};

export const industries = [
  { name: "Metal fabrication", text: "Bending, punching and turning parts.", uses: ["press", "lathe", "compressor"] },
  { name: "Automotive components", text: "Press-fitting bushes and machining shafts.", uses: ["press", "lathe", "conveyor"] },
  { name: "Packaging and dispatch", text: "Moving cartons from packing to loading.", uses: ["conveyor", "compressor"] },
  { name: "Food processing", text: "Carrying product between process stages.", uses: ["conveyor", "compressor"] },
  { name: "Workshops and repair", text: "One-off turning, pressing and air tools.", uses: ["lathe", "press", "compressor"] },
  { name: "Plastics and rubber", text: "Compression forming and part handling.", uses: ["press", "conveyor"] },
];

export const faqs = [
  { q: "What should I send to get a quote?", a: "The material, the largest part size, the output you need per shift and the power supply at your site. A photo or drawing of the part helps." },
  { q: "How do I know which capacity to choose?", a: "Start from your hardest job, not your average one, and leave some margin. The sizing guide lists what to measure for each machine type." },
  { q: "What should be ready before the machine arrives?", a: "A level floor or foundation, the right electrical supply, a clear route for unloading and space around the machine for maintenance." },
  { q: "Can a machine be built to my requirement?", a: "Describe the job in the quote form and we will tell you whether a standard model fits or changes are needed." },
];
