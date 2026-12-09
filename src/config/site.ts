/**
 * Central site configuration — single source of truth for brand,
 * navigation, and contact details (see docs/NEXORA_Project_Brief.md §2).
 * Never hardcode these strings in components.
 */

export const brand = {
  name: "NEXORA",
  descriptor: "Digital Studio",
  tagline: "Design. Develop. Deliver.",
} as const;

/**
 * PLACEHOLDERS — replace with real contact details before launch.
 * (Owner has not supplied contact info yet; see brief §6 Contact.)
 * When real details arrive: set whatsappLink to https://wa.me/91XXXXXXXXXX
 * and store real values in Netlify env vars for form handling.
 */
export const contact = {
  email: "lifefresh101@gmail.com",
  whatsappDisplay: "+91 73783 24240",
  whatsappIntl: "917378324240", // wa.me format: country code + number, no +
} as const;

export const whatsappLink = `https://wa.me/${contact.whatsappIntl}`;

export const nav = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" },
] as const;

export const services = [
  {
    id: "graphic-design",
    title: "Graphic Design",
    description:
      "Promotional posters and print-ready creatives that make your offers impossible to miss.",
    icon: "PenTool" as const,
  },
  {
    id: "social-media",
    title: "Social Media Creatives",
    description:
      "Campaign assets and post sets designed to stop the scroll and grow your audience.",
    icon: "Share2" as const,
  },
  {
    id: "video",
    title: "Video Editing",
    description:
      "Short-form promotional reels and edits paced for Instagram, YouTube, and WhatsApp.",
    icon: "Video" as const,
  },
  {
    id: "websites",
    title: "Website Design & Development",
    description:
      "Fast, modern websites that turn visitors into customers — built mobile-first.",
    icon: "Globe" as const,
  },
  {
    id: "3d",
    title: "3D Web Experiences",
    description:
      "Interactive 3D visuals and landing pages that give your brand a premium edge.",
    icon: "Boxes" as const,
  },
  {
    id: "solutions",
    title: "Digital Business Solutions",
    description:
      "Digital catalogues and practical digital solutions tailored to how your business runs.",
    icon: "LayoutTemplate" as const,
  },
] as const;
