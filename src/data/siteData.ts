/**
 * CENTRAL DATA — RAGHAVA RAMA (Rama Nilayam, Sulliya)
 */

// Cache-busting token updated whenever images or videos change
export const MEDIA_VERSION = 'v5';

export const SITE_META = {
  brandTitle: 'Raghava Rama',
  brandSubtitle: 'Theyyam of Tulu Nadu',
  heroHeading: 'Theyyams of Tulunadu',
  heroSubheading:
    'Deyyam is a very important performing art in Tulunadu. The centers of Deyyam are Sano, Mada, Kotiga, and Garadikal. The Tulu people share their sorrows with devotion in front of Deyyam. Deyyams are the representatives of God.',
};

export const ADDRESS_HIGHLIGHT = {
  label: 'Address',
  name: 'Raghava Rama',
  address: 'Rama Nilayam, Sulliya',
  region: 'Tulu Nadu',
};

export const ARTIST_PROFILE = {
  displayName: 'Rama Kalepadi',
  roleTitle: 'Traditional Theyyam & Deyyom Ritual Performer',
  region: 'Rama Nilayam, Sulliya · Tulu Nadu',
  portraitSrc: `/images/artist-portrait.jpeg?${MEDIA_VERSION}`,
  portraitAlt: 'Portrait of Rama Kalepadi wearing sacred vibhuti markings',
  shortIntro:
    'Rooted in the sacred sanos, madas, kotigas, and garadis of Tulu Nadu, Rama Kalepadi upholds the living tradition of Theyyam—its sacred makeup, ceremonial headgear, firelit movement, and ancestral devotion.',
  biographyParagraphs: [
    'Hailing from Sulliya in Tulu Nadu, Rama Kalepadi preserves the sacred ritual heritage of Deyyom and Theyyam across the cultural continuum between the Kalyanapuram and Chandragiri rivers.',
    'Each performance demands complete physical, vocal, and spiritual immersion—from hours of natural mineral face painting (Mukhathezhuthu) and palm-frond costume crafting to the sacred firelit invocation before the shrine.',
  ],
  showcasePhotos: [
    {
      id: 'artist-1',
      label: '01 · The Artist',
      mediaType: 'image' as const,
      src: `/images/artist-portrait.jpeg?${MEDIA_VERSION}`,
      title: 'Rama Kalepadi — Before the Transformation',
      caption:
        'Portrait of Rama Kalepadi wearing sacred vibhuti markings on the forehead, chest, and arms prior to donning the ceremonial Kola vestments.',
    },
    {
      id: 'artist-2',
      label: '02 · Sacred Prabhavali Kola',
      mediaType: 'image' as const,
      src: `/images/theyyam-kola-1.jpeg?${MEDIA_VERSION}`,
      title: 'Kola Performance in Full Prabhavali Attire',
      caption:
        'Rama Kalepadi performing in monumental circular Prabhavali back-halo, marigold and jasmine garlands, tender coconut palm-leaf skirt, and sacred ritual sword at night.',
    },
    {
      id: 'artist-3',
      label: '03 · Ritual Dance & Makeup',
      mediaType: 'image' as const,
      src: `/images/theyyam-kola-2.jpeg?${MEDIA_VERSION}`,
      title: 'Mukhathezhuthu & Ceremonial Stance',
      caption:
        'Rama Kalepadi in traditional yellow mineral face painting, crimson tunic, silver anklets, and floral garlands during a nocturnal shrine performance.',
    },
    {
      id: 'artist-4',
      label: '04 · Ritual Performance Video',
      mediaType: 'video' as const,
      src: `/videos/poster-artist.jpg?${MEDIA_VERSION}`,
      videoSrc: `/videos/artist-performance.mp4?${MEDIA_VERSION}`,
      title: 'Rama Kalepadi — Live Ritual Performance',
      caption:
        'Live Theyyam ritual performance video showcasing Rama Kalepadi in sacred traditional attire.',
    },
  ],
  editableDetails: [
    { label: 'Artist Name', value: 'Rama Kalepadi' },
    { label: 'Address', value: 'Rama Nilayam, Sulliya' },
    { label: 'Traditional Region', value: 'Tulu Nadu' },
    { label: 'Primary Forms', value: 'Koragaje, Panjuruli, Kallurti, Komaraya, Pethalan' },
    { label: 'Sacred Centres', value: 'Sano, Mada, Kotigas & Garadis' },
  ],
  craftPillars: [
    {
      numeral: 'I',
      title: 'Mukhathezhuthu (Sacred Makeup)',
      description:
        'Intricate facial designs painted by hand using traditional pigments—turmeric yellow, vermilion, charcoal, and rice paste—transforming the performer before the ritual begins.',
      detail:
        'Every stroke follows ancestral iconography passed down across Tulu Nadu, taking hours of calm focus in front of an oil lamp before the crown is placed.',
    },
    {
      numeral: 'II',
      title: 'Ani & Prabhavali (Costume & Halo)',
      description:
        'Hand-woven tender coconut palm fronds, crimson drapes, fresh marigold and jasmine garlands, silver anklets, and monumental circular back-halos crafted fresh for each ritual.',
      detail:
        'The towering Prabhavali frames the performer against the night sky and firelight, embodying the radiant presence of the deity in the courtyard.',
    },
    {
      numeral: 'III',
      title: 'Thottam & Ritual Movement',
      description:
        'Sacred invocation chants, percussion-led rhythms, and disciplined footwork that carry centuries of oral mythology across Tulu Nadu.',
      detail:
        'From measured introductory chants to high-intensity firelit sequences, every step and gesture honors the living grammar of Deyyom and Kaliyattam.',
    },
    {
      numeral: 'IV',
      title: 'Sano & Garadi Traditions',
      description:
        'Performed across village sanos, tharavad shrines, kotigas, and garadis on sacred calendar dates, uniting communities in Satyopasana and ancestral reverence.',
      detail:
        'Every ritual follows time-honored shrine protocols, percussion ensembles, and sacred firelight offerings passed through generations.',
    },
  ],
};

