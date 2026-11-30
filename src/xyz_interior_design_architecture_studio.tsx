import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  Star,
  Phone,
  Mail,
  MapPin,
  Clock,
  ArrowRight,
  ArrowUpRight,
  ArrowUp,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  X,
  Menu,
  Check,
  Home,
  LayoutGrid,
  Building2,
  Compass,
  Hammer,
  Box,
  Accessibility,
  ExternalLink,
  CheckCircle2,
  Instagram,
  Linkedin,
  Facebook,
  Maximize2,
} from 'lucide-react';

// ============================================================================
// 1. CENTRALIZED BRAND & SITE CONFIGURATION
// Change BRAND_NAME below to update the entire website, wordmarks, SEO & JSON-LD
// ============================================================================

export const BRAND_NAME = 'XYZ';

export const SITE_CONFIG = {
  brandName: BRAND_NAME,
  tagline: 'Architecture · Bespoke Interiors · Turnkey Construction',
  seo: {
    title: `${BRAND_NAME} | Interior Designers in Vadodara`,
    description: `${BRAND_NAME} is a luxury interior design, architectural planning, and turnkey construction studio in Vadodara, Gujarat. Rated 4.9★ by 171+ clients.`,
    ogType: 'website',
  },
  contact: {
    phoneDisplay: '076002 10409',
    phoneHref: 'tel:+917600210409',
    phoneSchema: '+91 76002 10409',
    whatsappNumber: '917600210409',
    whatsappMessage: `Hello ${BRAND_NAME} Studio, I would like to book an interior design / architecture consultation in Vadodara.`,
    email: `studio@${BRAND_NAME.toLowerCase().replace(/\s+/g, '')}design.in`,
    address:
      'Nilamber Circle, 607/608/609 Sarva Signature, Vasna Bhayli Main Rd, near Linde Corporate Office, Vadodara, Gujarat 390007',
    shortAddress: '607/608/609 Sarva Signature, Nilamber Circle, Vasna Bhayli Rd, Vadodara',
    serviceArea: 'Vadodara, Gujarat',
    geo: {
      latitude: 22.2978128,
      longitude: 73.1398705,
    },
    googleMapsEmbedUrl:
      'https://maps.google.com/maps?q=22.2978128,73.1398705&t=&z=16&ie=UTF8&iwloc=&output=embed',
    googleMapsLink:
      'https://www.google.com/maps/search/?api=1&query=22.2978128,73.1398705',
    accessibilityNote: 'Wheelchair-accessible entrance and car park available',
    hours: [
      { days: 'Monday – Saturday', time: '10:30 AM – 7:00 PM', open: true },
      { days: 'Sunday', time: 'Closed', open: false },
    ],
    openingHoursSchema: 'Mo-Sa 10:30-19:00',
  },
  rating: {
    score: 4.9,
    reviewCount: 171,
    badgeText: '4.9 ★ Rated by 171+ clients on Google',
  },
  navigation: [
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Projects', href: '#projects' },
    { label: 'Process', href: '#process' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Contact', href: '#contact' },
  ],
  hero: {
    image:
      'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=2000&q=85',
    mobileImage:
      'https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&w=1080&h=1600&q=85',
    fallbackImage:
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2000&q=85',
    imageAlt:
      'Luxury contemporary living room interior featuring sculptural neutral sofas, warm wood architectural wall paneling, natural stone coffee table, and ambient lighting',
    mobileImageAlt:
      'Architectural living room interior with slatted walnut ceiling, circular mirror, woven pendant light, cane credenza, and herringbone oak flooring',
    headline: 'Spaces Designed to Be Lived In',
    subheadline:
      'Architectural design, bespoke interiors, and turnkey construction crafted in Vadodara—balancing quiet luxury, natural materials, and enduring precision.',
    primaryCta: 'Book Free Consultation',
    secondaryCta: 'View Our Work',
  },
  trustMetrics: [
    {
      id: 'rating',
      value: 4.9,
      decimals: 1,
      suffix: ' ★',
      label: 'Google Rating',
      sublabel: 'Verified Studio Score',
      isPlaceholder: false,
    },
    {
      id: 'reviews',
      value: 171,
      decimals: 0,
      suffix: '+',
      label: 'Verified Client Reviews',
      sublabel: 'Across Vadodara',
      isPlaceholder: false,
    },
    {
      id: 'projects',
      value: 120,
      decimals: 0,
      suffix: '+',
      label: 'Residential & Commercial Projects',
      sublabel: 'Editable placeholder',
      isPlaceholder: true,
    },
    {
      id: 'turnkey',
      value: 100,
      decimals: 0,
      suffix: '%',
      label: 'Design to Execution Turnkey Delivery',
      sublabel: 'Editable placeholder',
      isPlaceholder: true,
    },
  ],
  about: {
    eyebrow: 'The Studio',
    title: 'Architecture, Interiors & Construction Under One Roof',
    paragraphs: [
      `At ${BRAND_NAME}, we believe extraordinary spaces are born when architectural intent and on-site execution speak the same language. Based in Vadodara, our multidisciplinary practice brings together architects, interior designers, and project engineers in a single cohesive studio.`,
      'By eliminating fragmented contractors and handoff friction, we preserve every millimetre of design integrity—guiding each residence and commercial environment seamlessly from initial structural blueprint to bespoke millwork and final styling.',
    ],
    primaryImage:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    primaryImageAlt:
      'Contemporary residential architecture with warm natural light and refined spatial proportions',
    secondaryImage:
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=80',
    secondaryImageAlt:
      'Sunlit luxury living room corner with travertine stone textures, warm oak millwork, and curated linen seating',
    values: [
      {
        title: 'Personalised Design',
        description:
          'Every layout, material palette, and custom detail is authored around how you actually live and work.',
      },
      {
        title: 'Transparent Process',
        description:
          'Itemised BOQs, clear material specifications, and open milestone reporting with zero hidden surprises.',
      },
      {
        title: 'On-Time Delivery',
        description:
          'Disciplined site supervision and scheduled procurement designed to honour your handover date.',
      },
    ],
  },
  services: [
    {
      id: 'residential',
      icon: 'Home',
      title: 'Residential Interiors',
      description:
        'Bespoke bungalows, penthouses, and apartments shaped with calm proportions, tactile materials, and bespoke lighting.',
    },
    {
      id: 'kitchens',
      icon: 'LayoutGrid',
      title: 'Modular Kitchens & Wardrobes',
      description:
        'Precision-engineered German & Italian-grade hardware, ergonomic storage zoning, and seamless architectural finishes.',
    },
    {
      id: 'commercial',
      icon: 'Building2',
      title: 'Commercial & Office Interiors',
      description:
        'Executive offices, boutique studios, and retail environments crafted for brand gravitas, acoustics, and daily flow.',
    },
    {
      id: 'architecture',
      icon: 'Compass',
      title: 'Architectural Design & Planning',
      description:
        'Climate-responsive spatial planning, structural coordination, facade elevations, and Vastu-sensitive layouts.',
    },
    {
      id: 'turnkey',
      icon: 'Hammer',
      title: 'Turnkey Execution & Construction',
      description:
        'Complete civil, MEP, carpentry, and site management executed by our trusted craftspeople under single accountability.',
    },
    {
      id: 'visualisation',
      icon: 'Box',
      title: '3D Visualisation & Space Planning',
      description:
        'Photorealistic 3D renders, lighting studies, and walkthroughs so you experience every room before construction begins.',
    },
  ],
  portfolioCategories: ['All', 'Living', 'Kitchen', 'Bedroom', 'Commercial'],
  projects: [
    {
      id: 'p1',
      title: 'The Limestone Pavilion Residence',
      category: 'Living',
      location: 'Vasna Bhayli, Vadodara',
      area: '3,400 sq. ft.',
      aspectClass: 'aspect-[4/5]',
      image:
        'https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&w=1200&q=80',
      description:
        'A serene open-plan living salon anchored by honed travertine flooring, fluted white oak panelling, and bespoke low-profile linen seating.',
    },
    {
      id: 'p2',
      title: 'Teak & Travertine Culinary Suite',
      category: 'Kitchen',
      location: 'Alkapuri, Vadodara',
      area: '420 sq. ft.',
      aspectClass: 'aspect-[4/3]',
      image:
        'https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1200&q=80',
      description:
        'A warm architectural modular kitchen pairing concealed tall-unit cabinetry with a sculpted stone island and brushed brass fixtures.',
    },
    {
      id: 'p3',
      title: 'Quiet Earth Master Sanctuary',
      category: 'Bedroom',
      location: 'Sevasi, Vadodara',
      area: '580 sq. ft.',
      aspectClass: 'aspect-[3/4]',
      image:
        'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=80',
      description:
        'Designed for restorative calm, blending lime-washed walls, tailored upholstered headboard millwork, and warm indirect cove lighting.',
    },
    {
      id: 'p4',
      title: 'Aurelia Executive Atelier',
      category: 'Commercial',
      location: 'Gotri, Vadodara',
      area: '2,850 sq. ft.',
      aspectClass: 'aspect-[4/3]',
      image:
        'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
      description:
        'A contemporary corporate office featuring acoustic timber baffles, bronze-framed glass partitions, and an editorial client lounge.',
    },
    {
      id: 'p5',
      title: 'Courtyard Double-Height Villa',
      category: 'Living',
      location: 'Akota, Vadodara',
      area: '4,600 sq. ft.',
      aspectClass: 'aspect-[4/5]',
      image:
        'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80',
      description:
        'Full architectural planning and turnkey interior execution celebrating indoor-outdoor daylight, custom stone cladding, and warm timber.',
    },
    {
      id: 'p6',
      title: 'Monolith Brass & Oak Kitchen',
      category: 'Kitchen',
      location: 'Karelibaug, Vadodara',
      area: '360 sq. ft.',
      aspectClass: 'aspect-[4/3]',
      image:
        'https://images.unsplash.com/photo-1600489000022-c2086d79f9d4?auto=format&fit=crop&w=1200&q=80',
      description:
        'Handleless matte-lacquer joinery balanced with natural oak veneer, integrated appliances, and quartz waterfall counters.',
    },
    {
      id: 'p7',
      title: 'Linen & Cane Minimalist Suite',
      category: 'Bedroom',
      location: 'Manjalpur, Vadodara',
      area: '490 sq. ft.',
      aspectClass: 'aspect-[4/4]',
      image:
        'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1200&q=80',
      description:
        'A light-filled bedroom suite featuring custom walk-in wardrobes, breathable natural fabrics, and understated brass hardware.',
    },
    {
      id: 'p8',
      title: 'Sarva Boutique Wealth Office',
      category: 'Commercial',
      location: 'New Alkapuri, Vadodara',
      area: '1,950 sq. ft.',
      aspectClass: 'aspect-[4/3]',
      image:
        'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=80',
      description:
        'Refined private advisory suites combining smoked oak joinery, stone reception desk, and quiet hospitality-grade finishes.',
    },
  ],
  processSteps: [
    {
      step: '01',
      title: 'Consultation',
      description:
        'In-studio or site discovery session to understand your lifestyle, architectural context, scope, and investment comfort.',
    },
    {
      step: '02',
      title: 'Concept & 3D Design',
      description:
        'Space planning, mood boards, and photorealistic 3D visualisations refining layout, light, and spatial flow.',
    },
    {
      step: '03',
      title: 'Material Selection & Budgeting',
      description:
        'Curated stones, veneers, fabrics, and hardware finalised alongside a transparent, line-by-line project BOQ.',
    },
    {
      step: '04',
      title: 'Execution & Site Supervision',
      description:
        'Dedicated site engineers and master artisans bring civil, MEP, and bespoke carpentry to life with strict QA.',
    },
    {
      step: '05',
      title: 'Handover & Styling',
      description:
        'Deep cleaning, snag inspection, soft-furnishing placement, and final walkthrough for an effortless move-in.',
    },
  ],
  whyChooseUs: {
    eyebrow: 'The Studio Difference',
    title: 'Craftsmanship Guided by Architectural Rigour',
    subtitle:
      'We approach every home and workspace with the discipline of an architectural practice and the care of a bespoke atelier.',
    image:
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85',
    imageAlt:
      'Architectural interior gallery hallway with natural stone, warm lighting, and minimalist joinery',
    points: [
      {
        title: 'Architect-Led Design',
        detail:
          'Spaces conceived with structural logic, natural ventilation, proportion, and lasting aesthetic restraint.',
      },
      {
        title: 'Single Point of Responsibility',
        detail:
          'One studio managing architecture, interiors, vendors, and civil construction—no finger-pointing.',
      },
      {
        title: 'Quality Materials & Trusted Vendors',
        detail:
          'Authentic plywood grades, certified hardware, and vetted stone and lighting partners across Gujarat.',
      },
      {
        title: 'Clear Timelines',
        detail:
          'Structured week-by-week execution calendars with regular progress updates from site.',
      },
      {
        title: 'Post-Handover Support',
        detail:
          'Dedicated maintenance assistance and warranty guidance well after you settle into your space.',
      },
    ],
  },
  testimonials: [
    {
      id: 't1',
      rating: 5,
      quote: `${BRAND_NAME} transformed our bare-shell residence on Vasna Bhayli Road into a calm, timeless sanctuary. Every proportion, lighting layer, and stone junction was executed exactly as visualised in 3D.`,
      name: 'Siddharth & Meera Patel',
      project: '4BHK Turnkey Residence · Vasna Bhayli',
    },
    {
      id: 't2',
      rating: 5,
      quote:
        'What stood out most was their transparency and site discipline. Having architecture, modular kitchen engineering, and turnkey civil execution under one roof saved us months of coordination stress.',
      name: 'Dr. Ananya Desai',
      project: 'Bungalow Interiors & Architecture · Alkapuri',
    },
    {
      id: 't3',
      rating: 5,
      quote:
        'Our new executive office feels serene, elevated, and deeply functional. Clients constantly remark on the acoustic calm and custom timber detailing. Delivered right on the promised date.',
      name: 'Rohan Shah',
      project: 'Corporate Office Interiors · Gotri',
    },
    {
      id: 't4',
      rating: 5,
      quote:
        'Even for our compact 3BHK flat, the team brought extraordinary attention to space optimisation and hidden storage. Our modular kitchen and wardrobes still feel brand new a year later.',
      name: 'Kavita & Nikhil Joshi',
      project: '3BHK Complete Interiors · Sevasi',
    },
  ],
  faqs: [
    {
      question: 'What is the typical cost per sq. ft. for interior design in Vadodara?',
      answer:
        'Turnkey residential interiors in Vadodara typically start around ₹1,600 to ₹2,200 per sq. ft. for refined essentials and range from ₹2,500 to ₹4,200+ per sq. ft. for bespoke luxury finishes with Italian marble, custom veneers, automation, and designer lighting. After our initial consultation, we share a transparent, itemised estimate tailored to your exact scope.',
    },
    {
      question: 'How long does a full residential or commercial project take?',
      answer:
        'Design development and 3D visualisation generally take 3 to 5 weeks. On-site turnkey execution typically requires 10 to 14 weeks for a 2BHK/3BHK apartment, 4 to 7 months for a luxury bungalow, and 8 to 12 weeks for commercial offices—depending on civil modifications and bespoke finishes.',
    },
    {
      question: 'Do you handle complete turnkey execution and construction?',
      answer: `Yes. ${BRAND_NAME} operates as an integrated architecture, interior design, and turnkey construction office. We handle civil works, electrical & plumbing (MEP), false ceilings, flooring, modular kitchens, custom carpentry, painting, and final soft-furnishing styling under one roof.`,
    },
    {
      question: 'How do we start a project with the studio?',
      answer:
        'Simply book a complimentary discovery consultation using the form beside this section, or call/WhatsApp us on 076002 10409. You can visit our studio at Sarva Signature, Nilamber Circle, Vasna Bhayli Road with your floor plan, and we will walk you through concepts, timelines, and indicative budgets.',
    },
    {
      question: 'Do you work on compact 2BHK/3BHK flats as well as bungalows?',
      answer:
        'Absolutely. We design and execute thoughtfully crafted 2BHK and 3BHK apartments across Vadodara alongside large independent bungalows, penthouses, and commercial offices. Good space planning matters even more in compact urban homes.',
    },
  ],
  formOptions: {
    projectTypes: [
      'Residential Interior',
      'Modular Kitchen & Wardrobes',
      'Commercial / Office',
      'Architectural Planning',
      'Turnkey Construction',
      'Renovation',
    ],
    budgetRanges: [
      '₹8L – ₹15L',
      '₹15L – ₹30L',
      '₹30L – ₹60L',
      '₹60L+',
      'Not Sure Yet',
    ],
  },
  socials: [
    { name: 'Instagram', href: '#contact', icon: 'instagram' },
    { name: 'Pinterest', href: '#contact', icon: 'pinterest' },
    { name: 'LinkedIn', href: '#contact', icon: 'linkedin' },
    { name: 'Facebook', href: '#contact', icon: 'facebook' },
  ],
};

// ============================================================================
// 2. REUSABLE UI PRIMITIVES & HELPER COMPONENTS
// ============================================================================

/**
 * Custom WhatsApp SVG Icon (clean architectural stroke/fill styling)
 */
const WhatsAppIcon = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
  </svg>
);

