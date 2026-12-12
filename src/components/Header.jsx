'use client';

import { useEffect, useState, useCallback, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
// theme removed
import { useTranslation } from '@/providers/I18nProvider';
import styles from './Header.module.css';
import QuickSearch from './QuickSearch';
import ScrollProgress from './ScrollProgress';

export default function Header() {
  const pathname = usePathname();
  // dark mode only
  const { t, lang } = useTranslation();
  
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuClosing, setMenuClosing] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setScrolled(currentScrollY > 50);
      
      if (currentScrollY > lastScrollY.current && currentScrollY > 100 && !menuOpen) {
        setHidden(true); // Scrolling down
      } else {
        setHidden(false); // Scrolling up
      }
      lastScrollY.current = currentScrollY;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [menuOpen]);

  // Lock scroll when mobile menu is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const closeMenu = useCallback(() => {
    setMenuClosing(true);
    setTimeout(() => {
      setMenuOpen(false);
      setMenuClosing(false);
    }, 250); // match mobileNavOut duration
  }, []);

  const openMenu = useCallback(() => {
    setMenuOpen(true);
    setMenuClosing(false);
  }, []);

  if (pathname && pathname.startsWith('/admin')) {
    return null;
  }

  return (
    <>
      <ScrollProgress />
      <header className={`${styles.header} ${scrolled ? styles.headerSolid : styles.headerTransparent} ${hidden ? styles.headerHidden : ''}`}>
      <div className={styles.inner}>
        <Link href="/" className={styles.logo}>
          Yashada<span> Enterprises</span>
        </Link>

        <nav className={styles.nav}>
          <Link href={`/${lang}/products`}>{t.nav?.products || 'Products'}</Link>
          <Link href={`/${lang}/brands`}>{t.nav?.brands || 'Brands'}</Link>
          <a href="/catalog.pdf" target="_blank" rel="noopener noreferrer">{t.nav?.catalog || 'Catalog'}</a>
          <Link href={`/${lang}/about`}>{t.nav?.about || 'About'}</Link>
          <Link href={`/${lang}/contact`}>{t.nav?.contact || 'Contact'}</Link>
        </nav>

        <div className={styles.actions}>
          <button
            className={styles.searchPill}
            onClick={() => setSearchOpen(true)}
            aria-label="Search products (Ctrl+K)"
            title="Search products (Ctrl+K)"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            <span className={styles.searchLabel}>Search</span>
            <kbd className={styles.searchKbd}>Ctrl K</kbd>
          </button>
          <Link href={`/${lang}/contact`} className={styles.cta}>
            {t.cta?.inquiry || 'Send Inquiry'}
          </Link>

          <button
            className={styles.toggle}
            onClick={openMenu}
            aria-label="Toggle menu"
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      {/* Mobile Nav Overlay — animated */}
      {menuOpen && (
        <div
          className={`${styles.mobileNav} ${menuClosing ? styles.mobileNavClosing : ''}`}
          onClick={closeMenu}
          data-lenis-prevent="true"
        >
          <nav className={styles.mobileNavInner} onClick={(e) => e.stopPropagation()} data-lenis-prevent="true">
            <button className={styles.mobileNavClose} onClick={closeMenu} aria-label="Close menu">✕</button>
            <Link href={`/${lang}/products`} onClick={closeMenu}>{t.nav?.products || 'Products'}</Link>
            <Link href={`/${lang}/brands`} onClick={closeMenu}>{t.nav?.brands || 'Brands'}</Link>
            <a href="/catalog.pdf" target="_blank" rel="noopener noreferrer" onClick={closeMenu}>{t.nav?.catalog || 'Catalog'}</a>
            <Link href={`/${lang}/about`} onClick={closeMenu}>{t.nav?.about || 'About'}</Link>
            <Link href={`/${lang}/contact`} onClick={closeMenu}>{t.nav?.contact || 'Contact'}</Link>
            <Link href={`/${lang}/contact`} className="btn btn--gold" onClick={closeMenu}>
              {t.cta?.inquiry || 'Send Inquiry'}
            </Link>
          </nav>
        </div>
      )}
    </header>
    <QuickSearch isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
