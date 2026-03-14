import React, { useState, useMemo } from 'react';
import styles from './DataTable.module.css';

const STATUS_COLORS = {
  Completed: { bg: '#dcfce7', color: '#16a34a' },
  Pending:   { bg: '#fef9c3', color: '#ca8a04' },
  Shipped:   { bg: '#dbeafe', color: '#2563eb' },
  Cancelled: { bg: '#fee2e2', color: '#dc2626' },
};

const COLUMNS = [
  { key: 'id',       label: 'Order ID',  sortable: true  },
  { key: 'customer', label: 'Customer',  sortable: true  },
  { key: 'category', label: 'Category',  sortable: true  },
  { key: 'date',     label: 'Date',      sortable: true  },
  { key: 'amount',   label: 'Amount',    sortable: true  },
  { key: 'status',   label: 'Status',    sortable: true  },
];

function SortIcon({ direction }) {
  if (!direction) return <span className={styles.sortIdle}>⇅</span>;
  return <span className={styles.sortActive}>{direction === 'asc' ? '↑' : '↓'}</span>;
}

function DataTable({ orders }) {
  const [sortKey, setSortKey]   = useState('date');
  const [sortDir, setSortDir]   = useState('desc');
  const [page, setPage]         = useState(0);
  const PAGE_SIZE = 10;

  const handleSort = (key) => {
    if (sortKey === key) {
      setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    } else {
      setSortKey(key);
      setSortDir('asc');
    }
    setPage(0);
  };

  const sorted = useMemo(() => {
    return [...orders].sort((a, b) => {
      let aVal = a[sortKey];
      let bVal = b[sortKey];
      if (sortKey === 'amount') {
        return sortDir === 'asc' ? aVal - bVal : bVal - aVal;
      }
      aVal = String(aVal).toLowerCase();
      bVal = String(bVal).toLowerCase();
      if (aVal < bVal) return sortDir === 'asc' ? -1 : 1;
      if (aVal > bVal) return sortDir === 'asc' ? 1  : -1;
      return 0;
    });
  }, [orders, sortKey, sortDir]);

  const totalPages = Math.ceil(sorted.length / PAGE_SIZE);
  const pageData   = sorted.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);

  return (
    <div className={styles.wrapper}>
      <div className={styles.header}>
        <h2 className={styles.title}>Recent Orders</h2>
        <span className={styles.count}>{orders.length} orders</span>
      </div>

      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              {COLUMNS.map(col => (
                <th
                  key={col.key}
                  className={`${styles.th} ${col.sortable ? styles.sortable : ''} ${sortKey === col.key ? styles.sorted : ''}`}
                  onClick={col.sortable ? () => handleSort(col.key) : undefined}
                >
                  <span className={styles.thContent}>
                    {col.label}
                    {col.sortable && <SortIcon direction={sortKey === col.key ? sortDir : null} />}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {pageData.map((order, i) => {
              const st = STATUS_COLORS[order.status] || {};
              return (
                <tr key={order.id} className={`${styles.tr} ${i % 2 === 0 ? styles.even : ''}`}>
                  <td className={styles.td}>
                    <span className={styles.orderId}>{order.id}</span>
                  </td>
                  <td className={styles.td}>{order.customer}</td>
                  <td className={styles.td}>
                    <span className={styles.category}>{order.category}</span>
                  </td>
                  <td className={styles.td}>{order.date}</td>
                  <td className={styles.td}>
                    <strong>{new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(order.amount)}</strong>
                  </td>
                  <td className={styles.td}>
                    <span
                      className={styles.status}
                      style={{ background: st.bg, color: st.color }}
                    >
                      {order.status}
                    </span>
                  </td>
                </tr>
              );
            })}
            {pageData.length === 0 && (
              <tr>
                <td colSpan={6} className={styles.empty}>No orders match the current filters.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {totalPages > 1 && (
        <div className={styles.pagination}>
          <button
            className={styles.pageBtn}
            disabled={page === 0}
            onClick={() => setPage(p => p - 1)}
          >
            ← Prev
          </button>
          <span className={styles.pageInfo}>Page {page + 1} of {totalPages}</span>
          <button
            className={styles.pageBtn}
            disabled={page === totalPages - 1}
            onClick={() => setPage(p => p + 1)}
          >
            Next →
          </button>
        </div>
      )}
    </div>
  );
}

export default DataTable;
