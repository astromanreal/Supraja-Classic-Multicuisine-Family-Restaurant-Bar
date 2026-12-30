import { EditDetailsModal } from './components/EditDetailsModal';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { SiteProvider, useSite } from './context/SiteContext';
import { AboutReviewsPage } from './pages/AboutReviewsPage';
import { ContactLocationPage } from './pages/ContactLocationPage';
import { GalleryOwnerPage } from './pages/GalleryOwnerPage';
import { HomePage } from './pages/HomePage';
import { MenuPage } from './pages/MenuPage';

function AppShell() {
  const { page } = useSite();

  const renderPage = () => {
    switch (page) {
      case 'menu':
        return <MenuPage />;
      case 'gallery':
        return <GalleryOwnerPage />;
      case 'about':
        return <AboutReviewsPage />;
      case 'contact':
        return <ContactLocationPage />;
      case 'home':
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-cream-100 text-charcoal-850 transition-colors duration-200 dark:bg-charcoal-950 dark:text-cream-100">
      <Navbar />
      <main className="flex-1">{renderPage()}</main>
      <Footer showMapStrip={page !== 'contact'} />
      <EditDetailsModal />
    </div>
  );
}

export default function App() {
  return (
    <SiteProvider>
      <AppShell />
    </SiteProvider>
  );
}
