import { CheckCircle2, Clock, Mail, MapPin, MessageCircle, Navigation, Phone } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { SatelliteMapStrip } from '../components/SatelliteMapStrip';
import { useSite } from '../context/SiteContext';
import type { ReservationFormState } from '../types';

const INITIAL_FORM: ReservationFormState = {
  name: '',
  phone: '',
  date: '',
  time: '20:00',
  guests: '4',
  seating: 'Family Dining Booth',
  notes: '',
};

export function ContactLocationPage() {
  const { details } = useSite();
  const [form, setForm] = useState<ReservationFormState>(INITIAL_FORM);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState<ReservationFormState | null>(null);

  const whatsappDirectHref = `https://wa.me/${details.whatsappNumber.replace(/\D/g, '')}?text=${encodeURIComponent(
    details.whatsappMessage,
  )}`;

  const buildWhatsAppReservationUrl = (data: ReservationFormState) => {
    const summary = [
      `Hello ${details.shortName}, I would like to request a table reservation:`,
      `Name: ${data.name}`,
      `Phone: ${data.phone}`,
      `Date: ${data.date}`,
      `Time: ${data.time}`,
      `Guests: ${data.guests}`,
      `Seating: ${data.seating}`,
      data.notes ? `Notes: ${data.notes}` : null,
    ]
      .filter(Boolean)
      .join('\n');
    return `https://wa.me/${details.whatsappNumber.replace(/\D/g, '')}?text=${encodeURIComponent(summary)}`;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) {
      setError('Please enter your name.');
      return;
    }
    const digits = form.phone.replace(/\D/g, '');
    if (digits.length < 8) {
      setError('Please enter a valid contact phone number (at least 8 digits).');
      return;
    }
    if (!form.date) {
      setError('Please choose a preferred reservation date.');
      return;
    }
    setError('');
    setSubmitted({ ...form });
  };

  const inputClass =
    'mt-1.5 w-full rounded-md border border-cream-300 bg-cream-50 px-3.5 py-2.5 text-sm text-charcoal-900 placeholder:text-charcoal-700/60 focus:border-burgundy-700 focus:outline-none dark:border-charcoal-700 dark:bg-charcoal-950 dark:text-cream-100 dark:placeholder:text-cream-400/60 dark:focus:border-gold-400';

  const labelClass = 'block text-xs font-medium text-charcoal-800 dark:text-cream-200';

  return (
    <div className="page-enter">
      {/* Page Header */}
      <section className="border-b border-cream-300 bg-cream-50 py-12 dark:border-charcoal-800 dark:bg-charcoal-900/70 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-medium text-burgundy-700 dark:text-gold-400">
            Reservations &amp; Directions
          </p>
          <h1 className="mt-2 text-4xl font-semibold text-charcoal-900 sm:text-5xl dark:text-cream-50">
            Contact &amp; Location
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-charcoal-700 dark:text-cream-300">
            Reach out by phone or WhatsApp, submit a table inquiry below, or open turn-by-turn directions to {details.shortName} in Goa.
          </p>
        </div>
      </section>

      {/* Contact Info + Reservation Form Grid */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left: Details & Direct Actions */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-lg border border-cream-300 bg-cream-50 p-6 sm:p-7 dark:border-charcoal-800 dark:bg-charcoal-900">
              <h2 className="text-2xl font-semibold text-charcoal-900 dark:text-cream-50">
                Direct Contact
              </h2>

              <div className="mt-5 space-y-5 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-burgundy-700 dark:text-gold-400" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-charcoal-900 dark:text-cream-100">Address</p>
                    <p className="mt-0.5 text-charcoal-700 dark:text-cream-300">{details.addressLine1}</p>
                    <p className="text-charcoal-700 dark:text-cream-300">{details.addressLine2}</p>
                    <p className="mt-1 text-xs text-charcoal-700 tabular-nums dark:text-cream-400">
                      Coordinates: {details.coordinatesLabel}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-burgundy-700 dark:text-gold-400" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-charcoal-900 dark:text-cream-100">Opening Hours</p>
                    <p className="mt-0.5 text-charcoal-700 tabular-nums dark:text-cream-300">
                      Restaurant: {details.hoursPrimary}
                    </p>
                    <p className="text-charcoal-700 tabular-nums dark:text-cream-300">
                      Bar Lounge: {details.hoursBar}
                    </p>
                    <p className="mt-1 text-xs text-charcoal-700 dark:text-cream-400">
                      {details.hoursNote}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-burgundy-700 dark:text-gold-400" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-charcoal-900 dark:text-cream-100">Phone &amp; WhatsApp</p>
                    <p className="mt-0.5 text-charcoal-700 tabular-nums dark:text-cream-300">
                      {details.phoneDisplay} (Placeholder)
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-burgundy-700 dark:text-gold-400" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-charcoal-900 dark:text-cream-100">Email</p>
                    <p className="mt-0.5 break-all text-charcoal-700 dark:text-cream-300">
                      {details.email}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap gap-2.5 border-t border-cream-300 pt-6 dark:border-charcoal-800">
                <a
                  href={`tel:${details.phoneHref}`}
                  className="inline-flex h-10 items-center gap-2 rounded-md border border-burgundy-800/35 px-4 text-xs font-medium text-burgundy-800 transition-colors hover:bg-burgundy-800 hover:text-cream-50 whitespace-nowrap dark:border-gold-400/40 dark:text-gold-300 dark:hover:bg-gold-500 dark:hover:text-charcoal-950"
                >
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Call Us</span>
                </a>
                <a
                  href={whatsappDirectHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-2 rounded-md bg-burgundy-800 px-4 text-xs font-medium text-cream-50 transition-colors hover:bg-burgundy-700 whitespace-nowrap dark:bg-gold-500 dark:text-charcoal-950 dark:hover:bg-gold-400"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
                <a
                  href={details.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-2 rounded-md border border-cream-400 px-4 text-xs font-medium text-charcoal-850 transition-colors hover:border-burgundy-700 hover:text-burgundy-800 whitespace-nowrap dark:border-charcoal-700 dark:text-cream-100 dark:hover:border-gold-400 dark:hover:text-gold-300"
                >
                  <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Get Directions</span>
                </a>
              </div>
            </div>

            <div className="rounded-lg border border-cream-300 bg-cream-200/60 p-5 text-xs leading-relaxed text-charcoal-700 dark:border-charcoal-800 dark:bg-charcoal-900 dark:text-cream-300">
              <p className="font-semibold text-charcoal-900 dark:text-cream-100">
                Parking &amp; Responsible Service
              </p>
              <p className="mt-1.5">{details.parkingNote}</p>
              <p className="mt-2">{details.responsibleServiceNotice}</p>
            </div>
          </div>

          {/* Right: Table Reservation & Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-lg border border-cream-300 bg-cream-50 p-6 sm:p-8 dark:border-charcoal-800 dark:bg-charcoal-900">
              <h2 className="text-3xl font-semibold text-charcoal-900 dark:text-cream-50">
                Table Reservation &amp; Inquiry
              </h2>
              <p className="mt-1.5 text-sm text-charcoal-700 dark:text-cream-300">
                Submit your preferred seating details below. You can also send the summary directly via WhatsApp for quick confirmation.
              </p>

              {submitted ? (
                <div className="mt-6 rounded-lg border border-burgundy-700/25 bg-cream-100 p-6 dark:border-gold-400/30 dark:bg-charcoal-950">
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-6 w-6 shrink-0 text-burgundy-800 dark:text-gold-400"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="text-2xl font-semibold text-charcoal-900 dark:text-cream-50">
                        Inquiry Ready
                      </h3>
                      <p className="mt-1 text-sm text-charcoal-700 dark:text-cream-300">
                        Thank you, {submitted.name}. Your table request summary is recorded below. Because this site runs client-side without a booking backend yet, please tap “Send via WhatsApp” or call us to confirm immediately.
                      </p>
                    </div>
                  </div>

                  <dl className="mt-5 grid grid-cols-1 gap-3 border-t border-cream-300 pt-5 text-sm sm:grid-cols-2 dark:border-charcoal-800">
                    <div>
                      <dt className="text-xs text-charcoal-700 dark:text-cream-400">Guest</dt>
                      <dd className="font-medium text-charcoal-900 dark:text-cream-100">{submitted.name}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-charcoal-700 dark:text-cream-400">Phone</dt>
                      <dd className="font-medium text-charcoal-900 tabular-nums dark:text-cream-100">{submitted.phone}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-charcoal-700 dark:text-cream-400">Date &amp; Time</dt>
                      <dd className="font-medium text-charcoal-900 tabular-nums dark:text-cream-100">
                        {submitted.date} · {submitted.time}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-charcoal-700 dark:text-cream-400">Party &amp; Seating</dt>
                      <dd className="font-medium text-charcoal-900 dark:text-cream-100">
                        {submitted.guests} Guests · {submitted.seating}
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <a
                      href={buildWhatsAppReservationUrl(submitted)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-10 items-center gap-2 rounded-md bg-burgundy-800 px-5 text-sm font-medium text-cream-50 hover:bg-burgundy-700 whitespace-nowrap dark:bg-gold-500 dark:text-charcoal-950 dark:hover:bg-gold-400"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>Send via WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(null);
                        setForm(INITIAL_FORM);
                      }}
                      className="inline-flex h-10 items-center rounded-md border border-cream-400 px-5 text-sm font-medium text-charcoal-850 hover:bg-cream-200 whitespace-nowrap dark:border-charcoal-700 dark:text-cream-100 dark:hover:bg-charcoal-850"
                    >
                      Make Another Request
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
                  {error && (
                    <div
                      role="alert"
                      className="rounded-md border border-burgundy-700/40 bg-burgundy-50 px-4 py-3 text-sm text-burgundy-900 dark:border-burgundy-600/50 dark:bg-burgundy-900/40 dark:text-cream-100"
                    >
                      {error}
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="res-name" className={labelClass}>
                        Full Name *
                      </label>
                      <input
                        id="res-name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Your name"
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label htmlFor="res-phone" className={labelClass}>
                        Phone Number *
                      </label>
                      <input
                        id="res-phone"
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+91 98XXX XXXXX"
                        className={`${inputClass} tabular-nums`}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                    <div>
                      <label htmlFor="res-date" className={labelClass}>
                        Date *
                      </label>
                      <input
                        id="res-date"
                        type="date"
                        required
                        value={form.date}
                        onChange={(e) => setForm({ ...form, date: e.target.value })}
                        className={`${inputClass} tabular-nums`}
                      />
                    </div>

                    <div>
                      <label htmlFor="res-time" className={labelClass}>
                        Preferred Time
                      </label>
                      <input
                        id="res-time"
                        type="time"
                        value={form.time}
                        onChange={(e) => setForm({ ...form, time: e.target.value })}
                        className={`${inputClass} tabular-nums`}
                      />
                    </div>

                    <div>
                      <label htmlFor="res-guests" className={labelClass}>
                        Guests
                      </label>
                      <select
                        id="res-guests"
                        value={form.guests}
                        onChange={(e) => setForm({ ...form, guests: e.target.value })}
                        className={inputClass}
                      >
                        <option value="2">2 Guests</option>
                        <option value="4">4 Guests</option>
                        <option value="6">6 Guests</option>
                        <option value="8">8 Guests</option>
                        <option value="10+">10+ Group / Event</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="res-seating" className={labelClass}>
                      Seating Preference
                    </label>
                    <select
                      id="res-seating"
                      value={form.seating}
                      onChange={(e) => setForm({ ...form, seating: e.target.value })}
                      className={inputClass}
                    >
                      <option value="Family Dining Booth">Family Dining Booth</option>
                      <option value="Main Dining Room">Main Dining Room</option>
                      <option value="Lounge Bar Seating">Lounge Bar Seating (21+)</option>
                      <option value="Private Celebration Table">Private Celebration Table</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="res-notes" className={labelClass}>
                      Occasion or Dietary Notes (Optional)
                    </label>
                    <textarea
                      id="res-notes"
                      rows={3}
                      value={form.notes}
                      onChange={(e) => setForm({ ...form, notes: e.target.value })}
                      placeholder="Birthday table, high chair, vegetarian dishes, or spice preferences..."
                      className={inputClass}
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex h-11 w-full items-center justify-center rounded-md bg-burgundy-800 px-6 text-sm font-semibold text-cream-50 transition-colors hover:bg-burgundy-700 sm:w-auto dark:bg-gold-500 dark:text-charcoal-950 dark:hover:bg-gold-400"
                  >
                    Prepare Reservation Request
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Full-width Satellite View Google Map */}
      <SatelliteMapStrip variant="full" />
    </div>
  );
}
