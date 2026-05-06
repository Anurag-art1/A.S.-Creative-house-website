export const siteConfig = {
  name: "A.S. Creative House",
  phone: "+91 98765 43210",
  email: "hello@ascreativehouse.com",
  address: "Kolkata, West Bengal, India",
  whatsappNumber: "919876543210",
  social: {
    instagram: "https://instagram.com/ascreativehouse",
    linkedin: "https://linkedin.com/company/ascreativehouse",
    youtube: "https://youtube.com/@ascreativehouse"
  }
};

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Pricing", href: "/pricing" },
  { label: "Contact", href: "/contact" }
];

export const trustBrands = [
  "Urban Bite Cafe",
  "Nexa Dental Studio",
  "Ritual Fitness",
  "Mitra Realtors",
  "GreenRoot Salon"
];

export const services = [
  {
    id: "physical-tech",
    title: "Physical Tech",
    tagline: "Make offline interactions measurable and profitable.",
    items: ["NFC Business Cards", "Digital Menus", "Smart Solutions"],
    outcome:
      "Convert walk-ins and networking moments into trackable leads without asking customers to download anything.",
    cta: "Launch NFC Setup"
  },
  {
    id: "digital-presence",
    title: "Digital Presence",
    tagline: "Own page one and stay visible where intent is highest.",
    items: [
      "Full-stack website development",
      "SEO & Google Business Profile optimization",
      "Landing pages"
    ],
    outcome:
      "Get more discovery calls from search, maps, and paid campaigns with a funnel built for local buying behavior.",
    cta: "Build My Funnel"
  },
  {
    id: "creative-studio",
    title: "Creative Studio",
    tagline: "Turn attention into trust with high-performing content.",
    items: ["Social media management", "Video editing", "Branding"],
    outcome:
      "Publish content that educates, proves authority, and drives direct inquiries across Instagram, YouTube, and WhatsApp.",
    cta: "Scale My Content"
  }
];

export const caseStudies = [
  {
    slug: "urban-bite",
    business: "Urban Bite Cafe",
    type: "Restaurant",
    problem:
      "Menu updates were slow, staff spent hours explaining offers, and repeat customer data was missing.",
    solution:
      "Deployed NFC table tags linked to a dynamic digital menu, integrated WhatsApp offer capture, and optimized local SEO pages.",
    result: "+138% repeat orders in 90 days"
  },
  {
    slug: "nexa-dental",
    business: "Nexa Dental Studio",
    type: "Dental Clinic",
    problem:
      "Website traffic existed but appointment conversions were low and follow-up was manual.",
    solution:
      "Built a conversion-first landing system, added service-specific SEO pages, and automated WhatsApp reminders.",
    result: "+84% qualified appointment bookings"
  },
  {
    slug: "ritual-fitness",
    business: "Ritual Fitness",
    type: "Gym & Wellness",
    problem:
      "High walk-in interest but no reliable way to retarget prospects after first visit.",
    solution:
      "Introduced NFC guest pass cards, lead capture micro-site, and a weekly video content sprint for social proof.",
    result: "+3.2x membership inquiries month-over-month"
  }
];

export const testimonials = [
  {
    quote:
      "Our NFC menu and Google profile makeover paid for itself in less than a month. We see walk-ins turning into repeat orders daily.",
    name: "Rishav Dutta",
    businessType: "Cafe Owner"
  },
  {
    quote:
      "A.S. Creative House gave us a website that sells. We now get inquiry calls from people who found us on maps and search.",
    name: "Dr. Ananya Sen",
    businessType: "Dental Clinic Founder"
  },
  {
    quote:
      "From brand videos to WhatsApp automation, their team handles growth like an in-house department we can trust.",
    name: "Amit Kulkarni",
    businessType: "Fitness Studio Director"
  }
];

export const pricingPlans = [
  {
    name: "Kickstarter",
    price: "₹4,99/mo",
    subtitle: "For businesses launching their digital base.",
    features: [
      "1 conversion-focused website or landing page",
      "Basic local SEO setup",
      "Google Business Profile optimization",
      "Monthly performance report",
      "Email + WhatsApp support"
    ],
    cta: "Start with Kickstarter",
    popular: false
  },
  {
    name: "Growth Engine",
    price: "₹4,999/mo",
    subtitle: "For businesses that want predictable lead flow.",
    features: [
      "Everything in Kickstarter",
      "NFC business card or digital menu setup",
      "Content creation sprint (8-12 assets/mo)",
      "Advanced SEO + conversion optimization",
      "Lead capture automation workflows"
    ],
    cta: "Choose Growth Engine",
    popular: true
  },
  {
    name: "Omni-Channel Elite",
    price: "Custom",
    subtitle: "For scale-focused brands across multiple locations.",
    features: [
      "Everything in Growth Engine",
      "Multi-location SEO and GBP management",
      "Paid ads landing funnels",
      "Dedicated growth strategist",
      "Quarterly brand and automation roadmap"
    ],
    cta: "Book Strategy Call",
    popular: false
  }
];
