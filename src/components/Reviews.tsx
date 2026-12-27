import { Star, Quote } from 'lucide-react';
import { REVIEWS } from '@/data/clinic';

export default function Reviews() {
  return (
    <section id="reviews" className="bg-gradient-to-b from-amber-50/50 to-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-emerald-600">
            Patient Reviews
          </p>
          <h2 className="mt-2 font-serif text-3xl font-bold text-gray-900 sm:text-4xl">
            Real Stories, Real Healing
          </h2>
          <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-amber-200 bg-white px-5 py-2 shadow-sm">
            <span className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-5 w-5 fill-amber-400 text-amber-400" />
              ))}
            </span>
            <span className="text-sm font-semibold text-gray-900">
              5.0 on Google Reviews
            </span>
          </div>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {REVIEWS.map((review) => (
            <figure
              key={review.name}
              className="flex flex-col rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition-shadow duration-300 hover:shadow-lg"
            >
              <Quote className="h-7 w-7 fill-amber-200 text-amber-200" />
              <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-gray-600">
                "{review.text}"
              </blockquote>
              <figcaption className="mt-5 border-t border-gray-50 pt-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-gray-900">{review.name}</p>
                    <p className="text-xs text-emerald-700">
                      {review.treatment}
                    </p>
                  </div>
                  <span className="flex">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="h-4 w-4 fill-amber-400 text-amber-400"
                      />
                    ))}
                  </span>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
