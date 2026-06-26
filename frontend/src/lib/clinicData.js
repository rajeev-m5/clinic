import {
  Activity,
  Stethoscope,
  Thermometer,
  Droplet,
  Bone,
  HeartPulse,
  ShieldCheck,
  Hand,
  Ban,
  ClipboardCheck,
} from "lucide-react";

export const CLINIC = {
  doctor: "Dr. Abhinay Chepuri",
  qualifications: "MBBS, DNB – General Medicine",
  tagline: "Trusted Care, Healthier Lives",
  specializations: [
    "Consultant Physician",
    "Diabetologist",
    "Internal Medicine Specialist",
  ],
  experienceYears: 12,
  clinicName: "Mana Clinics",
  address: "Mana Clinics, LB Nagar, Hyderabad, Telangana – 500074",
  secondaryClinic: "Seasons Hospital, Nallakunta, Hyderabad",
  registration: "Telangana State Medical Council – APMC/FMR/87649",
  phoneDisplay: "+91 97005 72944",
  phoneRaw: "919700572944",
  email: "contact@manaclinics.in",
  timings: "Mon–Sat: 9:00 AM – 1:00 PM & 5:00 PM – 9:00 PM",
  fee: "₹400",
  coords: { lat: 17.3598714, lng: 78.5612518 },
};

export const WHATSAPP_NUMBER = CLINIC.phoneRaw;

export const SERVICES = [
  {
    icon: Droplet,
    title: "Diabetes Management & Diabetology",
    short: "Comprehensive diabetes care",
    desc: "Personalized plans for Type 1 & Type 2 diabetes, sugar monitoring, diet guidance and long-term complication prevention.",
  },
  {
    icon: Stethoscope,
    title: "General Medicine & Internal Medicine",
    short: "Adult primary care",
    desc: "Diagnosis and treatment of acute & chronic illnesses with an evidence-based, patient-first approach.",
  },
  {
    icon: Thermometer,
    title: "Viral Fever Treatment",
    short: "Fast relief & recovery",
    desc: "Accurate diagnosis of viral fevers including dengue, typhoid screening and seasonal flu with safe medication.",
  },
  {
    icon: Activity,
    title: "Jaundice Treatment",
    short: "Liver health restored",
    desc: "Investigation of causes of jaundice and structured treatment plans to support liver recovery.",
  },
  {
    icon: Bone,
    title: "Gout Treatment",
    short: "Joint pain & uric acid",
    desc: "Long-term control of high uric acid and gout flare-ups through medication and lifestyle correction.",
  },
  {
    icon: HeartPulse,
    title: "IBS Treatment",
    short: "Digestive comfort",
    desc: "Care for Irritable Bowel Syndrome combining diet, gut-health strategies and targeted medication.",
  },
  {
    icon: ShieldCheck,
    title: "Piles Treatment",
    short: "Non-surgical first approach",
    desc: "Medical management of piles with lifestyle counselling and timely referrals when surgery is needed.",
  },
  {
    icon: Hand,
    title: "Hand Pain Treatment",
    short: "Pain & numbness relief",
    desc: "Evaluation of hand pain, tingling and numbness — addressing underlying causes such as nerve or joint issues.",
  },
  {
    icon: Ban,
    title: "Insulin-Free Treatment",
    short: "Reduce insulin dependence",
    desc: "Carefully supervised diabetes protocols aimed at minimising or eliminating the need for insulin where possible.",
  },
  {
    icon: ClipboardCheck,
    title: "Preventive Health Checkups",
    short: "Stay ahead of illness",
    desc: "Tailored health screening packages to detect risks early and keep you in your best health.",
  },
];

export const TESTIMONIALS = [
  {
    name: "Ramesh K.",
    role: "Patient, LB Nagar",
    quote:
      "Dr. Abhinay explained my diabetes plan in detail. In 4 months my sugar levels were back in range — without heavy medication.",
    rating: 5,
  },
  {
    name: "Sunitha R.",
    role: "Patient, Nallakunta",
    quote:
      "Calm, patient and never rushed. He listens fully and gives a clear plan. Mana Clinics is now our family doctor.",
    rating: 5,
  },
  {
    name: "Arvind M.",
    role: "Patient, Hyderabad",
    quote:
      "Fees are very reasonable and the diagnosis is sharp. Got my long-standing gout issue under control in weeks.",
    rating: 5,
  },
];

export const TRUST_BADGES = [
  { label: "12+ Years Experience", value: "12+" },
  { label: "Patients Treated", value: "1000+" },
  { label: "DNB Certified Physician", value: "DNB" },
  { label: "Affordable Consultations", value: "₹400+" },
];

export const WHY_CHOOSE_US = [
  {
    title: "Experienced Doctor",
    desc: "Over 12 years of clinical experience in internal medicine and diabetology.",
  },
  {
    title: "Affordable Fees",
    desc: "Quality care starting at just ₹400 — accessible to every family.",
  },
  {
    title: "Personalized Care",
    desc: "Every patient gets a tailored treatment plan, never a one-size approach.",
  },
  {
    title: "Modern Clinic",
    desc: "Clean, well-equipped clinic with a calm, patient-first atmosphere.",
  },
];

export const buildWhatsAppLink = (message = "") => {
  const text = encodeURIComponent(message || `Hello Dr. Abhinay, I would like to book an appointment at Mana Clinics.`);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
};
