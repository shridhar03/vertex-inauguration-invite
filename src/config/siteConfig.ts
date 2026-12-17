/**
 * CENTRALIZED BUSINESS & INAUGURATION CONFIGURATION
 * ---------------------------------------------------------------------------
 * Update any field below (event time, confirmed venue address, Google Maps URL,
 * contact numbers, RSVP backend endpoint, team profiles, or milestones) and the
 * entire website, countdown timer, calendar (.ics / Google Calendar) invites,
 * and sharing messages will automatically reflect the changes.
 */

export interface AgendaItem {
  title: string;
  description: string;
  time?: string;
}

export interface AchievementItem {
  id: string;
  value: number;
  padDigits: number;
  label: string;
  caption: string;
}

export interface CredentialBadge {
  id: string;
  title: string;
  reference: string;
  detail: string;
}

export interface TeamMember {
  name: string;
  designation: string;
  qualifications?: string;
  expertise: string[];
  bio: string;
  photoUrl?: string;
}

export interface GalleryItem {
  id: string;
  src: string;
  title: string;
  category: string;
  caption: string;
}

export interface SocialLink {
  platform: 'linkedin' | 'instagram' | 'youtube' | 'github' | 'website';
  label: string;
  url: string;
}

export const SITE_CONFIG = {
  brand: {
    name: 'Vertex Technologies',
    shortName: 'VERTEX',
    subName: 'TECHNOLOGIES',
    tagline: 'Empowering Minds. Engineering the Future.',
    gateTagline: 'Where Knowledge Meets Innovation',
    initiativeSummary:
      'Technology Education • Professional IT Training • Software Development',
    isoScopeSummary:
      'Provision of Industry-Oriented Technical Education, Skill Development, Internship Programs, and Practical Training in Computer Science and Information Technology, along with Web Development, Software Development, Customized Digital Solutions, and IT Career Development Services.',
    credentials: [
      {
        id: 'iso-9001',
        title: 'ISO 9001:2015 Certified',
        reference: 'Quality Management Systems • Cert. No. ICI/1156236/26',
        detail:
          'Assessed for industry-oriented technical education, skill development, internship programs, practical IT training, and software development services.',
      },
      {
        id: 'msme-udyam',
        title: 'MSME Udyam Registered',
        reference: 'Govt. of India • UDYAM-MH-30-0216074',
        detail:
          'Registered enterprise under Technical, Vocational & Educational IT Services.',
      },
    ] as CredentialBadge[],
  },

  event: {
    title: 'Grand Inauguration Ceremony',
    eyebrow: 'YOU ARE CORDIALLY INVITED',
    gateEyebrow: 'A NEW BEGINNING',
    /** ISO date in YYYY-MM-DD (Saturday, 19 December 2026) */
    dateISO: '2026-12-19',
    displayDate: 'Saturday, 19 December 2026',
    shortDate: '19 DECEMBER 2026',
    dayOfWeek: 'SATURDAY',
    /**
     * Set `startTime24h` (e.g. '10:30') and `endTime24h` (e.g. '13:30') once
     * the ceremony timing is finalized. While `null`, the countdown targets
     * 00:00:00 IST on 19 December 2026 and calendar invites default to all-day.
     */
    startTime24h: '10:00' as string | null,
    endTime24h: '13:00' as string | null,
    displayTime: '10:00 AM Onwards',
    timezone: 'Asia/Kolkata',
    timezoneOffset: '+05:30',
    timezoneLabel: 'IST (Asia/Kolkata)',
    postCountdownHeading: 'Welcome to Vertex Technologies',
    postCountdownMessage:
      'The Grand Inauguration Day is here — thank you for celebrating the beginning of Vertex Technologies with us.',
    agendaIsTentative: true,
    agenda: [
      {
        title: 'Guest Welcome',
        description: 'Arrival of guests, educators, students, and well-wishers.',
      },
      {
        title: 'Inauguration Ceremony',
        description: 'Formal ribbon-cutting and ceremonial launch of Vertex Technologies.',
      },
      {
        title: 'Introduction to Vertex Technologies',
        description: 'Sharing our mission, vision, and commitment to practical engineering.',
      },
      {
        title: 'Technology and Training Overview',
        description: 'Walkthrough of our Python, Java, AI/ML, Data, and Full-Stack tracks.',
      },
      {
        title: 'Interactive Session',
        description: 'Open discussion on modern software careers, projects, and learning paths.',
      },
      {
        title: 'Networking and Refreshments',
        description: 'Connecting with fellow guests over light refreshments.',
      },
    ] as AgendaItem[],
  },

  venue: {
    name: 'Vertex Technologies',
    /**
     * Confirmed display address for the public invitation.
     * Note from workspace registration records (Udyam & ISO 9001:2015):
     *   "Hall No. 206, Fortune Plaza, Godoli, S.N.209+262/2/2, Satara - 415002, Maharashtra, India"
     * Kept as the approved placeholder below until confirmed for public release;
     * flip `isAddressConfirmed` to `true` and update `addressLine` + `googleMapsUrl` when ready.
     */
    addressLine: 'Hall No. 206, Fortune Plaza, Kamathipura, Satara - 415002, Maharashtra',
    registeredSiteReference:
      'Hall No. 206, Fortune Plaza, Kamathipura, Satara - 415002, Maharashtra, India',
    isAddressConfirmed: true,
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Fortune+Plaza+Kamathipura+Satara+415002' as string,
    googleMapsEmbedUrl: '' as string,
  },

  contact: {
    /**
     * Extracted from official Udyam registration certificate:
     *   Phone: +91 70572 62648 | Email: shridharchavan03@gmail.com
     * Update or clear any field before publishing if a dedicated institute desk number/email is preferred.
     */
    phoneDisplay: '+91 70572 62648',
    phoneHref: 'tel:+917057262648',
    whatsappNumber: '917057262648',
    email: 'shridharchavan03@gmail.com',
    socialLinks: [] as SocialLink[],
  },

  achievements: [
    {
      id: 'clients',
      value: 3,
      padDigits: 2,
      label: 'Clients',
      caption: 'Organizations served with custom software & digital solutions',
    },
    {
      id: 'projects-deployed',
      value: 2,
      padDigits: 2,
      label: 'Projects Deployed',
      caption: 'Production applications engineered and deployed prior to launch',
    },
  ] as AchievementItem[],

  /**
   * Founders, Faculty & Team
   * Hidden automatically when `showTeamSection` is false or `members` is empty,
   * because verified faculty bios, educational qualifications, and authentic
   * portraits were not present in the workspace documents.
   * (Proprietor on record: Shridhar Sudam Chavan — enable once bio/photo are approved.)
   */
  team: {
    showTeamSection: false,
    members: [] as TeamMember[],
  },

  /**
   * Authentic brand/service showcase visuals present in the workspace.
   * Set `showGallerySection` to false to hide the section if you prefer waiting
   * for classroom and inauguration preparation photographs.
   */
  gallery: {
    showGallerySection: true,
    items: [
      {
        id: 'brand-services-1',
        src: './gallery/services-showcase-1.jpeg',
        title: 'Web, Mobile & Digital Engineering Capabilities',
        category: 'Brand & Digital Capabilities',
        caption:
          'Vertex Technologies brand showcase — Web Development, Mobile App Development, and Digital Services.',
      },
      {
        id: 'brand-services-2',
        src: './gallery/services-showcase-2.jpeg',
        title: 'UI/UX, AI Automation, EdTech & Cloud Architecture',
        category: 'Software & EdTech Solutions',
        caption:
          'Vertex Technologies capability preview — UI/UX & Product Design, AI & Automation, EdTech & LMS Solutions, and Cloud & DevOps.',
      },
    ] as GalleryItem[],
  },

  /**
   * RSVP Configuration
   * Set `endpointUrl` to a Formspree URL, Google Apps Script Web App URL, or
   * custom REST endpoint accepting JSON POST requests to enable live cloud RSVP
   * storage. While empty, the form explicitly operates in transparent Preview Mode
   * (never faking a server save) and offers an optional direct WhatsApp RSVP handoff.
   */
  rsvp: {
    endpointUrl: '' as string,
    enableWhatsAppFallback: true,
    maxGuests: 10,
    privacyNotice:
      'Your details are collected solely for inauguration seating, hospitality planning, and event updates by Vertex Technologies, and are never shared with third parties.',
  },

  sharing: {
    defaultMessage:
      'You are cordially invited to the Grand Inauguration of Vertex Technologies on Saturday, 19 December 2026 at 10:00 AM onwards.\n\nVenue: Hall No. 206, Fortune Plaza, Kamathipura, Satara - 415002.\n\nJoin us as we begin a new journey of technology, learning and innovation.',
  },
} as const;
