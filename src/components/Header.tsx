import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { lenis } from '../lib/lenisInstance';
import { STUDIO } from '../data/site';

const NAV_ITEMS = ['Work', 'Services', 'About', 'Blog', 'Contact'];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';
  const menuRef = useRef<HTMLDivElement>(null);
  const hamburgerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
      setTimeout(() => {
        const first = menuRef.current?.querySelector<HTMLElement>('a, button');
        first?.focus();
      }, 50);
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        hamburgerRef.current?.focus();
        return;
      }
      if (e.key !== 'Tab' || !menuRef.current) return;
      const focusable: HTMLElement[] = Array.from(
        menuRef.current.querySelectorAll('a[href], button:not([disabled])'),
      );
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [menuOpen]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    setMenuOpen(false);
    if (isHome) {
      e.preventDefault();
      const scrollToTarget = () => {
        const el = document.querySelector(targetId);
        if (el) {
          lenis.scrollTo(el as HTMLElement, { immediate: true, offset: 0 });
          window.history.pushState(null, '', targetId);
        } else {
          requestAnimationFrame(scrollToTarget);
        }
      };
      scrollToTarget();
    }
  };

  const navLinkClass = 'text-[0.9375rem] text-ink-2 hover:text-ink transition-colors';

  const navLink = (item: string) => {
    const hash = `#${item.toLowerCase()}`;
    return isHome ? (
      <a key={item} href={hash} onClick={(e) => handleNavClick(e, hash)} className={navLinkClass}>
        {item}
      </a>
    ) : (
      <Link key={item} to={`/${hash}`} onClick={() => setMenuOpen(false)} className={navLinkClass}>
        {item}
      </Link>
    );
  };

  return (
    <>
      <header
        className={`header-slide-in fixed top-0 left-0 w-full z-50 transition-[background-color,border-color,padding] duration-500 border-b ${
          scrolled ? 'py-3 bg-base/80 backdrop-blur-md border-line' : 'py-6 bg-transparent border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center gap-6">
          <Link
            to="/"
            className="flex items-center gap-3 shrink-0"
            aria-label="Canvex Studio, home"
            onClick={() => {
              window.scrollTo({ top: 0, behavior: 'auto' });
              if (lenis) lenis.scrollTo(0, { immediate: true });
            }}
          >
            <img
              src="/canvex-logo.webp"
              width={512}
              height={459}
              decoding="async"
              alt=""
              className="h-10 w-auto md:h-11"
            />
          </Link>

          <nav aria-label="Main" className="hidden md:flex items-center gap-8">
            {NAV_ITEMS.map(navLink)}
          </nav>

          <div className="flex items-center gap-3">
            <a href={STUDIO.bookingUrl} target="_blank" rel="noopener noreferrer" className="hidden md:inline-flex btn btn-primary min-h-0 py-2.5 px-5 text-sm">
              Book a call
            </a>
            <button
              ref={hamburgerRef}
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              className="md:hidden p-3 -mr-3 rounded-full text-ink"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
            >
              {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div
          key="mobile-menu"
          id="mobile-nav"
          ref={menuRef}
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
          className="mobile-menu-enter fixed inset-0 z-40 flex flex-col bg-base pt-28 px-6 pb-10"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-2">
            {NAV_ITEMS.map((item) => {
              const hash = `#${item.toLowerCase()}`;
              return isHome ? (
                <a
                  key={item}
                  href={hash}
                  onClick={(e) => handleNavClick(e, hash)}
                  className="t-h2 py-4 border-b border-line hover:text-accent transition-colors"
                >
                  {item}
                </a>
              ) : (
                <Link
                  key={item}
                  to={`/${hash}`}
                  onClick={() => setMenuOpen(false)}
                  className="t-h2 py-4 border-b border-line hover:text-accent transition-colors"
                >
                  {item}
                </Link>
              );
            })}
          </nav>

          <div className="mt-auto">
            <a href={STUDIO.bookingUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary w-full">
              Book a strategy call
            </a>
            <p className="text-center text-sm text-ink-3 mt-4">Free 30-minute call · No pitch deck</p>
          </div>
        </div>
      )}
    </>
  );
}
