import { PHONE_TEL, WHATSAPP_CHAT_URL } from '@/data/clinic';
import { Phone, MessageCircle } from 'lucide-react';

export default function StickyButtons() {
  return (
    <>
      {/* Desktop / mobile bottom-right stack */}
      <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-3">
        <a
          href={WHATSAPP_CHAT_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="group flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-[#25D366]/40 transition-transform duration-200 hover:scale-110 active:scale-95"
        >
          <MessageCircle className="h-7 w-7 fill-current" />
          <span className="pointer-events-none absolute right-16 whitespace-nowrap rounded-full bg-gray-900 px-3 py-1.5 text-xs font-medium text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100">
            Chat on WhatsApp
          </span>
        </a>
        <a
          href={PHONE_TEL}
          aria-label="Call now"
          className="group flex h-14 w-14 items-center justify-center rounded-full bg-emerald-600 text-white shadow-lg shadow-emerald-600/40 transition-transform duration-200 hover:scale-110 active:scale-95"
        >
          <Phone className="h-6 w-6" />
          <span className="pointer-events-none absolute right-16 whitespace-nowrap rounded-full bg-gray-900 px-3 py-1.5 text-xs font-medium text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100">
            Call 9030953055
          </span>
        </a>
      </div>

      {/* Mobile bottom bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 border-t border-gray-200 bg-white/95 backdrop-blur md:hidden">
        <a
          href={PHONE_TEL}
          className="flex items-center justify-center gap-2 py-3.5 text-sm font-semibold text-emerald-700"
        >
          <Phone className="h-4 w-4" /> Call Now
        </a>
        <a
          href={WHATSAPP_CHAT_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 bg-[#25D366] py-3.5 text-sm font-semibold text-white"
        >
          <MessageCircle className="h-4 w-4 fill-current" /> WhatsApp
        </a>
      </div>
      <div className="h-12 md:hidden" aria-hidden="true" />
    </>
  );
}