export const CONTACT_INFO = {
  name: 'Raghava Rama',
  address: 'Rama Nilayam, Sulliya',
  location: 'Rama Nilayam, Sulliya · Tulu Nadu',
  responseNote:
    'Connect with Raghava Rama at Rama Nilayam, Sulliya for traditional Theyyam, Kola rituals, and cultural heritage information.',
};

export interface HeroSlide {
  id: string;
  src: string;
  alt: string;
  caption: string;
  tag: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-1',
    src: `/images/hero-theyyam-fire-1.jpg?${MEDIA_VERSION}`,
    alt: 'Sacred Theyyam ritual performance illuminated by firelight at night in Tulu Nadu',
    caption: 'Sacred firelit invocation in the shrine courtyard — Tulu Nadu',
    tag: 'Sacred Agni Ritual',
  },
  {
    id: 'slide-2',
    src: `/images/hero-theyyam-fire-2.jpg?${MEDIA_VERSION}`,
    alt: 'Traditional Theyyam performer in crimson vestments and crown during night ritual',
    caption: 'Rising embers and crimson vestments in the living tradition of Deyyom',
    tag: 'Living Heritage',
  },
  {
    id: 'slide-3',
    src: `/images/hero-theyyam-fire-3.jpg?${MEDIA_VERSION}`,
    alt: 'Theyyam performer in traditional crown and garlands illuminated at night amidst devotees',
    caption: 'Nocturnal shrine invocation in Tulu Nadu',
    tag: 'Tulu Nadu Sano',
  },
];

export interface TheyyamTypeItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  videoSrc: string;
  startTime?: number;
  thumbnailSrc: string;
  regionNote: string;
}

/**
 * Exact 5 Types of Theyyam in the user-specified order:
 * 1. Koragaje  2. Panjuruli  3. Kallurti  4. Komaraya  5. Pethalan
 * All videos are hosted locally as clean MP4s (zero YouTube/Instagram branding).
 */
