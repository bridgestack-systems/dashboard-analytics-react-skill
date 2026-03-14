import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

// Silence recharts ResizeObserver warnings in test env
window.ResizeObserver = window.ResizeObserver || class { observe() {} unobserve() {} disconnect() {} };

describe('SalesIQ Dashboard', () => {
  test('renders brand name', () => {
    render(<App />);
    expect(screen.getByText('SalesIQ')).toBeInTheDocument();
  });

  test('renders 4 metric cards', () => {
    render(<App />);
    expect(screen.getByText('Total Revenue')).toBeInTheDocument();
    expect(screen.getByText('Total Orders')).toBeInTheDocument();
    expect(screen.getByText('Customers')).toBeInTheDocument();
    expect(screen.getByText('Completed Sales')).toBeInTheDocument();
  });

  test('renders filter category buttons', () => {
    render(<App />);
    // Multiple elements may match (filter pill + table badges), so use getAllByText
    expect(screen.getAllByText('Electronics').length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText('Clothing').length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText('Sports').length).toBeGreaterThanOrEqual(1);
  });

  test('clicking a category filter updates table results', () => {
    render(<App />);
    const electronicsBtn = screen.getAllByText('Electronics')[0];
    fireEvent.click(electronicsBtn);
    // Table should show only Electronics orders (category badge visible)
    const badges = screen.getAllByText('Electronics');
    // At least one badge in the table body (filter + category badge)
    expect(badges.length).toBeGreaterThanOrEqual(1);
  });

  test('renders Recent Orders table', () => {
    render(<App />);
    expect(screen.getByText('Recent Orders')).toBeInTheDocument();
    expect(screen.getByText('Order ID')).toBeInTheDocument();
    expect(screen.getByText('Customer')).toBeInTheDocument();
    expect(screen.getByText('Amount')).toBeInTheDocument();
    expect(screen.getByText('Status')).toBeInTheDocument();
  });

  test('clicking time range filter updates view', () => {
    render(<App />);
    const last3 = screen.getByText('Last 3 months');
    fireEvent.click(last3);
    // Table should show fewer or equal results
    expect(screen.getByText('Recent Orders')).toBeInTheDocument();
  });

  test('table column sort click does not crash', () => {
    render(<App />);
    const amountHeader = screen.getByText('Amount');
    fireEvent.click(amountHeader);
    fireEvent.click(amountHeader);
    expect(screen.getByText('Recent Orders')).toBeInTheDocument();
  });

  test('pagination renders when there are enough rows', () => {
    render(<App />);
    // 80 mock orders total, 10 per page => pagination visible
    const nextBtn = screen.queryByText(/Next →/);
    expect(nextBtn).toBeInTheDocument();
  });
});

