import { MapPin, Phone, Mail, Clock, Navigation } from 'lucide-react';
import { CLINIC, PHONE_TEL } from '@/data/clinic';

const MAP_EMBED =
  'https://www.google.com/maps?q=Rampally%20Village%2C%20Keesara%20Mandal%2C%20Medchal%E2%88%92Malkajgiri%2C%20Telangana%20501301&output=embed';

export default function Contact() {
  return (
    <section id="contact" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-emerald-600">
            Contact
          </p>
          <h2 className="mt-2 font-serif text-3xl font-bold text-gray-900 sm:text-4xl">
            Visit or Call the Clinic
          </h2>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-5">
          <div className="space-y-4 lg:col-span-2">
            <a
              href={PHONE_TEL}
              className="flex items-start gap-4 rounded-2xl border border-gray-100 bg-gradient-to-b from-emerald-50/60 to-white p-5 transition-shadow hover:shadow-md"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white">
                <Phone className="h-5 w-5" />
              </span>
              <span>
                <span className="block text-xs font-medium uppercase tracking-wide text-gray-400">
                  Phone / Call
                </span>
                <span className="block font-semibold text-gray-900">
                  {CLINIC.phone}
                </span>
              </span>
            </a>

            <a
              href={`mailto:${CLINIC.email}`}
              className="flex items-start gap-4 rounded-2xl border border-gray-100 bg-gradient-to-b from-emerald-50/60 to-white p-5 transition-shadow hover:shadow-md"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-500 text-white">
                <Mail className="h-5 w-5" />
              </span>
              <span className="min-w-0">
                <span className="block text-xs font-medium uppercase tracking-wide text-gray-400">
                  Email
                </span>
                <span className="block break-words font-semibold text-gray-900">
                  {CLINIC.email}
                </span>
              </span>
            </a>

            <div className="flex items-start gap-4 rounded-2xl border border-gray-100 bg-gradient-to-b from-emerald-50/60 to-white p-5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white">
                <MapPin className="h-5 w-5" />
              </span>
              <span>
                <span className="block text-xs font-medium uppercase tracking-wide text-gray-400">
                  Address
                </span>
                <span className="block leading-relaxed text-gray-900">
                  Mamatha's Homeopathy, Opp. ZPHS, Rampally Village, Keesara
                  Mandal, 501301
                </span>
              </span>
            </div>

            <div className="flex items-start gap-4 rounded-2xl border border-gray-100 bg-gradient-to-b from-emerald-50/60 to-white p-5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white">
                <Clock className="h-5 w-5" />
              </span>
              <span>
                <span className="block text-xs font-medium uppercase tracking-wide text-gray-400">
                  Consultation
                </span>
                <span className="block text-gray-900">
                  In-clinic &amp; online video consultation
                </span>
                <span className="mt-0.5 block text-sm text-gray-500">
                  Send reports on WhatsApp. Medicine courier available all over
                  India.
                </span>
              </span>
            </div>

            <a
              href="https://www.google.com/maps/search/?api=1&query=Rampally+Village+Keesara+Mandal+501301"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-full border-2 border-emerald-600 px-5 py-3 text-sm font-semibold text-emerald-700 transition-colors hover:bg-emerald-600 hover:text-white"
            >
              <Navigation className="h-4 w-4" />
              Get Directions
            </a>
          </div>

          <div className="overflow-hidden rounded-3xl border border-gray-100 shadow-lg lg:col-span-3">
            <iframe
              title="Map — Mamatha's Homeopathy, Rampally Village, Keesara Mandal"
              src={MAP_EMBED}
              className="h-full min-h-[360px] w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}
