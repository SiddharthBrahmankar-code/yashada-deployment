'use client';

import { useState, useEffect, useMemo, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Fuse from 'fuse.js';
import productsData from '@/data/products.json';
import { useTranslation } from '@/providers/I18nProvider';
import { useInquiry } from '@/providers/InquiryProvider';
import styles from './QuickSearch.module.css';

export default function QuickSearch({ isOpen, onClose }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);
  const { lang } = useTranslation();
  const { addItem } = useInquiry();

  const allProducts = useMemo(() => {
    const categories = productsData?.categories || [];
    return categories.flatMap((cat) =>
      (cat.products || []).map((p) => ({
        ...p,
        slug: p.id,
        category: cat.name,
      }))
    );
  }, []);

  const fuse = useMemo(
    () =>
      new Fuse(allProducts, {
        keys: ['name', 'category', 'brand', 'description'],
        threshold: 0.35,
      }),
    [allProducts]
  );

  const results = useMemo(() => {
    if (!query.trim()) {
      return allProducts.slice(0, 6);
    }
    return fuse.search(query).slice(0, 8).map((r) => r.item);
  }, [query, fuse, allProducts]);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className={styles.backdrop} onClick={onClose} role="dialog" aria-modal="true" aria-label="Quick Product Search">
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <div className={styles.searchBar}>
          <svg className={styles.searchIcon} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            ref={inputRef}
            type="text"
            className={styles.input}
            placeholder="Search tapes, cable glands, panel locks, brands..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button type="button" className={styles.escBtn} onClick={onClose}>
            ESC
          </button>
        </div>

        <div className={styles.results}>
          {results.length === 0 ? (
            <div className={styles.empty}>No products found for &ldquo;{query}&rdquo;</div>
          ) : (
            results.map((product) => (
              <div key={product.slug} className={styles.item}>
                {product.image && (
                  <div className={styles.thumb}>
                    <Image src={product.image} alt={product.name} width={44} height={44} style={{ objectFit: 'cover', width: '100%', height: '100%' }} />
                  </div>
                )}
                <Link
                  href={`/${lang}/products/${product.slug}`}
                  className={styles.itemLink}
                  onClick={onClose}
                >
                  <span className={styles.itemName}>{product.name}</span>
                  <span className={styles.itemMeta}>
                    <span className={styles.badge}>{product.category}</span>
                    {product.brand && <span>• {product.brand}</span>}
                  </span>
                </Link>
                <button
                  type="button"
                  className={styles.addBtn}
                  onClick={() => addItem(product)}
                >
                  + Inquiry
                </button>
              </div>
            ))
          )}
        </div>

        <div className={styles.footer}>
          <span>{query ? `${results.length} matches` : 'Popular products'}</span>
          <span>Press ESC to close</span>
        </div>
      </div>
    </div>
  );
}
