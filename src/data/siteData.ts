/**
 * CENTRAL EDITABLE PORTFOLIO DATA — RAMA RAGHAVA
 * ---------------------------------------------------------------------------
 * Update the artist profile, contact details, biography, and credits below.
 */

export const SITE_META = {
  brandTitle: 'Rama Raghava',
  brandSubtitle: 'Theyyam of Tulu Nadu & North Malabar',
  heroHeading: 'Where Tradition Becomes Divine.',
  heroSubheading:
    'Authentic firelit Theyyam & Deyyom ritual artistry of Tulu Nadu and North Malabar — presented for cinema, documentary production, and cultural archives.',
};

export const ADDRESS_HIGHLIGHT = {
  label: 'Address',
  name: 'Rama Raghava',
  address: 'Rama Nilayam, Sulliya',
  region: 'Tulu Nadu & North Malabar',
};

export const ARTIST_PROFILE = {
  displayName: 'Rama Raghava',
  roleTitle: 'Traditional Theyyam & Deyyom Ritual Performer',
  region: 'Rama Nilayam, Sulliya · Tulu Nadu & North Malabar',
  portraitSrc: '/images/artist-portrait.jpeg',
  portraitAlt: 'Portrait of Rama Raghava wearing sacred vibhuti markings',
  shortIntro:
    'Rooted in the sacred kavus, sanos, and tharavad shrines spanning Tulu Nadu and North Malabar, Rama Raghava presents authentic Theyyam ritual artistry—its sacred makeup, headgear, firelit movement, and living heritage—for filmmakers, documentary directors, and cultural photographers.',
  biographyParagraphs: [
    'Hailing from Sulliya in Tulu Nadu, Rama Raghava upholds the living ritual heritage of Deyyom and Theyyam across the cultural continuum between the Kalyanapuram and Chandragiri rivers and into North Malabar.',
    'Each performance demands complete physical, vocal, and spiritual immersion—from hours of natural mineral face painting (Mukhathezhuthu) and palm-frond costume crafting to the sacred firelit invocation before the shrine.',
  ],
  showcasePhotos: [
    {
      id: 'artist-1',
      label: '01 · The Artist',
      src: '/images/artist-portrait.jpeg',
      title: 'Rama Raghava — Before the Transformation',
      caption:
        'Portrait of Rama Raghava wearing sacred vibhuti markings on the forehead, chest, and arms prior to donning the ceremonial Kola vestments.',
    },
    {
      id: 'artist-2',
      label: '02 · Sacred Prabhavali Kola',
      src: '/images/theyyam-kola-1.jpeg',
      title: 'Kola Performance in Full Prabhavali Attire',
      caption:
        'Rama Raghava performing in monumental circular Prabhavali back-halo, marigold and jasmine garlands, tender coconut palm-leaf skirt, and sacred ritual sword at night.',
    },
    {
      id: 'artist-3',
      label: '03 · Ritual Dance & Makeup',
      src: '/images/theyyam-kola-2.jpeg',
      title: 'Mukhathezhuthu & Ceremonial Stance',
      caption:
        'Rama Raghava in traditional yellow mineral face painting, crimson tunic, silver anklets, and floral garlands during a nocturnal shrine performance.',
    },
  ],
  editableDetails: [
    { label: 'Artist Name', value: 'Rama Raghava' },
    { label: 'Address', value: 'Rama Nilayam, Sulliya' },
    { label: 'Traditional Region', value: 'Tulu Nadu & North Malabar' },
    { label: 'Primary Forms', value: 'Koragaje, Panjuruli, Kallurti, Komaraya, Pethalan' },
    { label: 'Availability', value: 'Feature Films, Documentaries, Cultural Archives & Stills' },
  ],
  craftPillars: [
    {
      numeral: 'I',
      title: 'Mukhathezhuthu (Sacred Makeup)',
      description:
        'Intricate facial designs painted by hand using traditional pigments—turmeric yellow, vermilion, charcoal, and rice paste—transforming the performer before the ritual begins.',
      detail:
        'Every stroke follows ancestral iconography passed down across Tulu Nadu and North Malabar, taking hours of calm focus in front of an oil lamp before the crown is placed.',
    },
    {
      numeral: 'II',
      title: 'Ani & Prabhavali (Costume & Halo)',
      description:
        'Hand-woven tender coconut palm fronds, crimson drapes, fresh marigold and jasmine garlands, silver anklets, and monumental circular back-halos crafted fresh for each ritual.',
      detail:
        'The towering Prabhavali frames the performer against the night sky and firelight, creating an unmistakable silhouette for both live devotees and cinema cameras.',
    },
    {
      numeral: 'III',
      title: 'Thottam & Ritual Movement',
      description:
        'Sacred invocation chants, percussion-led rhythms, and disciplined footwork that carry centuries of oral mythology across Tulu Nadu and North Malabar.',
      detail:
        'From measured introductory chants to high-intensity firelit sequences, every step and gesture honors the living grammar of Deyyom and Kaliyattam.',
    },
    {
      numeral: 'IV',
      title: 'Film & Documentary Collaboration',
      description:
        'Available for feature film sequences, ethnographic documentaries, cultural consulting, costume and ritual authenticity guidance, and still photography commissions.',
      detail:
        'Production teams receive complete guidance on preparation timelines, authentic natural materials, lighting around fire rituals, and respectful on-set protocols.',
    },
  ],
};

