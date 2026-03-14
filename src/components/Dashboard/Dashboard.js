import React, { useState, useEffect, useMemo } from 'react';
import styles from './Dashboard.module.css';
import MetricCard from '../MetricCard/MetricCard';
import SalesChart from '../SalesChart/SalesChart';
import FilterBar from '../FilterBar/FilterBar';
import DataTable from '../DataTable/DataTable';
import { MONTHLY_SALES, MONTHS, ALL_ORDERS, computeMetrics } from '../../data/mockData';

function buildChartData(selectedCategory, monthRange) {
  const startIdx = 12 - monthRange;
  const months   = MONTHS.slice(startIdx);

  const categories = selectedCategory === 'All'
    ? Object.keys(MONTHLY_SALES)
    : [selectedCategory];

  return months.map((month, i) => {
    const entry = { month };
    categories.forEach(cat => {
      entry[cat] = MONTHLY_SALES[cat][startIdx + i];
    });
    return entry;
  });
}

function Dashboard() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedRange, setSelectedRange]       = useState(12);

  const chartData = useMemo(
    () => buildChartData(selectedCategory, selectedRange),
    [selectedCategory, selectedRange]
  );

  const filteredOrders = useMemo(() => {
    const startMonthIdx = 12 - selectedRange;
    return ALL_ORDERS.filter(order => {
      const categoryMatch = selectedCategory === 'All' || order.category === selectedCategory;
      const rangeMatch    = order.monthIndex >= startMonthIdx;
      return categoryMatch && rangeMatch;
    });
  }, [selectedCategory, selectedRange]);

  const salesValues = useMemo(() => {
    const startIdx  = 12 - selectedRange;
    const prevStart = Math.max(0, startIdx - selectedRange);

    const categories = selectedCategory === 'All'
      ? Object.keys(MONTHLY_SALES)
      : [selectedCategory];

    const current  = categories.reduce((sum, cat) => sum + MONTHLY_SALES[cat].slice(startIdx).reduce((s, v) => s + v, 0), 0);
    const previous = categories.reduce((sum, cat) => sum + MONTHLY_SALES[cat].slice(prevStart, startIdx).reduce((s, v) => s + v, 0), 0);

    return { current, previous };
  }, [selectedCategory, selectedRange]);

  const metrics = useMemo(
    () => computeMetrics(filteredOrders, chartData.map(d => {
      return Object.values(d).filter(v => typeof v === 'number').reduce((s, v) => s + v, 0);
    })),
    [filteredOrders, chartData]
  );

  const revenueChange = salesValues.previous > 0
    ? Math.round(((salesValues.current - salesValues.previous) / salesValues.previous) * 100)
    : 0;

  return (
    <div className={styles.dashboard}>
      <header className={styles.topbar}>
        <div className={styles.brand}>
          <span className={styles.logo}>⚡</span>
          <div>
            <h1 className={styles.brandName}>SalesIQ</h1>
            <p className={styles.brandSub}>Sales Performance Dashboard</p>
          </div>
        </div>
        <div className={styles.meta}>
          <span className={styles.updated}>Last updated: {new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
        </div>
      </header>

      <main className={styles.main}>
        <FilterBar
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          selectedRange={selectedRange}
          onRangeChange={setSelectedRange}
        />

        <div className={styles.metricsGrid}>
          <MetricCard
            title="Total Revenue"
            value={salesValues.current}
            type="currency"
            icon="💰"
            color="#6366f1"
            change={revenueChange}
          />
          <MetricCard
            title="Total Orders"
            value={metrics.orders}
            type="number"
            icon="📦"
            color="#f59e0b"
            change={5}
          />
          <MetricCard
            title="Customers"
            value={metrics.customers}
            type="number"
            icon="👥"
            color="#22c55e"
            change={12}
          />
          <MetricCard
            title="Completed Sales"
            value={metrics.sales}
            type="currency"
            icon="✅"
            color="#06b6d4"
            change={-3}
          />
        </div>

        <SalesChart chartData={chartData} selectedCategory={selectedCategory} />

        <DataTable orders={filteredOrders} />
      </main>
    </div>
  );
}

export default Dashboard;