export const THEYYAM_TYPES: TheyyamTypeItem[] = [
  {
    id: 'koragaje',
    number: '01',
    title: 'Koragaje',
    subtitle: 'Beloved Daiva of Tulu Nadu',
    description:
      'Deeply venerated across Tulu Nadu and coastal Karnataka, Koragaje is worshipped with profound devotion as a compassionate protector to whom devotees bring their sorrows and prayers.',
    videoSrc: `/videos/koragaje.mp4?${MEDIA_VERSION}`,
    thumbnailSrc: `/videos/poster-koragaje.jpg?${MEDIA_VERSION}`,
    regionNote: 'Tulu Nadu Tradition',
  },
  {
    id: 'panjuruli',
    number: '02',
    title: 'Panjuruli',
    subtitle: 'Guardian Spirit of the Land',
    description:
      'Panjuruli (Varnara Panjurli) is one of the most widely revered Daivas across Tulu Nadu and Kasaragod, invoked for protection of the household, harvests, and ancestral lineage.',
    videoSrc: `/videos/panjuruli-kallurti.mp4?${MEDIA_VERSION}`,
    startTime: 0,
    thumbnailSrc: `/videos/poster-panjuruli.jpg?${MEDIA_VERSION}`,
    regionNote: 'Kasaragod & Tulu Nadu',
  },
  {
    id: 'kallurti',
    number: '03',
    title: 'Kallurti',
    subtitle: 'Sathyadevatha of Truth & Justice',
    description:
      'Revered as Sathyadevatha Kallurti, this powerful ritual form embodies Satyam (Truth) and justice in Tulu Nadu, performed alongside Panjuruli in sacred sanos.',
    videoSrc: `/videos/panjuruli-kallurti.mp4?${MEDIA_VERSION}`,
    startTime: 45,
    thumbnailSrc: `/videos/poster-kallurti.jpg?${MEDIA_VERSION}`,
    regionNote: 'Anangoor, Kasaragod & Tulu Nadu',
  },
  {
    id: 'komaraya',
    number: '04',
    title: 'Komaraya',
    subtitle: 'Komaraya Chamundi Tradition',
    description:
      'A commanding Chamundi tradition celebrated in Tulu Nadu shrines, distinguished by fierce ritual presence, vibrant crimson vestments, and majestic ceremonial movement.',
    videoSrc: `/videos/komaraya.mp4?${MEDIA_VERSION}`,
    thumbnailSrc: `/videos/poster-komaraya.jpg?${MEDIA_VERSION}`,
    regionNote: 'Tulu Nadu Tradition',
  },
  {
    id: 'pethalan',
    number: '05',
    title: 'Pethalan',
    subtitle: 'Traditional Tulu Nadan Theyyam',
    description:
      'An ancient ritual form rooted in the sacred performance traditions of Tulu Nadu, preserving distinctive drum rhythms, traditional face painting, and ceremonial choreography.',
    videoSrc: `/videos/pethalan.mp4?${MEDIA_VERSION}`,
    thumbnailSrc: `/videos/poster-pethalan.jpg?${MEDIA_VERSION}`,
    regionNote: 'Tulu Nadu Heritage',
  },
];

export interface GalleryPhoto {
  id: string;
  src: string;
  title: string;
  category: 'Performance' | 'Costume & Makeup' | 'Artist Portrait' | 'Fire & Shrine';
  caption: string;
  location: string;
}

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'photo-1',
    src: `/images/theyyam-kola-1.jpeg?${MEDIA_VERSION}`,
    title: 'Sacred Invocation with Prabhavali',
    category: 'Performance',
    caption:
      'Rama Kalepadi in full ceremonial vestment featuring the circular Prabhavali back-halo, marigold and jasmine garlands, tender coconut palm-leaf skirt, and raised ritual sword at night.',
    location: 'Shrine Courtyard, Tulu Nadu',
  },
  {
    id: 'photo-2',
    src: `/images/theyyam-kola-2.jpeg?${MEDIA_VERSION}`,
    title: 'Mukhathezhuthu & Ritual Posture',
    category: 'Costume & Makeup',
    caption:
      'Rama Kalepadi wearing traditional yellow mineral face painting, crimson tunic, silver anklets, and fresh floral garlands captured before the lit shrine.',
    location: 'Night Ritual Performance',
  },
  {
    id: 'photo-3',
    src: `/images/artist-portrait.jpeg?${MEDIA_VERSION}`,
    title: 'Rama Kalepadi — Before the Transformation',
    category: 'Artist Portrait',
    caption:
      'Authentic portrait of Rama Kalepadi wearing sacred vibhuti markings on the forehead, chest, and arms prior to donning the ritual costume.',
    location: 'Natural Daylight Portrait',
  },
];

