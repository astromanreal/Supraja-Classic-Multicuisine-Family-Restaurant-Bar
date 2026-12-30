import { ArrowRight, ExternalLink, Star } from 'lucide-react';
import { SafeImage } from '../components/SafeImage';
import { useSite } from '../context/SiteContext';
import { MEDIA_ASSETS, SAMPLE_REVIEWS } from '../data/siteConfig';

const PILLARS = [
  {
    number: '01.',
    title: 'Multicuisine Table',
    text: 'Goan coastal curries, clay-oven tandoor breads, saffron dum biryanis, and Indo-Chinese favourites prepared for varied family palates.',
  },
  {
    number: '02.',
    title: 'Calm Family Atmosphere',
    text: 'Thoughtfully spaced booth seating, comfortable lighting, and attentive service suited for grandparents, children, and group dinners.',
  },
  {
    number: '03.',
    title: 'Full-Service Lounge Bar',
    text: 'House mocktails, coastal kokum infusions, chilled pints, and classic spirits served responsibly inside a warm timber lounge.',
  },
  {
    number: '04.',
    title: 'Genuine Goan Hospitality',
    text: 'Clear directions, flexible group arrangements, and approachable hosts committed to making every evening relaxed and memorable.',
  },
];

export function AboutReviewsPage() {
  const { details, navigate } = useSite();

  return (
    <div className="page-enter">
      {/* Header */}
      <section className="border-b border-cream-300 bg-cream-50 py-12 dark:border-charcoal-800 dark:bg-charcoal-900/70 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-medium text-burgundy-700 dark:text-gold-400">
            Our Story &amp; Guest Voices
          </p>
          <h1 className="mt-2 text-4xl font-semibold text-charcoal-900 sm:text-5xl dark:text-cream-50">
            About &amp; Reviews
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-charcoal-700 dark:text-cream-300">
            Learn what defines {details.venueName} in Goa and share your experience with fellow diners on Google Maps.
          </p>
        </div>
      </section>

      {/* Story Split */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-xs font-medium text-burgundy-700 dark:text-gold-400">
              Our Heritage
            </p>
            <h2 className="mt-2 text-3xl font-semibold text-charcoal-900 sm:text-4xl dark:text-cream-50">
              Where coastal flavours meet unhurried evenings
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-charcoal-800 sm:text-base dark:text-cream-200">
              {details.ownerStory}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-charcoal-700 sm:text-base dark:text-cream-300">
              {details.ownerPhilosophy}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => navigate('menu')}
                className="inline-flex h-10 items-center gap-2 rounded-md bg-burgundy-800 px-5 text-sm font-medium text-cream-50 transition-colors hover:bg-burgundy-700 whitespace-nowrap dark:bg-gold-500 dark:text-charcoal-950 dark:hover:bg-gold-400"
              >
                <span>View Menu</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => navigate('contact')}
                className="inline-flex h-10 items-center rounded-md border border-cream-400 px-5 text-sm font-medium text-charcoal-850 transition-colors hover:border-burgundy-700 hover:text-burgundy-800 whitespace-nowrap dark:border-charcoal-700 dark:text-cream-100 dark:hover:border-gold-400 dark:hover:text-gold-300"
              >
                Contact &amp; Directions
              </button>
            </div>
          </div>

          <div className="overflow-hidden rounded-lg border border-cream-300 bg-cream-200 lg:col-span-6 dark:border-charcoal-800 dark:bg-charcoal-850">
            <div className="aspect-[4/3] w-full lg:h-full lg:aspect-auto">
              <SafeImage
                src={MEDIA_ASSETS.heroDining}
                alt="Supraja Classic warm dining room booths and evening lighting"
              />
            </div>
          </div>
        </div>

        {/* 4 Editorial Pillars */}
        <div className="mt-14 grid grid-cols-1 gap-6 border-t border-cream-300 pt-12 sm:grid-cols-2 lg:grid-cols-4 dark:border-charcoal-800">
          {PILLARS.map((pillar) => (
            <div key={pillar.number}>
              <p className="font-display text-xl font-semibold text-burgundy-700 tabular-nums dark:text-gold-400">
                {pillar.number}
              </p>
              <h3 className="mt-1 text-2xl font-semibold text-charcoal-900 dark:text-cream-50">
                {pillar.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-charcoal-700 dark:text-cream-300">
                {pillar.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Reviews Summary & Google Maps Review CTA */}
      <section className="border-y border-cream-300 bg-cream-200/55 py-14 dark:border-charcoal-800 dark:bg-charcoal-900/60 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 rounded-lg border border-cream-300 bg-cream-50 p-6 sm:p-10 lg:grid-cols-12 lg:items-center dark:border-charcoal-800 dark:bg-charcoal-900">
            <div className="lg:col-span-5">
              <p className="text-xs font-medium text-burgundy-700 dark:text-gold-400">
                {details.ratingLabel}
              </p>
              <div className="mt-2 flex items-baseline gap-3">
                <span className="font-display text-6xl font-semibold text-charcoal-900 tabular-nums dark:text-cream-50">
                  {details.ratingScore}
                </span>
                <span className="text-sm text-charcoal-700 dark:text-cream-300">out of 5.0</span>
              </div>
              <div className="mt-2 flex items-center gap-1 text-gold-600 dark:text-gold-400" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-current" />
                ))}
              </div>
              <p className="mt-2 text-sm text-charcoal-700 dark:text-cream-300">
                {details.ratingCount} · Replace with your verified Google Maps rating summary.
              </p>
            </div>

            <div className="flex flex-col gap-4 border-t border-cream-300 pt-6 lg:col-span-7 lg:border-t-0 lg:border-l lg:pl-10 lg:pt-0 dark:border-charcoal-800">
              <h2 className="text-3xl font-semibold text-charcoal-900 dark:text-cream-50">
                Visited us recently?
              </h2>
              <p className="max-w-xl text-sm leading-relaxed text-charcoal-700 dark:text-cream-300">
                Honest feedback helps local families and travellers in Goa discover our kitchen. Share your dining notes or favourite dish directly on Google Maps.
              </p>
              <div>
                <a
                  href={details.reviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center gap-2 rounded-md bg-burgundy-800 px-6 text-sm font-semibold text-cream-50 transition-colors hover:bg-burgundy-700 whitespace-nowrap dark:bg-gold-500 dark:text-charcoal-950 dark:hover:bg-gold-400"
                >
                  <span>Write a Review on Google Maps</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {SAMPLE_REVIEWS.map((review) => (
              <article
                key={review.id}
                className="flex flex-col justify-between rounded-lg border border-cream-300 bg-cream-50 p-6 dark:border-charcoal-800 dark:bg-charcoal-900"
              >
                <div>
                  <div
                    className="flex items-center gap-1 text-gold-600 dark:text-gold-400"
                    aria-label={`${review.rating} out of 5 stars`}
                  >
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
                <div className="mt-6 border-t border-cream-300 pt-4 text-xs text-charcoal-700 dark:border-charcoal-800 dark:text-cream-300">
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
        </div>
      </section>

      {/* Responsible service note */}
      <section className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 lg:px-8">
        <div className="rounded-lg border border-cream-300 bg-cream-50 p-6 dark:border-charcoal-800 dark:bg-charcoal-900">
          <h3 className="text-base font-semibold text-charcoal-900 font-sans dark:text-cream-50">
            {details.responsibleServiceTitle}
          </h3>
          <p className="mt-2 max-w-4xl text-sm leading-relaxed text-charcoal-700 dark:text-cream-300">
            {details.responsibleServiceNotice}
          </p>
        </div>
      </section>
    </div>
  );
}
