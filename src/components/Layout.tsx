import { Outlet, useLocation } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import WhatsAppFloat from './WhatsAppFloat';
import ScrollProgress from './ScrollProgress';
import { BackToTop } from './InteractiveChrome';
import { useLanguage } from '@/hooks/useLanguage';

export default function Layout() {
  const { t } = useLanguage();
  const { pathname } = useLocation();
  return (
    <div className="relative min-h-screen bg-white transition-colors dark:bg-navy-950">
      <ScrollProgress />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[70] focus:rounded-xl focus:bg-navy-950 focus:px-4 focus:py-2.5 focus:font-bold focus:text-white"
      >
        {t('মূল বিষয়বস্তুতে যান', 'Skip to main content')}
      </a>
      <Header />
      <main id="main-content">
        {/* Keyed by route so each page fades + rises in on navigation
            instead of popping in after the lazy chunk loads. */}
        <div key={pathname} className="page-enter">
          <Outlet />
        </div>
      </main>
      <Footer />
      <WhatsAppFloat />
      <BackToTop />
    </div>
  );
}