export const CONTACT_INFO = {
  name: 'Rama Raghava',
  address: 'Rama Nilayam, Sulliya',
  email: '[your-email@domain.com]',
  phone: '[+91 XXXXX XXXXX]',
  location: 'Rama Nilayam, Sulliya · Tulu Nadu & North Malabar',
  responseNote:
    'For film production houses, documentary directors, line producers, and photographers. Please share your proposed shoot dates, location, and creative brief.',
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
    src: '/images/hero-theyyam-fire-1.jpg',
    alt: 'Full-width cinematic Theyyam ritual performer illuminated by burning coconut-frond torches and glowing embers at night',
    caption: 'Sacred firelit invocation in the temple courtyard — Tulu Nadu & North Malabar',
    tag: 'Sacred Agni Ritual',
  },
  {
    id: 'slide-2',
    src: '/images/hero-theyyam-fire-2.jpg',
    alt: 'Cinematic night Theyyam fire dance with rising sparks, vermilion silk attire, and traditional crown',
    caption: 'Rising embers and crimson vestments in the living tradition of Deyyom',
    tag: 'Living Heritage',
  },
  {
    id: 'slide-3',
    src: '/images/theyyam-tulunadu-shrine.jpg',
    alt: 'Theyyam performer standing before a sacred Tulu Nadu Sano shrine illuminated by brass oil lamps and burning torches',
    caption: 'Sacred Sano sanctum illuminated by Nilavilakku lamps and Choot torches',
    tag: 'Tulu Nadu Sano',
  },
];

export interface TheyyamTypeItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  videoId: string;
  thumbnailSrc: string;
  regionNote: string;
}

/**
 * Exact 5 Types of Theyyam in the user-specified order:
 * 1. Koragaje  2. Panjuruli  3. Kallurti  4. Komaraya  5. Pethalan
 */
