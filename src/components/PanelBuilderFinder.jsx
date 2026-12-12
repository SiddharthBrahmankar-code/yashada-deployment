'use client';

import { useState, useMemo, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import productsData from '@/data/products.json';
import { useInquiry } from '@/providers/InquiryProvider';
import { useTranslation } from '@/providers/I18nProvider';
import styles from './PanelBuilderFinder.module.css';

gsap.registerPlugin(ScrollTrigger);

const ZONES = [
  {
    id: 'sealing',
    code: 'Z-01',
    title: 'Enclosure Sealing & Surface Masking',
    summary: 'Weatherproof panel door gaskets, powder-coating masking & floor marking',
    categoryLink: 'gasket',
    categoryLabel: 'Sealing & Tapes',
    note: 'Custom slit widths available in-house at our Ambad converting facility.',
    skus: [
      { id: 'd-shaped-foam-weatherstrip-gasket', name: 'D-Shaped Foam Weatherstrip', spec: 'EPDM / PU Self-Adhesive • IP Sealing', perPanel: 2, unit: 'rolls' },
      { id: 'masking-tapes-for-plating', name: '20m Insulation Tape for Plating', spec: 'High-Temp Resistant • Clean Peel', perPanel: 3, unit: 'rolls' },
      { id: 'glass-cloth-tape', name: 'Self Adhesive Glass Cloth Tape', spec: 'Class F/H Thermal Insulation', perPanel: 1, unit: 'roll' },
    ],
  },
  {
    id: 'busbar',
    code: 'Z-02',
    title: 'Busbar & High-Voltage Insulation',
    summary: 'Color-coded busbar sleeves, FRP supports, SMC insulators & transformer tapes',
    categoryLink: 'heat-shrink-sleeve',
    categoryLabel: 'Heat Shrink & Busbar',
    note: 'Stocked in Red, Yellow, Blue, Black & Green for 1kV–36kV switchgear.',
    skus: [
      { id: 'bharat-busbar-sleeves', name: 'Bharat Busbar Sleeves', spec: '11kV / 33kV Heat Shrinkable Tubing', perPanel: 4, unit: 'mtrs' },
      { id: 'finger-type-busbar-support', name: 'Finger Type Busbar Support', spec: 'Glass-Filled Polyamide • High Short-Circuit', perPanel: 3, unit: 'sets' },
      { id: 'busbar-insulators', name: 'Busbar Insulators', spec: 'DMC / SMC Standoff • M6 to M12 Inserts', perPanel: 6, unit: 'pcs' },
    ],
  },
  {
    id: 'cable',
    code: 'Z-03',
    title: 'Cable Entry, Routing & Termination',
    summary: 'Haria brass glands, slotted PVC cable ducts, Woer sleeves & copper lugs',
    categoryLink: 'brass-cable-glands',
    categoryLabel: 'Cable Management',
    note: 'Complete range from PG/Metric brass glands to ferrule printing sleeves.',
    skus: [
      { id: 'double-compression-glands', name: 'Double Compression Glands', spec: 'Haria Brass • Armoured Cable IP68', perPanel: 6, unit: 'pcs' },
      { id: 'heat-shrinkable-sleeve-woer', name: 'Heat Shrinkable Sleeve - Woer', spec: '2:1 & 3:1 Ratio • UL224 Flame Retardant', perPanel: 5, unit: 'mtrs' },
      { id: 'aluminium-copper-lugs', name: 'Aluminium & Copper Lugs', spec: 'Heavy Duty Tubular & Ring Terminals', perPanel: 24, unit: 'pcs' },
    ],
  },
  {
    id: 'hardware',
    code: 'Z-04',
    title: 'Control Panel Hardware & Wiring',
    summary: 'Die-cast locks, spring hinges, DIN rails, cable ties & PVC insulation tapes',
    categoryLink: 'panel-hardware',
    categoryLabel: 'Panel Hardware',
    note: 'Bulk OEM carton pricing ready for switchgear & automation panel builders.',
    skus: [
      { id: 'die-cast-panel-locks-prod', name: 'Die Cast Panel Locks', spec: 'Zinc Alloy • Quarter-Turn / Keyed', perPanel: 2, unit: 'pcs' },
      { id: 'pvc-channels-cable-duct', name: 'PVC Channels (Cable Duct)', spec: 'Slotted Gray • 25x25 to 100x100mm', perPanel: 4, unit: 'lengths' },
      { id: 'mcb-din-rail-channel', name: 'MCB Din Rail Channel', spec: '35mm Perforated Galvanized Steel', perPanel: 3, unit: 'mtrs' },
    ],
  },
];

export default function PanelBuilderFinder() {
  const [activeId, setActiveId] = useState(ZONES[0].id);
  const [panelCount, setPanelCount] = useState(5);
  const sectionRef = useRef(null);
  const { addItem, items } = useInquiry();
  const { lang } = useTranslation();

  const productImageMap = useMemo(() => {
    const map = new Map();
    for (const cat of productsData?.categories || []) {
      for (const p of cat.products || []) {
        if (p.id && p.image) map.set(p.id, p.image);
      }
    }
    return map;
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.from(el.querySelector(`.${styles.layout}`), {
        scrollTrigger: { trigger: el, start: 'top 80%', toggleActions: 'play none none none' },
        y: 35, opacity: 0.92, duration: 0.7, ease: 'power3.out',
      });
    }, el);
    return () => ctx.revert();
  }, []);

  const activeZone = ZONES.find((z) => z.id === activeId) || ZONES[0];

  const handleAddAllZone = () => {
    activeZone.skus.forEach((sku) => {
      addItem({ id: sku.id, name: `${sku.name} (${sku.perPanel * panelCount} ${sku.unit})` });
    });
  };

  return (
    <section ref={sectionRef} className={`${styles.section} section--dark`} aria-label="Control Panel Assembly Finder">
      <div className="container">
        <div className={styles.headerRow}>
          <div>
            <div className="label" style={{ marginBottom: '0.75rem' }}>
              Interactive Application Guide
            </div>
            <h2 className={styles.title}>
              SPECIFY BY <span className="accent">PANEL ZONE</span>
            </h2>
          </div>
          <p className={styles.subtitle}>
            Select a zone inside an electrical control panel, set your panel count to estimate
            material quantities, and add the complete BOM to your inquiry.
          </p>
        </div>

        <div className={styles.layout}>
          {/* Left: Zone Selector */}
          <div className={styles.schematic} role="tablist" aria-label="Control Panel Zones">
            <div className={styles.schematicBar}>
              <span className={styles.schematicTag}>CONTROL CABINET SCHEMATIC</span>
              <span>4 ASSEMBLY ZONES</span>
            </div>

            {ZONES.map((zone) => {
              const isActive = zone.id === activeZone.id;
              return (
                <button
                  key={zone.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`${styles.zoneBtn} ${isActive ? styles.zoneBtnActive : ''}`}
                  onClick={() => setActiveId(zone.id)}
                >
                  <span className={styles.zoneCode}>{zone.code}</span>
                  <div className={styles.zoneText}>
                    <span className={styles.zoneName}>{zone.title}</span>
                    <span className={styles.zoneDesc}>{zone.summary}</span>
                  </div>
                  <span className={styles.zoneArrow}>&rarr;</span>
                </button>
              );
            })}
          </div>

          {/* Right: Recommended Bill of Materials + Quantity Estimator */}
          <div className={styles.bomPanel} role="tabpanel">
            <div>
              <div className={styles.bomTop}>
                <div>
                  <div className={styles.bomZoneTag}>
                    {activeZone.code} // RECOMMENDED BILL OF MATERIALS
                  </div>
                  <h3 className={styles.bomHeading}>{activeZone.title}</h3>
                </div>
                <Link
                  href={`/${lang}/products?category=${activeZone.categoryLink}`}
                  className={styles.bomCatLink}
                >
                  Browse {activeZone.categoryLabel} &rarr;
                </Link>
              </div>

              {/* Panel Count Estimator Bar */}
              <div className={styles.estimatorBar}>
                <span className={styles.estimatorLabel}>ESTIMATE FOR PANELS:</span>
                <div className={styles.stepper}>
                  <button
                    type="button"
                    className={styles.stepBtn}
                    onClick={() => setPanelCount((c) => Math.max(1, c - 1))}
                    aria-label="Decrease panel count"
                  >
                    &minus;
                  </button>
                  <span className={styles.stepVal}>{panelCount}</span>
                  <button
                    type="button"
                    className={styles.stepBtn}
                    onClick={() => setPanelCount((c) => Math.min(200, c + 1))}
                    aria-label="Increase panel count"
                  >
                    +
                  </button>
                </div>
                <button type="button" className={styles.addAllBtn} onClick={handleAddAllZone}>
                  + Add Zone BOM ({activeZone.skus.length})
                </button>
              </div>

              <div className={styles.skuList}>
                {activeZone.skus.map((sku) => {
                  const isAdded = items.some((i) => i.id === sku.id);
                  const thumb = productImageMap.get(sku.id);
                  const estQty = sku.perPanel * panelCount;
                  return (
                    <div key={sku.id} className={styles.skuCard}>
                      {thumb && (
                        <div className={styles.skuThumb}>
                          <Image src={thumb} alt={sku.name} width={48} height={48} style={{ objectFit: 'cover', width: '100%', height: '100%' }} />
                        </div>
                      )}
                      <div className={styles.skuInfo}>
                        <Link href={`/${lang}/products/${sku.id}`} className={styles.skuName}>
                          {sku.name}
                        </Link>
                        <span className={styles.skuSpec}>
                          {sku.spec} &bull; <strong className="accent">Est: {estQty} {sku.unit}</strong>
                        </span>
                      </div>
                      <div className={styles.skuActions}>
                        <Link href={`/${lang}/products/${sku.id}`} className={styles.viewBtn}>
                          Specs
                        </Link>
                        <button
                          type="button"
                          className={`${styles.addBtn} ${isAdded ? styles.addBtnAdded : ''}`}
                          onClick={() => addItem({ id: sku.id, name: sku.name })}
                        >
                          {isAdded ? 'Added ✓' : '+ Inquiry'}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className={styles.bomFooter}>
              <span>{activeZone.note}</span>
              <Link href={`/${lang}/contact`} className="accent" style={{ fontWeight: 600 }}>
                Request Bulk Quote &rarr;
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="section-divider" style={{ marginTop: 'var(--space-section)' }} />
    </section>
  );
}
