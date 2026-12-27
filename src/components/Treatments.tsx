import { TREATMENTS } from '@/data/clinic';
import { CalendarCheck } from 'lucide-react';

export default function Treatments() {
  return (
    <section id="treatments" className="bg-gradient-to-b from-emerald-50/70 to-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-emerald-600">
            Treatments
          </p>
          <h2 className="mt-2 font-serif text-3xl font-bold text-gray-900 sm:text-4xl">
            Conditions We Treat
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Gentle, root-cause treatment for the health problems that matter to
            your family.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {TREATMENTS.map((t) => (
            <article
              key={t.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="overflow-hidden">
                <img
                  src={t.photo}
                  alt={t.alt}
                  loading="lazy"
                  className="aspect-[3/2] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-serif text-xl font-semibold text-gray-900">
                  {t.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-600">
                  {t.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {t.conditions.map((c) => (
                    <span
                      key={c}
                      className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700"
                    >
                      {c}
                    </span>
                  ))}
                </div>
                <a
                  href="#appointment"
                  className="mt-5 inline-flex items-center justify-center gap-2 rounded-full border border-emerald-600 px-5 py-2.5 text-sm font-semibold text-emerald-700 transition-colors hover:bg-emerald-600 hover:text-white"
                >
                  <CalendarCheck className="h-4 w-4" />
                  Book Now
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