export const THEYYAM_TYPES: TheyyamTypeItem[] = [
  {
    id: 'koragaje',
    number: '01',
    title: 'Koragaje',
    subtitle: 'Beloved Daiva of Tulu Nadu',
    description:
      'Deeply venerated across Tulu Nadu and coastal Karnataka, Koragaje is worshipped with profound devotion as a compassionate protector to whom devotees bring their sorrows and prayers.',
    videoId: 'rVHzsy7X3Cc',
    thumbnailSrc: 'https://i.ytimg.com/vi/rVHzsy7X3Cc/hqdefault.jpg',
    regionNote: 'Tulu Nadu Tradition',
  },
  {
    id: 'panjuruli',
    number: '02',
    title: 'Panjuruli',
    subtitle: 'Guardian Spirit of the Land',
    description:
      'Panjuruli (Varnara Panjurli) is one of the most widely revered Daivas across Tulu Nadu and Kasaragod, invoked for protection of the household, harvests, and ancestral lineage.',
    videoId: 'ucXYuX0rEyA',
    thumbnailSrc: 'https://i.ytimg.com/vi/ucXYuX0rEyA/hqdefault.jpg',
    regionNote: 'Kasaragod & Tulu Nadu',
  },
  {
    id: 'kallurti',
    number: '03',
    title: 'Kallurti',
    subtitle: 'Sathyadevatha of Truth & Justice',
    description:
      'Revered as Sathyadevatha Kallurti, this powerful ritual form embodies Satyam (Truth) and justice in Tulu Nadu and North Malabar, performed alongside Panjuruli in sacred sanos.',
    videoId: 'ucXYuX0rEyA',
    thumbnailSrc: 'https://i.ytimg.com/vi/ucXYuX0rEyA/hq2.jpg',
    regionNote: 'Anangoor, Kasaragod & Tulu Nadu',
  },
  {
    id: 'komaraya',
    number: '04',
    title: 'Komaraya',
    subtitle: 'Komaraya Chamundi Tradition',
    description:
      'A commanding Chamundi tradition celebrated in Kaliyattam and Tulu Nadu shrines, distinguished by fierce ritual presence, vibrant crimson vestments, and majestic ceremonial movement.',
    videoId: '9wTzaR-yh9o',
    thumbnailSrc: 'https://i.ytimg.com/vi/9wTzaR-yh9o/hqdefault.jpg',
    regionNote: 'Kaliyattam Tradition',
  },
  {
    id: 'pethalan',
    number: '05',
    title: 'Pethalan',
    subtitle: 'Traditional Tulu Nadan Theyyam',
    description:
      'An ancient ritual form rooted in the sacred performance traditions of Tulu Nadu, preserving distinctive drum rhythms, traditional face painting, and ceremonial choreography.',
    videoId: 'GS0c28ofzxU',
    thumbnailSrc: 'https://i.ytimg.com/vi/GS0c28ofzxU/hqdefault.jpg',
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
    src: '/images/theyyam-kola-1.jpeg',
    title: 'Sacred Invocation with Prabhavali',
    category: 'Performance',
    caption:
      'Rama Raghava in full ceremonial vestment featuring the circular Prabhavali back-halo, marigold and jasmine garlands, tender coconut palm-leaf skirt, and raised ritual sword at night.',
    location: 'Shrine Courtyard, Tulu Nadu / North Malabar',
  },
  {
    id: 'photo-2',
    src: '/images/theyyam-kola-2.jpeg',
    title: 'Mukhathezhuthu & Ritual Posture',
    category: 'Costume & Makeup',
    caption:
      'Rama Raghava wearing traditional yellow mineral face painting, crimson tunic, silver anklets, and fresh floral garlands captured before the lit shrine.',
    location: 'Night Ritual Performance',
  },
  {
    id: 'photo-3',
    src: '/images/artist-portrait.jpeg',
    title: 'Rama Raghava — Before the Transformation',
    category: 'Artist Portrait',
    caption:
      'Authentic portrait of Rama Raghava wearing sacred vibhuti markings on the forehead, chest, and arms prior to donning the ritual costume.',
    location: 'Natural Daylight Portrait',
  },
  {
    id: 'photo-4',
    src: '/images/theyyam-gallery-fire-pit.jpg',
    title: 'Meleri — Sacred Fire Pit Ritual',
    category: 'Fire & Shrine',
    caption:
      'Glowing orange embers and rising sparks surround the silver anklets and vermilion silk vestments during a nocturnal Agni sequence.',
    location: 'Tulu Nadu & North Malabar',
  },
  {
    id: 'photo-5',
    src: '/images/theyyam-gallery-makeup.jpg',
    title: 'Mukhathezhuthu by Oil Lamp',
    category: 'Costume & Makeup',
    caption:
      'Natural vermilion, turmeric yellow, and rice-paste brushwork painted carefully under the warm flame of a brass Nilavilakku.',
    location: 'Greenroom Preparation',
  },
  {
    id: 'photo-6',
    src: '/images/theyyam-gallery-crown.jpg',
    title: 'Handcrafted Mudi & Palm Fronds',
    category: 'Costume & Makeup',
    caption:
      'Monumental traditional headgear woven fresh from tender coconut palm fronds, crimson cloth, jasmine buds, and brass ornaments.',
    location: 'Artisan Craft Detail',
  },
  {
    id: 'photo-7',
    src: '/images/theyyam-gallery-chenda.jpg',
    title: 'Chenda Percussion & Choot Torchlight',
    category: 'Fire & Shrine',
    caption:
      'Traditional Chenda drummers build the rhythmic crescendo beside blazing coconut-frond torches in the night courtyard.',
    location: 'Kavu & Sano Courtyard',
  },
  {
    id: 'photo-8',
    src: '/images/theyyam-tulunadu-shrine.jpg',
    title: 'Sano — Sacred Shrine of Tulu Nadu',
    category: 'Fire & Shrine',
    caption:
      'Rows of brass oil lamps and burning torches illuminate the sacred sanctum during the nocturnal Deyyom invocation.',
    location: 'Tulu Nadu Sano',
  },
  {
    id: 'photo-9',
    src: '/images/theyyam-film-enquiries.jpg',
    title: 'Firelit Cinema Frame',
    category: 'Performance',
    caption:
      'Cinematic portrait framed amidst rising smoke and glowing embers, illustrating the dramatic visual power of Theyyam for film.',
    location: 'Documentary Cinema Frame',
  },
];

