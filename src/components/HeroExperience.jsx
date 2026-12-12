'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';
import Link from 'next/link';
import productsData from '@/data/products.json';
import { useTranslation } from '@/providers/I18nProvider';
import styles from './HeroExperience.module.css';

gsap.registerPlugin(ScrollTrigger);

const MATRIX_CATEGORIES = [
  { id: 'adhesive-tape', code: '01', label: 'Adhesive & Sealing Tapes', spec: 'PVC • Masking • BOPP • Foam' },
  { id: 'brass-cable-glands', code: '02', label: 'Brass Cable Glands', spec: 'Haria D.C. & S.C. • IP68' },
  { id: 'panel-hardware', code: '03', label: 'Panel Building Hardware', spec: 'DIN Rail • Locks • Hinges' },
  { id: 'heat-shrink-sleeve', code: '04', label: 'Heat Shrink & Busbar', spec: 'Woer • Ener • Bharat' },
  { id: 'pvc-sleeves', code: '05', label: 'PVC Sleeves & Ferrules', spec: 'Identification • Spiral' },
];

export default function HeroExperience() {
  const heroRef = useRef(null);
  const { lang } = useTranslation();

  const categoryCounts = new Map(
    (productsData?.categories || []).map((c) => [c.id, (c.products || []).length])
  );

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.15 });

      tl.from(el.querySelector(`.${styles.badge}`), {
        y: 16, opacity: 0, duration: 0.5, ease: 'power3.out',
      });

      tl.from(el.querySelectorAll(`.${styles.word}`), {
        y: 80, opacity: 0, duration: 0.9, ease: 'power4.out', stagger: 0.1,
      }, '-=0.3');

      tl.from(el.querySelector(`.${styles.sub}`), {
        y: 20, opacity: 0, duration: 0.6, ease: 'power2.out',
      }, '-=0.5');

      tl.fromTo(
        el.querySelectorAll(`.${styles.ctas} > *`),
        { y: 12, opacity: 0.9 },
        { y: 0, opacity: 1, duration: 0.4, stagger: 0.06, ease: 'power2.out' },
        '-=0.3'
      );

      tl.fromTo(
        el.querySelector(`.${styles.workbench}`),
        { y: 16, opacity: 0.9 },
        { y: 0, opacity: 1, duration: 0.55, ease: 'power3.out' },
        '-=0.4'
      );

      gsap.to(el.querySelector(`.${styles.bgImg}`), {
        y: 70, scale: 1.1,
        scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: 1 },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section className={styles.hero} ref={heroRef}>
      {/* Background */}
      <div className={styles.bg}>
        <Image
          className={styles.bgImg}
          src="/images/hero/hero-bg.png"
          alt=""
          aria-hidden="true"
          fill
          sizes="100vw"
          priority
          style={{ objectFit: 'cover' }}
        />
        <div className={styles.bgOverlay} />
        <div className={styles.bgGrid} />
        <div className={styles.orbGold} aria-hidden="true" />
        <div className={styles.orbIndigo} aria-hidden="true" />
        <div className={styles.bgVignette} />
      </div>

      <div className={`container ${styles.grid}`}>
        {/* Left Column: Editorial Identity & Primary Actions */}
        <div className={styles.leftCol}>
          <div className={styles.badge}>
            <span className={styles.badgeDot} />
            Since 2005 &bull; Ambad MIDC, Nashik
          </div>

          <h1 className={styles.title}>
            <span className={styles.wordWrap}>
              <span className={`${styles.word} ${styles.wordAccent}`}>YASHADA</span>
            </span>
            <br />
            <span className={styles.wordWrap}>
              <span className={styles.word}>ENTERPRISES</span>
            </span>
          </h1>

          <p className={styles.sub}>
            Precision converters of self-adhesive industrial tapes and authorized distributors
            of electrical insulation &amp; control panel components across Maharashtra.
          </p>

          <div className={styles.ctas}>
            <Link href={`/${lang}/products`} className={`btn btn--gold btn--lg ${styles.ctaBtn}`}>
              Explore Catalog
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
            </Link>
            <Link href={`/${lang}/contact`} className={`btn btn--glass btn--lg ${styles.ctaBtn}`}>
              Request Quote
            </Link>
            <a href="/catalog.pdf" target="_blank" rel="noopener noreferrer" className={styles.pdfLink}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
              PDF Catalog
            </a>
          </div>

          <div className={styles.telemetry}>
            <div className={styles.telemetryItem}>
              <span className={styles.telemetryVal}>20+ YRS</span>
              <span className={styles.telemetryKey}>Converting &amp; Supply</span>
            </div>
            <div className={styles.telemetryDivider} />
            <div className={styles.telemetryItem}>
              <span className={styles.telemetryVal}>40+ SKUS</span>
              <span className={styles.telemetryKey}>Ready Warehouse Stock</span>
            </div>
            <div className={styles.telemetryDivider} />
            <div className={styles.telemetryItem}>
              <span className={styles.telemetryVal}>7 BRANDS</span>
              <span className={styles.telemetryKey}>Authorized Partner</span>
            </div>
          </div>
        </div>

        {/* Right Column: Live Stock Spec Matrix */}
        <aside className={styles.workbench} aria-label="Quick Category Navigator">
          <div className={styles.workbenchHeader}>
            <span className={styles.workbenchTag}>LIVE STOCK MATRIX</span>
            <span className={styles.workbenchStatus}>
              <span className={styles.statusDot} />
              AMBAD WAREHOUSE
            </span>
          </div>

          <div className={styles.matrixList}>
            {MATRIX_CATEGORIES.map((cat) => {
              const count = categoryCounts.get(cat.id) ?? 0;
              return (
                <Link
                  key={cat.id}
                  href={`/${lang}/products?category=${cat.id}`}
                  className={styles.matrixRow}
                >
                  <span className={styles.matrixCode}>{cat.code}</span>
                  <div className={styles.matrixInfo}>
                    <span className={styles.matrixLabel}>{cat.label}</span>
                    <span className={styles.matrixSpec}>{cat.spec}</span>
                  </div>
                  <span className={styles.matrixCount}>{count} SKUs</span>
                  <span className={styles.matrixArrow}>&rarr;</span>
                </Link>
              );
            })}
          </div>

          <div className={styles.workbenchFooter}>
            <span>Need bulk or custom slit widths?</span>
            <Link href={`/${lang}/brands`} className={styles.workbenchLink}>
              View 7 Brands &rarr;
            </Link>
          </div>
        </aside>
      </div>

      <div className={styles.scroll}>
        <span>SCROLL</span>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--clr-accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9l6 6 6-6"/></svg>
      </div>
    </section>
  );
}
