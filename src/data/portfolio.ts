import logoDesignImage from '../assets/images/portfolio_logo_design_1798458586548.jpg';
import videoAdsImage from '../assets/images/portfolio_video_ads_1798458586351.jpg';
import postersImage from '../assets/images/portfolio_posters_1798458585994.jpg';
import websitesImage from '../assets/images/portfolio_websites_1798458585227.jpg';
import brandingImage from '../assets/images/portfolio_branding_1798458586351.jpg';
export type PortfolioCategory =
  | 'Logo Design'
  | 'Video Ads'
  | 'Posters'
  | 'Websites'
  | 'Branding';

export interface PortfolioProject {
  id: string;
  title: string;
  category: PortfolioCategory;
  summary: string;
  /** Replace with your real project image URL or local file path anytime. */
  image: string;
  alt: string;
  /** Clearly marked as a sample concept until you replace it with client work. */
  label: string;
  deliverables: string;
  whatsappMessage: string;
}

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  'Logo Design',
  'Video Ads',
  'Posters',
  'Websites',
  'Branding',
];

/**
 * Editable Portfolio Showcase.
 * These are sample placeholder concept visuals so visitors can preview each style.
 * Swap `image`, `title`, `summary`, and `label` with your completed work whenever ready.
 */
export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'sample-logo-stationery',
    title: 'Geometric Identity & Stationery Concept',
    category: 'Logo Design',
    summary:
      'Clean monogram symbol paired with embossed cotton letterhead and royal blue business card layout demonstrating cohesive print identity.',
    image: logoDesignImage,
    alt: 'Sample logo design concept presented on embossed white and royal blue stationery cards',
    label: 'Sample Concept',
    deliverables: 'Logo Mark · Business Cards · Letterhead',
    whatsappMessage:
      'Hello! I saw the Logo Design sample concept on your website and would like to discuss a custom logo for my brand.',
  },
  {
    id: 'sample-video-commercial',
    title: 'Commercial Ad Production Workflow',
    category: 'Video Ads',
    summary:
      'Representative commercial editing setup illustrating frame selection, color grading, and timeline pacing for promotional video campaigns.',
    image: videoAdsImage,
    alt: 'Sample video advertisement editing suite showing a commercial film timeline on a studio monitor',
    label: 'Sample Concept',
    deliverables: 'Script · Edit · Color Grade · Captions',
    whatsappMessage:
      'Hello! I saw the Video Ads showcase on your website and want to create a promotional video for my business.',
  },
  {
    id: 'sample-poster-triptych',
    title: 'Modular Geometric Poster Series',
    category: 'Posters',
    summary:
      'Triptych poster layout direction using bold royal blue and soft violet composition principles adaptable to launches, events, and retail offers.',
    image: postersImage,
    alt: 'Three framed modern geometric poster concepts in royal blue and lavender on a gallery wall',
    label: 'Sample Concept',
    deliverables: 'Event Posters · Print & Social Sizes',
    whatsappMessage:
      'Hello! I liked the Poster Series sample concept on your website. Please share pricing for custom poster and banner designs.',
  },
  {
    id: 'sample-responsive-web',
    title: 'Responsive Storefront & UI Wireframe',
    category: 'Websites',
    summary:
      'Clean desktop and tablet storefront architecture focused on legible product presentation, structured layouts, and effortless browsing.',
    image: websitesImage,
    alt: 'Laptop and tablet displaying a clean light-theme website wireframe and product layout',
    label: 'Sample Concept',
    deliverables: 'Responsive UI · Product Grid · Enquiries',
    whatsappMessage:
      'Hello! I checked out the Website concept on your portfolio and would like to discuss building a website.',
  },
  {
    id: 'sample-packaging-branding',
    title: 'Packaging & Visual System Concept',
    category: 'Branding',
    summary:
      'Unified packaging box, brochure, bottle sleeve, and color swatch board demonstrating how a single palette scales across every touchpoint.',
    image: brandingImage,
    alt: 'Sample brand identity flat-lay featuring a matte royal blue box, bottle, brochure, and swatch cards',
    label: 'Sample Concept',
    deliverables: 'Color System · Packaging · Brochure',
    whatsappMessage:
      'Hello! I viewed the Branding concept on your website and am interested in complete branding solutions.',
  },
];