/**
 * Custom Pinterest SVG Icon
 */
const PinterestIcon = ({ className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="9.5" />
    <path d="M10.2 16.8l1.6-6.2" />
    <path d="M9.6 11.8c-.4-1.2.4-3.3 2.6-3.3 1.9 0 2.9 1.3 2.9 2.9 0 1.9-1 3.4-2.4 3.4-.8 0-1.4-.5-1.2-1.3" />
  </svg>
);

/**
 * Editorial Wordmark Logo powered by BRAND_NAME
 */
const BrandWordmark = ({ light = false, size = 'md' }) => {
  const sizeClass =
    size === 'lg' ? 'text-2xl sm:text-3xl' : 'text-xl sm:text-2xl';
  return (
    <span
      className={`font-serif-editorial uppercase tracking-[0.28em] font-medium select-none transition-colors duration-300 ${sizeClass} ${
        light ? 'text-[#F7F3EC]' : 'text-[#1F1F1F]'
      }`}
    >
      {SITE_CONFIG.brandName}
    </span>
  );
};

/**
 * FadeUp: IntersectionObserver scroll reveal wrapper for serene editorial entrances
 */
const FadeUp = ({ children, delay = 0, className = '' }) => {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    // Fallback for environments without IntersectionObserver
    if (typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(node);
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-1000 ease-out will-change-transform ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      } ${className}`}
    >
      {children}
    </div>
  );
};

/**
 * AnimatedCounter: Smooth count-up animation triggered on viewport entry
 */
const AnimatedCounter = ({ value, decimals = 0, suffix = '', duration = 1400 }) => {
  const ref = useRef(null);
  const [displayValue, setDisplayValue] = useState(0);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const runAnimation = () => {
      if (hasAnimated.current) return;
      hasAnimated.current = true;
      const startTime = performance.now();

      const step = (now) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        // Ease-out cubic for calm editorial deceleration
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = eased * value;
        setDisplayValue(current);

        if (progress < 1) {
          requestAnimationFrame(step);
        } else {
          setDisplayValue(value);
        }
      };

      requestAnimationFrame(step);
    };

    if (typeof IntersectionObserver === 'undefined') {
      runAnimation();
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          runAnimation();
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [value, duration]);

  const formatted =
    decimals > 0
      ? displayValue.toFixed(decimals)
      : Math.round(displayValue).toLocaleString('en-IN');

  return (
    <span ref={ref}>
      {formatted}
      {suffix}
    </span>
  );
};

/**
 * SectionHeader: Consistent Architectural Digest-style section heading
 */
const SectionHeader = ({
  eyebrow,
  title,
  subtitle = '',
  align = 'left',
  dark = false,
  className = '',
}) => {
  const alignClasses =
    align === 'center' ? 'text-center items-center mx-auto max-w-2xl' : 'text-left max-w-2xl';
  return (
    <div className={`flex flex-col ${alignClasses} ${className}`}>
      <div
        className={`inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.26em] mb-4 ${
          dark ? 'text-[#B08D57]' : 'text-[#B08D57]'
        }`}
      >
        <span className="w-7 h-px bg-[#B08D57]" />
        <span>{eyebrow}</span>
        {align === 'center' && <span className="w-7 h-px bg-[#B08D57]" />}
      </div>
      <h2
        className={`font-serif-editorial text-3xl sm:text-4xl lg:text-[46px] leading-[1.12] font-normal tracking-[-0.01em] ${
          dark ? 'text-[#F7F3EC]' : 'text-[#1F1F1F]'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 text-sm sm:text-base leading-relaxed font-light ${
            dark ? 'text-[#F7F3EC]/70' : 'text-[#1F1F1F]/70'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
};

/**
 * EditorialImage: Graceful lazy-loaded image with secondary image & architectural fallback surface
 */
const EditorialImage = ({
  src,
  mobileSrc = null,
  fallbackSrc = null,
  alt,
  className = '',
  lazy = true,
  priority = false,
}) => {
  const [currentSrc, setCurrentSrc] = useState(src);
  const [useMobileSource, setUseMobileSource] = useState(Boolean(mobileSrc));
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setCurrentSrc(src);
    setUseMobileSource(Boolean(mobileSrc));
    setHasError(false);
  }, [src, mobileSrc]);

  const handleImageError = () => {
    if (useMobileSource) {
      setUseMobileSource(false);
      return;
    }
    if (fallbackSrc && currentSrc !== fallbackSrc) {
      setCurrentSrc(fallbackSrc);
    } else {
      setHasError(true);
    }
  };

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`w-full h-full bg-gradient-to-br from-[#E6DFD3] via-[#DDD4C5] to-[#C8BCAE] flex flex-col items-center justify-center p-6 text-center ${className}`}
      >
        <span className="font-serif-editorial tracking-[0.25em] uppercase text-sm text-[#1F1F1F]/50">
          {SITE_CONFIG.brandName}
        </span>
        <span className="text-[11px] text-[#1F1F1F]/40 mt-1 max-w-[200px]">
          Architectural Interior Visual
        </span>
      </div>
    );
  }

  const imgElement = (
    <img
      src={currentSrc}
      alt={alt}
      loading={lazy && !priority ? 'lazy' : 'eager'}
      decoding="async"
      onError={handleImageError}
      className={className}
    />
  );

  if (useMobileSource && mobileSrc) {
    return (
      <picture className="block w-full h-full">
        <source media="(max-width: 767px)" srcSet={mobileSrc} />
        {imgElement}
      </picture>
    );
  }

  return imgElement;
};

