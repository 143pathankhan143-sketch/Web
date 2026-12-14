/**
 * Portfolio / sample-work data (docs/NEXORA_Project_Brief.md §6).
 * Every item is concept work — labels are mandatory and must never be
 * removed to imply paid client projects.
 */

export type Project = {
  id: string;
  title: string;
  category: string;
  description: string;
  label:
    | "Sample Concept"
    | "Demo Project"
    | "Concept Work"
    | "Live Project"
    | "Client Project";
  /** Optional web-optimized video (public/videos/) shown instead of the image. */
  video?: string;
  /** Optional live URL — shows a "Visit Site" link on the card. */
  url?: string;
  /** AI-generated concept visual (public/images/work/). */
  image: string;
  /** CSS fallback shown while the image loads or if it fails. */
  gradient: string;
};

export const projects: Project[] = [
  {
    id: "bakery-campaign",
    image: "/images/work/bakery-promo.jpg",
    title: "Bakery Promotional Campaign",
    category: "Graphic Design",
    description:
      "A warm, appetizing poster series for a local bakery's seasonal offer.",
    label: "Sample Concept",
    gradient: "linear-gradient(135deg, #A78BFA 0%, #55D6BE 100%)",
  },
  {
    id: "cafe-social",
    image: "/images/work/cafe-social.jpg",
    title: "Café Social Media Campaign",
    category: "Social Media",
    description:
      "A month of coordinated posts for a café launch — stories, reels covers, and carousels.",
    label: "Sample Concept",
    gradient: "linear-gradient(135deg, #55D6BE 0%, #101014 120%)",
  },
  {
    id: "restaurant-menu",
    image: "/images/work/restaurant-menu.jpg",
    title: "Restaurant Digital Menu",
    category: "Web Design",
    description:
      "A mobile-first digital menu with QR entry for a dine-in restaurant.",
    label: "Demo Project",
    gradient: "linear-gradient(135deg, #101014 0%, #A78BFA 140%)",
  },
  {
    id: "jewellery-ad",
    image: "/images/work/jewellery-ad.jpg",
    title: "Jewellery Advertising Creative",
    category: "Graphic Design",
    description:
      "A festive advertising set for a jewellery store — elegant, high-contrast, print + social.",
    label: "Sample Concept",
    gradient: "linear-gradient(135deg, #F4F1EA 0%, #A78BFA 100%)",
  },
  {
    id: "reel-concept",
    image: "/images/work/reel-concept.jpg",
    title: "Promotional Reel Concept",
    category: "Video Editing",
    description:
      "A 30-second product reel with kinetic typography and beat-synced cuts.",
    label: "Concept Work",
    gradient: "linear-gradient(135deg, #A78BFA 0%, #101014 110%)",
  },
  {
    id: "landing-page",
    image: "/images/work/landing-page.jpg",
    title: "Modern Business Landing Page",
    category: "Web Development",
    description:
      "A conversion-focused landing page concept for an early-stage startup.",
    label: "Demo Project",
    gradient: "linear-gradient(135deg, #55D6BE 0%, #A78BFA 100%)",
  },
  {
    id: "super-jewellers",
    image: "/images/work/super-jewellers.jpg",
    url: "https://143pathankhan143-sketch.github.io/Super-jewellers-web/",
    title: "Super Jewellers Website",
    category: "Web Design",
    description:
      "A live jewellery store website for Latur — catalogue with one-tap WhatsApp enquiries, custom-design atelier, and appointment booking.",
    label: "Live Project",
    gradient: "linear-gradient(135deg, #A78BFA 0%, #F4F1EA 100%)",
  },
  {
    id: "sarda-dental",
    image: "/images/work/sarda-dental.jpg",
    url: "https://143pathankhan143-sketch.github.io/dentel-clinics/",
    title: "Sarda Dental Care Website",
    category: "Web Design",
    description:
      "A live dental clinic website for Signal Camp, Latur — treatment guides, doctor profiles, and a WhatsApp appointment flow.",
    label: "Live Project",
    gradient: "linear-gradient(135deg, #205cba 0%, #55D6BE 100%)",
  },
  {
    id: "property-reel",
    image: "/images/work/property-reel.jpg",
    video: "/videos/property-reel.mp4",
    title: "2BHK Property Promotional Reel",
    category: "Video Editing",
    description:
      "A vertical walkthrough reel for a Latur property listing — location overlays, captions, and a call-to-action end card.",
    label: "Client Project",
    gradient: "linear-gradient(135deg, #55D6BE 0%, #101014 120%)",
  },
  {
    id: "latur-house-sale",
    image: "/images/work/latur-house-sale.jpg",
    video: "/videos/latur-house-sale-reel.mp4",
    title: "House Sale Promotional Reel",
    category: "Video Editing",
    description:
      "A Marathi house-sale reel for a Juna Osa Road, Latur listing — property highlights, plot and price cards, and a contact end card.",
    label: "Client Project",
    gradient: "linear-gradient(135deg, #F59E0B 0%, #101014 120%)",
  },
  {
    id: "laturiya-dental",
    image: "/images/work/laturiya-dental.jpg",
    title: "Laturiya Dental Care Website",
    category: "Web Design",
    description:
      "A dental clinic site for MG Road, Latur — flip-card treatment guides, a before-and-after gallery, doctor profiles, and one-tap call or WhatsApp appointments.",
    label: "Live Project",
    url: "https://143pathankhan143-sketch.github.io/Laturiya-dental-clinic/",
    gradient: "linear-gradient(135deg, #0B2545 0%, #38BDF8 120%)",
  },
];
