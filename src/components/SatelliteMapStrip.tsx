import { MapPin, Navigation } from 'lucide-react';
import { useSite } from '../context/SiteContext';

interface SatelliteMapStripProps {
  variant?: 'strip' | 'full';
}

export function SatelliteMapStrip({ variant = 'strip' }: SatelliteMapStripProps) {
  const { details } = useSite();
  const isFull = variant === 'full';

  return (
    <section
      aria-label="Satellite location map"
      className={
        isFull
          ? 'w-full border-t border-b border-cream-300 bg-cream-200/60 dark:border-charcoal-800 dark:bg-charcoal-900'
          : 'border-t border-cream-300 bg-cream-200/50 dark:border-charcoal-800 dark:bg-charcoal-900/70'
      }
    >
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-medium tracking-wide text-burgundy-700 dark:text-gold-400">
              Satellite View · Zoom Level 20
            </p>
            <h2 className="mt-1 text-2xl font-semibold text-charcoal-900 sm:text-3xl dark:text-cream-50">
              {isFull ? 'Find Supraja Classic on the Map' : 'Exact Location in Goa'}
            </h2>
            <p className="mt-1 flex items-center gap-1.5 text-sm text-charcoal-700 tabular-nums dark:text-cream-300">
              <MapPin className="h-4 w-4 shrink-0 text-burgundy-700 dark:text-gold-400" aria-hidden="true" />
              <span>{details.coordinatesLabel}</span>
            </p>
          </div>

          <a
            href={details.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 items-center justify-center gap-2 rounded-md bg-burgundy-800 px-5 text-sm font-medium text-cream-50 transition-colors hover:bg-burgundy-700 whitespace-nowrap shrink-0 dark:bg-gold-500 dark:text-charcoal-950 dark:hover:bg-gold-400"
          >
            <Navigation className="h-4 w-4" aria-hidden="true" />
            <span>Get Directions</span>
          </a>
        </div>
      </div>

      <div
        className={
          isFull
            ? 'map-iframe-wrap h-[440px] w-full overflow-hidden border-t border-cream-300 bg-cream-200 sm:h-[500px] dark:border-charcoal-800 dark:bg-charcoal-850'
            : 'map-iframe-wrap mx-auto h-[300px] w-full max-w-7xl px-4 pb-8 sm:h-[340px] sm:px-6 lg:px-8'
        }
      >
        <div
          className={
            isFull
              ? 'h-full w-full'
              : 'h-full w-full overflow-hidden rounded-lg border border-cream-300 dark:border-charcoal-800'
          }
        >
          <iframe
            title="Supraja Classic Multicuisine Family Restaurant and Bar Satellite Map"
            src={details.mapEmbedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  );
}
