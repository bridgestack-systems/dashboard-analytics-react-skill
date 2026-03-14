import React from 'react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import styles from './SalesChart.module.css';
import { CATEGORIES } from '../../data/mockData';

const CATEGORY_COLORS = {
  Electronics:       '#6366f1',
  Clothing:          '#f59e0b',
  'Food & Beverage': '#22c55e',
  'Home & Garden':   '#06b6d4',
  Sports:            '#f43f5e',
};

const formatDollar = (v) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(v);

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className={styles.tooltip}>
      <p className={styles.tooltipLabel}>{label}</p>
      {payload.map(entry => (
        <p key={entry.name} className={styles.tooltipRow} style={{ color: entry.color }}>
          <span>{entry.name}:</span>
          <strong>{formatDollar(entry.value)}</strong>
        </p>
      ))}
    </div>
  );
}

function SalesChart({ chartData, selectedCategory }) {
  const categories = selectedCategory === 'All' ? CATEGORIES.slice(1) : [selectedCategory];

  return (
    <div className={styles.wrapper}>
      <div className={styles.header}>
        <h2 className={styles.title}>Sales Over Time</h2>
        <span className={styles.subtitle}>Monthly revenue by category</span>
      </div>
      <ResponsiveContainer width="100%" height={320}>
        <LineChart data={chartData} margin={{ top: 10, right: 20, left: 10, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
          <XAxis
            dataKey="month"
            tick={{ fontSize: 12, fill: '#8a8f98' }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fontSize: 12, fill: '#8a8f98' }}
            axisLine={false}
            tickLine={false}
            tickFormatter={v => `$${(v / 1000).toFixed(0)}k`}
            width={50}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend
            wrapperStyle={{ fontSize: '13px', paddingTop: '16px' }}
            iconType="circle"
            iconSize={8}
          />
          {categories.map(cat => (
            <Line
              key={cat}
              type="monotone"
              dataKey={cat}
              stroke={CATEGORY_COLORS[cat]}
              strokeWidth={2.5}
              dot={{ r: 3, fill: CATEGORY_COLORS[cat], strokeWidth: 0 }}
              activeDot={{ r: 5, strokeWidth: 0 }}
              animationDuration={600}
              animationEasing="ease-out"
            />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default SalesChart;
