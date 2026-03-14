import React from 'react';
import styles from './FilterBar.module.css';
import { CATEGORIES, MONTH_RANGES } from '../../data/mockData';

function FilterBar({ selectedCategory, onCategoryChange, selectedRange, onRangeChange }) {
  return (
    <div className={styles.filterBar}>
      <div className={styles.group}>
        <label className={styles.label}>Category</label>
        <div className={styles.pills}>
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              className={`${styles.pill} ${selectedCategory === cat ? styles.active : ''}`}
              onClick={() => onCategoryChange(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.group}>
        <label className={styles.label}>Time Range</label>
        <div className={styles.pills}>
          {MONTH_RANGES.map(range => (
            <button
              key={range.value}
              className={`${styles.pill} ${selectedRange === range.value ? styles.active : ''}`}
              onClick={() => onRangeChange(range.value)}
            >
              {range.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default FilterBar;
