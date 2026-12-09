import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Menu, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { NAV_ITEMS, SITE_INFO } from '../../config/site';
import BrandLogo from '../BrandLogo';
import { Button, Container } from '../ui';

/**
 * Sticky global navigation bar with accessible desktop dropdowns and mobile drawer.
 */
export default function Navbar() {
  const location = useLocation();
  const routeKey = `${location.pathname}${location.hash}`;
  const [isScrolled, setIsScrolled] = useState(false);
  const [openDropdownState, setOpenDropdownState] = useState({ label: null, route: routeKey });
  const [mobileOpenRoute, setMobileOpenRoute] = useState(null);
  const [mobileExpanded, setMobileExpanded] = useState(null);
  const navRef = useRef(null);

  const openDropdown =
    openDropdownState.route === routeKey ? openDropdownState.label : null;
  const mobileOpen = mobileOpenRoute === routeKey;

  const setOpenDropdown = (label) => {
    setOpenDropdownState({ label, route: routeKey });
  };

  const setMobileOpen = (open) => {
    setMobileOpenRoute(open ? routeKey : null);
    if (!open) {
      setMobileExpanded(null);
    }
  };

  // Track scroll state for subtle sticky header elevation
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close dropdowns / mobile menu on Escape or outside click
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpenDropdownState({ label: null, route: '' });
        setMobileOpenRoute(null);
      }
    };

    const handleClickOutside = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setOpenDropdownState({ label: null, route: '' });
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const isRouteActive = (path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname === path || location.pathname.startsWith(`${path}/`);
  };

  return (
    <header
      ref={navRef}
      className={`sticky top-0 z-50 border-b transition-all duration-200 ${
        isScrolled
          ? 'border-midnight-navy/10 bg-white/95 shadow-[0_6px_24px_-6px_rgba(3,11,43,0.08)] backdrop-blur-md'
          : 'border-midnight-navy/8 bg-white'
      }`}
    >
      <Container>
        <div className="flex h-18 items-center justify-between gap-4 lg:h-20">
          <BrandLogo tone="light" />

          {/* Desktop Navigation */}
          <nav aria-label="Main navigation" className="hidden items-center gap-0.5 lg:flex xl:gap-1">
            {NAV_ITEMS.map((item) => {
              const active = isRouteActive(item.to);
              const hasDropdown = Boolean(item.children?.length);
              const isDropdownOpen = openDropdown === item.label;

              if (!hasDropdown) {
                return (
                  <Link
                    key={item.label}
                    to={item.to}
                    aria-current={active ? 'page' : undefined}
                    className={`group relative whitespace-nowrap px-2 py-2 text-[13px] font-medium transition-colors xl:px-3 xl:text-sm ${
                      active
                        ? 'text-midnight-navy font-semibold'
                        : 'text-secondary-navy hover:text-midnight-navy'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-2 bottom-0.5 h-0.5 rounded-full bg-lunar-gold transition-transform duration-200 origin-left xl:inset-x-3 ${
                        active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                      }`}
                    />
                  </Link>
                );
              }

              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(item.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                  onBlur={(event) => {
                    if (!event.currentTarget.contains(event.relatedTarget)) {
                      setOpenDropdown(null);
                    }
                  }}
                >
                  <div className="flex items-center">
                    <Link
                      to={item.to}
                      aria-current={active ? 'page' : undefined}
                      className={`group relative inline-flex items-center gap-1 whitespace-nowrap px-2 py-2 text-[13px] font-medium transition-colors xl:px-3 xl:text-sm ${
                        active
                          ? 'text-midnight-navy font-semibold'
                          : 'text-secondary-navy hover:text-midnight-navy'
                      }`}
                    >
                      <span>{item.label}</span>
                      <span
                        aria-hidden="true"
                        className={`absolute inset-x-2 bottom-0.5 h-0.5 rounded-full bg-lunar-gold transition-transform duration-200 origin-left xl:inset-x-3 ${
                          active || isDropdownOpen
                            ? 'scale-x-100'
                            : 'scale-x-0 group-hover:scale-x-100'
                        }`}
                      />
                    </Link>

                    <button
                      type="button"
                      aria-label={`Toggle ${item.label} menu`}
                      aria-expanded={isDropdownOpen}
                      aria-haspopup="true"
                      onClick={() =>
                        setOpenDropdown(isDropdownOpen ? null : item.label)
                      }
                      className=" -ml-1.5 rounded p-1 text-secondary-navy/70 transition-colors hover:text-midnight-navy"
                    >
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-200 ${
                          isDropdownOpen ? 'rotate-180 text-midnight-navy' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </div>

                  <AnimatePresence>
                    {isDropdownOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 4 }}
                        transition={{ duration: 0.16 }}
                        className="absolute left-0 top-full pt-2"
                      >
                        <div className="w-72 rounded-xl border border-midnight-navy/10 bg-white p-2 shadow-[0_14px_36px_-6px_rgba(3,11,43,0.14)]">
                          {item.children.map((subItem) => (
                            <Link
                              key={subItem.label}
                              to={subItem.to}
                              onClick={() => setOpenDropdown(null)}
                              className="group/item block rounded-lg px-3.5 py-2.5 transition-colors hover:bg-surface-light"
                            >
                              <div className="flex items-center justify-between">
                                <span className="text-sm font-semibold text-midnight-navy group-hover/item:text-orbit-cyan-dark">
                                  {subItem.label}
                                </span>
                                <span
                                  aria-hidden="true"
                                  className="h-1.5 w-1.5 rounded-full bg-lunar-gold opacity-0 transition-opacity group-hover/item:opacity-100"
                                />
                              </div>
                              {subItem.description && (
                                <p className="mt-0.5 text-xs leading-snug text-secondary-navy/75">
                                  {subItem.description}
                                </p>
                              )}
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </nav>

          {/* Desktop CTA + Mobile Menu Toggle */}
          <div className="flex items-center gap-3">
            <div className="hidden sm:block">
              <Button
                to={SITE_INFO.primaryCta.to}
                variant="primary"
                size="sm"
                className="whitespace-nowrap"
              >
                {SITE_INFO.primaryCta.label}
              </Button>
            </div>

            <button
              type="button"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-midnight-navy/15 text-midnight-navy transition-colors hover:bg-surface-light lg:hidden"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </Container>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="max-h-[calc(100vh-4.5rem)] overflow-y-auto border-t border-midnight-navy/10 bg-white lg:hidden"
          >
            <Container className="py-4">
              <ul className="space-y-1">
                {NAV_ITEMS.map((item) => {
                  const active = isRouteActive(item.to);
                  const hasChildren = Boolean(item.children?.length);
                  const isExpanded = mobileExpanded === item.label;

                  return (
                    <li key={item.label} className="border-b border-midnight-navy/5 last:border-b-0">
                      <div className="flex items-center justify-between">
                        <Link
                          to={item.to}
                          aria-current={active ? 'page' : undefined}
                          onClick={() => setMobileOpen(false)}
                          className={`flex-1 py-3 text-base font-medium ${
                            active
                              ? 'font-semibold text-midnight-navy'
                              : 'text-secondary-navy hover:text-midnight-navy'
                          }`}
                        >
                          <span className="inline-flex items-center gap-2">
                            {active && (
                              <span
                                aria-hidden="true"
                                className="h-1.5 w-1.5 rounded-full bg-lunar-gold"
                              />
                            )}
                            <span>{item.label}</span>
                          </span>
                        </Link>

                        {hasChildren && (
                          <button
                            type="button"
                            aria-label={`Expand ${item.label}`}
                            aria-expanded={isExpanded}
                            onClick={() =>
                              setMobileExpanded(isExpanded ? null : item.label)
                            }
                            className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-secondary-navy hover:bg-surface-light"
                          >
                            <ChevronDown
                              className={`h-4 w-4 transition-transform duration-200 ${
                                isExpanded ? 'rotate-180' : ''
                              }`}
                              aria-hidden="true"
                            />
                          </button>
                        )}
                      </div>

                      {hasChildren && isExpanded && (
                        <ul className="mb-3 space-y-1 rounded-lg bg-surface-light p-2">
                          {item.children.map((subItem) => (
                            <li key={subItem.label}>
                              <Link
                                to={subItem.to}
                                onClick={() => setMobileOpen(false)}
                                className="block rounded-md px-3 py-2 text-sm font-medium text-secondary-navy hover:bg-white hover:text-midnight-navy"
                              >
                                {subItem.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </li>
                  );
                })}
              </ul>

              <div className="mt-4 pt-2 sm:hidden">
                <Button
                  to={SITE_INFO.primaryCta.to}
                  variant="primary"
                  size="md"
                  className="w-full"
                  onClick={() => setMobileOpen(false)}
                >
                  {SITE_INFO.primaryCta.label}
                </Button>
              </div>
            </Container>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
