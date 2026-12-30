import { MessageCircle, PenLine, Phone } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import type { PageId } from '../types';
import { SatelliteMapStrip } from './SatelliteMapStrip';

interface FooterProps {
  showMapStrip?: boolean;
}

const FOOTER_LINKS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'menu', label: 'Menu' },
  { id: 'gallery', label: 'Gallery & Owner' },
  { id: 'about', label: 'About & Reviews' },
  { id: 'contact', label: 'Contact & Location' },
];

export function Footer({ showMapStrip = true }: FooterProps) {
  const { details, navigate, setIsEditorOpen } = useSite();

  const whatsappHref = `https://wa.me/${details.whatsappNumber.replace(/\D/g, '')}?text=${encodeURIComponent(
    details.whatsappMessage,
  )}`;

  return (
    <footer className={`${showMapStrip ? 'mt-16' : 'mt-0'} bg-cream-50 text-charcoal-800 dark:bg-charcoal-950 dark:text-cream-200`}>
      {showMapStrip && <SatelliteMapStrip variant="strip" />}

      <div className="border-t border-cream-300 dark:border-charcoal-800">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
            {/* Brand summary */}
            <div>
              <h3 className="font-display text-2xl font-semibold text-burgundy-800 dark:text-gold-300">
                {details.shortName}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-charcoal-700 dark:text-cream-300">
                Multicuisine Family Restaurant &amp; Bar in Goa. Coastal seafood, tandoor favourites, and a warm evening lounge.
              </p>
              <div className="mt-5 flex flex-wrap gap-2.5">
                <a
                  href={`tel:${details.phoneHref}`}
                  className="inline-flex h-10 items-center gap-2 rounded-md border border-burgundy-800/30 bg-cream-100 px-3.5 text-xs font-medium text-burgundy-800 transition-colors hover:bg-burgundy-800 hover:text-cream-50 whitespace-nowrap dark:border-gold-400/40 dark:bg-charcoal-900 dark:text-gold-300 dark:hover:bg-gold-500 dark:hover:text-charcoal-950"
                >
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Call</span>
                </a>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-2 rounded-md bg-burgundy-800 px-3.5 text-xs font-medium text-cream-50 transition-colors hover:bg-burgundy-700 whitespace-nowrap dark:bg-gold-500 dark:text-charcoal-950 dark:hover:bg-gold-400"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Navigation */}
            <div>
              <h4 className="text-sm font-semibold tracking-wide text-charcoal-900 dark:text-cream-50 font-sans">
                Explore
              </h4>
              <ul className="mt-4 space-y-2.5">
                {FOOTER_LINKS.map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => navigate(item.id)}
                      className="text-sm text-charcoal-700 transition-colors hover:text-burgundy-800 dark:text-cream-300 dark:hover:text-gold-300"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Hours & contact placeholders */}
            <div>
              <h4 className="text-sm font-semibold tracking-wide text-charcoal-900 dark:text-cream-50 font-sans">
                Visit &amp; Hours
              </h4>
              <div className="mt-4 space-y-2 text-sm text-charcoal-700 dark:text-cream-300">
                <p>{details.addressLine1}</p>
                <p>{details.addressLine2}</p>
                <p className="pt-1 tabular-nums">Restaurant: {details.hoursPrimary}</p>
                <p className="tabular-nums">Bar Lounge: {details.hoursBar}</p>
                <p className="tabular-nums">Tel: {details.phoneDisplay}</p>
              </div>
            </div>

            {/* Responsible service notice */}
            <div>
              <h4 className="text-sm font-semibold tracking-wide text-charcoal-900 dark:text-cream-50 font-sans">
                {details.responsibleServiceTitle}
              </h4>
              <p className="mt-4 text-xs leading-relaxed text-charcoal-700 dark:text-cream-300">
                {details.responsibleServiceNotice}
              </p>
              <button
                type="button"
                onClick={() => setIsEditorOpen(true)}
                className="mt-4 inline-flex h-9 items-center gap-1.5 rounded-md border border-cream-400 px-3 text-xs font-medium text-charcoal-800 transition-colors hover:border-burgundy-700 hover:text-burgundy-800 dark:border-charcoal-700 dark:text-cream-200 dark:hover:border-gold-400 dark:hover:text-gold-300"
              >
                <PenLine className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Edit Placeholders</span>
              </button>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-2 border-t border-cream-300 pt-6 text-xs text-charcoal-700 sm:flex-row sm:items-center sm:justify-between dark:border-charcoal-800 dark:text-cream-400">
            <p>© {new Date().getFullYear()} {details.venueName}. All rights reserved.</p>
            <p className="tabular-nums">
              Goa · {details.coordinatesLabel} · Sample prices &amp; details are editable placeholders
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
