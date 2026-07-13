/**
 * Single source of truth for all business content, extracted verbatim from
 * the original nails-by-hoor.vercel.app site. Presentation may change;
 * this content must not be invented or altered.
 */

export const brand = {
  name: "Nails by Hoor",
  tagline: "Handcrafted with love in Peshawar",
  instagram: "https://instagram.com/nails.by.hoor",
  instagramHandle: "@nails.by.hoor",
  location: "Peshawar, Pakistan",
  responseTime: "Within 12 hours (Mon–Sat)",
  quote:
    "Beautiful nails aren't just an accessory — they're a tiny daily ritual of self-love.",
  quoteAuthor: "Hoor",
};

export const nav = [
  { label: "Collections", href: "#collections" },
  { label: "Gallery", href: "#gallery" },
  { label: "About", href: "#about" },
  { label: "Pricing", href: "#pricing" },
  { label: "How to Order", href: "#order" },
  { label: "Sizing", href: "#sizing" },
  { label: "FAQs", href: "#faq" },
];

export const hero = {
  eyebrow: "Handcrafted with love in Peshawar",
  titleLine1: "Where every nail",
  titleLine2: "tells a story",
  subtitle:
    "Custom press-on nail sets, designed just for you. Bridal, glam, minimal, themed — all dreams welcome.",
  primaryCta: { label: "Explore Collections", href: "#collections" },
  secondaryCta: { label: "Order on Instagram", href: "https://instagram.com/nails.by.hoor" },
};

export const valueStrip = [
  { title: "Fully Customized", text: "Every set is made just for you, your style, your size" },
  { title: "Premium Quality", text: "Long-lasting tips, salon-grade gel, and careful detail" },
  { title: "Pakistan-wide Delivery", text: "Carefully packaged and delivered to your doorstep" },
  { title: "Made with Love", text: "Each set crafted by hand with patience and care" },
];

export type NailSet = {
  name: string;
  category: Category;
  image: string;
};

export type Category = "Bridal" | "Glam" | "Minimal" | "French" | "Themed" | "Eid Special";

export const categories: Category[] = [
  "Bridal",
  "Glam",
  "Minimal",
  "French",
  "Themed",
  "Eid Special",
];

const img = (f: string) => `/images/nails/${f}`;

/** Full gallery — every set from the original site, names preserved. */
export const nailSets: NailSet[] = [
  // Bridal
  { name: "Pearl & Lace", category: "Bridal", image: img("bridal-glitter.png") },
  { name: "Mehndi Magic", category: "Bridal", image: img("pink-glitter.png") },
  { name: "Royal Ivory", category: "Bridal", image: img("purple-glam.png") },
  { name: "Bridal Cateye", category: "Bridal", image: img("bridal-cateye.png") },
  { name: "Crimson Crown", category: "Bridal", image: img("crimson-crown.png") },
  { name: "Mocha Moon Pearl", category: "Bridal", image: img("mocha-moon-pearl.png") },
  // Glam
  { name: "Crystal Drama", category: "Glam", image: img("red-pearl.png") },
  { name: "Diamond Daze", category: "Glam", image: img("soft-nude.png") },
  { name: "Pink Sparkle", category: "Glam", image: img("brown-cateye.png") },
  { name: "Light Chocolate Cateye", category: "Glam", image: img("light-choclate-cateye.png") },
  // Minimal
  { name: "Soft Nude", category: "Minimal", image: img("classic-blue.png") },
  { name: "Milky White", category: "Minimal", image: img("simple-red.png") },
  { name: "Bare Beauty", category: "Minimal", image: img("babypink-shimmer.png") },
  { name: "Leopard Print", category: "Minimal", image: img("leopard-print.png") },
  { name: "Crystal Drama", category: "Minimal", image: img("crystal-drama.png") },
  { name: "Pearl Pink", category: "Minimal", image: img("pearl-pink.png") },
  // French
  { name: "Classic Tip", category: "French", image: img("french-cherry.png") },
  { name: "Pink French", category: "French", image: img("french-glitter.png") },
  { name: "Bridal French", category: "French", image: img("bridal-french.png") },
  { name: "French Ombre", category: "French", image: img("french-ombre.png") },
  { name: "French Set", category: "French", image: img("french-set.png") },
  { name: "Starlet Nude Dreams", category: "French", image: img("starlet-nude-dreams.png") },
  // Themed
  { name: "Spring Bloom", category: "Themed", image: img("spring-bloom.png") },
  { name: "Side French", category: "Themed", image: img("side-french.png") },
  { name: "Blue Ocean", category: "Themed", image: img("blue-ocean.png") },
  { name: "Orange 3D Glam", category: "Themed", image: img("orange-3d-glam.png") },
  // Eid Special
  { name: "Sandy Glam", category: "Eid Special", image: img("sandy-glam.png") },
  { name: "Blush Glitter Luxe", category: "Eid Special", image: img("blush-glitter-luxe.png") },
  { name: "Pearl Inspired", category: "Eid Special", image: img("purple-eid.png") },
  { name: "Festive Red", category: "Eid Special", image: img("red-eid.png") },
];

