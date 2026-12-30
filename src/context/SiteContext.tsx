import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { DEFAULT_MENU_ITEMS, DEFAULT_SITE_DETAILS } from '../data/siteConfig';
import type { MenuCategoryId, MenuItem, PageId, SiteDetails } from '../types';

const THEME_STORAGE_KEY = 'supraja-theme';
const DETAILS_STORAGE_KEY = 'supraja-site-details-v1';
const MENU_STORAGE_KEY = 'supraja-menu-items-v1';

interface SiteContextValue {
  page: PageId;
  navigate: (nextPage: PageId, menuCategory?: MenuCategoryId) => void;
  menuCategory: MenuCategoryId;
  setMenuCategory: (cat: MenuCategoryId) => void;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  details: SiteDetails;
  updateDetails: (partial: Partial<SiteDetails>) => void;
  menuItems: MenuItem[];
  updateMenuPrice: (id: string, price: number) => void;
  resetEditableData: () => void;
  isEditorOpen: boolean;
  setIsEditorOpen: (open: boolean) => void;
}

const VALID_PAGES: PageId[] = ['home', 'menu', 'gallery', 'about', 'contact'];

function getInitialPage(): PageId {
  const hash = window.location.hash.replace('#', '').split('?')[0].toLowerCase();
  if (VALID_PAGES.includes(hash as PageId)) {
    return hash as PageId;
  }
  return 'home';
}

function getInitialTheme(): 'light' | 'dark' {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'dark' || saved === 'light') {
      return saved;
    }
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
  } catch {
    // Ignore storage access errors
  }
  return 'light';
}

function getInitialDetails(): SiteDetails {
  try {
    const raw = localStorage.getItem(DETAILS_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<SiteDetails>;
      return {
        ...DEFAULT_SITE_DETAILS,
        ...parsed,
        // Keep exact coordinates and official embed URL pinned safely
        lat: DEFAULT_SITE_DETAILS.lat,
        lng: DEFAULT_SITE_DETAILS.lng,
        mapEmbedUrl: DEFAULT_SITE_DETAILS.mapEmbedUrl,
        directionsUrl: DEFAULT_SITE_DETAILS.directionsUrl,
        reviewUrl: DEFAULT_SITE_DETAILS.reviewUrl,
      };
    }
  } catch {
    // Fall back to default placeholders
  }
  return DEFAULT_SITE_DETAILS;
}

function getInitialMenu(): MenuItem[] {
  try {
    const raw = localStorage.getItem(MENU_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as MenuItem[];
      if (Array.isArray(parsed) && parsed.length === DEFAULT_MENU_ITEMS.length) {
        return parsed;
      }
    }
  } catch {
    // Fall back to default menu
  }
  return DEFAULT_MENU_ITEMS;
}

const SiteContext = createContext<SiteContextValue | null>(null);

export function SiteProvider({ children }: { children: ReactNode }) {
  const [page, setPage] = useState<PageId>(getInitialPage);
  const [menuCategory, setMenuCategory] = useState<MenuCategoryId>('all');
  const [theme, setTheme] = useState<'light' | 'dark'>(getInitialTheme);
  const [details, setDetails] = useState<SiteDetails>(getInitialDetails);
  const [menuItems, setMenuItems] = useState<MenuItem[]>(getInitialMenu);
  const [isEditorOpen, setIsEditorOpen] = useState(false);

  // Sync theme class on <html> and persist preference
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  // Listen for browser back/forward hash navigation
  useEffect(() => {
    const handleHashChange = () => {
      const next = getInitialPage();
      setPage(next);
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Keep SEO document title accurate per page
  useEffect(() => {
    const titles: Record<PageId, string> = {
      home: `${details.shortName} – Multicuisine Family Restaurant & Bar, Goa`,
      menu: `Menu – ${details.shortName} Multicuisine Restaurant & Bar, Goa`,
      gallery: `Gallery & Owner – ${details.shortName}, Goa`,
      about: `About & Reviews – ${details.shortName}, Goa`,
      contact: `Contact & Location – ${details.shortName}, Goa`,
    };
    document.title = titles[page];
  }, [page, details.shortName]);

  const navigate = (nextPage: PageId, category?: MenuCategoryId) => {
    if (category) {
      setMenuCategory(category);
    }
    setPage(nextPage);
    if (window.location.hash !== `#${nextPage}`) {
      window.location.hash = nextPage;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const updateDetails = (partial: Partial<SiteDetails>) => {
    setDetails((prev) => {
      const next = { ...prev, ...partial };
      try {
        localStorage.setItem(DETAILS_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const updateMenuPrice = (id: string, price: number) => {
    const safePrice = Number.isFinite(price) && price >= 0 ? Math.round(price) : 0;
    setMenuItems((prev) => {
      const next = prev.map((item) => (item.id === id ? { ...item, price: safePrice } : item));
      try {
        localStorage.setItem(MENU_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const resetEditableData = () => {
    setDetails(DEFAULT_SITE_DETAILS);
    setMenuItems(DEFAULT_MENU_ITEMS);
    try {
      localStorage.removeItem(DETAILS_STORAGE_KEY);
      localStorage.removeItem(MENU_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <SiteContext.Provider
      value={{
        page,
        navigate,
        menuCategory,
        setMenuCategory,
        theme,
        toggleTheme,
        details,
        updateDetails,
        menuItems,
        updateMenuPrice,
        resetEditableData,
        isEditorOpen,
        setIsEditorOpen,
      }}
    >
      {children}
    </SiteContext.Provider>
  );
}

export function useSite() {
  const ctx = useContext(SiteContext);
  if (!ctx) {
    throw new Error('useSite must be used inside SiteProvider');
  }
  return ctx;
}
