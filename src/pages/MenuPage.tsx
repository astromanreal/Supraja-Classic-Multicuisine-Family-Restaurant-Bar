import { PenLine, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useSite } from '../context/SiteContext';
import { MENU_CATEGORIES } from '../data/siteConfig';
import type { DietaryType } from '../types';

const DIETARY_LABELS: Record<DietaryType, string> = {
  veg: 'Vegetarian',
  'non-veg': 'Non-Veg',
  seafood: 'Seafood',
  beverage: 'Beverage',
};

export function MenuPage() {
  const { menuItems, menuCategory, setMenuCategory, details, setIsEditorOpen } = useSite();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return menuItems.filter((item) => {
      const matchesCat = menuCategory === 'all' || item.category === menuCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      );
    });
  }, [menuItems, menuCategory, searchQuery]);

  const activeCategoryLabel =
    MENU_CATEGORIES.find((c) => c.id === menuCategory)?.label ?? 'All Dishes';

  return (
    <div className="page-enter">
      {/* Page Header */}
      <section className="border-b border-cream-300 bg-cream-50 py-12 dark:border-charcoal-800 dark:bg-charcoal-900/70 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-burgundy-700 dark:text-gold-400">
                Multicuisine Menu · Prices in INR (₹)
              </p>
              <h1 className="mt-2 text-4xl font-semibold text-charcoal-900 sm:text-5xl dark:text-cream-50">
                Kitchen &amp; Lounge Bar
              </h1>
              <p className="mt-3 text-base leading-relaxed text-charcoal-700 dark:text-cream-300">
                Explore starters, Goan seafood, clay-oven tandoor breads, biryanis, lounge bites, and beverages. Sample prices are editable placeholders.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setIsEditorOpen(true)}
              className="inline-flex h-10 items-center justify-center gap-2 self-start rounded-md border border-burgundy-800/35 bg-cream-100 px-4 text-xs font-medium text-burgundy-800 transition-colors hover:bg-burgundy-800 hover:text-cream-50 whitespace-nowrap md:self-auto dark:border-gold-400/40 dark:bg-charcoal-950 dark:text-gold-300 dark:hover:bg-gold-500 dark:hover:text-charcoal-950"
            >
              <PenLine className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Edit Prices in ₹</span>
            </button>
          </div>
        </div>
      </section>

      {/* Filters & Search */}
      <section className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="tablist"
            aria-label="Menu categories"
            className="flex flex-wrap gap-2"
          >
            {MENU_CATEGORIES.map((category) => {
              const active = menuCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setMenuCategory(category.id)}
                  className={`h-10 rounded-md px-3.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 sm:text-sm ${
                    active
                      ? 'bg-burgundy-800 text-cream-50 dark:bg-gold-500 dark:text-charcoal-950'
                      : 'border border-cream-300 bg-cream-50 text-charcoal-800 hover:border-burgundy-700/40 hover:bg-cream-200 dark:border-charcoal-700 dark:bg-charcoal-900 dark:text-cream-200 dark:hover:border-gold-400/50 dark:hover:bg-charcoal-850'
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72 shrink-0">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal-700/70 dark:text-cream-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search dishes..."
              aria-label="Search menu items"
              className="h-10 w-full rounded-md border border-cream-300 bg-cream-50 pl-9 pr-3 text-sm text-charcoal-900 placeholder:text-charcoal-700/60 focus:border-burgundy-700 focus:outline-none dark:border-charcoal-700 dark:bg-charcoal-900 dark:text-cream-100 dark:placeholder:text-cream-400/70 dark:focus:border-gold-400"
            />
          </div>
        </div>

        {/* Summary line */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-b border-cream-300 pb-3 text-xs text-charcoal-700 dark:border-charcoal-800 dark:text-cream-300">
          <p>
            Showing <span className="font-semibold text-charcoal-900 tabular-nums dark:text-cream-100">{filteredItems.length}</span>{' '}
            {filteredItems.length === 1 ? 'item' : 'items'} in {activeCategoryLabel}
          </p>
          <p>*Taxes extra as applicable · Placeholder pricing</p>
        </div>

        {/* Menu Grid */}
        {filteredItems.length === 0 ? (
          <div className="mt-8 rounded-lg border border-cream-300 bg-cream-50 p-10 text-center dark:border-charcoal-800 dark:bg-charcoal-900">
            <p className="font-display text-2xl text-charcoal-900 dark:text-cream-100">
              No dishes matched “{searchQuery}”
            </p>
            <p className="mt-2 text-sm text-charcoal-700 dark:text-cream-300">
              Try a different keyword or switch back to All Dishes.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setMenuCategory('all');
              }}
              className="mt-5 inline-flex h-10 items-center rounded-md bg-burgundy-800 px-5 text-sm font-medium text-cream-50 hover:bg-burgundy-700 dark:bg-gold-500 dark:text-charcoal-950"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
            {filteredItems.map((item) => (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-lg border border-cream-300 bg-cream-50 p-5 transition-colors hover:border-burgundy-700/35 dark:border-charcoal-800 dark:bg-charcoal-900 dark:hover:border-gold-400/40"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <h2 className="text-2xl font-semibold text-charcoal-900 dark:text-cream-50">
                      {item.name}
                    </h2>
                    <p className="mt-1 flex flex-wrap items-center gap-x-2 text-xs text-burgundy-700 dark:text-gold-400">
                      <span>{DIETARY_LABELS[item.dietary]}</span>
                      {item.spiceNote && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>{item.spiceNote}</span>
                        </>
                      )}
                      {item.servingNote && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>{item.servingNote}</span>
                        </>
                      )}
                    </p>
                  </div>

                  <p className="font-display text-2xl font-semibold text-burgundy-800 tabular-nums whitespace-nowrap shrink-0 dark:text-gold-300">
                    ₹{item.price}*
                  </p>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-charcoal-700 dark:text-cream-300">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        )}

        {/* Responsible service banner */}
        <div className="mt-12 rounded-lg border border-cream-300 bg-cream-200/60 p-6 dark:border-charcoal-800 dark:bg-charcoal-900">
          <h3 className="text-lg font-semibold text-charcoal-900 font-sans dark:text-cream-50">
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
