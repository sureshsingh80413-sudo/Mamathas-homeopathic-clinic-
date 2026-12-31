import { GraduationCap, HeartHandshake, MapPin } from 'lucide-react';
import { CLINIC } from '@/data/clinic';

const HIGHLIGHTS = [
  {
    icon: GraduationCap,
    title: CLINIC.qualification,
    text: 'A qualified homeopathic physician with a medical degree in homeopathy (BHMS) and a postgraduate specialisation (MD).',
  },
  {
    icon: HeartHandshake,
    title: CLINIC.experience,
    text: 'Over a decade of clinical practice treating thousands of patients across all age groups with gentle, lasting care.',
  },
  {
    icon: MapPin,
    title: 'Trusted in Rampally, Keesara',
    text: 'A caring, experienced doctor serving families in Rampally Village, Keesara Mandal and surrounding areas.',
  },
];

export default function About() {
  return (
    <section id="about" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-emerald-600">
            About the Doctor
          </p>
          <h2 className="mt-2 font-serif text-3xl font-bold text-gray-900 sm:text-4xl">
            Meet {CLINIC.doctor}
          </h2>

          <div className="mt-6 overflow-hidden rounded-3xl shadow-xl">
            <img
              src="/clinic.jpg"
              alt="Dr. Mamatha consulting a patient"
              className="h-auto w-full object-cover"
            />
          </div>
          <p className="mt-2 text-center text-xs text-gray-500">One-to
