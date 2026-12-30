export type PageId = 'home' | 'menu' | 'gallery' | 'about' | 'contact';

export type MenuCategoryId =
  | 'all'
  | 'starters'
  | 'mains'
  | 'tandoor'
  | 'rice'
  | 'seafood'
  | 'lounge-bites'
  | 'beverages';

export type GalleryCategoryId = 'all' | 'dining' | 'bar' | 'exterior' | 'events';

export type DietaryType = 'veg' | 'non-veg' | 'seafood' | 'beverage';

export interface MenuItem {
  id: string;
  name: string;
  category: Exclude<MenuCategoryId, 'all'>;
  description: string;
  price: number;
  dietary: DietaryType;
  featured?: boolean;
  spiceNote?: string;
  servingNote?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategoryId, 'all'>;
  caption: string;
  image?: string;
  imageClass?: string;
  objectPosition?: string;
  isTypographicCard?: boolean;
  accentLabel?: string;
  detailLine?: string;
}

export interface ReviewItem {
  id: string;
  guestName: string;
  visitContext: string;
  rating: number;
  dateLabel: string;
  quote: string;
}

export interface SiteDetails {
  venueName: string;
  shortName: string;
  tagline: string;
  subTagline: string;
  phoneDisplay: string;
  phoneHref: string;
  whatsappNumber: string;
  whatsappMessage: string;
  email: string;
  addressLine1: string;
  addressLine2: string;
  hoursPrimary: string;
  hoursBar: string;
  hoursNote: string;
  ratingScore: string;
  ratingCount: string;
  ratingLabel: string;
  ownerName: string;
  ownerRole: string;
  ownerGreeting: string;
  ownerStory: string;
  ownerPhilosophy: string;
  responsibleServiceTitle: string;
  responsibleServiceNotice: string;
  parkingNote: string;
  coordinatesLabel: string;
  lat: number;
  lng: number;
  mapEmbedUrl: string;
  directionsUrl: string;
  reviewUrl: string;
}

export interface ReservationFormState {
  name: string;
  phone: string;
  date: string;
  time: string;
  guests: string;
  seating: string;
  notes: string;
}
