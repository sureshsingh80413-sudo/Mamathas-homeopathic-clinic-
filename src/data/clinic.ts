export const CLINIC = {
  name: "Mamatha's Homeopathy Clinic",
  doctor: 'Dr. Mamatha',
  qualification: 'BHMS, MD (Homeo)',
  experience: '13 Years of Clinical Experience',
  phone: '9030953055',
  whatsappNumber: '919030953055',
  email: 'Mamathashomeopathy@gmail.com',
  address:
    "Mamatha's Homeopathy, Opp. ZPHS, Rampally Village, Keesara Mandal, Pin Code - 501301",
  addressShort: 'Opp. ZPHS, Rampally Village, Keesara Mandal, 501301',
};

export const PHONE_TEL = `tel:+91${CLINIC.phone}`;

export function whatsappUrl(message: string): string {
  return `https://wa.me/${CLINIC.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const WHATSAPP_CHAT_URL = whatsappUrl(
  "Hello Dr. Mamatha, I would like to consult about a health problem. Please guide me."
);

export interface Treatment {
  id: string;
  title: string;
  description: string;
  conditions: string[];
  photo: string;
  alt: string;
}

export const TREATMENTS: Treatment[] = [
  {
    id: 'skin',
    title: 'Skin Problems',
    description:
      'Gentle, lasting relief from stubborn skin conditions by treating the cause from within — not just suppressing the visible symptoms.',
    conditions: ['Acne', 'Eczema', 'Psoriasis'],
    photo:
      'https://images.pexels.com/photos/5938614/pexels-photo-5938614.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Clear healthy skin after natural homeopathy treatment',
  },
  {
    id: 'hair',
    title: 'Hair Fall & Dandruff',
    description:
      'Hair fall, thinning and dandruff often signal an internal imbalance. Homeopathy works on nutrition, hormones and stress together.',
    conditions: ['Hair Fall', 'Dandruff', 'Thinning Hair'],
    photo:
      'https://images.pexels.com/photos/7020353/pexels-photo-7020353.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Healthy strong hair restored through homeopathic care',
  },
  {
    id: 'thyroid',
    title: 'Thyroid, PCOD / PCOS',
    description:
      'Hormonal problems need patient, root-cause care. We support thyroid function, cycle regularity and metabolic health naturally.',
    conditions: ['Thyroid', 'PCOD / PCOS', 'Hormonal Imbalance'],
    photo:
      'https://images.pexels.com/photos/7446761/pexels-photo-7446761.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Hormonal health consultation with a caring doctor',
  },
  {
    id: 'allergy',
    title: 'Allergy, Asthma, Sinus',
    description:
      'Breathe freely again. Homeopathy strengthens your natural resistance to allergens instead of masking reactions with medicines.',
    conditions: ['Allergy', 'Asthma', 'Sinusitis'],
    photo:
      'https://images.pexels.com/photos/7596886/pexels-photo-7596886.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Allergy and asthma relief through gentle homeopathy',
  },
  {
    id: 'pain',
    title: 'Joint Pain, Back Pain, Migraine',
    description:
      'Chronic pain deserves better than endless painkillers. Address inflammation and lifestyle causes for freedom that lasts.',
    conditions: ['Joint Pain', 'Back Pain', 'Migraine'],
    photo:
      'https://images.pexels.com/photos/37719530/pexels-photo-37719530.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Relief from joint pain, back pain and migraine naturally',
  },
  {
    id: 'child',
    title: 'Child Health, Digestion, Diabetes Support',
    description:
      'Safe for the whole family — immunity and digestion for children, and gentle supportive care alongside diabetes management.',
    conditions: ['Child Health', 'Digestion', 'Diabetes Support'],
    photo:
      'https://images.pexels.com/photos/4617263/pexels-photo-4617263.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Safe family healthcare for children and digestion problems',
  },
];

export const REVIEWS = [
  {
    name: 'Lakshmi P.',
    treatment: 'Skin Treatment',
    rating: 5,
    text:
      "I had severe acne for 6 years. Within 4 months of Dr. Mamatha's treatment my skin cleared completely, and it has stayed clear. She listens patiently and explains everything.",
  },
  {
    name: 'Suresh K.',
    treatment: 'Allergy & Asthma',
    rating: 5,
    text:
      'My asthma inhaler use has come down drastically since starting treatment here. Very caring doctor — she follows up on her patients personally.',
  },
  {
    name: 'Anitha R.',
    treatment: 'PCOD Treatment',
    rating: 5,
    text:
      'After trying many places for my PCOD, Dr. Mamatha was the first to explain my problem properly. My cycles are regular now after 6 months of medicine. Truly grateful.',
  },
  {
    name: 'Ravi M.',
    treatment: 'Back Pain',
    rating: 5,
    text:
      'Chronic back pain for 3 years. I was skeptical about homeopathy, but the results speak for themselves. No more painkillers every night.',
  },
  {
    name: 'Deepa S.',
    treatment: "Child's Health",
    rating: 5,
    text:
      "My 7-year-old's tonsillitis used to repeat every month. One year of treatment and he hasn't had a single bad episode. Medicine is easy for kids to take too.",
  },
  {
    name: 'Mohammed I.',
    treatment: 'Hair Fall',
    rating: 5,
    text:
      'Hair fall stopped within 8 weeks, and new growth followed. The clinic is clean, professional, and booking on WhatsApp is very convenient.',
  },
];

export const FAQS = [
  {
    q: 'Is homeopathy slow to work?',
    a: "Not necessarily. Acute problems like cold, cough or a mild injury often respond within hours to days. Long-standing chronic conditions (thyroid, PCOD, psoriasis) took years to develop, so they need months of patient treatment — but improvement is usually noticeable early, and results last far longer than temporary suppression.",
  },
  {
    q: 'Does homeopathy have side effects?',
    a: 'Homeopathic medicines are made from natural substances in highly diluted, gentle doses. They are safe for babies, children, pregnant women and the elderly when prescribed by a qualified doctor. This is one of the biggest advantages of homeopathy — healing without harmful side effects.',
  },
  {
    q: 'Can homeopathy be taken along with my current medicines?',
    a: 'In most cases, yes. Never stop any prescribed medicine on your own — Dr. Mamatha will guide you on how to safely combine or gradually taper medicines like thyroid medication or inhalers as your condition improves.',
  },
  {
    q: 'Do you offer online consultation?',
    a: 'Yes. Online video consultation is available, and medicine couriers are dispatched all over India. You can also send your reports on WhatsApp before the consultation.',
  },
  {
    q: 'How do I book an appointment?',
    a: "Fill the appointment form on this page — it opens WhatsApp with your details pre-filled. Or simply call us directly at 9030953055. We'll confirm your slot right away.",
  },
];

export const BLOG_POSTS = [
  {
    title: 'Homeopathy for Hair Fall: Why Treating the Root Cause Works',
    excerpt:
      'Hair fall is rarely just a hair problem. From iron deficiency to thyroid imbalance to post-illness shedding, the real cause decides the real cure. Here is how homeopathy approaches it differently from hair oils and supplements.',
    slug: 'homeopathy-for-hair-fall',
    readTime: '5 min read',
  },
  {
    title: 'PCOD में Homeopathy: A Gentle Path to Hormonal Balance',
    excerpt:
      'PCOD affects 1 in 5 Indian women, yet most are only offered temporary fixes. Learn how homeopathy works on insulin resistance, cycle regularity and stress — safely, without hormonal side effects.',
    slug: 'pcod-me-homeopathy',
    readTime: '6 min read',
  },
];

export const WHY_HOMEOPATHY = [
  {
    title: 'No Side Effects',
    description:
      'Gentle, natural medicines that heal without harming your body — safe even for long-term use.',
  },
  {
    title: 'Treats Root Cause, Not Just Symptoms',
    description:
      'We look beyond the visible problem to find and correct the underlying imbalance causing it.',
  },
  {
    title: 'Safe for Kids, Pregnant Women & Old Age',
    description:
      'Homeopathy is one of the safest systems of medicine for every stage of life, from infants to seniors.',
  },
  {
    title: 'Long Lasting Results',
    description:
      'Because the root cause is treated, relief doesn’t vanish the day you stop the medicine.',
  },
];
