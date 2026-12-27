import { useState } from 'react';
import {
  MessageCircle,
  Truck,
  FileText,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { CLINIC, whatsappUrl } from '@/data/clinic';

interface FormData {
  name: string;
  age: string;
  phone: string;
  problem: string;
}

const EMPTY_FORM: FormData = { name: '', age: '', phone: '', problem: '' };

export default function AppointmentForm() {
  const [form, setForm] = useState<FormData>(EMPTY_FORM);
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [submitted, setSubmitted] = useState(false);

  const set = (field: keyof FormData) => (value: string) => {
    setForm((f) => ({ ...f, [field]: value }));
    setErrors((e) => ({ ...e, [field]: undefined }));
  };

  const validate = (): boolean => {
    const next: Partial<FormData> = {};
    if (!form.name.trim()) next.name = 'Please enter your name';
    if (!form.age.trim()) next.age = 'Please enter your age';
    else if (!/^\d{1,3}$/.test(form.age.trim()))
      next.age = 'Age should be a number';
    if (!form.phone.trim()) next.phone = 'Please enter your phone number';
    else if (!/^[+\d][\d\s-]{8,14}$/.test(form.phone.trim()))
      next.phone = 'Please enter a valid phone number';
    if (!form.problem.trim()) next.problem = 'Please describe your problem';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const message = [
      `Hello Dr. Mamatha, I would like to book an appointment.`,
      ``,
      `Name: ${form.name.trim()}`,
      `Age: ${form.age.trim()}`,
      `Phone / WhatsApp: ${form.phone.trim()}`,
      `Problem: ${form.problem.trim()}`,
    ].join('\n');

    window.open(whatsappUrl(message), '_blank', 'noopener,noreferrer');
    setSubmitted(true);
  };

  const inputClass = (hasError: boolean) =>
    `w-full rounded-xl border bg-white px-4 py-3 text-gray-900 placeholder-gray-400 outline-none transition-colors focus:ring-2 ${
      hasError
        ? 'border-red-300 focus:border-red-400 focus:ring-red-100'
        : 'border-gray-200 focus:border-emerald-400 focus:ring-emerald-100'
    }`;

  return (
    <section
      id="appointment"
      className="bg-gradient-to-b from-emerald-50/70 to-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-emerald-600">
            Book Appointment
          </p>
          <h2 className="mt-2 font-serif text-3xl font-bold text-gray-900 sm:text-4xl">
            Book Your Appointment on WhatsApp
          </h2>
          <p className="mt-4 text-gray-600">
            Fill in your details below — WhatsApp opens with your details
            pre-filled. Just press send.
          </p>
        </div>

        <div className="mt-10 rounded-3xl border border-emerald-100 bg-white p-6 shadow-xl sm:p-10">
          {submitted ? (
            <div className="py-6 text-center">
              <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100">
                <CheckCircle2 className="h-9 w-9 text-emerald-600" />
              </span>
              <h3 className="mt-5 font-serif text-2xl font-bold text-gray-900">
                Thank you! We will call you soon.
              </h3>
              <p className="mx-auto mt-3 max-w-md text-gray-600">
                If WhatsApp didn't open automatically, tap the button below to
                send your details.
              </p>
              <button
                onClick={() => {
                  const message = [
                    `Hello Dr. Mamatha, I would like to book an appointment.`,
                    ``,
                    `Name: ${form.name.trim()}`,
                    `Age: ${form.age.trim()}`,
                    `Phone / WhatsApp: ${form.phone.trim()}`,
                    `Problem: ${form.problem.trim()}`,
                  ].join('\n');
                  window.open(
                    whatsappUrl(message),
                    '_blank',
                    'noopener,noreferrer'
                  );
                }}
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 font-semibold text-white shadow-md transition-all hover:brightness-95 active:scale-95"
              >
                <MessageCircle className="h-5 w-5 fill-current" />
                Open WhatsApp Again
              </button>
              <div>
                <button
                  onClick={() => {
                    setForm(EMPTY_FORM);
                    setSubmitted(false);
                  }}
                  className="mt-4 text-sm font-medium text-emerald-700 underline-offset-4 hover:underline"
                >
                  Book another appointment
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="name"
                    className="mb-1.5 block text-sm font-medium text-gray-700"
                  >
                    Full Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    value={form.name}
                    onChange={(e) => set('name')(e.target.value)}
                    placeholder="Your full name"
                    className={inputClass(!!errors.name)}
                  />
                  {errors.name && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs text-red-600">
                      <AlertCircle className="h-3.5 w-3.5" /> {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="age"
                    className="mb-1.5 block text-sm font-medium text-gray-700"
                  >
                    Age
                  </label>
                  <input
                    id="age"
                    type="text"
                    inputMode="numeric"
                    value={form.age}
                    onChange={(e) => set('age')(e.target.value)}
                    placeholder="e.g. 34"
                    className={inputClass(!!errors.age)}
                  />
                  {errors.age && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs text-red-600">
                      <AlertCircle className="h-3.5 w-3.5" /> {errors.age}
                    </p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="phone"
                    className="mb-1.5 block text-sm font-medium text-gray-700"
                  >
                    Phone / WhatsApp Number
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => set('phone')(e.target.value)}
                    placeholder="e.g. 90309 53055"
                    className={inputClass(!!errors.phone)}
                  />
                  {errors.phone && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs text-red-600">
                      <AlertCircle className="h-3.5 w-3.5" /> {errors.phone}
                    </p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="problem"
                    className="mb-1.5 block text-sm font-medium text-gray-700"
                  >
                    Your Problem
                  </label>
                  <textarea
                    id="problem"
                    rows={4}
                    value={form.problem}
                    onChange={(e) => set('problem')(e.target.value)}
                    placeholder="Briefly describe your health problem and how long you've had it"
                    className={inputClass(!!errors.problem)}
                  />
                  {errors.problem && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs text-red-600">
                      <AlertCircle className="h-3.5 w-3.5" /> {errors.problem}
                    </p>
                  )}
                </div>
              </div>

              <button
                type="submit"
                className="mt-7 flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-4 font-semibold text-white shadow-md shadow-[#25D366]/30 transition-all hover:brightness-95 hover:shadow-lg active:scale-[0.98]"
              >
                <MessageCircle className="h-5 w-5 fill-current" />
                Send Details on WhatsApp
              </button>

              <p className="mt-4 text-center text-sm text-gray-500">
                You'll review the message in WhatsApp before it sends. No
                account or app login needed.
              </p>
            </form>
          )}
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <div className="flex items-start gap-3 rounded-2xl border border-emerald-100 bg-emerald-50/60 p-5">
            <FileText className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
            <p className="text-sm leading-relaxed text-gray-700">
              Send reports on WhatsApp. Medicine courier available all over
              India.
            </p>
          </div>
          <div className="flex items-start gap-3 rounded-2xl border border-amber-100 bg-amber-50/60 p-5">
            <Truck className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
            <p className="text-sm leading-relaxed text-gray-700">
              Online consultation available — get your medicines delivered to
              your doorstep, anywhere in India.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
