import React from 'react';
import styles from './MetricCard.module.css';

const formatValue = (value, type) => {
  if (type === 'currency') {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(value);
  }
  if (type === 'number') {
    return new Intl.NumberFormat('en-US').format(value);
  }
  return value;
};

function MetricCard({ title, value, type = 'number', icon, color, change }) {
  const isPositive = change >= 0;

  return (
    <div className={styles.card} style={{ '--accent': color }}>
      <div className={styles.header}>
        <span className={styles.title}>{title}</span>
        <span className={styles.icon}>{icon}</span>
      </div>
      <div className={styles.value}>{formatValue(value, type)}</div>
      {change !== undefined && (
        <div className={`${styles.change} ${isPositive ? styles.positive : styles.negative}`}>
          <span className={styles.arrow}>{isPositive ? '↑' : '↓'}</span>
          <span>{Math.abs(change)}% vs last period</span>
        </div>
      )}
      <div className={styles.accent} />
    </div>
  );
}

export default MetricCard;
