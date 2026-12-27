import { GraduationCap, HeartHandshake, MapPin } from 'lucide-react';
import { CLINIC } from '@/data/clinic';

const DOCTOR_PHOTO =
  'https://images.pexels.com/photos/5234519/pexels-photo-5234519.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';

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
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="relative mx-auto w-full max-w-md">
            <div
              aria-hidden="true"
              className="absolute -bottom-4 -left-4 h-full w-full rounded-3xl bg-amber-100/70"
            />
            <img
              src={DOCTOR_PHOTO}
              alt="Dr. Mamatha consulting a patient at Mamatha's Homeopathy Clinic"
              loading="lazy"
              className="relative aspect-[4/5] w-full rounded-3xl object-cover shadow-xl"
            />
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-emerald-600">
              About the Doctor
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold text-gray-900 sm:text-4xl">
              Meet {CLINIC.doctor}
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-gray-600">
              {CLINIC.doctor} believes that true healing treats the person, not
              just the disease. With {CLINIC.qualification.toLowerCase()} and 13
              years of clinical experience, she has helped over 5000 patients
              find lasting relief — from stubborn skin conditions to hormonal
              imbalances — without the burden of side effects.
            </p>
            <p className="mt-4 leading-relaxed text-gray-600">
              Patients know her for patiently listening to their full history,
              explaining their condition in simple words, and standing by them
              through every step of recovery.
            </p>

            <div className="mt-8 space-y-5">
              {HIGHLIGHTS.map(({ icon: Icon, title, text }) => (
                <div key={title} className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-semibold text-gray-900">{title}</h3>
                    <p className="mt-0.5 text-sm leading-relaxed text-gray-600">
                      {text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
