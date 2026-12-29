export type ServiceCategory =
  | 'Graphic Design'
  | 'Video & Advertising'
  | 'Digital & Web Services'
  | 'Branding & Marketing';

export interface ServiceItem {
  id: string;
  number: string;
  name: string;
  category: ServiceCategory;
  shortDescription: string;
  /** Topic-matched photo path — swap anytime with your own image. */
  image: string;
  imageAlt: string;
  /** Controls framing so shared studio sets highlight each specific subject. */
  imageClassName?: string;
  /** Customize this message freely — it is URL-encoded into the service's WhatsApp link. */
  whatsappMessage: string;
}

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  'Graphic Design',
  'Video & Advertising',
  'Digital & Web Services',
  'Branding & Marketing',
];

import heroStudio from '../assets/images/hero_creative_agency_1798458584664.jpg';
import logoStationery from '../assets/images/portfolio_logo_design_1798458586548.jpg';
import videoSuite from '../assets/images/portfolio_video_ads_1798458586351.jpg';
import postersGallery from '../assets/images/portfolio_posters_1798458585994.jpg';
import websitesDesk from '../assets/images/portfolio_websites_1798458585227.jpg';
import brandingPackaging from '../assets/images/portfolio_branding_1798458586351.jpg';
import socialPosts from '../assets/images/service_social_media_posts_1798459145798.jpg';
import brochures from '../assets/images/service_brochure_packaging_1798459145663.jpg';
import reelsShorts from '../assets/images/service_reels_shorts_edit_1798459146141.jpg';
import aiMotion from '../assets/images/service_ai_video_content_1798459147349.jpg';
import ecommerceApp from '../assets/images/service_ecommerce_app_ui_1798459147620.jpg';
import youtubeArt from '../assets/images/service_youtube_channel_art_1798459145919.jpg';

const PHOTOS = {
  heroStudio,
  logoStationery,
  videoSuite,
  postersGallery,
  websitesDesk,
  brandingPackaging,
  socialPosts,
  brochures,
  reelsShorts,
  aiMotion,
  ecommerceApp,
  youtubeArt,
};

/**
 * Editable Service Catalogue — all 23 digital creative services.
 * Update names, descriptions, images, or WhatsApp draft messages directly here.
 */