/** Featured sets from the original homepage. */
export const featured: NailSet[] = [
  { name: "Pearl & Lace", category: "Bridal", image: img("pink-glitter.png") },
  { name: "Crystal Drama", category: "Glam", image: img("crystal-drama.png") },
  { name: "Soft Nude", category: "Minimal", image: img("soft-nude.png") },
  { name: "Classic Tip", category: "French", image: img("french-set.png") },
  { name: "Spring Bloom", category: "Themed", image: img("spring-bloom.png") },
];

export const pricing = [
  {
    tier: "Essentials",
    price: "PKR 900",
    note: "starting from",
    featured: false,
    features: [
      "Solid color or simple design",
      "Up to 2 colors",
      "Standard length & shape",
      "Application kit included",
      "Pakistan-wide delivery",
    ],
  },
  {
    tier: "Signature",
    price: "PKR 1,500",
    note: "starting from",
    featured: true,
    features: [
      "Custom design with details",
      "French tips, ombre, or marble",
      "Light glitter or rhinestones",
      "Any length & shape",
      "Premium application kit",
      "Pakistan-wide delivery",
    ],
  },
  {
    tier: "Luxe",
    price: "PKR 2,500",
    note: "up to PKR 3,000",
    featured: false,
    features: [
      "Bridal & intricate designs",
      "Hand-painted artwork",
      "Heavy rhinestones & charms",
      "3D elements & embellishments",
      "Luxury packaging",
      "Priority crafting & delivery",
    ],
  },
];

export const addons = [
  { name: "Rush Order", detail: "+PKR 500 (3-day turnaround)" },
  { name: "Extra Charms", detail: "+PKR 200 per nail" },
  { name: "Gift Wrapping", detail: "+PKR 300" },
  { name: "Backup Set", detail: "50% off matching set" },
];

export const pricingNotes = {
  title: "A note on pricing",
  intro: "Each set is 100% customized, so the final price depends on:",
  points: [
    { label: "Design complexity", text: "more details = more crafting time" },
    { label: "Embellishments", text: "rhinestones, charms, 3D elements add to cost" },
    { label: "Length", text: "XL/stiletto styles need more material" },
    { label: "Turnaround time", text: "rush orders have an additional fee" },
  ],
  outro:
    "DM us with your idea and we'll send you a detailed quote within 24 hours. No commitment until you're happy!",
};

export const orderSteps = [
  {
    title: "Tell us your vision",
    text: "Slide into our DMs on Instagram or fill out the order form. Share the vibe you're going for, color scheme or mood board pictures, inspiration photos, the occasion, and any specific elements you want.",
  },
  {
    title: "Send your size photos",
    text: "No measuring tape needed. Photo of 4 fingers flat on a surface with a bottle cap beside your hand, plus a separate photo of your thumb — both hands. Tell us your preferred length and shape.",
  },
  {
    title: "Confirm design & payment",
    text: "We send you a sketch or mood board to confirm the look, share the final price with all customizations, then lock in your order once payment is received — JazzCash, Easypaisa, or bank transfer.",
  },
  {
    title: "We craft your set",
    text: "Each nail is hand-painted, designed, and sealed with care. Crafting time is usually 5–7 days depending on complexity, with a final quality check before packaging.",
  },
  {
    title: "Delivery to your door",
    text: "Your custom 10-nail set arrives in our signature box with an application kit — glue, prep wipes, cuticle stick, mini file — and care instructions. Shipped Pakistan-wide via TCS or Leopard Courier.",
  },
  {
    title: "Apply & slay",
    text: "Follow the included instructions for a perfect fit. Press-ons last 1–3 weeks per wear and are reusable up to 3–5 times with care. Don't forget to tag us in your photos!",
  },
];

export const sizing = {
  intro:
    "The most important step! Accurate sizing ensures your press-ons fit like a dream — and all you need is a flat surface, a bottle cap, and your phone camera.",
  steps: [
    "Place your hand flat on a table or any flat surface.",
    "Keep a small bottle cap right next to your hand for accurate size reference.",
    "Take a clear picture of your four fingers with the bottle cap visible.",
    "Do the same for your thumb separately — flat on the surface, cap beside it.",
    "Repeat both steps for your other hand.",
    "Send all 4 photos to us on Instagram and we'll handle the rest!",
  ],
  tips: [
    { label: "Good lighting matters", text: "take photos near a window or in a well-lit room" },
    { label: "Flat surface only", text: "no tilted hands — keep your palm flat on the table" },
    { label: "Bottle cap visible", text: "fully in frame, not too far from your hand" },
    { label: "Spread fingers slightly", text: "so each nail is clearly visible" },
    { label: "Both hands needed", text: "we need photos of left AND right hand" },
    { label: "Save your sizes", text: "once we have your photos, future orders are super easy" },
  ],
};

