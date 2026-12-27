import { BadgeCheck, Star } from 'lucide-react';
import { CLINIC, PHONE_TEL, WHATSAPP_CHAT_URL } from '@/data/clinic';
import { Phone, MessageCircle, CalendarCheck } from 'lucide-react';

const DOCTOR_PHOTO =
  'https://images.pexels.com/photos/36665076/pexels-photo-36665076.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';

const BADGES = [
  '13+ Years Experience',
  '5000+ Happy Patients',
  'Online Consultation Available',
];

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-gradient-to-b from-emerald-50 via-white to-white pt-24 sm:pt-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-emerald-100 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-72 w-72 rounded-full bg-amber-50 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:gap-8 lg:px-8 lg:py-20">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-1.5 text-sm font-medium text-emerald-800">
            <BadgeCheck className="h-4 w-4" />
            {CLINIC.qualification} · {CLINIC.experience}
          </span>

          <h1 className="mt-6 font-serif text-4xl font-bold leading-tight text-gray-900 sm:text-5xl lg:text-6xl">
            Natural Healing,
            <br />
            <span className="text-emerald-600">Without Side Effects</span>
          </h1>

          <p className="mt-5 max-w-xl text-lg leading-relaxed text-gray-600">
            By {CLINIC.doctor} — {CLINIC.qualification} | {CLINIC.experience}.
            Safe, effective homeopathy for skin, hair, hormones, allergies and
            more — for your whole family.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              href={PHONE_TEL}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-600 px-6 py-3.5 font-semibold text-white shadow-md shadow-emerald-600/25 transition-all hover:bg-emerald-700 hover:shadow-lg active:scale-95"
            >
              <Phone className="h-5 w-5" />
              Call Now - {CLINIC.phone}
            </a>
            <a
              href={WHATSAPP_CHAT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 font-semibold text-white shadow-md shadow-[#25D366]/25 transition-all hover:brightness-95 hover:shadow-lg active:scale-95"
            >
              <MessageCircle className="h-5 w-5 fill-current" />
              Chat on WhatsApp
            </a>
            <a
              href="#appointment"
              className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-amber-400 bg-white px-6 py-3.5 font-semibold text-amber-700 transition-all hover:bg-amber-50 active:scale-95"
            >
              <CalendarCheck className="h-5 w-5" />
              Book Appointment
            </a>
          </div>

          <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3">
            {BADGES.map((badge) => (
              <li
                key={badge}
                className="flex items-center gap-2 text-sm font-medium text-gray-700"
              >
                <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                {badge}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto w-full max-w-md lg:max-w-lg">
          <div
            aria-hidden="true"
            className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-br from-emerald-200/60 to-amber-100/60"
          />
          <img
            src={DOCTOR_PHOTO}
            alt="Dr. Mamatha, homeopathy doctor with 13 years of experience in Rampally, Keesara"
            loading="eager"
            className="relative aspect-[4/5] w-full rounded-[2rem] object-cover shadow-2xl"
          />
          <div className="absolute -bottom-5 left-4 right-4 rounded-2xl border border-emerald-100 bg-white/95 p-4 shadow-xl backdrop-blur sm:left-8 sm:right-auto sm:w-72">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
              ))}
              <span className="ml-1 text-sm font-semibold text-gray-900">
                5.0
              </span>
            </div>
            <p className="mt-1 text-sm text-gray-600">
              Trusted by 5000+ patients in Rampally &amp; Keesara
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
