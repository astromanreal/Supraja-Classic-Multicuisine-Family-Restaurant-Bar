import { Menu, Moon, Sun, X } from 'lucide-react';
import { useState } from 'react';
import { useSite } from '../context/SiteContext';
import type { PageId } from '../types';

const NAV_LINKS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'menu', label: 'Menu' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar() {
  const { page, navigate, theme, toggleTheme, details } = useSite();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (id: PageId) => {
    navigate(id);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-cream-300/90 bg-cream-50/95 backdrop-blur-md transition-colors duration-200 dark:border-charcoal-800 dark:bg-charcoal-950/95">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line brand wordmark */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="font-display text-2xl font-semibold tracking-tight text-burgundy-800 transition-colors hover:text-burgundy-600 whitespace-nowrap shrink-0 dark:text-gold-300 dark:hover:text-gold-400"
          aria-label={`${details.shortName} Home`}
        >
          {details.shortName}
        </button>

        {/* Zone 2: 5 clean single-line navigation links */}
        <nav aria-label="Main navigation" className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((link) => {
            const active = page === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => handleNav(link.id)}
                className={`relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'text-burgundy-800 dark:text-gold-300'
                    : 'text-charcoal-700 hover:text-burgundy-800 dark:text-cream-300 dark:hover:text-cream-50'
                }`}
                aria-current={active ? 'page' : undefined}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-px transition-opacity duration-200 ${
                    active
                      ? 'bg-burgundy-800 opacity-100 dark:bg-gold-400'
                      : 'bg-transparent opacity-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Prominent Light/Dark toggle + mobile drawer trigger */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            aria-pressed={theme === 'dark'}
            className="inline-flex h-10 items-center gap-2 rounded-md border border-cream-400/80 bg-cream-200/80 px-3 text-xs font-medium text-charcoal-850 transition-colors hover:border-burgundy-700/50 hover:bg-cream-200 whitespace-nowrap shrink-0 dark:border-gold-500/40 dark:bg-charcoal-850 dark:text-cream-100 dark:hover:border-gold-400/70 dark:hover:bg-charcoal-800"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="h-4 w-4 text-gold-400" aria-hidden="true" />
                <span>Light Mode</span>
              </>
            ) : (
              <>
                <Moon className="h-4 w-4 text-burgundy-800" aria-hidden="true" />
                <span>Dark Mode</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-cream-300 text-charcoal-850 transition-colors hover:bg-cream-200 md:hidden dark:border-charcoal-700 dark:text-cream-100 dark:hover:bg-charcoal-800"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-cream-300 bg-cream-50 px-4 py-3 md:hidden dark:border-charcoal-800 dark:bg-charcoal-950"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const active = page === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => handleNav(link.id)}
                  className={`flex h-11 items-center justify-between rounded-md px-3 text-left text-sm font-medium transition-colors ${
                    active
                      ? 'bg-burgundy-800 text-cream-50 dark:bg-burgundy-700 dark:text-cream-50'
                      : 'text-charcoal-800 hover:bg-cream-200 dark:text-cream-200 dark:hover:bg-charcoal-850'
                  }`}
                  aria-current={active ? 'page' : undefined}
                >
                  <span>{link.label}</span>
                  {active && <span className="text-xs opacity-80">Current</span>}
                </button>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