export const ABOUT_THEYYAM_ARTICLE = {
  eyebrow: 'Cultural Monograph · Tulu Nadu Heritage',
  title: 'Theyyam of Tulu Nadu',
  featuredImage: `/images/theyyam-tulunadu-shrine.jpg?${MEDIA_VERSION}`,
  featuredImageAlt: 'Authentic Theyyam performer in traditional crimson headdress and sacred sword',
  sourceUrl:
    'https://polika.co.in/en/article/kerala/culture/theyyam/theyyam-articles/theyyam-of-tulu-nadu/',
  sourceLabel: 'Polika — Theyyam of Tulu Nadu',
  lead:
    'Tulunad is a region of land situated on the western side of the Western Ghats, on the south side of the Kalyanapuram river flowing through the northern part of Udupi district in present-day Karnataka state and on the north side of Chandragiri river in Kasaragod district in present-day Kerala state. Tulu language is the mother tongue of the people of this region, carrying an unbreakable cultural and spiritual heritage.',
  sections: [
    {
      id: 'centres',
      shortTitle: 'Deyyom & Sacred Centres',
      heading: 'Deyyom & Sacred Centres',
      body: 'Theyyam is a ritual art of great importance in Tulunad. Theyyam is called Deyyom in Tulu land. The shrines where Theyyam is held are called Sano (Place) in Tulu. In some places Theyyam performance areas are also called Mada. Kotigas and Garadis (Kalaris) attached to Tharavats are also Theyyatta centres.',
    },
    {
      id: 'satyam',
      shortTitle: 'Satyam & Satyopasana',
      heading: 'Satyam & Satyopasana',
      body: 'In Tulunadu, Theyyam is also known as Satyam (Truth). Theyya worship in Tulunadu is Satyopasana. Kumbala Nadi is addressed as Satya Seema. Tuluvars share their sorrows with great devotion in front of the Theyyas, and Theyyam suggests solutions for the devotees’ sorrows. Theyyam is practiced in Tulu land by traditional ritual communities who have safeguarded this sacred art for generations.',
    },
    {
      id: 'forms',
      shortTitle: 'Ceremonial Forms',
      heading: 'Forms & Ceremonial Traditions',
      body: 'Theyyam in Tulu Nadu is performed in many ways, carrying names such as Nemam, Kolam, Pantal Bali, Bandiyatra, Maima, Othekola, Ganda, and Mechijalatta. The stories of Tuluveeran and Vishnumurthy are closely connected to Tulu land.',
    },
    {
      id: 'ceremonies',
      shortTitle: 'Sacred Ceremonies',
      heading: 'Ritual Ceremonies of Tulu Nadu',
      body: 'Nemam is the Theyyattam held at village or community shrines on fixed dates of the year. Pantal Bali is a ritual offering conducted in the middle of the field. Ganda, Othekolam, and Jalatta are cherished forms of worship across the region. Ullalathi Theyyattam is known as Mechi, Bandiyatra is the ceremony of drawing the ritual through the fields in the name of Bandi (vehicle), and Maima refers to the kolam ritual of Jatadhari.',
    },
  ],
  sharedDeities: [
    'Bapuran (Bapirian)',
    'Lakeshwari (Rakteshwari)',
    'Jumathi (Dhoomavati)',
    'Bhairavan',
    'Veerabhadran',
    'Tuluveeran & Vishnumurthy',
  ],
  closingNote:
    'Although there are slight differences in name and form across shrines, these Theyyams of the Tulu region are rooted in the same sacred concept.',
};
