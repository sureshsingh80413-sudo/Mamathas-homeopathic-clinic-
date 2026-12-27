import { ArrowRight, Clock } from 'lucide-react';
import { BLOG_POSTS } from '@/data/clinic';

const COVER_PHOTOS: Record<string, string> = {
  'homeopathy-for-hair-fall':
    'https://images.pexels.com/photos/28994564/pexels-photo-28994564.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  'pcod-me-homeopathy':
    'https://images.pexels.com/photos/7446761/pexels-photo-7446761.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
};

export default function Blog() {
  return (
    <section id="blog" className="bg-gradient-to-b from-emerald-50/70 to-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-emerald-600">
            Health Blog
          </p>
          <h2 className="mt-2 font-serif text-3xl font-bold text-gray-900 sm:text-4xl">
            Learn From the Doctor
          </h2>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-2 lg:gap-8">
          {BLOG_POSTS.map((post) => (
            <article
              key={post.slug}
              className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="overflow-hidden">
                <img
                  src={COVER_PHOTOS[post.slug]}
                  alt={post.title}
                  loading="lazy"
                  className="aspect-[3/2] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6 sm:p-7">
                <p className="flex items-center gap-2 text-xs font-medium text-gray-400">
                  <Clock className="h-3.5 w-3.5" />
                  {post.readTime}
                </p>
                <h3 className="mt-2 font-serif text-xl font-semibold leading-snug text-gray-900">
                  {post.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-gray-600">
                  {post.excerpt}
                </p>
                <a
                  href="#appointment"
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 transition-colors hover:text-emerald-800"
                >
                  Read Article
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
