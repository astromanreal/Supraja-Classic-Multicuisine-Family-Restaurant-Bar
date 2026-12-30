import { ArrowRight, MessageCircle, Phone, Star } from 'lucide-react';
import { SafeImage } from '../components/SafeImage';
import { useSite } from '../context/SiteContext';
import { FEATURED_SHOWCASE, MEDIA_ASSETS, SAMPLE_REVIEWS } from '../data/siteConfig';

export function HomePage() {
  const { details, navigate } = useSite();

  const whatsappHref = `https://wa.me/${details.whatsappNumber.replace(/\D/g, '')}?text=${encodeURIComponent(
    details.whatsappMessage,
  )}`;

  const highlights = [
    {
      label: 'Cuisine',
      value: 'Goan, Tandoor & Multicuisine',
      note: 'Curries, grills, biryanis & seafood',
    },
    {
      label: 'Bar & Lounge',
      value: 'Full-Service Bar',
      note: 'Mocktails, cocktails & classic pours',
    },
    {
      label: 'Opening Hours',
      value: details.hoursPrimary,
      note: 'Editable daily hours placeholder',
    },
    {
      label: 'Guest Rating',
      value: `${details.ratingScore} / 5.0`,
      note: details.ratingCount,
    },
  ];

  return (
    <div className="page-enter">
      {/* Hero Banner */}
      <section className="relative flex min-h-[540px] items-end overflow-hidden bg-charcoal-950 sm:min-h-[600px] lg:min-h-[640px]">
        <div className="absolute inset-0">
          <SafeImage
            src={MEDIA_ASSETS.heroDining}
            alt="Supraja Classic Multicuisine Family Restaurant and Bar interior dining room at twilight"
            fallbackLabel={details.shortName}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-charcoal-950/92 via-charcoal-950/55 to-charcoal-950/25"
          />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-12 pt-24 sm:px-6 sm:pb-16 lg:px-8">
          <p className="text-xs font-medium tracking-wide text-gold-300 sm:text-sm">
            Goa, India · Family Restaurant &amp; Lounge Bar
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold leading-[1.08] text-cream-50 sm:text-5xl lg:text-6xl">
            {details.tagline}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-cream-200 sm:text-lg">
            {details.subTagline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => navigate('menu')}
              className="inline-flex h-11 items-center gap-2 rounded-md bg-gold-500 px-6 text-sm font-semibold text-charcoal-950 transition-colors hover:bg-gold-400 whitespace-nowrap"
            >
              <span>Explore Menu</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <a
              href={`tel:${details.phoneHref}`}
              className="inline-flex h-11 items-center gap-2 rounded-md border border-cream-200/40 bg-charcoal-950/55 px-5 text-sm font-medium text-cream-50 backdrop-blur-xs transition-colors hover:border-cream-100 hover:bg-charcoal-900/80 whitespace-nowrap"
            >
              <Phone className="h-4 w-4 text-gold-300" aria-hidden="true" />
              <span className="tabular-nums">Call Now</span>
            </a>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-md border border-cream-200/40 bg-burgundy-800/90 px-5 text-sm font-medium text-cream-50 backdrop-blur-xs transition-colors hover:bg-burgundy-700 whitespace-nowrap"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

      {/* Highlights Strip */}
      <section
        aria-label="Restaurant highlights"
        className="border-b border-cream-300 bg-cream-50 dark:border-charcoal-800 dark:bg-charcoal-900"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-cream-300 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x dark:divide-charcoal-800">
          {highlights.map((item) => (
            <div key={item.label} className="px-4 py-6 sm:px-6 lg:px-7">
              <p className="text-xs font-medium text-burgundy-700 dark:text-gold-400">
                {item.label}
              </p>
              <p className="mt-1.5 font-display text-2xl font-semibold text-charcoal-900 tabular-nums dark:text-cream-50">
                {item.value}
              </p>
              <p className="mt-1 text-xs text-charcoal-700 dark:text-cream-300">
                {item.note}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Food & Beverage Grid */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-medium text-burgundy-700 dark:text-gold-400">
              From Our Kitchen &amp; Bar
            </p>
            <h2 className="mt-1.5 text-3xl font-semibold text-charcoal-900 sm:text-4xl dark:text-cream-50">
              Signature Multicuisine Selections
            </h2>
          </div>
          <button
            type="button"
            onClick={() => navigate('menu')}
            className="inline-flex h-10 items-center gap-2 text-sm font-medium text-burgundy-800 transition-colors hover:text-burgundy-600 whitespace-nowrap dark:text-gold-300 dark:hover:text-gold-400"
          >
            <span>View Full Menu</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-3">
          {FEATURED_SHOWCASE.map((card) => (
            <article
              key={card.id}
              className="group flex flex-col overflow-hidden rounded-lg border border-cream-300 bg-cream-50 transition-transform duration-200 hover:-translate-y-1 dark:border-charcoal-800 dark:bg-charcoal-900"
            >
              <button
                type="button"
                onClick={() => navigate('menu', card.categoryTarget)}
                className="flex h-full flex-col text-left"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-cream-200 dark:bg-charcoal-850">
                  <SafeImage
                    src={card.image}
                    alt={card.title}
                    className="transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="text-2xl font-semibold text-charcoal-900 dark:text-cream-50">
                      {card.title}
                    </h3>
                    <span className="text-sm font-medium text-burgundy-800 tabular-nums whitespace-nowrap dark:text-gold-300">
                      {card.priceRange}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal-700 dark:text-cream-300">
                    {card.subtitle}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-burgundy-700 group-hover:underline dark:text-gold-400">
                    <span>Browse category</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </button>
            </article>
          ))}
        </div>

        <p className="mt-5 text-xs text-charcoal-700 dark:text-cream-400">
          *Sample INR price ranges shown above are placeholders and can be edited anytime via “Edit Placeholders” in the footer.
        </p>
      </section>

      {/* Owner Welcome Card */}
      <section className="border-y border-cream-300 bg-cream-200/55 py-16 dark:border-charcoal-800 dark:bg-charcoal-900/60 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-stretch gap-8 overflow-hidden rounded-lg border border-cream-300 bg-cream-50 lg:grid-cols-12 dark:border-charcoal-800 dark:bg-charcoal-900">
            <div className="relative min-h-[340px] bg-cream-200 lg:col-span-5 dark:bg-charcoal-850">
              <SafeImage
                src={MEDIA_ASSETS.ownerPortrait}
                alt={`Owner welcome portrait placeholder for ${details.ownerName}`}
                objectPosition="center 18%"
                className="lg:h-full"
              />
            </div>

            <div className="flex flex-col justify-center p-6 sm:p-10 lg:col-span-7 lg:p-12">
              <p className="text-xs font-medium text-burgundy-700 dark:text-gold-400">
                A Welcome Note
              </p>
              <h2 className="mt-2 text-3xl font-semibold text-charcoal-900 sm:text-4xl dark:text-cream-50">
                {details.ownerName}
              </h2>
              <p className="mt-1 text-sm text-charcoal-700 dark:text-cream-300">
                {details.ownerRole}
              </p>

              <blockquote className="mt-6 font-display text-2xl leading-snug text-charcoal-900 italic dark:text-cream-100">
                {details.ownerGreeting}
              </blockquote>

              <p className="mt-4 max-w-xl text-sm leading-relaxed text-charcoal-700 dark:text-cream-300">
                Photo and biography above are editable placeholders ready for your owner portrait and personal note.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => navigate('gallery')}
                  className="inline-flex h-10 items-center gap-2 rounded-md bg-burgundy-800 px-5 text-sm font-medium text-cream-50 transition-colors hover:bg-burgundy-700 whitespace-nowrap dark:bg-gold-500 dark:text-charcoal-950 dark:hover:bg-gold-400"
                >
                  <span>Owner Story &amp; Gallery</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate('contact')}
                  className="inline-flex h-10 items-center rounded-md border border-cream-400 px-5 text-sm font-medium text-charcoal-850 transition-colors hover:border-burgundy-700 hover:text-burgundy-800 whitespace-nowrap dark:border-charcoal-700 dark:text-cream-100 dark:hover:border-gold-400 dark:hover:text-gold-300"
                >
                  Reserve a Table
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sample Customer Reviews */}
      <section className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8 lg:pt-20">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-medium text-burgundy-700 dark:text-gold-400">
              Sample Guest Reflections
            </p>
            <h2 className="mt-1.5 text-3xl font-semibold text-charcoal-900 sm:text-4xl dark:text-cream-50">
              What Diners Love Most
            </h2>
          </div>
          <button
            type="button"
            onClick={() => navigate('about')}
            className="inline-flex h-10 items-center gap-2 text-sm font-medium text-burgundy-800 transition-colors hover:text-burgundy-600 whitespace-nowrap dark:text-gold-300 dark:hover:text-gold-400"
          >
            <span>More About &amp; Reviews</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {SAMPLE_REVIEWS.map((review) => (
            <article
              key={review.id}
              className="flex flex-col justify-between rounded-lg border border-cream-300 bg-cream-50 p-6 dark:border-charcoal-800 dark:bg-charcoal-900"
            >
              <div>
                <div className="flex items-center gap-1 text-gold-600 dark:text-gold-400" aria-label={`${review.rating} out of 5 stars`}>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`h-4 w-4 ${i < review.rating ? 'fill-current' : 'opacity-30'}`}
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <p className="mt-4 text-sm leading-relaxed text-charcoal-800 dark:text-cream-200">
                  “{review.quote}”
                </p>
              </div>
              <div className="mt-6 border-t border-cream-300/80 pt-4 text-xs text-charcoal-700 dark:border-charcoal-800 dark:text-cream-300">
                <p className="font-semibold text-charcoal-900 dark:text-cream-100">
                  {review.guestName}
                </p>
                <p className="mt-0.5">
                  {review.visitContext} · {review.dateLabel}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