export const SERVICES: ServiceItem[] = [
  // GRAPHIC DESIGN (1-6)
  {
    id: 'professional-logo-design',
    number: '01',
    name: 'Professional Logo Design',
    category: 'Graphic Design',
    shortDescription:
      'Original wordmarks, monograms, and icon marks crafted to give your brand instant recognition across print and digital.',
    image: PHOTOS.logoStationery,
    imageAlt: 'Logo design presentation embossed on cotton stationery and letterhead',
    imageClassName: 'object-center',
    whatsappMessage:
      'Hello! I am interested in your Professional Logo Design service. Please share the details and pricing.',
  },
  {
    id: 'business-card-design',
    number: '02',
    name: 'Business Card Design',
    category: 'Graphic Design',
    shortDescription:
      'Print-ready single and double-sided business cards with balanced typography and clean contact hierarchy.',
    image: PHOTOS.logoStationery,
    imageAlt: 'Thick royal blue and white embossed business cards on a light stone desk',
    imageClassName: 'object-[22%_78%] scale-125',
    whatsappMessage:
      'Hello! I am interested in your Business Card Design service. Please share the details and pricing.',
  },
  {
    id: 'poster-banner-design',
    number: '03',
    name: 'Poster & Banner Design',
    category: 'Graphic Design',
    shortDescription:
      'High-impact event posters, promotional banners, and outdoor hoardings designed for instant visual attention.',
    image: PHOTOS.postersGallery,
    imageAlt: 'Framed modern graphic design posters displayed in a bright gallery space',
    imageClassName: 'object-center',
    whatsappMessage:
      'Hello! I need Poster & Banner Design for my promotion. Please share the details and pricing.',
  },
  {
    id: 'social-media-post-design',
    number: '04',
    name: 'Social Media Post Design',
    category: 'Graphic Design',
    shortDescription:
      'Scroll-stopping Instagram, Facebook, and LinkedIn posts plus carousel sets tailored to your brand palette.',
    image: PHOTOS.socialPosts,
    imageAlt: 'Tablet displaying cohesive social media post grids with color swatches',
    imageClassName: 'object-left',
    whatsappMessage:
      'Hello! I am interested in your Social Media Post Design service. Please share the details and pricing.',
  },
  {
    id: 'brochure-flyer-design',
    number: '05',
    name: 'Brochure & Flyer Design',
    category: 'Graphic Design',
    shortDescription:
      'Structured bi-fold, tri-fold, and digital flyers that present your products, offers, and company profile clearly.',
    image: PHOTOS.brochures,
    imageAlt: 'Open tri-fold printed brochures and marketing flyers on a bright studio desk',
    imageClassName: 'object-center',
    whatsappMessage:
      'Hello! I would like to enquire about your Brochure & Flyer Design service. Please share the details and pricing.',
  },
  {
    id: 'product-packaging-design',
    number: '06',
    name: 'Product Packaging Design',
    category: 'Graphic Design',
    shortDescription:
      'Shelf-ready boxes, labels, pouches, and sleeves designed to make your product stand out online and in stores.',
    image: PHOTOS.brandingPackaging,
    imageAlt: 'Minimalist matte royal blue packaging box and bottle on a clean white surface',
    imageClassName: 'object-[65%_30%] scale-110',
    whatsappMessage:
      'Hello! I am interested in your Product Packaging Design service. Please share the details and pricing.',
  },

  // VIDEO & ADVERTISING (7-12)
  {
    id: 'video-advertisement-creation',
    number: '07',
    name: 'Video Advertisement Creation',
    category: 'Video & Advertising',
    shortDescription:
      'Full-concept commercial video ads scripted, edited, and graded to turn viewers into real customer enquiries.',
    image: PHOTOS.videoSuite,
    imageAlt: 'Commercial video advertisement editing monitor in a bright studio',
    imageClassName: 'object-center',
    whatsappMessage:
      'Hello! I want to create a professional video advertisement for my business. Please share the details and pricing.',
  },
  {
    id: 'reels-youtube-shorts-editing',
    number: '08',
    name: 'Reels & YouTube Shorts Editing',
    category: 'Video & Advertising',
    shortDescription:
      'Fast-paced vertical edits with crisp captions, smooth transitions, and beat-synced cuts for maximum retention.',
    image: PHOTOS.reelsShorts,
    imageAlt: 'Vertical smartphone mounted on a stand displaying short-form Reels video editing',
    imageClassName: 'object-center',
    whatsappMessage:
      'Hello! I am interested in Reels & YouTube Shorts Editing. Please share the details and pricing.',
  },
  {
    id: 'promotional-video-editing',
    number: '09',
    name: 'Promotional Video Editing',
    category: 'Video & Advertising',
    shortDescription:
      'Clean edits for offers, event recaps, and campaign announcements with motion graphics and audio polish.',
    image: PHOTOS.videoSuite,
    imageAlt: 'Video editing color grading console and timeline desk setup',
    imageClassName: 'object-[62%_78%] scale-125',
    whatsappMessage:
      'Hello! I am looking for Promotional Video Editing services. Please share the details and pricing.',
  },
  {
    id: 'ai-video-advertisement',
    number: '10',
    name: 'AI Video Advertisement',
    category: 'Video & Advertising',
    shortDescription:
      'Modern AI-assisted commercial visuals, voiceovers, and dynamic scenes crafted quickly for digital campaigns.',
    image: PHOTOS.aiMotion,
    imageAlt: 'Bright widescreen studio monitor displaying vibrant blue and violet 3D motion visuals',
    imageClassName: 'object-center',
    whatsappMessage:
      'Hello! I want to explore your AI Video Advertisement service for my brand. Please share the details and pricing.',
  },
  {
    id: 'business-promotional-videos',
    number: '11',
    name: 'Business Promotional Videos',
    category: 'Video & Advertising',
    shortDescription:
      'Brand introduction and service explainer videos built for websites, WhatsApp sharing, and client pitches.',
    image: PHOTOS.heroStudio,
    imageAlt: 'Digital agency tablet displaying a business promotional video editing timeline',
    imageClassName: 'object-[50%_92%] scale-125',
    whatsappMessage:
      'Hello! I am interested in a Business Promotional Video for my company. Please share the details and pricing.',
  },
  {
    id: 'product-advertisement-videos',
    number: '12',
    name: 'Product Advertisement Videos',
    category: 'Video & Advertising',
    shortDescription:
      'Sharp product showcase edits highlighting key features, benefits, and calls to action for e-commerce and ads.',
    image: PHOTOS.reelsShorts,
    imageAlt: 'Creator camera lens and wireless mic beside vertical video editing desk',
    imageClassName: 'object-[65%_65%] scale-115',
    whatsappMessage:
      'Hello! I want a Product Advertisement Video to promote my product. Please share the details and pricing.',
  },

  // DIGITAL & WEB SERVICES (13-17)
  {
    id: 'professional-website-development',
    number: '13',
    name: 'Professional Website Development',
    category: 'Digital & Web Services',
    shortDescription:
      'Fast, mobile-responsive business websites designed to build credibility and generate direct enquiries.',
    image: PHOTOS.websitesDesk,
    imageAlt: 'Laptop displaying a modern responsive light-theme website interface',
    imageClassName: 'object-right',
    whatsappMessage:
      'Hello! I am interested in website development services. Please share the details and pricing.',
  },
  {
    id: 'ecommerce-website-development',
    number: '14',
    name: 'E-commerce Website Development',
    category: 'Digital & Web Services',
    shortDescription:
      'Complete online stores featuring clean product catalogues, cart workflows, and mobile-first checkout journeys.',
    image: PHOTOS.ecommerceApp,
    imageAlt: 'Modern e-commerce product listing and shopping cart screens on smartphones',
    imageClassName: 'object-center',
    whatsappMessage:
      'Hello! I would like to build an E-commerce Website for my products. Please share the details and pricing.',
  },
  {
    id: 'landing-page-design',
    number: '15',
    name: 'Landing Page Design',
    category: 'Digital & Web Services',
    shortDescription:
      'Conversion-focused campaign pages built to pair with ads and guide visitors straight toward WhatsApp or sign-up.',
    image: PHOTOS.heroStudio,
    imageAlt: 'Sleek laptop showing a clean creative agency landing page layout',
    imageClassName: 'object-[50%_20%] scale-115',
    whatsappMessage:
      'Hello! I am interested in your Landing Page Design service. Please share the details and pricing.',
  },
  {
    id: 'android-app-ui-design',
    number: '16',
    name: 'Android App UI Design',
    category: 'Digital & Web Services',
    shortDescription:
      'Intuitive, clean Android interface screens and navigation flows designed for effortless everyday use.',
    image: PHOTOS.ecommerceApp,
    imageAlt: 'Two smartphones displaying modern light-theme Android app UI screens',
    imageClassName: 'object-[32%_40%] scale-120',
    whatsappMessage:
      'Hello! I need Android App UI Design for my mobile application. Please share the details and pricing.',
  },
  {
    id: 'business-app-development',
    number: '17',
    name: 'Business App Development',
    category: 'Digital & Web Services',
    shortDescription:
      'Custom digital applications tailored to streamline customer bookings, service catalogues, and business workflows.',
    image: PHOTOS.websitesDesk,
    imageAlt: 'Tablet and laptop running structured business application layouts',
    imageClassName: 'object-[18%_45%] scale-120',
    whatsappMessage:
      'Hello! I am interested in your Business App Development service. Please share the details and pricing.',
  },

  // BRANDING & MARKETING (18-23)
  {
    id: 'social-media-branding',
    number: '18',
    name: 'Social Media Branding',
    category: 'Branding & Marketing',
    shortDescription:
      'Cohesive profile pictures, cover banners, highlight icons, and grid templates that unify every social channel.',
    image: PHOTOS.socialPosts,
    imageAlt: 'Smartphone and tablet showing a cohesive social media branding identity kit',
    imageClassName: 'object-[70%_50%] scale-115',
    whatsappMessage:
      'Hello! I want to upgrade my Social Media Branding. Please share the details and pricing.',
  },
  {
    id: 'youtube-thumbnail-design',
    number: '19',
    name: 'YouTube Thumbnail Design',
    category: 'Branding & Marketing',
    shortDescription:
      'Bold, readable thumbnails engineered for high click-through rates while staying true to your channel style.',
    image: PHOTOS.youtubeArt,
    imageAlt: 'Bright creator workstation monitor displaying bold YouTube thumbnail layouts',
    imageClassName: 'object-[48%_60%] scale-130',
    whatsappMessage:
      'Hello! I am interested in your YouTube Thumbnail Design service. Please share the details and pricing.',
  },
  {
    id: 'youtube-channel-branding',
    number: '20',
    name: 'YouTube Channel Branding',
    category: 'Branding & Marketing',
    shortDescription:
      'Complete channel art kits including banner, watermark, profile icon, and cohesive intro/outro visuals.',
    image: PHOTOS.youtubeArt,
    imageAlt: 'Studio monitor showing a complete YouTube channel banner and branding setup',
    imageClassName: 'object-center',
    whatsappMessage:
      'Hello! I would like to enquire about YouTube Channel Branding. Please share the details and pricing.',
  },
  {
    id: 'digital-marketing-creatives',
    number: '21',
    name: 'Digital Marketing Creatives',
    category: 'Branding & Marketing',
    shortDescription:
      'Ad creatives for Meta, Google Display, and WhatsApp campaigns structured to communicate offers clearly.',
    image: PHOTOS.postersGallery,
    imageAlt: 'Bold geometric blue and violet visual campaign creatives displayed in frames',
    imageClassName: 'object-[50%_40%] scale-120',
    whatsappMessage:
      'Hello! I need Digital Marketing Creatives for my ad campaigns. Please share the details and pricing.',
  },
  {
    id: 'business-branding-solutions',
    number: '22',
    name: 'Business Branding Solutions',
    category: 'Branding & Marketing',
    shortDescription:
      'End-to-end visual identity systems uniting logo, colors, typography, stationery, and digital templates.',
    image: PHOTOS.brandingPackaging,
    imageAlt: 'Complete visual brand identity flat-lay with packaging, brochure, and swatch cards',
    imageClassName: 'object-center',
    whatsappMessage:
      'Hello! I am interested in complete Business Branding Solutions. Please share the details and pricing.',
  },
  {
    id: 'ai-creative-content',
    number: '23',
    name: 'AI Creative Content',
    category: 'Branding & Marketing',
    shortDescription:
      'Bespoke AI-generated campaign visuals, concept mockups, and social media assets customized for your niche.',
    image: PHOTOS.aiMotion,
    imageAlt: 'Creative studio monitor showing abstract AI-generated digital art concepts',
    imageClassName: 'object-[42%_35%] scale-120',
    whatsappMessage:
      'Hello! I want to explore your AI Creative Content service. Please share the details and pricing.',
  },
];