export const about = {
  heading: "Hi, I'm Hoor",
  sub: "The hands behind every set, the heart behind every detail.",
  paragraphs: [
    "Welcome to my little world of nails! I'm Hoor, the creator and craftswoman behind every set you see here.",
    "Nails by Hoor started as a passion project — I've always loved the way a beautiful set of nails could transform an outfit, lift a mood, or mark a special moment. What began as making pieces for myself and friends quickly became something more.",
    "Every set I make is handcrafted with care in my home studio in Peshawar. No shortcuts, no rushed work. Each nail is shaped, painted, designed, and sealed with the same attention you'd want for your own special day.",
    "My promise to every client: your set will be uniquely yours. Whether you want subtle elegance or full glam drama, I'll make sure your nails feel like a perfect extension of you.",
  ],
  values: [
    {
      title: "Quality over quantity",
      text: "I take limited orders so each set gets the time it deserves. No mass production — only careful craft.",
    },
    {
      title: "Designs that feel personal",
      text: "Your nails should feel like you. I design every set to match your style, story, and vision.",
    },
    {
      title: "Premium materials",
      text: "Salon-grade gel, durable tips, and high-quality embellishments — built to last and shine.",
    },
  ],
};

export const faqs = [
  {
    q: "How long do press-on nails last?",
    a: "With proper application and care, our press-ons typically last 1–3 weeks per wear. Some clients even get them to last longer! Avoid soaking hands too much, wear gloves while doing dishes, and treat them gently for maximum wear time.",
  },
  {
    q: "Are press-ons reusable?",
    a: "Yes! With careful removal and storage, you can reuse our sets 3–5 times. Each set comes with care instructions. We recommend using nail tabs (sticky pads) for shorter wears if you plan to reuse.",
  },
  {
    q: "How long does it take to make my set?",
    a: "Standard turnaround is 5–7 days from order confirmation. Bridal and luxe sets may take 7–10 days due to detail work. Need it sooner? Add our rush option (3-day turnaround) for an additional fee. We'll always confirm timeline before you pay!",
  },
  {
    q: "Do you ship across Pakistan?",
    a: "Yes! We ship Pakistan-wide via TCS or Leopard Courier. Peshawar delivery: 1–2 days. Other cities: 3–5 days. Delivery charges are added at checkout based on your location.",
  },
  {
    q: "What payment methods do you accept?",
    a: "We accept JazzCash, Easypaisa, and bank transfer (HBL, MCB, etc.). Full payment is required to start crafting. Cash on delivery is currently not available since each set is custom-made.",
  },
  {
    q: "Can I return or exchange my set?",
    a: "Since every set is custom-made just for you, returns/refunds are not possible. However, if there's a quality issue or sizing problem on our end, please reach out within 48 hours of delivery and we'll make it right!",
  },
  {
    q: "Will the press-ons fit my real nails?",
    a: "Yes — as long as you send clear sizing photos! Our method is easy: just place your hand flat with a bottle cap beside it and snap a photo. Check our sizing guide for the full step-by-step process.",
  },
  {
    q: "What if my nails come off?",
    a: "Press-ons can lift if not applied correctly. The application kit includes glue and a prep wipe — clean and dehydrate your natural nails before applying, then press firmly for 30 seconds. If you're new to press-ons, watch our application tutorial saved on Instagram highlights!",
  },
  {
    q: "Can I order matching sets for bridesmaids or groups?",
    a: "Absolutely! Group orders (3+ sets) get a 10% discount. Perfect for bridal parties, birthday squads, or matching with your sis. DM us with details and we'll send you a custom quote.",
  },
  {
    q: "How do I take care of them?",
    a: "Each set comes with a care card, but the basics: avoid harsh chemicals, wear gloves for cleaning, don't pick or pry them off, and remove with cuticle oil + warm water. Treat them gently and they'll thank you!",
  },
];

export const contact = {
  heading: "Get in touch",
  sub: "Ready to order or have a question? We'd love to hear from you.",
  blurb:
    "The fastest way to reach us is on Instagram. We typically respond within a few hours during business hours.",
  cta: "DM us your design ideas, send inspiration photos, and let's bring your dream nails to life.",
};
