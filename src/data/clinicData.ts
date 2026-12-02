export type TreatmentGroup =
  | 'General'
  | 'Restorative'
  | 'Cosmetic'
  | 'Orthodontic'
  | 'Children';

export interface Treatment {
  slug: string;
  name: string;
  group: TreatmentGroup;
  fee: string;
  overview: string;
  mayHelpIf: string;
  steps: string;
  aftercare: string;
}

export interface AreaOfCare {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
  treatments: string[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  featuredOnHome: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  caption: string;
  image: string;
  alt: string;
  width: number;
  height: number;
  objectPosition?: string;
}

export const CLINIC = {
  name: 'Auren Dental Studio',
  tagline: 'Where every smile is understood.',
  location: 'Jaipur, Rajasthan',
  phoneDisplay: '+91 92509 17041',
  phoneHref: 'tel:+919250917041',
  whatsappNumber: '919250917041',
  whatsappBase: 'https://wa.me/919250917041',
  whatsappDefaultMessage:
    'Hello, I would like to ask about an appointment at Auren Dental Studio.',
  hoursShort: 'Mon–Sat, 10:00 AM – 8:00 PM',
  hoursSundayShort: 'Sunday by appointment',
  hoursFull: 'Monday to Saturday, 10:00 AM to 8:00 PM. Sunday by appointment.',
  conceptNote: 'Concept design. Auren is not an operating clinic. Imagery is AI-generated.',
} as const;

export function buildWhatsAppUrl(message: string = CLINIC.whatsappDefaultMessage): string {
  return `${CLINIC.whatsappBase}?text=${encodeURIComponent(message)}`;
}

export const IMAGES = {
  hero: {
    src: '/src/assets/images/hero_attached_clinic.jpg',
    alt: 'Dentist in white clinical coat smiling and speaking with a smiling patient seated in a sunlit dental suite',
    width: 800,
    height: 447,
  },
  heroMobile: {
    src: '/src/assets/images/hero_mobile_clinic.jpg',
    alt: 'Dentist in white clinical coat smiling and speaking with a smiling patient seated in a sunlit dental suite',
    width: 540,
    height: 447,
  },
  reception: {
    src: '/src/assets/images/clinic_reception_1796100885261.jpg',
    alt: 'Quiet reception area with curved honed-stone desk, warm concealed lighting, indoor olive plant, and two linen chairs',
    width: 1408,
    height: 792,
  },
  treatmentRoom: {
    src: '/src/assets/images/clinic_treatment_room_1796100885782.jpg',
    alt: 'Private dental treatment suite with one neutral dental chair, overhead lamp, closed oak cabinets, and frosted daylight window',
    width: 1408,
    height: 792,
  },
  dentist1: {
    src: '/src/assets/images/dentist_1_portrait_1796100887777.jpg',
    alt: 'Clinician for Children and Preventive Dentistry in deep pine green scrubs',
    width: 896,
    height: 1152,
  },
  dentist2: {
    src: '/src/assets/images/dentist_2_portrait_1796100887482.jpg',
    alt: 'Clinician for Orthodontics wearing an ivory clinical coat',
    width: 896,
    height: 1152,
  },
  dentist3: {
    src: '/src/assets/images/dentist_3_portrait_1796100887774.jpg',
    alt: 'Clinician for General and Restorative Dentistry wearing glasses and deep pine green scrubs',
    width: 896,
    height: 1152,
  },
} as const;

export const TREATMENT_GROUPS: readonly ('All' | TreatmentGroup)[] = [
  'All',
  'General',
  'Restorative',
  'Cosmetic',
  'Orthodontic',
  'Children',
];

export const TREATMENTS: Treatment[] = [
  {
    slug: 'check-up-and-consultation',
    name: 'Check-up and Consultation',
    group: 'General',
    fee: '₹300',
    overview: 'Examination and advice',
    mayHelpIf: 'You want a routine check or have a concern',
    steps: 'Discuss, examine, plan',
    aftercare: 'Follow the advice and review dates',
  },
  {
    slug: 'cleaning-and-polishing',
    name: 'Cleaning and Polishing',
    group: 'General',
    fee: '₹1,000',
    overview: 'Removes plaque, tartar and surface stains',
    mayHelpIf: 'Gums bleed or deposits have built up',
    steps: 'Examine, scale, polish',
    aftercare: 'Brush twice daily, clean between teeth',
  },
  {
    slug: 'tooth-coloured-filling',
    name: 'Tooth-coloured Filling',
    group: 'Restorative',
    fee: 'from ₹800',
    overview: 'Repairs a damaged area of a tooth',
    mayHelpIf: 'You have a cavity or small chip',
    steps: 'Prepare, fill, shape',
    aftercare: 'Wait if numb before chewing; report high bite',
  },
  {
    slug: 'root-canal-treatment',
    name: 'Root Canal Treatment',
    group: 'Restorative',
    fee: 'from ₹3,500',
    overview: 'Treats infected tissue inside a tooth',
    mayHelpIf: 'Deep decay, lasting pain or infection',
    steps: 'Assess, clean canals, seal',
    aftercare: 'Avoid hard chewing until restored',
  },
  {
    slug: 'crown',
    name: 'Crown',
    group: 'Restorative',
    fee: 'from ₹4,000',
    overview: 'Covers and protects a weak tooth',
    mayHelpIf: 'A tooth is broken or heavily filled',
    steps: 'Prepare, record shape, fit',
    aftercare: 'Clean carefully around edges',
  },
  {
    slug: 'three-unit-bridge',
    name: 'Three-unit Bridge',
    group: 'Restorative',
    fee: 'from ₹12,000',
    overview: 'Replaces one missing tooth using neighbours',
    mayHelpIf: 'There is a gap with suitable support teeth',
    steps: 'Prepare, record shape, fit',
    aftercare: 'Clean under the bridge daily',
  },
  {
    slug: 'dental-implant',
    name: 'Dental Implant (crown extra)',
    group: 'Restorative',
    fee: 'from ₹25,000',
    overview: 'Implant placed in bone to support a tooth',
    mayHelpIf: 'A tooth is missing and health and bone allow',
    steps: 'Assess, place, heal, restore',
    aftercare: 'Follow surgical advice and reviews',
  },
  {
    slug: 'tooth-extraction',
    name: 'Tooth Extraction',
    group: 'General',
    fee: 'from ₹700',
    overview: 'Removes a tooth that cannot be kept',
    mayHelpIf: 'Severe damage, infection or crowding',
    steps: 'Assess, numb, remove',
    aftercare:
      'Bite on gauze as instructed; do not rinse for 24 hours; avoid smoking and straws while healing; contact the clinic if bleeding or pain continues',
  },
  {
    slug: 'teeth-whitening',
    name: 'Teeth Whitening',
    group: 'Cosmetic',
    fee: 'from ₹5,000',
    overview: 'Lightens natural tooth shade',
    mayHelpIf: 'Teeth are stained and gums are healthy',
    steps: 'Assess, protect gums, whiten',
    aftercare: 'Limit staining food and drink',
  },
  {
    slug: 'veneer',
    name: 'Veneer (per tooth)',
    group: 'Cosmetic',
    fee: 'from ₹6,000',
    overview: 'Thin cover for the front of a tooth',
    mayHelpIf: 'Chips, shape or colour concerns',
    steps: 'Plan, prepare, fit',
    aftercare: 'Avoid biting hard objects',
  },
  {
    slug: 'braces',
    name: 'Braces',
    group: 'Orthodontic',
    fee: 'from ₹25,000',
    overview: 'Gradually moves teeth',
    mayHelpIf: 'Teeth are crowded or the bite is uneven',
    steps: 'Assess, fit, adjust, retain',
    aftercare: 'Clean around brackets; wear retainer',
  },
  {
    slug: 'clear-aligners',
    name: 'Clear Aligners',
    group: 'Orthodontic',
    fee: 'from ₹35,000',
    overview: 'Removable trays that move teeth',
    mayHelpIf: 'Your case is suitable and you can wear them as advised',
    steps: 'Assess, plan, wear, retain',
    aftercare: 'Remove to eat or drink anything except water; clean teeth and trays',
  },
  {
    slug: 'children-dental-visit',
    name: "Children's Dental Visit",
    group: 'Children',
    fee: 'from ₹500',
    overview: 'Gentle check and prevention advice',
    mayHelpIf: 'Your child needs a routine visit or has a concern',
    steps: 'Welcome, examine, advise',
    aftercare: 'Supervise brushing',
  },
];

export const HOME_FEATURED_CARDS = [
  {
    title: 'Check-up and Consultation',
    fee: '₹300',
    summary: 'Examination and advice',
    href: '#/treatments/check-up-and-consultation',
  },
  {
    title: 'Cleaning and Polishing',
    fee: '₹1,000',
    summary: 'Removes plaque, tartar and surface stains',
    href: '#/treatments/cleaning-and-polishing',
  },
  {
    title: 'Root Canal Treatment',
    fee: 'from ₹3,500',
    summary: 'Treats infected tissue inside a tooth',
    href: '#/treatments/root-canal-treatment',
  },
  {
    title: 'Dental Implant',
    fee: 'from ₹25,000 (crown extra)',
    summary: 'Implant placed in bone to support a tooth',
    href: '#/treatments/dental-implant',
  },
  {
    title: 'Braces and Clear Aligners',
    fee: 'from ₹25,000 / ₹35,000',
    summary: 'Gradual alignment options discussed around your case',
    href: '#/treatments?filter=Orthodontic',
  },
  {
    title: "Children's Dental Visit",
    fee: 'from ₹500',
    summary: 'Gentle check and prevention advice',
    href: '#/treatments/children-dental-visit',
  },
];

export const HOME_INDICATIVE_FEES = [
  { label: 'Check-up and Consultation', fee: '₹300', href: '#/treatments/check-up-and-consultation' },
  { label: 'Cleaning and Polishing', fee: '₹1,000', href: '#/treatments/cleaning-and-polishing' },
  { label: 'Root Canal Treatment', fee: 'from ₹3,500', href: '#/treatments/root-canal-treatment' },
  { label: 'Dental Implant', fee: 'from ₹25,000 (crown extra)', href: '#/treatments/dental-implant' },
  { label: 'Braces', fee: 'from ₹25,000', href: '#/treatments/braces' },
  { label: 'Clear Aligners', fee: 'from ₹35,000', href: '#/treatments/clear-aligners' },
  { label: "Children's Dental Visit", fee: 'from ₹500', href: '#/treatments/children-dental-visit' },
];

export const AREAS_OF_CARE: AreaOfCare[] = [
  {
    id: 'general-restorative',
    title: 'General and Restorative Dentistry',
    subtitle: 'Routine checks, gum health and tooth restoration',
    description:
      'Focused on careful diagnosis, preserving natural tooth structure and explaining every option before work begins.',
    image: IMAGES.dentist3.src,
    imageAlt: IMAGES.dentist3.alt,
    treatments: [
      'Check-up and Consultation',
      'Cleaning and Polishing',
      'Tooth-coloured Filling',
      'Root Canal Treatment',
      'Crown',
      'Three-unit Bridge',
      'Dental Implant (crown extra)',
      'Tooth Extraction',
      'Teeth Whitening',
      'Veneer (per tooth)',
    ],
  },
  {
    id: 'orthodontics',
    title: 'Orthodontics',
    subtitle: 'Braces, clear aligners and bite balance',
    description:
      'Structured planning for crowding, spacing and uneven bites, with clear expectations around timelines and daily care.',
    image: IMAGES.dentist2.src,
    imageAlt: IMAGES.dentist2.alt,
    treatments: ['Braces', 'Clear Aligners'],
  },
  {
    id: 'children-preventive',
    title: 'Children and Preventive Dentistry',
    subtitle: 'Early visits, gentle guidance and long-term habits',
    description:
      'Unhurried appointments designed to help children feel comfortable and support parents with practical daily routines.',
    image: IMAGES.dentist1.src,
    imageAlt: IMAGES.dentist1.alt,
    treatments: ["Children's Dental Visit", 'Check-up and Consultation', 'Cleaning and Polishing'],
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'book',
    question: 'How do I book?',
    answer: 'Use the booking page, WhatsApp or phone.',
    featuredOnHome: true,
  },
  {
    id: 'confirmed',
    question: 'Is my time confirmed immediately?',
    answer: 'No. It is confirmed after the clinic replies.',
    featuredOnHome: true,
  },
  {
    id: 'cost',
    question: 'What will treatment cost?',
    answer: 'Indicative fees are listed. The final fee is discussed after examination.',
    featuredOnHome: true,
  },
  {
    id: 'hurt',
    question: 'Will treatment hurt?',
    answer: 'Comfort options depend on the treatment. Tell the dentist about any worry.',
    featuredOnHome: false,
  },
  {
    id: 'child-first',
    question: 'When should a child first visit?',
    answer: 'By the first birthday or within six months of the first tooth.',
    featuredOnHome: false,
  },
  {
    id: 'checkup-frequency',
    question: 'How often should I have a check-up?',
    answer: 'Your dentist will suggest an interval based on your oral health.',
    featuredOnHome: false,
  },
  {
    id: 'nervous',
    question: 'What if I am nervous?',
    answer: 'Tell us before you begin; we can explain each step and pause when needed.',
    featuredOnHome: true,
  },
  {
    id: 'emergency',
    question: 'What should I do in an emergency?',
    answer:
      'Call the clinic. For breathing or swallowing difficulty, spreading swelling, heavy bleeding that will not stop, or serious facial injury, go to a hospital emergency department immediately.',
    featuredOnHome: false,
  },
  {
    id: 'knocked-out',
    question: 'What if a tooth is knocked out?',
    answer:
      'See a dentist immediately. Hold an adult tooth by the crown, not the root; rinse gently in milk or saline if dirty, and carry it in milk or saliva. Do not push a baby tooth back in.',
    featuredOnHome: false,
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'reception',
    title: 'Reception and Seating',
    category: 'Clinic space',
    caption: 'Quiet arrival area with honed-stone desk, natural light and linen seating.',
    image: IMAGES.reception.src,
    alt: IMAGES.reception.alt,
    width: IMAGES.reception.width,
    height: IMAGES.reception.height,
  },
  {
    id: 'treatment-suite',
    title: 'Treatment Suite',
    category: 'Clinic space',
    caption: 'Single-chair room with frosted daylight glazing and enclosed oak storage.',
    image: IMAGES.treatmentRoom.src,
    alt: IMAGES.treatmentRoom.alt,
    width: IMAGES.treatmentRoom.width,
    height: IMAGES.treatmentRoom.height,
  },
  {
    id: 'chairside-talk',
    title: 'Consultation Before Care',
    category: 'Care moment',
    caption: 'Discussing findings and options calmly before any treatment starts.',
    image: '/src/assets/images/hero_clinic_care_1796100884034.jpg',
    alt: 'Dentist in deep pine green scrubs speaking calmly with an adult patient seated upright in a sunlit Jaipur dental studio',
    width: 1408,
    height: 792,
    objectPosition: '75% 25%',
  },
  {
    id: 'preventive-team',
    title: 'Children and Preventive Care',
    category: 'Care moment',
    caption: 'Gentle communication paced around comfort for younger visitors.',
    image: IMAGES.dentist1.src,
    alt: IMAGES.dentist1.alt,
    width: IMAGES.dentist1.width,
    height: IMAGES.dentist1.height,
    objectPosition: '50% 20%',
  },
  {
    id: 'ortho-team',
    title: 'Orthodontic Planning',
    category: 'Care moment',
    caption: 'Dedicated assessment for braces and removable clear aligners.',
    image: IMAGES.dentist2.src,
    alt: IMAGES.dentist2.alt,
    width: IMAGES.dentist2.width,
    height: IMAGES.dentist2.height,
    objectPosition: '50% 20%',
  },
  {
    id: 'restorative-team',
    title: 'General and Restorative Care',
    category: 'Care moment',
    caption: 'Structured examination and clear written plans tailored to your teeth.',
    image: IMAGES.dentist3.src,
    alt: IMAGES.dentist3.alt,
    width: IMAGES.dentist3.width,
    height: IMAGES.dentist3.height,
    objectPosition: '50% 20%',
  },
];

export const HYGIENE_ROUTINE = [
  'Clean surfaces between patients',
  'Sterilise reusable instruments',
  'Use new single-use items',
  'Wear protective equipment',
];

export const CLINIC_VALUES = [
  {
    title: 'Clarity',
    detail: 'Plain explanations of what we see, why it matters and the choices available.',
  },
  {
    title: 'Comfort',
    detail: 'Unhurried appointments where you can ask questions or pause at any point.',
  },
  {
    title: 'Hygiene',
    detail: 'Disciplined room preparation, sterilisation and single-use protocols for every visit.',
  },
  {
    title: 'Respect',
    detail: 'Transparent fees discussed before treatment and care paced to your needs.',
  },
];
