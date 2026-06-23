import vtech from "../image/vtech.png";
import vtech1 from "../image/vtech1.png";
import vtech2 from "../image/vtech2.png";
import digimax from "../image/digimax.png";
import digimax1 from "../image/digimax1.png";
import vamtech from "../image/vamtech.png";
import vamtech1 from "../image/vamtech1.png";
import pars from "../image/pars.png";
import sagoserve from "../image/sagoserve.png";
import vivegan from "../image/vivegan.png";
import vivegan1 from "../image/vivegan1.png";
import vivegan2 from "../image/vivegan2.png";
import nspower from "../image/nspower.png";
import plainfuel from "../image/plainfuel.png";
import ojk from "../image/ojk.png";
import green from "../image/green.png";
import green1 from "../image/green1.png";
import sago1 from "../image/sago1.png";
import nagar1 from "../image/nagar1.png";
import ojk1 from "../image/ojk1.png";
import ojk2 from "../image/ojk2.png";
import ns1 from "../image/ns1.png";
import fule1 from "../image/fule1.png";
import fule2 from "../image/fule2.png";
import pars1 from "../image/pars1.png";
import pars2 from "../image/pars2.png";
import ns2 from "../image/ns2.png";
import sago2 from "../image/sago2.png";
import swar from "../image/swar.png";
import matrimony from "../image/matrimony.png";

export type Project = {
  name: string;
  slug: string;
  category?: string;
  images: string[];
  description: string;
};

export const PROJECTS: Project[] = [
  {
    name: "Vivegan",
    slug: "vivegan",
    category: "Dynamic website",
    images: [vivegan, vivegan1, vivegan2],
    description:
      "Vivegan is a consumer-facing brand focused on wholesome plant-based products. We designed a conversion-first website highlighting product lines, nutrition details, and a simple checkout flow.",
  },
  {
    name: "VTech",
    slug: "vtech",
    category: "Ecommerce Website",
    images: [vtech, vtech1, vtech2],
    description:
      "VTech needed a scalable online store and catalogue to showcase hardware products. The solution included optimized product pages and performance-first images.",
  },
  {
    name: "Digimax",
    slug: "digimax",
    category: "Digital Marketing",
    images: [digimax, digimax1],
    description:
      "Digimax is a digital agency; we built a portfolio-driven site that surfaces case studies, lead capture, and analytics integrations to measure campaign ROI.",
  },
  {
    name: "VamTech",
    slug: "vamtech",
    category: "Dynamic website",
    images: [vamtech, vamtech1],
    description:
      "VamTech is an engineering services firm. The site focuses on credibility — team profiles, service pages, and downloadable resources for partners.",
  },
  {
    name: "SagoServe",
    slug: "sagoserve",
    category: "Services",
    images: [sagoserve, sago1, sago2],
    description:
      "SagoServe provides B2B services. We designed a clean, trust-building site with clear service funnels and contact forms to increase lead quality.",
  },
  {
    name: "Pars India",
    slug: "pars-india",
    category: "Corporate",
    images: [pars, pars1, pars2],
    description:
      "Pars India required a modern corporate identity online — responsive pages, team sections, and clear calls-to-action for partner inquiries.",
  },
  {
    name: "NS Power Corp",
    slug: "ns-power-corp",
    category: "Energy Website",
    images: [nspower, ns1, ns2],
    description:
      "NS Power Corp is an industrial client; the site emphasizes projects, partner credentials, and technical documentation access.",
  },
  {
    name: "Nagarathar Matrimony",
    slug: "nagarathar-matrimony",
    category: "Platform",
    images: [matrimony, nagar1],
    description:
      "A matrimonial platform tailored for a regional audience — we created a responsive listing UI, filters, and secure messaging patterns.",
  },
  {
    name: "PlainFuel",
    slug: "plainfuel",
    category: "Ecommerce",
    images: [plainfuel, fule1, fule2],
    description:
      "PlainFuel is a retail brand. The project focused on fast-loading product galleries, simple navigation, and shipping optimizations.",
  },
  {
    name: "OJK Job",
    slug: "ojk job",
    category: "job platform",
    images: [ojk, ojk1, ojk2],
    description:
      "Find your next career move at OJK Jobs. We are your one-stop platform for thousands of fresh and experienced job listings. Search for opportunities instantly, reliably, and locally. Start your job search today!",
  },
  {
    name: "Greenheap Gold",
    slug: "Greenheap Gold",
    category: "Ecommerce",
    images: [green, green1],
    description:
      "Embrace the luxury of gold with Greenheap Gold. Discover our exclusive gold scheme with investments starting from just ₹100. Check live buy prices for 22k and 24k gold, as well as silver, and explore our range of hallmarked BIS 916 jewellery. Start your investment journey today!",
  },
  {
    name: "Swaraatmikam",
    slug: "Swaraatmikam",
    category: "platform",
    images: [swar],
    description:
      "Welcome to Swaraatmikam, an online sanctuary dedicated to artistic transformation. We nurture students from basics to brilliance, preserving the soul of music. Explore our curriculum and join our academy today to begin your musical journey.",
  },
];