export const ABOUT_THEYYAM_ARTICLE = {
  eyebrow: 'Cultural Monograph · Tulu Nadu Heritage',
  title: 'Theyyam of Tulu Nadu',
  featuredImage: '/images/theyyam-tulunadu-shrine.jpg',
  featuredImageAlt: 'Sacred Tulu Nadu Sano shrine illuminated by brass oil lamps and burning torches at night',
  sourceUrl:
    'https://polika.co.in/en/article/kerala/culture/theyyam/theyyam-articles/theyyam-of-tulu-nadu/',
  sourceLabel: 'Polika — Theyyam of Tulu Nadu',
  lead:
    'Tulunad is a region of land situated on the western side of the Western Ghats, on the south side of the Kalyanapuram river flowing through the northern part of Udupi district in present-day Karnataka state and on the north side of Chandragiri river in Kasaragod district in present-day Kerala state. Tulu language is the mother tongue of the people of this region. Geographically, culturally and linguistically, North Kerala has an unbreakable soul connection with Tulu land.',
  sections: [
    {
      id: 'centres',
      shortTitle: 'Deyyom & Sacred Centres',
      heading: 'Deyyom & Sacred Centres',
      body: 'Theyyam is a ritual art of great importance in Tulunad as in North Malabar. Theyyam is called Deyyom in Tulu land. The kavus where Theyyam is held are called Sano (Place) in Tulu. In some places Theyyam performance areas are also called Mada. Kotigas and Garadis (Kalaris) attached to Tharavats are also Theyyatta centres.',
    },
    {
      id: 'satyam',
      shortTitle: 'Satyam & Satyopasana',
      heading: 'Satyam & Satyopasana',
      body: 'In Tulunadu, Theyyam is also known as Satyam (Truth). Theyya worship in Tulunadu is Satyopasana. Kumbala Nadi is addressed as Satya Seema. Tuluvars share their sorrows with great devotion in front of the Theyyas, and Theyyam suggests solutions for the devotees’ sorrows. Just like in North Malabar, Theyyam is practiced in Tulu land by the people belonging to communities that were considered marginalized in the past.',
    },
    {
      id: 'forms',
      shortTitle: 'Ceremonial Forms',
      heading: 'Forms & Ceremonial Traditions',
      body: 'Theyyam in Tulu Nadu is performed in many ways, carrying names such as Nemam, Kolam, Pantal Bali, Bandiyatra, Maima, Othekola, Ganda, and Mechijalatta. Many Theyyams that originated in Tulu Nadu are also performed in North Kerala—the stories of Tuluveeran and Vishnumurthy are closely connected to Tulu land.',
    },
    {
      id: 'parallels',
      shortTitle: 'North Malabar Parallels',
      heading: 'Parallels with North Malabar',
      body: 'Nemam is the Theyyattam held at village or community shrines on fixed dates of the year. Pantal Bali is a ritual offering conducted in the middle of the field. Ganda corresponds to Maleri in North Malabar, while Othekolam of Tulu Nadu parallels Ottakkolam of Malabar. Jalatta is a Porattu-like form of worship, Ullalathi Theyyattam is known as Mechi, Bandiyatra is the ceremony of drawing the ritual through the fields in the name of Bandi (vehicle), and Maima refers to the kolam ritual of Jatadhari. Thus, the Tulu Theyyams and ceremonies share a deep, unbroken connection with North Malabar.',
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
    'Although there are slight differences in name and form, these Theyyams across North Kerala and the Tulu region are rooted in the same sacred concept.',
};
