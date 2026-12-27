import { Phone, Mail, MapPin, Star } from 'lucide-react';
import { CLINIC, PHONE_TEL } from '@/data/clinic';

export default function Footer() {
  return (
    <footer className="bg-emerald-950 text-emerald-50">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 font-serif text-lg font-bold text-white">
                M
              </span>
              <span className="font-serif text-lg font-semibold">
                Mamatha's Homeopathy Clinic
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-emerald-200/80">
              Natural healing without side effects. Safe, effective homeopathy
              for the whole family — {CLINIC.experience}.
            </p>
            <div className="mt-4 flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
              ))}
              <span className="ml-1 text-sm text-emerald-100">
                5.0 · 5000+ happy patients
              </span>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-emerald-300">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                ['About Dr. Mamatha', '#about'],
                ['Treatments', '#treatments'],
                ['Patient Reviews', '#reviews'],
                ['Health Blog', '#blog'],
                ['Book Appointment', '#appointment'],
              ].map(([label, href]) => (
                <li key={href}>
                  <a
                    href={href}
                    className="text-emerald-100/80 transition-colors hover:text-white"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-emerald-300">
              Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={PHONE_TEL}
                  className="flex items-center gap-2.5 text-emerald-100/80 hover:text-white"
                >
                  <Phone className="h-4 w-4 shrink-0" />
                  {CLINIC.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CLINIC.email}`}
                  className="flex items-center gap-2.5 break-all text-emerald-100/80 hover:text-white"
                >
                  <Mail className="h-4 w-4 shrink-0" />
                  {CLINIC.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-emerald-100/80">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
                <span>
                  Mamatha's Homeopathy, Opp. ZPHS, Rampally Village, Keesara
                  Mandal, Pin Code - 501301
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-emerald-800/60 pt-6 text-center text-xs text-emerald-300/60">
          © {new Date().getFullYear()} Mamatha's Homeopathy Clinic. All rights
          reserved.
        </div>
      </div>
    </footer>
  );
}
