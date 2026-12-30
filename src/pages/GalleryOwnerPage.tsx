import { ChevronLeft, ChevronRight, Image as ImageIcon, MessageCircle, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { SafeImage } from '../components/SafeImage';
import { useSite } from '../context/SiteContext';
import { GALLERY_CATEGORIES, GALLERY_ITEMS, MEDIA_ASSETS } from '../data/siteConfig';
import type { GalleryCategoryId } from '../types';

export function GalleryOwnerPage() {
  const { details, navigate } = useSite();
  const [selectedCategory, setSelectedCategory] = useState<GalleryCategoryId>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleItems = useMemo(() => {
    if (selectedCategory === 'all') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  const activeItem = lightboxIndex !== null ? visibleItems[lightboxIndex] ?? null : null;

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleItems.length,
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + visibleItems.length) % visibleItems.length,
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex, visibleItems.length]);

  const whatsappHref = `https://wa.me/${details.whatsappNumber.replace(/\D/g, '')}?text=${encodeURIComponent(
    'Hello Supraja Classic, I would like to inquire about hosting a family event.',
  )}`;

  const categoryLabel = (cat: string) => {
    switch (cat) {
      case 'dining':
        return 'Dining';
      case 'bar':
        return 'Bar';
      case 'exterior':
        return 'Exterior';
      case 'events':
        return 'Family Events';
      default:
        return cat;
    }
  };

  return (
    <div className="page-enter">
      {/* Header */}
      <section className="border-b border-cream-300 bg-cream-50 py-12 dark:border-charcoal-800 dark:bg-charcoal-900/70 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-medium text-burgundy-700 dark:text-gold-400">
            Hospitality &amp; Spaces
          </p>
          <h1 className="mt-2 text-4xl font-semibold text-charcoal-900 sm:text-5xl dark:text-cream-50">
            Gallery &amp; Owner Story
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-charcoal-700 dark:text-cream-300">
            Meet the host behind {details.shortName} and browse photos across our dining room, lounge bar, exterior facade, and family celebration spaces.
          </p>
        </div>
      </section>

      {/* Dedicated Owner Story Section */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          <div className="overflow-hidden rounded-lg border border-cream-300 bg-cream-200 lg:col-span-5 dark:border-charcoal-800 dark:bg-charcoal-850">
            <div className="aspect-[3/4] w-full lg:h-full lg:aspect-auto">
              <SafeImage
                src={MEDIA_ASSETS.ownerPortrait}
                alt={`${details.ownerName} portrait placeholder`}
                objectPosition="center 18%"
              />
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-lg border border-cream-300 bg-cream-50 p-6 sm:p-10 lg:col-span-7 dark:border-charcoal-800 dark:bg-charcoal-900">
            <div>
              <p className="text-xs font-medium text-burgundy-700 dark:text-gold-400">
                Owner Story · Editable Profile
              </p>
              <h2 className="mt-2 text-3xl font-semibold text-charcoal-900 sm:text-4xl dark:text-cream-50">
                {details.ownerName}
              </h2>
              <p className="mt-1 text-sm font-medium text-charcoal-700 dark:text-cream-300">
                {details.ownerRole}
              </p>

              <blockquote className="mt-6 font-display text-2xl leading-snug text-burgundy-800 italic dark:text-gold-300">
                {details.ownerGreeting}
              </blockquote>

              <div className="mt-6 space-y-4 text-sm leading-relaxed text-charcoal-800 dark:text-cream-200">
                <p>{details.ownerStory}</p>
                <p>
                  <span className="font-semibold text-charcoal-900 dark:text-cream-50">
                    Our approach:{' '}
                  </span>
                  {details.ownerPhilosophy}
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3 border-t border-cream-300 pt-6 dark:border-charcoal-800">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-2 rounded-md bg-burgundy-800 px-5 text-sm font-medium text-cream-50 transition-colors hover:bg-burgundy-700 whitespace-nowrap dark:bg-gold-500 dark:text-charcoal-950 dark:hover:bg-gold-400"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Plan a Family Event</span>
              </a>
              <button
                type="button"
                onClick={() => navigate('contact')}
                className="inline-flex h-10 items-center rounded-md border border-cream-400 px-5 text-sm font-medium text-charcoal-850 transition-colors hover:border-burgundy-700 hover:text-burgundy-800 whitespace-nowrap dark:border-charcoal-700 dark:text-cream-100 dark:hover:border-gold-400 dark:hover:text-gold-300"
              >
                Book a Table
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Filterable Lightbox Photo Grid */}
      <section className="mx-auto max-w-7xl px-4 pb-6 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 border-t border-cream-300 pt-12 sm:flex-row sm:items-end sm:justify-between dark:border-charcoal-800">
          <div>
            <p className="text-xs font-medium text-burgundy-700 dark:text-gold-400">
              Click any tile to enlarge
            </p>
            <h2 className="mt-1 text-3xl font-semibold text-charcoal-900 sm:text-4xl dark:text-cream-50">
              Photo Gallery
            </h2>
          </div>

          <div role="tablist" aria-label="Gallery categories" className="flex flex-wrap gap-2">
            {GALLERY_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setSelectedCategory(cat.id);
                    setLightboxIndex(null);
                  }}
                  className={`h-9 rounded-md px-3.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 sm:text-sm ${
                    active
                      ? 'bg-burgundy-800 text-cream-50 dark:bg-gold-500 dark:text-charcoal-950'
                      : 'border border-cream-300 bg-cream-50 text-charcoal-800 hover:bg-cream-200 dark:border-charcoal-700 dark:bg-charcoal-900 dark:text-cream-200 dark:hover:bg-charcoal-850'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {visibleItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              className="group flex flex-col overflow-hidden rounded-lg border border-cream-300 bg-cream-50 text-left transition-transform duration-200 hover:-translate-y-1 dark:border-charcoal-800 dark:bg-charcoal-900"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-cream-200 dark:bg-charcoal-850">
                {item.isTypographicCard || !item.image ? (
                  <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-burgundy-900 via-burgundy-800 to-charcoal-900 p-5 text-cream-50">
                    <div className="flex items-center justify-between text-xs text-gold-300">
                      <span>{item.accentLabel}</span>
                      <ImageIcon className="h-4 w-4 opacity-80" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-display text-2xl font-medium leading-tight">
                        {item.title}
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-cream-200">
                        {item.detailLine}
                      </p>
                    </div>
                  </div>
                ) : (
                  <SafeImage
                    src={item.image}
                    alt={item.title}
                    objectPosition={item.objectPosition}
                    className={`transition-transform duration-300 ${
                      item.imageClass
                        ? `${item.imageClass} group-hover:scale-[1.8]`
                        : 'group-hover:scale-[1.04]'
                    }`}
                  />
                )}
              </div>

              <div className="flex flex-1 flex-col p-4">
                <p className="text-xs font-medium text-burgundy-700 dark:text-gold-400">
                  {categoryLabel(item.category)}
                </p>
                <h3 className="mt-1 text-xl font-semibold text-charcoal-900 dark:text-cream-50">
                  {item.title}
                </h3>
                <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-charcoal-700 dark:text-cream-300">
                  {item.caption}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Lightbox Modal */}
      {activeItem && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal-950/88 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative flex w-full max-w-4xl flex-col overflow-hidden rounded-lg border border-cream-200/15 bg-charcoal-900 text-cream-50 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-cream-100/10 px-5 py-3.5">
              <div>
                <p className="text-xs text-gold-300">{categoryLabel(activeItem.category)}</p>
                <h3 className="font-display text-2xl font-semibold text-cream-50">
                  {activeItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-cream-100/20 text-cream-100 hover:bg-cream-100/10"
                aria-label="Close lightbox"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative aspect-[16/10] w-full overflow-hidden bg-charcoal-950">
              {activeItem.isTypographicCard || !activeItem.image ? (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-burgundy-900 via-charcoal-900 to-charcoal-950 p-10 text-center">
                  <ImageIcon className="h-10 w-10 text-gold-400" aria-hidden="true" />
                  <p className="mt-4 font-display text-3xl text-cream-50">{activeItem.title}</p>
                  <p className="mt-2 max-w-md text-sm text-cream-200">{activeItem.detailLine}</p>
                </div>
              ) : (
                <SafeImage
                  src={activeItem.image}
                  alt={activeItem.title}
                  objectPosition={activeItem.objectPosition}
                  className={activeItem.imageClass || ''}
                />
              )}

              {visibleItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + visibleItems.length) % visibleItems.length,
                      )
                    }
                    className="absolute left-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-md bg-charcoal-950/75 text-cream-50 transition-colors hover:bg-charcoal-950"
                    aria-label="Previous photo"
                  >
                    <ChevronLeft className="h-6 w-6" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightboxIndex((lightboxIndex + 1) % visibleItems.length)}
                    className="absolute right-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-md bg-charcoal-950/75 text-cream-50 transition-colors hover:bg-charcoal-950"
                    aria-label="Next photo"
                  >
                    <ChevronRight className="h-6 w-6" />
                  </button>
                </>
              )}
            </div>

            <div className="flex flex-col gap-2 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-cream-200">{activeItem.caption}</p>
              <p className="text-xs text-cream-400 tabular-nums shrink-0">
                {lightboxIndex + 1} / {visibleItems.length}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
