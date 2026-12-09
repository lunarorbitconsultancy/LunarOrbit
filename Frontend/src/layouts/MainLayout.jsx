import { motion, useReducedMotion } from 'framer-motion';
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Footer from '../components/layout/Footer';
import Navbar from '../components/layout/Navbar';
import { PAGE_TRANSITION } from '../config/motion';

/**
 * Shared application shell providing skip navigation, sticky Navbar,
 * hash-anchor scroll support across lazy routes, smooth route transitions, and Footer.
 */
export default function MainLayout({ children }) {
  const { pathname, hash } = useLocation();
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }

    const targetId = hash.slice(1);
    let attempts = 0;
    let timerId = null;

    const tryScroll = () => {
      const element = document.getElementById(targetId);
      if (element) {
        element.scrollIntoView({
          behavior: prefersReducedMotion ? 'auto' : 'smooth',
          block: 'start',
        });
        return;
      }

      if (attempts < 10) {
        attempts += 1;
        timerId = window.setTimeout(tryScroll, 60);
      }
    };

    tryScroll();
    return () => {
      if (timerId) window.clearTimeout(timerId);
    };
  }, [pathname, hash, prefersReducedMotion]);

  return (
    <div className="flex min-h-screen flex-col bg-white text-midnight-navy">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-lunar-gold focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-midnight-navy focus:shadow-md"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content" className="flex-1">
        {prefersReducedMotion ? (
          children
        ) : (
          <motion.div
            key={pathname}
            initial={PAGE_TRANSITION.initial}
            animate={PAGE_TRANSITION.animate}
            transition={PAGE_TRANSITION.transition}
          >
            {children}
          </motion.div>
        )}
      </main>

      <Footer />
    </div>
  );
}