/**
 * AccordionItem: Smooth height-transitioning FAQ item
 */
const AccordionItem = ({ question, answer, isOpen, onToggle, index }) => {
  return (
    <div className="border-b border-[#1F1F1F]/12">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="w-full py-6 flex items-start justify-between gap-6 text-left group focus:outline-none"
      >
        <div className="flex items-baseline gap-4">
          <span className="font-serif-editorial text-sm text-[#B08D57] tracking-widest shrink-0">
            0{index + 1}
          </span>
          <span className="font-serif-editorial text-xl sm:text-[22px] leading-snug text-[#1F1F1F] group-hover:text-[#B08D57] transition-colors duration-300">
            {question}
          </span>
        </div>
        <span
          className={`mt-1 w-8 h-8 rounded-full border border-[#1F1F1F]/15 flex items-center justify-center shrink-0 transition-all duration-300 ${
            isOpen
              ? 'bg-[#1F1F1F] border-[#1F1F1F] text-[#F7F3EC] rotate-180'
              : 'text-[#1F1F1F] group-hover:border-[#B08D57] group-hover:text-[#B08D57]'
          }`}
        >
          <ChevronDown className="w-4 h-4" />
        </span>
      </button>

      <div
        className={`grid transition-all duration-400 ease-out ${
          isOpen ? 'grid-rows-[1fr] opacity-100 pb-6' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden">
          <p className="pl-9 pr-4 text-sm sm:text-[15px] leading-relaxed text-[#1F1F1F]/70 font-light">
            {answer}
          </p>
        </div>
      </div>
    </div>
  );
};

/**
 * LightboxModal: Full-screen editorial project viewer with keyboard navigation
 */
const LightboxModal = ({ projects, currentIndex, onClose, onNavigate }) => {
  const project = projects[currentIndex];

  useEffect(() => {
    if (currentIndex === null || !project) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        onNavigate((currentIndex + 1) % projects.length);
      }
      if (e.key === 'ArrowLeft') {
        onNavigate((currentIndex - 1 + projects.length) % projects.length);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [currentIndex, projects.length, onClose, onNavigate, project]);

  if (currentIndex === null || !project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} project details`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#141414]/92 backdrop-blur-md p-4 sm:p-8 animate-fade-in"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl bg-[#F7F3EC] text-[#1F1F1F] overflow-hidden shadow-2xl border border-[#B08D57]/30 grid grid-cols-1 lg:grid-cols-12 max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close lightbox"
          className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-[#1F1F1F]/80 text-[#F7F3EC] hover:bg-[#B08D57] flex items-center justify-center transition-colors duration-300"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Image Stage */}
        <div className="lg:col-span-7 relative bg-[#1F1F1F] min-h-[280px] sm:min-h-[380px] lg:min-h-[540px] flex items-center justify-center overflow-hidden">
          <EditorialImage
            src={project.image}
            alt={`${project.title} — ${project.category} project in ${project.location}`}
            lazy={false}
            className="w-full h-full object-cover max-h-[55vh] lg:max-h-[82vh]"
          />

          {/* Prev / Next Overlay Controls */}
          {projects.length > 1 && (
            <>
              <button
                type="button"
                onClick={() =>
                  onNavigate((currentIndex - 1 + projects.length) % projects.length)
                }
                aria-label="Previous project"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#1F1F1F]/65 hover:bg-[#1F1F1F] text-[#F7F3EC] flex items-center justify-center backdrop-blur-sm transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate((currentIndex + 1) % projects.length)}
                aria-label="Next project"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#1F1F1F]/65 hover:bg-[#1F1F1F] text-[#F7F3EC] flex items-center justify-center backdrop-blur-sm transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}
        </div>

        {/* Editorial Details Panel */}
        <div className="lg:col-span-5 p-6 sm:p-9 flex flex-col justify-between overflow-y-auto">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-5">
              <span className="text-[10px] uppercase tracking-[0.22em] px-2.5 py-1 bg-[#7E8C7A]/15 text-[#4E5C4A] font-medium">
                Sample Project
              </span>
              <span className="text-[10px] uppercase tracking-[0.22em] px-2.5 py-1 border border-[#B08D57]/40 text-[#8F6E3D]">
                {project.category}
              </span>
            </div>

            <h3 className="font-serif-editorial text-2xl sm:text-3xl text-[#1F1F1F] leading-tight">
              {project.title}
            </h3>

            <div className="mt-5 pt-5 border-t border-[#1F1F1F]/10 grid grid-cols-2 gap-4 text-xs">
              <div>
                <p className="uppercase tracking-[0.18em] text-[#1F1F1F]/45 text-[10px]">
                  Location
                </p>
                <p className="mt-1 font-medium text-[#1F1F1F]">{project.location}</p>
              </div>
              <div>
                <p className="uppercase tracking-[0.18em] text-[#1F1F1F]/45 text-[10px]">
                  Built-Up Area
                </p>
                <p className="mt-1 font-medium text-[#1F1F1F]">{project.area}</p>
              </div>
            </div>

            <p className="mt-6 text-sm leading-relaxed text-[#1F1F1F]/75 font-light">
              {project.description}
            </p>
          </div>

          <div className="mt-8 pt-5 border-t border-[#1F1F1F]/10 flex items-center justify-between gap-4">
            <span className="text-xs tracking-[0.2em] text-[#1F1F1F]/50 font-serif-editorial">
              {String(currentIndex + 1).padStart(2, '0')} /{' '}
              {String(projects.length).padStart(2, '0')}
            </span>
            <a
              href="#consultation"
              onClick={onClose}
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-medium text-[#1F1F1F] hover:text-[#B08D57] transition-colors"
            >
              <span>Discuss a Similar Space</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 3. PAGE SECTION COMPONENTS (IN EXACT REQUIRED ORDER)
// ============================================================================

/**
 * SECTION 1A: Sticky Editorial Navbar (Transparent -> Solid Ivory on scroll)
 */
const Navbar = ({ isScrolled }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Prevent background scrolling when mobile drawer is open
  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-500 ${
          isScrolled
            ? 'bg-[#F7F3EC]/95 backdrop-blur-md border-b border-[#1F1F1F]/10 py-3.5 shadow-[0_4px_24px_rgba(31,31,31,0.04)]'
            : 'bg-gradient-to-b from-[#141414]/38 via-[#141414]/12 to-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-between">
          {/* Brand Wordmark */}
          <a
            href="#top"
            aria-label={`${SITE_CONFIG.brandName} Home`}
            className="flex flex-col leading-none group"
          >
            <BrandWordmark light={!isScrolled} />
            <span
              className={`text-[9px] uppercase tracking-[0.26em] mt-1 transition-colors duration-300 ${
                isScrolled ? 'text-[#1F1F1F]/55' : 'text-[#F7F3EC]/70'
              }`}
            >
              Architecture & Interiors
            </span>
          </a>

          {/* Desktop Links */}
          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-8">
            {SITE_CONFIG.navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`text-xs uppercase tracking-[0.18em] font-medium transition-colors duration-300 relative after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-px after:w-0 after:bg-[#B08D57] hover:after:w-full after:transition-all after:duration-300 ${
                  isScrolled
                    ? 'text-[#1F1F1F]/80 hover:text-[#1F1F1F]'
                    : 'text-[#F7F3EC]/85 hover:text-[#F7F3EC]'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA + Mobile Hamburger */}
          <div className="flex items-center gap-3">
            <a
              href="#consultation"
              className={`hidden sm:inline-flex items-center gap-2 px-5 py-2.5 text-[11px] uppercase tracking-[0.2em] font-medium transition-all duration-300 border ${
                isScrolled
                  ? 'bg-[#1F1F1F] text-[#F7F3EC] border-[#1F1F1F] hover:bg-[#B08D57] hover:border-[#B08D57]'
                  : 'bg-[#F7F3EC]/12 text-[#F7F3EC] border-[#F7F3EC]/45 backdrop-blur-sm hover:bg-[#F7F3EC] hover:text-[#1F1F1F]'
              }`}
            >
              <span>Book Consultation</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className={`lg:hidden p-2.5 rounded-sm transition-colors ${
                isScrolled
                  ? 'text-[#1F1F1F] hover:bg-[#1F1F1F]/5'
                  : 'text-[#F7F3EC] hover:bg-[#F7F3EC]/10'
              }`}
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Responsive Mobile Drawer */}
      <div
        className={`fixed inset-0 z-50 lg:hidden transition-opacity duration-300 ${
          mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div
          className="absolute inset-0 bg-[#141414]/60 backdrop-blur-sm"
          onClick={() => setMobileMenuOpen(false)}
        />
        <aside
          className={`absolute top-0 right-0 h-full w-[84%] max-w-sm bg-[#F7F3EC] text-[#1F1F1F] p-7 flex flex-col justify-between shadow-2xl transition-transform duration-400 ease-out ${
            mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div>
            <div className="flex items-center justify-between pb-6 border-b border-[#1F1F1F]/10">
              <BrandWordmark light={false} />
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close navigation menu"
                className="p-2 text-[#1F1F1F]/70 hover:text-[#1F1F1F]"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <nav className="mt-8 flex flex-col gap-1">
              {SITE_CONFIG.navigation.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-3.5 border-b border-[#1F1F1F]/8 font-serif-editorial text-2xl text-[#1F1F1F] hover:text-[#B08D57] transition-colors flex items-center justify-between"
                >
                  <span>{item.label}</span>
                  <ArrowRight className="w-4 h-4 text-[#B08D57]/70" />
                </a>
              ))}
            </nav>
          </div>

          <div className="pt-6 border-t border-[#1F1F1F]/10 space-y-4">
            <a
              href="#consultation"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 bg-[#1F1F1F] text-[#F7F3EC] text-xs uppercase tracking-[0.2em] font-medium hover:bg-[#B08D57] transition-colors"
            >
              <span>Book Free Consultation</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <div className="text-xs text-[#1F1F1F]/65 space-y-1.5">
              <a
                href={SITE_CONFIG.contact.phoneHref}
                className="flex items-center gap-2 hover:text-[#B08D57]"
              >
                <Phone className="w-3.5 h-3.5 text-[#B08D57]" />
                <span>{SITE_CONFIG.contact.phoneDisplay}</span>
              </a>
              <p className="flex items-start gap-2 leading-relaxed">
                <MapPin className="w-3.5 h-3.5 text-[#B08D57] shrink-0 mt-0.5" />
                <span>{SITE_CONFIG.contact.shortAddress}</span>
              </p>
            </div>
          </div>
        </aside>
      </div>
    </>
  );
};

/**
 * SECTION 1B: Full-Screen Cinematic Hero
 */
const HeroSection = () => {
  return (
    <section
      id="top"
      className="relative min-h-screen flex items-end sm:items-center overflow-hidden bg-[#1A1917]"
    >
      {/* Full-bleed Luxury Living Room Photography (responsive desktop + mobile art direction) */}
      <div className="absolute inset-0">
        <EditorialImage
          src={SITE_CONFIG.hero.image}
          mobileSrc={SITE_CONFIG.hero.mobileImage}
          fallbackSrc={SITE_CONFIG.hero.fallbackImage}
          alt={SITE_CONFIG.hero.imageAlt}
          lazy={false}
          priority={true}
          className="w-full h-full object-cover object-center animate-hero-zoom"
        />
        {/* Balanced Editorial Scrim: leaves upper room showcase bright on mobile while anchoring text legibility below */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#141311]/35 md:from-[#141311]/48 via-[#141311]/12 md:via-[#141311]/20 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#141311]/72 md:from-[#141311]/38 via-[#141311]/28 md:via-transparent to-[#141311]/18 md:to-[#141311]/12" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 lg:px-12 pt-44 pb-24 sm:py-32">
        <div className="max-w-3xl animate-page-enter">
          {/* Refined Glassmorphic Google Rating Badge */}
          <a
            href={SITE_CONFIG.contact.googleMapsLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#F7F3EC]/12 border border-[#F7F3EC]/25 backdrop-blur-md text-[#F7F3EC] text-xs tracking-wide hover:bg-[#F7F3EC]/20 transition-colors duration-300 mb-5 sm:mb-7"
          >
            <span className="flex items-center text-[#D4B075]">
              <Star className="w-3.5 h-3.5 fill-[#D4B075]" />
            </span>
            <span className="font-normal tracking-[0.04em]">
              {SITE_CONFIG.rating.badgeText}
            </span>
          </a>

          {/* Editorial Serif Headline */}
          <h1 className="font-serif-editorial text-4xl sm:text-6xl lg:text-[74px] leading-[1.06] font-normal text-[#F7F3EC] tracking-[-0.015em] drop-shadow-[0_2px_14px_rgba(0,0,0,0.32)]">
            {SITE_CONFIG.hero.headline}
          </h1>

          {/* Subheadline in Pure White */}
          <p className="mt-4 sm:mt-6 text-base sm:text-lg lg:text-[19px] leading-relaxed text-white font-light max-w-2xl drop-shadow-[0_1px_10px_rgba(0,0,0,0.28)]">
            {SITE_CONFIG.hero.subheadline}
          </p>

          {/* Dual Editorial CTAs */}
          <div className="mt-7 sm:mt-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4">
            <a
              href="#consultation"
              className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#B08D57] hover:bg-[#9E7B46] text-[#F7F3EC] text-xs uppercase tracking-[0.22em] font-medium transition-all duration-300 shadow-lg shadow-[#141311]/25"
            >
              <span>{SITE_CONFIG.hero.primaryCta}</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href="#projects"
              className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-transparent hover:bg-[#F7F3EC]/12 text-[#F7F3EC] border border-[#F7F3EC]/45 text-xs uppercase tracking-[0.22em] font-medium backdrop-blur-xs transition-all duration-300"
            >
              <span>{SITE_CONFIG.hero.secondaryCta}</span>
            </a>
          </div>

          {/* Discreet Location Anchor */}
          <div className="mt-8 pt-5 sm:mt-12 sm:pt-6 border-t border-[#F7F3EC]/18 flex flex-wrap items-center gap-x-8 gap-y-2 text-[11px] uppercase tracking-[0.22em] text-[#F7F3EC]/75">
            <span>Vadodara, Gujarat</span>
            <span className="hidden sm:inline text-[#B08D57]">·</span>
            <span>Sarva Signature, Vasna Bhayli Rd</span>
          </div>
        </div>
      </div>

      {/* Subtle Scroll Cue */}
      <a
        href="#trust-bar"
        aria-label="Scroll to studio credentials"
        className="hidden md:flex flex-col items-center gap-2 absolute bottom-8 right-12 z-10 text-[#F7F3EC]/65 hover:text-[#F7F3EC] transition-colors"
      >
        <span className="text-[10px] uppercase tracking-[0.26em] [writing-mode:vertical-rl]">
          Scroll
        </span>
        <span className="w-px h-10 bg-gradient-to-b from-[#B08D57] to-transparent" />
      </a>
    </section>
  );
};

/**
 * SECTION 2: Slim Trust Bar with 4 Animated Counters
 */
const TrustBar = () => {
  return (
    <section
      id="trust-bar"
      className="bg-[#EFE9DF] border-y border-[#1F1F1F]/10 py-10 sm:py-12"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-8 lg:gap-y-0 lg:divide-x divide-[#1F1F1F]/12">
          {SITE_CONFIG.trustMetrics.map((metric) => (
            <div
              key={metric.id}
              className="px-3 sm:px-6 lg:px-8 flex flex-col items-start lg:items-center lg:text-center"
            >
              <div className="font-serif-editorial text-3xl sm:text-4xl lg:text-[42px] text-[#1F1F1F] leading-none tracking-tight flex items-baseline gap-1">
                <AnimatedCounter
                  value={metric.value}
                  decimals={metric.decimals}
                  suffix={metric.suffix}
                />
                {metric.isPlaceholder && (
                  <span
                    title="Editable placeholder metric"
                    className="text-[#B08D57] text-lg font-sans"
                  >
                    *
                  </span>
                )}
              </div>
              <p className="mt-2.5 text-xs sm:text-[13px] font-medium text-[#1F1F1F]/85 leading-snug">
                {metric.label}
              </p>
              <span
                className={`mt-1 text-[10px] uppercase tracking-[0.18em] ${
                  metric.isPlaceholder
                    ? 'text-[#7E8C7A] font-medium'
                    : 'text-[#1F1F1F]/45'
                }`}
              >
                {metric.sublabel}
              </span>
            </div>
          ))}
        </div>

        {/* Discreet caption for editable placeholders */}
        <p className="mt-7 pt-4 border-t border-[#1F1F1F]/8 text-center text-[11px] text-[#1F1F1F]/50 tracking-wide">
          * Metrics marked with an asterisk are editable placeholders ready to be updated with{' '}
          {SITE_CONFIG.brandName}&apos;s internal studio figures.
        </p>
      </div>
    </section>
  );
};

/**
 * SECTION 3: About the Studio (Asymmetric Collage + Brand Story)
 */
const AboutSection = () => {
  return (
    <section id="about" className="py-20 sm:py-28 lg:py-32 bg-[#F7F3EC]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Asymmetric Two-Image Editorial Collage */}
          <FadeUp className="lg:col-span-6 relative">
            <div className="relative pb-12 sm:pb-16 pr-6 sm:pr-12">
              {/* Subtle Brass Hairline Frame */}
              <div className="hidden sm:block absolute -top-4 -left-4 w-2/3 h-2/3 border border-[#B08D57]/35 pointer-events-none" />

              {/* Primary Tall Editorial Image */}
              <div className="relative overflow-hidden bg-[#EFE9DF] aspect-[4/5] shadow-sm">
                <EditorialImage
                  src={SITE_CONFIG.about.primaryImage}
                  alt={SITE_CONFIG.about.primaryImageAlt}
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>

              {/* Overlapping Secondary Architectural Detail Image */}
              <div className="absolute bottom-0 right-0 w-[52%] sm:w-[48%] aspect-[4/3] bg-[#F7F3EC] p-2 sm:p-3 shadow-xl border border-[#1F1F1F]/8">
                <div className="w-full h-full overflow-hidden bg-[#EFE9DF]">
                  <EditorialImage
                    src={SITE_CONFIG.about.secondaryImage}
                    alt={SITE_CONFIG.about.secondaryImageAlt}
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>
              </div>
            </div>
          </FadeUp>

          {/* Right: Editorial Story & 3 Value Pillars */}
          <FadeUp delay={150} className="lg:col-span-6">
            <SectionHeader
              eyebrow={SITE_CONFIG.about.eyebrow}
              title={SITE_CONFIG.about.title}
            />

            <div className="mt-7 space-y-4 text-sm sm:text-base leading-relaxed text-[#1F1F1F]/75 font-light">
              {SITE_CONFIG.about.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {/* 3 Concise Value Points */}
            <div className="mt-10 pt-8 border-t border-[#1F1F1F]/12 space-y-6">
              {SITE_CONFIG.about.values.map((item, idx) => (
                <div key={item.title} className="flex items-start gap-5">
                  <span className="font-serif-editorial text-lg text-[#B08D57] leading-none pt-0.5 shrink-0">
                    0{idx + 1}
                  </span>
                  <div className="border-l border-[#B08D57]/35 pl-5">
                    <h3 className="font-serif-editorial text-xl text-[#1F1F1F] leading-snug">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm text-[#1F1F1F]/68 font-light leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
};

/**
 * SECTION 4: Services (6 Refined Architectural Cards in 3x2 Grid)
 */
const ServicesSection = () => {
  const iconMap = {
    Home,
    LayoutGrid,
    Building2,
    Compass,
    Hammer,
    Box,
  };

  return (
    <section
      id="services"
      className="py-20 sm:py-28 lg:py-32 bg-[#EFE9DF]/70 border-y border-[#1F1F1F]/8"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <FadeUp className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <SectionHeader
            eyebrow="Capabilities"
            title="Integrated Design & Construction Disciplines"
            subtitle="From early architectural spatial planning to turnkey residential and commercial execution across Vadodara."
          />
          <a
            href="#consultation"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-medium text-[#1F1F1F] hover:text-[#B08D57] transition-colors shrink-0 pb-1 border-b border-[#1F1F1F]/25 hover:border-[#B08D57]"
          >
            <span>Request Service Brochure</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </FadeUp>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {SITE_CONFIG.services.map((service, index) => {
            const IconComponent = iconMap[service.icon] || Compass;
            return (
              <FadeUp key={service.id} delay={index * 70}>
                <article className="group h-full bg-[#F7F3EC] p-8 sm:p-9 border border-[#1F1F1F]/10 hover:border-[#B08D57]/60 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(31,31,31,0.06)] flex flex-col justify-between relative overflow-hidden">
                  {/* Top Brass Accent Bar on Hover */}
                  <span className="absolute top-0 left-0 h-[2px] w-0 bg-[#B08D57] group-hover:w-full transition-all duration-500" />

                  <div>
                    <div className="flex items-center justify-between mb-8">
                      <div className="w-12 h-12 rounded-full border border-[#B08D57]/35 bg-[#EFE9DF]/60 flex items-center justify-center text-[#1F1F1F] group-hover:bg-[#1F1F1F] group-hover:text-[#F7F3EC] group-hover:border-[#1F1F1F] transition-colors duration-400">
                        <IconComponent className="w-5 h-5 stroke-[1.5]" />
                      </div>
                      <span className="font-serif-editorial text-sm text-[#1F1F1F]/35 group-hover:text-[#B08D57] transition-colors">
                        0{index + 1}
                      </span>
                    </div>

                    <h3 className="font-serif-editorial text-2xl text-[#1F1F1F] leading-snug group-hover:text-[#8E6D3B] transition-colors duration-300">
                      {service.title}
                    </h3>

                    <p className="mt-3.5 text-sm leading-relaxed text-[#1F1F1F]/68 font-light">
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-8 pt-5 border-t border-[#1F1F1F]/8 flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-[#1F1F1F]/55 group-hover:text-[#1F1F1F] transition-colors">
                    <span>Inquire</span>
                    <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform text-[#B08D57]" />
                  </div>
                </article>
              </FadeUp>
            );
          })}
        </div>
      </div>
    </section>
  );
};

/**
 * SECTION 5: Featured Projects (Filterable Editorial Masonry Gallery + Lightbox)
 */
const PortfolioSection = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filteredProjects =
    activeCategory === 'All'
      ? SITE_CONFIG.projects
      : SITE_CONFIG.projects.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="py-20 sm:py-28 lg:py-32 bg-[#F7F3EC]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <FadeUp className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div>
            <SectionHeader
              eyebrow="Selected Works"
              title="Curated Spaces Across Vadodara"
              subtitle="An editorial preview of residential sanctuaries, bespoke kitchens, and executive workspaces. Note: All entries below are sample showcase projects for demonstration."
            />
          </div>

          {/* Filter Category Tabs */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-2"
          >
            {SITE_CONFIG.portfolioCategories.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setActiveCategory(category);
                    setLightboxIndex(null);
                  }}
                  className={`px-4 py-2 text-[11px] uppercase tracking-[0.2em] transition-all duration-300 border ${
                    isActive
                      ? 'bg-[#1F1F1F] text-[#F7F3EC] border-[#1F1F1F]'
                      : 'bg-transparent text-[#1F1F1F]/70 border-[#1F1F1F]/15 hover:border-[#B08D57] hover:text-[#1F1F1F]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </FadeUp>

        {/* Editorial Masonry Grid */}
        <div className="mt-12 columns-1 sm:columns-2 lg:columns-3 gap-7 space-y-7">
          {filteredProjects.map((project, idx) => (
            <FadeUp key={project.id} delay={(idx % 3) * 80} className="break-inside-avoid">
              <article
                onClick={() => setLightboxIndex(idx)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setLightboxIndex(idx);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`Open ${project.title} in lightbox`}
                className="group cursor-pointer bg-[#EFE9DF]/40 border border-[#1F1F1F]/8 hover:border-[#B08D57]/45 transition-colors duration-400 focus:outline-none focus:ring-2 focus:ring-[#B08D57]"
              >
                {/* Photo Container */}
                <div className={`relative overflow-hidden bg-[#E7E0D4] ${project.aspectClass}`}>
                  <EditorialImage
                    src={project.image}
                    alt={`${project.title} — ${project.category} in ${project.location}`}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />

                  {/* Subtle Gradient & Expand Icon on Hover */}
                  <div className="absolute inset-0 bg-[#1F1F1F]/0 group-hover:bg-[#1F1F1F]/25 transition-colors duration-500 flex items-center justify-center">
                    <span className="w-11 h-11 rounded-full bg-[#F7F3EC]/90 text-[#1F1F1F] flex items-center justify-center opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100 transition-all duration-400 shadow-lg">
                      <Maximize2 className="w-4 h-4" />
                    </span>
                  </div>

                  {/* Subtle Sample Project Tag */}
                  <span className="absolute top-3.5 left-3.5 px-2.5 py-1 bg-[#F7F3EC]/90 backdrop-blur-sm text-[#4F5D4B] text-[10px] uppercase tracking-[0.2em] font-medium">
                    Sample Project
                  </span>
                </div>

                {/* Metadata Footer */}
                <div className="p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-2 text-[10px] uppercase tracking-[0.22em] text-[#B08D57] font-medium">
                    <span>{project.category}</span>
                    <span className="text-[#1F1F1F]/55">{project.area}</span>
                  </div>
                  <h3 className="mt-2 font-serif-editorial text-xl sm:text-2xl text-[#1F1F1F] group-hover:text-[#8E6D3B] transition-colors leading-snug">
                    {project.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-[#1F1F1F]/60 flex items-center gap-1.5">
                    <MapPin className="w-3 h-3 text-[#B08D57]" />
                    <span>{project.location}</span>
                  </p>
                </div>
              </article>
            </FadeUp>
          ))}
        </div>
      </div>

      {/* Interactive Image Lightbox Modal */}
      <LightboxModal
        projects={filteredProjects}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(nextIndex) => setLightboxIndex(nextIndex)}
      />
    </section>
  );
};

/**
 * SECTION 6: Our Process (Horizontal 5-Step Editorial Timeline)
 */
const ProcessSection = () => {
  return (
    <section
      id="process"
      className="py-20 sm:py-28 lg:py-32 bg-[#1F1F1F] text-[#F7F3EC] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <FadeUp>
          <SectionHeader
            eyebrow="How We Work"
            title="A Calm, Structured Five-Stage Journey"
            subtitle="Designed to remove uncertainty from architecture and interior execution—keeping every decision clear, documented, and enjoyable."
            dark={true}
          />
        </FadeUp>

        {/* Desktop Horizontal Timeline / Mobile Vertical Timeline */}
        <div className="mt-16 relative">
          {/* Desktop Horizontal Connecting Hairline */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-6 left-0 right-0 h-px bg-[#F7F3EC]/15"
          />

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-7 relative">
            {SITE_CONFIG.processSteps.map((item, idx) => (
              <FadeUp key={item.step} delay={idx * 90}>
                <div className="relative pl-10 lg:pl-0 group">
                  {/* Mobile Vertical Hairline */}
                  {idx !== SITE_CONFIG.processSteps.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="lg:hidden absolute left-[15px] top-9 bottom-[-40px] w-px bg-[#F7F3EC]/15"
                    />
                  )}

                  {/* Step Numeral Marker */}
                  <div className="absolute left-0 top-0 lg:static flex items-center gap-3 mb-6">
                    <div className="w-8 h-8 lg:w-12 lg:h-12 rounded-full bg-[#1F1F1F] border border-[#B08D57]/65 flex items-center justify-center font-serif-editorial text-sm lg:text-lg text-[#D2B078] group-hover:bg-[#B08D57] group-hover:text-[#1F1F1F] transition-colors duration-400">
                      {item.step}
                    </div>
                  </div>

                  <h3 className="font-serif-editorial text-2xl text-[#F7F3EC] leading-snug pt-0.5 lg:pt-2">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#F7F3EC]/65 font-light">
                    {item.description}
                  </p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

/**
 * SECTION 7: Why Choose Us (Split Section + Highlighted Google Rating Card)
 */
const WhyChooseUsSection = () => {
  return (
    <section className="py-20 sm:py-28 lg:py-32 bg-[#F7F3EC]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Large Architectural Photo + Floating Google Rating Card */}
          <FadeUp className="lg:col-span-6 relative">
            <div className="relative overflow-hidden aspect-[4/5] bg-[#EFE9DF]">
              <EditorialImage
                src={SITE_CONFIG.whyChooseUs.image}
                alt={SITE_CONFIG.whyChooseUs.imageAlt}
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>

            {/* Highlighted Google Rating Card */}
            <div className="mt-6 sm:mt-0 sm:absolute sm:bottom-6 sm:right-6 sm:left-6 md:left-auto md:w-[330px] bg-[#F7F3EC]/96 backdrop-blur-md p-6 border border-[#B08D57]/40 shadow-2xl">
              <div className="flex items-center justify-between">
                <div className="flex items-baseline gap-2">
                  <span className="font-serif-editorial text-4xl text-[#1F1F1F] leading-none">
                    {SITE_CONFIG.rating.score}
                  </span>
                  <span className="text-[#B08D57] text-lg">★</span>
                </div>
                <span className="text-[10px] uppercase tracking-[0.2em] px-2.5 py-1 bg-[#7E8C7A]/15 text-[#4E5C4A] font-medium">
                  Google Verified
                </span>
              </div>

              <div className="flex items-center gap-1 mt-2 text-[#B08D57]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-[#B08D57]" />
                ))}
                <span className="ml-2 text-xs text-[#1F1F1F]/70 font-medium">
                  {SITE_CONFIG.rating.reviewCount} Google Reviews
                </span>
              </div>

              <p className="mt-3 text-xs leading-relaxed text-[#1F1F1F]/68 font-light">
                Trusted by homeowners and businesses across Vadodara for architect-led execution and transparent delivery.
              </p>

              <a
                href={SITE_CONFIG.contact.googleMapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] font-medium text-[#1F1F1F] hover:text-[#B08D57] transition-colors border-b border-[#1F1F1F]/25 hover:border-[#B08D57] pb-1"
              >
                <span>Read reviews on Google</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </FadeUp>

          {/* Right: Editorial Checklist */}
          <FadeUp delay={150} className="lg:col-span-6">
            <SectionHeader
              eyebrow={SITE_CONFIG.whyChooseUs.eyebrow}
              title={SITE_CONFIG.whyChooseUs.title}
              subtitle={SITE_CONFIG.whyChooseUs.subtitle}
            />

            <ul className="mt-10 divide-y divide-[#1F1F1F]/10 border-t border-b border-[#1F1F1F]/10">
              {SITE_CONFIG.whyChooseUs.points.map((point) => (
                <li key={point.title} className="py-5 flex items-start gap-4">
                  <span className="mt-1 w-6 h-6 rounded-full border border-[#B08D57]/55 bg-[#B08D57]/10 text-[#9B7843] flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5 stroke-[2.2]" />
                  </span>
                  <div>
                    <h3 className="font-serif-editorial text-xl text-[#1F1F1F] leading-snug">
                      {point.title}
                    </h3>
                    <p className="mt-1 text-sm text-[#1F1F1F]/68 font-light leading-relaxed">
                      {point.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </FadeUp>
        </div>
      </div>
    </section>
  );
};

/**
 * SECTION 8: Client Testimonials (Editorial Carousel)
 */
const TestimonialsSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const items = SITE_CONFIG.testimonials;

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + items.length) % items.length);
  }, [items.length]);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % items.length);
  }, [items.length]);

  const secondaryIndex = (activeIndex + 1) % items.length;

  return (
    <section className="py-20 sm:py-28 lg:py-32 bg-[#EFE9DF] border-y border-[#1F1F1F]/8">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <FadeUp className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <SectionHeader
              eyebrow="Client Perspectives"
              title="Words From Those Who Live in Our Work"
            />
            <div className="mt-4 inline-flex items-center gap-2 px-3 py-1 bg-[#7E8C7A]/15 border border-[#7E8C7A]/30 text-[#475543] text-[11px] uppercase tracking-[0.16em]">
              <span>Sample testimonials, replace with real Google reviews</span>
            </div>
          </div>

          {/* Carousel Controls */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous testimonial"
              className="w-11 h-11 rounded-full border border-[#1F1F1F]/20 hover:border-[#1F1F1F] hover:bg-[#1F1F1F] hover:text-[#F7F3EC] flex items-center justify-center transition-colors duration-300"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next testimonial"
              className="w-11 h-11 rounded-full border border-[#1F1F1F]/20 hover:border-[#1F1F1F] hover:bg-[#1F1F1F] hover:text-[#F7F3EC] flex items-center justify-center transition-colors duration-300"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </FadeUp>

        {/* Responsive 1-Up Mobile / 2-Up Desktop Editorial Carousel */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-7">
          {[items[activeIndex], items[secondaryIndex]].map((testimonial, slotIdx) => (
            <div
              key={`${testimonial.id}-${activeIndex}-${slotIdx}`}
              className={`bg-[#F7F3EC] p-8 sm:p-11 border border-[#1F1F1F]/10 flex flex-col justify-between min-h-[300px] animate-fade-in ${
                slotIdx === 1 ? 'hidden lg:flex' : 'flex'
              }`}
            >
              <div>
                {/* Star Row */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-1 text-[#B08D57]">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-[#B08D57]" />
                    ))}
                  </div>
                  <span className="font-serif-editorial text-4xl leading-none text-[#B08D57]/35 select-none">
                    &ldquo;
                  </span>
                </div>

                {/* Editorial Italic Serif Quote */}
                <blockquote className="font-serif-editorial italic text-xl sm:text-2xl leading-[1.48] text-[#1F1F1F]/90">
                  &ldquo;{testimonial.quote}&rdquo;
                </blockquote>
              </div>

              <div className="mt-8 pt-5 border-t border-[#1F1F1F]/10">
                <p className="text-sm font-medium text-[#1F1F1F] tracking-wide">
                  {testimonial.name}
                </p>
                <p className="mt-0.5 text-xs uppercase tracking-[0.16em] text-[#B08D57]">
                  {testimonial.project}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination Dots */}
        <div className="mt-9 flex items-center justify-center gap-2.5">
          {items.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`View testimonial ${idx + 1}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                activeIndex === idx
                  ? 'w-8 bg-[#B08D57]'
                  : 'w-2 bg-[#1F1F1F]/20 hover:bg-[#1F1F1F]/45'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

/**
 * SECTION 9: FAQ Accordion + Consultation Request Form
 */
const FaqConsultationSection = () => {
  const [openFaq, setOpenFaq] = useState(0);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    projectType: SITE_CONFIG.formOptions.projectTypes[0],
    budgetRange: SITE_CONFIG.formOptions.budgetRanges[1],
    message: '',
  });
  const [errors, setErrors] = useState<{
    name?: string;
    phone?: string;
    email?: string;
    [key: string]: string | undefined;
  }>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [submitted, setSubmitted] = useState(false);

  const validateField = (name, value) => {
    const trimmed = (value || '').trim();
    if (name === 'name') {
      if (!trimmed) return 'Please enter your full name.';
      if (trimmed.length < 2) return 'Name should be at least 2 characters.';
    }
    if (name === 'phone') {
      const digits = trimmed.replace(/\D/g, '');
      if (!trimmed) return 'Please enter your phone number.';
      if (digits.length < 10 || digits.length > 13)
        return 'Please enter a valid 10-digit Indian mobile number.';
    }
    if (name === 'email') {
      if (!trimmed) return 'Please enter your email address.';
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(trimmed)) return 'Please enter a valid email address.';
    }
    return '';
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (touched[name]) {
      setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {
      name: validateField('name', formData.name),
      phone: validateField('phone', formData.phone),
      email: validateField('email', formData.email),
    };
    setErrors(newErrors);
    setTouched({ name: true, phone: true, email: true });

    const hasError = Object.values(newErrors).some((msg) => Boolean(msg));
    if (!hasError) {
      setSubmitted(true);
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      phone: '',
      email: '',
      projectType: SITE_CONFIG.formOptions.projectTypes[0],
      budgetRange: SITE_CONFIG.formOptions.budgetRanges[1],
      message: '',
    });
    setErrors({});
    setTouched({});
    setSubmitted(false);
  };

  return (
    <section id="faq" className="py-20 sm:py-28 lg:py-32 bg-[#F7F3EC]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start">
          {/* Left Column: Accordion FAQ */}
          <FadeUp className="lg:col-span-6">
            <SectionHeader
              eyebrow="Common Questions"
              title="Clarity Before We Begin"
              subtitle="Essential details on studio investments, timelines, and how we partner with clients in Vadodara."
            />

            <div className="mt-10 border-t border-[#1F1F1F]/12">
              {SITE_CONFIG.faqs.map((faq, idx) => (
                <AccordionItem
                  key={faq.question}
                  index={idx}
                  question={faq.question}
                  answer={faq.answer}
                  isOpen={openFaq === idx}
                  onToggle={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                />
              ))}
            </div>
          </FadeUp>

          {/* Right Column: Elevated Consultation Request Card */}
          <FadeUp delay={140} className="lg:col-span-6 scroll-mt-28">
            <div
              id="consultation"
              className="bg-[#FFFFFF] p-7 sm:p-10 lg:p-11 border border-[#1F1F1F]/10 shadow-[0_24px_60px_rgba(31,31,31,0.06)] scroll-mt-28"
            >
              <div className="flex items-center gap-2.5 text-[11px] uppercase tracking-[0.24em] text-[#B08D57] font-medium mb-3">
                <span className="w-6 h-px bg-[#B08D57]" />
                <span>Private Studio Consultation</span>
              </div>
              <h3 className="font-serif-editorial text-3xl text-[#1F1F1F] leading-tight">
                Begin Your Space
              </h3>
              <p className="mt-2 text-sm text-[#1F1F1F]/65 font-light">
                Share a few details about your project. Our lead architect will respond within one business day.
              </p>

              {submitted ? (
                <div className="mt-8 p-7 bg-[#F7F3EC] border border-[#7E8C7A]/40 text-center animate-fade-in">
                  <div className="w-12 h-12 rounded-full bg-[#7E8C7A]/20 text-[#475543] flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h4 className="mt-4 font-serif-editorial text-2xl text-[#1F1F1F]">
                    Thank You, {formData.name}
                  </h4>
                  <p className="mt-2 text-sm text-[#1F1F1F]/70 font-light leading-relaxed">
                    Your consultation request for{' '}
                    <span className="font-medium text-[#1F1F1F]">{formData.projectType}</span> has
                    been received. Our Vadodara studio team will reach out shortly on{' '}
                    <span className="font-medium text-[#1F1F1F]">{formData.phone}</span>.
                  </p>
                  <button
                    type="button"
                    onClick={resetForm}
                    className="mt-6 inline-flex items-center gap-2 px-6 py-3 border border-[#1F1F1F]/25 hover:border-[#1F1F1F] text-xs uppercase tracking-[0.2em] text-[#1F1F1F] transition-colors"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
                  {/* Name */}
                  <div>
                    <label
                      htmlFor="consult-name"
                      className="block text-[11px] uppercase tracking-[0.18em] text-[#1F1F1F]/70 mb-1.5"
                    >
                      Full Name <span className="text-[#B08D57]">*</span>
                    </label>
                    <input
                      id="consult-name"
                      name="name"
                      type="text"
                      value={formData.name}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="e.g., Aarav Mehta"
                      className={`w-full px-4 py-3 bg-[#F7F3EC]/55 border text-sm text-[#1F1F1F] placeholder:text-[#1F1F1F]/35 focus:outline-none focus:bg-white transition-colors ${
                        errors.name
                          ? 'border-red-600/70 focus:border-red-600'
                          : 'border-[#1F1F1F]/15 focus:border-[#B08D57]'
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs text-red-700">{errors.name}</p>
                    )}
                  </div>

                  {/* Phone & Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="consult-phone"
                        className="block text-[11px] uppercase tracking-[0.18em] text-[#1F1F1F]/70 mb-1.5"
                      >
                        Phone Number <span className="text-[#B08D57]">*</span>
                      </label>
                      <input
                        id="consult-phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder="+91 98XXX XXXXX"
                        className={`w-full px-4 py-3 bg-[#F7F3EC]/55 border text-sm text-[#1F1F1F] placeholder:text-[#1F1F1F]/35 focus:outline-none focus:bg-white transition-colors ${
                          errors.phone
                            ? 'border-red-600/70 focus:border-red-600'
                            : 'border-[#1F1F1F]/15 focus:border-[#B08D57]'
                        }`}
                      />
                      {errors.phone && (
                        <p className="mt-1.5 text-xs text-red-700">{errors.phone}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="consult-email"
                        className="block text-[11px] uppercase tracking-[0.18em] text-[#1F1F1F]/70 mb-1.5"
                      >
                        Email Address <span className="text-[#B08D57]">*</span>
                      </label>
                      <input
                        id="consult-email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder="name@example.com"
                        className={`w-full px-4 py-3 bg-[#F7F3EC]/55 border text-sm text-[#1F1F1F] placeholder:text-[#1F1F1F]/35 focus:outline-none focus:bg-white transition-colors ${
                          errors.email
                            ? 'border-red-600/70 focus:border-red-600'
                            : 'border-[#1F1F1F]/15 focus:border-[#B08D57]'
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-red-700">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  {/* Project Type & Budget Range */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="consult-type"
                        className="block text-[11px] uppercase tracking-[0.18em] text-[#1F1F1F]/70 mb-1.5"
                      >
                        Project Type
                      </label>
                      <select
                        id="consult-type"
                        name="projectType"
                        value={formData.projectType}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-[#F7F3EC]/55 border border-[#1F1F1F]/15 focus:border-[#B08D57] focus:bg-white text-sm text-[#1F1F1F] focus:outline-none transition-colors"
                      >
                        {SITE_CONFIG.formOptions.projectTypes.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="consult-budget"
                        className="block text-[11px] uppercase tracking-[0.18em] text-[#1F1F1F]/70 mb-1.5"
                      >
                        Estimated Budget
                      </label>
                      <select
                        id="consult-budget"
                        name="budgetRange"
                        value={formData.budgetRange}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-[#F7F3EC]/55 border border-[#1F1F1F]/15 focus:border-[#B08D57] focus:bg-white text-sm text-[#1F1F1F] focus:outline-none transition-colors"
                      >
                        {SITE_CONFIG.formOptions.budgetRanges.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label
                      htmlFor="consult-message"
                      className="block text-[11px] uppercase tracking-[0.18em] text-[#1F1F1F]/70 mb-1.5"
                    >
                      Project Details & Area in Vadodara
                    </label>
                    <textarea
                      id="consult-message"
                      name="message"
                      rows={3}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us about your property location, approximate area, and expected possession timeline..."
                      className="w-full px-4 py-3 bg-[#F7F3EC]/55 border border-[#1F1F1F]/15 focus:border-[#B08D57] focus:bg-white text-sm text-[#1F1F1F] placeholder:text-[#1F1F1F]/35 focus:outline-none transition-colors resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full py-4 px-6 bg-[#1F1F1F] hover:bg-[#B08D57] text-[#F7F3EC] text-xs uppercase tracking-[0.22em] font-medium transition-colors duration-300 flex items-center justify-center gap-2.5"
                  >
                    <span>Book Free Consultation</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
};

/**
 * SECTION 10A: Contact Details & Embedded Google Map
 */
const ContactSection = () => {
  const whatsappUrl = `https://wa.me/${
    SITE_CONFIG.contact.whatsappNumber
  }?text=${encodeURIComponent(SITE_CONFIG.contact.whatsappMessage)}`;

  return (
    <section
      id="contact"
      className="py-20 sm:py-28 bg-[#EFE9DF] border-t border-[#1F1F1F]/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <FadeUp>
          <SectionHeader
            eyebrow="Visit The Studio"
            title="Meet Us in Vadodara"
            subtitle="Step into our design office near Nilamber Circle to explore material libraries, bespoke finishes, and discuss your architectural vision."
          />
        </FadeUp>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left: Studio Details, Opening Hours Table & Accessibility */}
          <FadeUp className="lg:col-span-5 bg-[#F7F3EC] p-7 sm:p-9 border border-[#1F1F1F]/10 flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              {/* Address */}
              <div className="flex items-start gap-4">
                <MapPin className="w-5 h-5 text-[#B08D57] shrink-0 mt-0.5 stroke-[1.6]" />
                <div>
                  <h3 className="text-[11px] uppercase tracking-[0.22em] text-[#1F1F1F]/50 font-medium">
                    Studio Address
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#1F1F1F]/85">
                    {SITE_CONFIG.contact.address}
                  </p>
                </div>
              </div>

              {/* Phone & Direct WhatsApp */}
              <div className="flex items-start gap-4">
                <Phone className="w-5 h-5 text-[#B08D57] shrink-0 mt-0.5 stroke-[1.6]" />
                <div>
                  <h3 className="text-[11px] uppercase tracking-[0.22em] text-[#1F1F1F]/50 font-medium">
                    Direct Line & WhatsApp
                  </h3>
                  <div className="mt-1.5 flex flex-wrap items-center gap-4">
                    <a
                      href={SITE_CONFIG.contact.phoneHref}
                      className="font-serif-editorial text-2xl text-[#1F1F1F] hover:text-[#B08D57] transition-colors"
                    >
                      {SITE_CONFIG.contact.phoneDisplay}
                    </a>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#7E8C7A]/15 hover:bg-[#7E8C7A]/25 text-[#3F4D3B] text-[11px] uppercase tracking-[0.16em] font-medium transition-colors"
                    >
                      <WhatsAppIcon className="w-3.5 h-3.5" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Opening Hours Table */}
              <div className="flex items-start gap-4">
                <Clock className="w-5 h-5 text-[#B08D57] shrink-0 mt-0.5 stroke-[1.6]" />
                <div className="w-full">
                  <h3 className="text-[11px] uppercase tracking-[0.22em] text-[#1F1F1F]/50 font-medium mb-2.5">
                    Studio Hours
                  </h3>
                  <table className="w-full text-sm border-t border-[#1F1F1F]/10">
                    <tbody className="divide-y divide-[#1F1F1F]/8">
                      {SITE_CONFIG.contact.hours.map((row) => (
                        <tr key={row.days}>
                          <td className="py-2.5 text-[#1F1F1F]/75">{row.days}</td>
                          <td
                            className={`py-2.5 text-right font-medium ${
                              row.open ? 'text-[#1F1F1F]' : 'text-[#8C4A3B]'
                            }`}
                          >
                            {row.time}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Wheelchair Accessibility Note */}
            <div className="pt-5 border-t border-[#1F1F1F]/10 flex items-center gap-3 text-xs text-[#4D5B49]">
              <span className="w-8 h-8 rounded-full bg-[#7E8C7A]/15 flex items-center justify-center shrink-0">
                <Accessibility className="w-4 h-4 text-[#4D5B49]" />
              </span>
              <span className="leading-snug">{SITE_CONFIG.contact.accessibilityNote}</span>
            </div>
          </FadeUp>

          {/* Right: Embedded Google Map centered on 22.2978128, 73.1398705 */}
          <FadeUp delay={120} className="lg:col-span-7 flex flex-col">
            <div className="relative flex-1 min-h-[340px] sm:min-h-[420px] bg-[#E3DCD0] border border-[#1F1F1F]/12 overflow-hidden">
              <iframe
                title={`${SITE_CONFIG.brandName} Studio Location in Vadodara`}
                src={SITE_CONFIG.contact.googleMapsEmbedUrl}
                className="w-full h-full min-h-[340px] sm:min-h-[420px] border-0 grayscale-[25%] contrast-[1.02]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-4 text-xs text-[#1F1F1F]/65">
              <span>
                Coordinates: {SITE_CONFIG.contact.geo.latitude},{' '}
                {SITE_CONFIG.contact.geo.longitude}
              </span>
              <a
                href={SITE_CONFIG.contact.googleMapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 uppercase tracking-[0.2em] font-medium text-[#1F1F1F] hover:text-[#B08D57] transition-colors"
              >
                <span>Get Directions</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
};

/**
 * SECTION 10B: Dark Charcoal Editorial Footer
 */
const Footer = () => {
  const currentYear = new Date().getFullYear();

  const renderSocialIcon = (iconName) => {
    switch (iconName) {
      case 'instagram':
        return <Instagram className="w-4 h-4" />;
      case 'pinterest':
        return <PinterestIcon className="w-4 h-4" />;
      case 'linkedin':
        return <Linkedin className="w-4 h-4" />;
      case 'facebook':
        return <Facebook className="w-4 h-4" />;
      default:
        return null;
    }
  };

  return (
    <footer className="bg-[#1F1F1F] text-[#F7F3EC] pt-16 sm:pt-20 pb-28 md:pb-12 border-t border-[#B08D57]/25">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-12 pb-14 border-b border-[#F7F3EC]/12">
          {/* Brand Summary */}
          <div className="lg:col-span-4 space-y-5">
            <a href="#top" className="inline-block">
              <BrandWordmark light={true} size="lg" />
            </a>
            <p className="text-xs uppercase tracking-[0.22em] text-[#B08D57]">
              {SITE_CONFIG.tagline}
            </p>
            <p className="text-sm leading-relaxed text-[#F7F3EC]/65 font-light max-w-sm">
              A Vadodara-based interior architecture and turnkey construction practice creating serene, enduring residential and commercial spaces.
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-3 pt-2">
              {SITE_CONFIG.socials.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  aria-label={`${SITE_CONFIG.brandName} on ${social.name}`}
                  className="w-9 h-9 rounded-full border border-[#F7F3EC]/18 text-[#F7F3EC]/75 hover:border-[#B08D57] hover:text-[#B08D57] flex items-center justify-center transition-colors duration-300"
                >
                  {renderSocialIcon(social.icon)}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h4 className="text-[11px] uppercase tracking-[0.24em] text-[#B08D57] font-medium mb-5">
              Studio
            </h4>
            <ul className="space-y-3 text-sm text-[#F7F3EC]/70 font-light">
              {SITE_CONFIG.navigation.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="hover:text-[#F7F3EC] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-3">
            <h4 className="text-[11px] uppercase tracking-[0.24em] text-[#B08D57] font-medium mb-5">
              Disciplines
            </h4>
            <ul className="space-y-3 text-sm text-[#F7F3EC]/70 font-light">
              {SITE_CONFIG.services.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="hover:text-[#F7F3EC] transition-colors"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-[11px] uppercase tracking-[0.24em] text-[#B08D57] font-medium mb-5">
              Contact
            </h4>
            <p className="text-sm text-[#F7F3EC]/70 font-light leading-relaxed">
              {SITE_CONFIG.contact.address}
            </p>
            <div className="space-y-2 text-sm">
              <a
                href={SITE_CONFIG.contact.phoneHref}
                className="flex items-center gap-2.5 text-[#F7F3EC]/85 hover:text-[#B08D57] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#B08D57]" />
                <span>{SITE_CONFIG.contact.phoneDisplay}</span>
              </a>
              <a
                href={`mailto:${SITE_CONFIG.contact.email}`}
                className="flex items-center gap-2.5 text-[#F7F3EC]/75 hover:text-[#B08D57] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#B08D57]" />
                <span>{SITE_CONFIG.contact.email}</span>
              </a>
            </div>
            <p className="text-xs text-[#F7F3EC]/50 pt-1">
              Mon – Sat: 10:30 AM – 7:00 PM · Sun Closed
            </p>
          </div>
        </div>

        {/* Copyright & Preview Disclaimer */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F7F3EC]/50">
          <p>
            &copy; {currentYear} {SITE_CONFIG.brandName}. All rights reserved.
          </p>
          <p className="text-center sm:text-right text-[#F7F3EC]/45 italic">
            Demo website concept, content is for preview purposes
          </p>
        </div>
      </div>
    </footer>
  );
};

/**
 * FLOATING UTILITIES: WhatsApp Button, Back-to-Top, and Mobile Sticky Call Bar
 */
const FloatingUtilities = ({ showBackToTop }) => {
  const whatsappUrl = `https://wa.me/${
    SITE_CONFIG.contact.whatsappNumber
  }?text=${encodeURIComponent(SITE_CONFIG.contact.whatsappMessage)}`;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Desktop & Mobile Floating Action Stack (Positioned safely above mobile sticky bar) */}
      <div className="fixed right-4 sm:right-6 bottom-20 md:bottom-6 z-30 flex flex-col items-center gap-3">
        {/* Back to Top Button */}
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          className={`w-11 h-11 rounded-full bg-[#F7F3EC] text-[#1F1F1F] border border-[#1F1F1F]/15 shadow-lg hover:bg-[#1F1F1F] hover:text-[#F7F3EC] flex items-center justify-center transition-all duration-300 ${
            showBackToTop
              ? 'opacity-100 translate-y-0 pointer-events-auto'
              : 'opacity-0 translate-y-4 pointer-events-none'
          }`}
        >
          <ArrowUp className="w-4 h-4" />
        </button>

        {/* Floating WhatsApp Button */}
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          title="Chat with us on WhatsApp"
          className="group flex items-center gap-2 h-12 px-3.5 sm:px-4 rounded-full bg-[#1F1F1F] hover:bg-[#256D4A] text-[#F7F3EC] border border-[#B08D57]/40 shadow-xl transition-all duration-300"
        >
          <WhatsAppIcon className="w-5 h-5 text-[#D8B882] group-hover:text-white transition-colors" />
          <span className="hidden sm:inline text-[11px] uppercase tracking-[0.18em] font-medium">
            WhatsApp
          </span>
        </a>
      </div>

      {/* Mobile-Only Sticky Bottom Call Now Bar */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-[#1F1F1F]/96 backdrop-blur-md border-t border-[#B08D57]/30 px-4 py-2.5 shadow-[0_-8px_24px_rgba(0,0,0,0.2)]">
        <div className="grid grid-cols-2 gap-2.5">
          <a
            href={SITE_CONFIG.contact.phoneHref}
            className="flex items-center justify-center gap-2 py-3 bg-[#B08D57] text-[#F7F3EC] text-xs uppercase tracking-[0.18em] font-medium"
          >
            <Phone className="w-4 h-4" />
            <span>Call Now</span>
          </a>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 py-3 bg-[#F7F3EC]/10 border border-[#F7F3EC]/20 text-[#F7F3EC] text-xs uppercase tracking-[0.18em] font-medium"
          >
            <WhatsAppIcon className="w-4 h-4 text-[#D8B882]" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </>
  );
};

// ============================================================================
// 4. MAIN APPLICATION COMPONENT (DEFAULT EXPORT)
// ============================================================================

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  // Dynamically load Google Fonts, update SEO/Open Graph meta tags, and inject LocalBusiness JSON-LD
  useEffect(() => {
    try {
      // 1. Inject Google Fonts (Cormorant Garamond + DM Sans)
      const fontLinkId = 'editorial-google-fonts';
      if (!document.getElementById(fontLinkId)) {
        const link = document.createElement('link');
        link.id = fontLinkId;
        link.rel = 'stylesheet';
        link.href =
          'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;1,9..40,400&display=swap';
        document.head.appendChild(link);
      }

      // 2. Document Title
      document.title = SITE_CONFIG.seo.title;

      // Helper to upsert meta tags cleanly
      const upsertMeta = (attrName, attrValue, content) => {
        let meta = document.querySelector(`meta[${attrName}="${attrValue}"]`);
        if (!meta) {
          meta = document.createElement('meta');
          meta.setAttribute(attrName, attrValue);
          document.head.appendChild(meta);
        }
        meta.setAttribute('content', content);
      };

      // 3. Meta Description & Open Graph Tags
      upsertMeta('name', 'description', SITE_CONFIG.seo.description);
      upsertMeta('property', 'og:title', SITE_CONFIG.seo.title);
      upsertMeta('property', 'og:description', SITE_CONFIG.seo.description);
      upsertMeta('property', 'og:type', SITE_CONFIG.seo.ogType);

      // 4. LocalBusiness JSON-LD Structured Data
      const jsonLdId = 'studio-local-business-jsonld';
      let scriptTag = document.getElementById(jsonLdId) as HTMLScriptElement | null;
      if (!scriptTag) {
        scriptTag = document.createElement('script');
        scriptTag.id = jsonLdId;
        scriptTag.type = 'application/ld+json';
        document.head.appendChild(scriptTag);
      }

      const structuredData = {
        '@context': 'https://schema.org',
        '@type': ['LocalBusiness', 'InteriorDesigner', 'GeneralContractor'],
        name: SITE_CONFIG.brandName,
        description: SITE_CONFIG.seo.description,
        telephone: SITE_CONFIG.contact.phoneSchema,
        address: {
          '@type': 'PostalAddress',
          streetAddress:
            'Nilamber Circle, 607/608/609 Sarva Signature, Vasna Bhayli Main Rd, near Linde Corporate Office',
          addressLocality: 'Vadodara',
          addressRegion: 'Gujarat',
          postalCode: '390007',
          addressCountry: 'IN',
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: SITE_CONFIG.contact.geo.latitude,
          longitude: SITE_CONFIG.contact.geo.longitude,
        },
        openingHours: SITE_CONFIG.contact.openingHoursSchema,
        areaServed: SITE_CONFIG.contact.serviceArea,
        aggregateRating: {
          '@type': 'AggregateRating',
          ratingValue: String(SITE_CONFIG.rating.score),
          reviewCount: String(SITE_CONFIG.rating.reviewCount),
        },
      };

      scriptTag.textContent = JSON.stringify(structuredData, null, 2);
    } catch (err) {
      // Fail gracefully in restricted sandboxed DOM environments
      console.warn('Metadata injection notice:', err);
    }
  }, []);

  // Scroll listener for sticky navbar state & Back-to-Top button
  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 48);
      setShowBackToTop(y > 520);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#F7F3EC] text-[#1F1F1F] font-sans-editorial selection:bg-[#B08D57]/25 selection:text-[#1F1F1F] antialiased overflow-x-hidden">
      {/* Embedded Editorial Typography & Smooth Animation Styles */}
      <style>{`
        html {
          scroll-behavior: smooth;
        }
        .font-serif-editorial {
          font-family: 'Cormorant Garamond', Georgia, 'Times New Roman', serif;
        }
        .font-sans-editorial {
          font-family: 'DM Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
        }
        @keyframes pageEnter {
          0% {
            opacity: 0;
            transform: translateY(18px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes heroZoom {
          0% {
            transform: scale(1.06);
          }
          100% {
            transform: scale(1);
          }
        }
        @keyframes fadeIn {
          0% {
            opacity: 0;
            transform: translateY(6px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-page-enter {
          animation: pageEnter 1.1s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        .animate-hero-zoom {
          animation: heroZoom 1.8s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        .animate-fade-in {
          animation: fadeIn 0.45s ease-out forwards;
        }
      `}</style>

      {/* 1. Navbar + Hero */}
      <Navbar isScrolled={isScrolled} />

      <main>
        <HeroSection />

        {/* 2. Trust Bar */}
        <TrustBar />

        {/* 3. About The Studio */}
        <AboutSection />

        {/* 4. Services */}
        <ServicesSection />

        {/* 5. Featured Projects (Portfolio + Lightbox) */}
        <PortfolioSection />

        {/* 6. Our Process */}
        <ProcessSection />

        {/* 7. Why Choose Us */}
        <WhyChooseUsSection />

        {/* 8. Client Testimonials */}
        <TestimonialsSection />

        {/* 9. FAQ + Consultation Form */}
        <FaqConsultationSection />

        {/* 10A. Contact & Embedded Google Map */}
        <ContactSection />
      </main>

      {/* 10B. Dark Editorial Footer */}
      <Footer />

      {/* Floating WhatsApp, Back-to-Top & Mobile Sticky Call Bar */}
      <FloatingUtilities showBackToTop={showBackToTop} />
    </div>
  );
}