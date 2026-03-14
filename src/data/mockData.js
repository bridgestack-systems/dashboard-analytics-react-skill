// Mock data for the sales dashboard

export const CATEGORIES = ['All', 'Electronics', 'Clothing', 'Food & Beverage', 'Home & Garden', 'Sports'];

export const MONTHLY_SALES = {
  Electronics: [42000, 38000, 51000, 47000, 62000, 58000, 71000, 66000, 74000, 69000, 88000, 95000],
  Clothing:    [18000, 22000, 19000, 31000, 28000, 35000, 29000, 32000, 27000, 41000, 55000, 48000],
  'Food & Beverage': [11000, 13000, 12000, 14000, 16000, 15000, 17000, 18000, 19000, 21000, 23000, 25000],
  'Home & Garden':   [8000,  9500,  11000, 13500, 17000, 19000, 16000, 14000, 12000, 10000, 9000,  8500],
  Sports:     [5000,  6000,  8000,  12000, 18000, 22000, 24000, 21000, 15000, 9000,  7000,  6500],
};

export const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export const MONTH_RANGES = [
  { label: 'Last 3 months', value: 3 },
  { label: 'Last 6 months', value: 6 },
  { label: 'Last 12 months', value: 12 },
];

const firstNames = ['James', 'Emma', 'Liam', 'Olivia', 'Noah', 'Ava', 'William', 'Sophia', 'Benjamin', 'Isabella', 'Lucas', 'Mia', 'Mason', 'Charlotte', 'Ethan', 'Amelia', 'Alexander', 'Harper', 'Henry', 'Evelyn'];
const lastNames  = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Wilson', 'Taylor', 'Moore', 'Anderson', 'Thomas', 'Jackson', 'White', 'Harris', 'Martin', 'Thompson', 'Young', 'Lee'];
const statuses   = ['Completed', 'Pending', 'Shipped', 'Cancelled'];

function seededRand(seed) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) & 0xffffffff;
    return (s >>> 0) / 0xffffffff;
  };
}

export function generateOrders() {
  const rand = seededRand(42);
  const catNames = CATEGORIES.slice(1);
  const orders = [];

  for (let i = 0; i < 80; i++) {
    const firstName = firstNames[Math.floor(rand() * firstNames.length)];
    const lastName  = lastNames[Math.floor(rand()  * lastNames.length)];
    const category  = catNames[Math.floor(rand()   * catNames.length)];
    const monthIdx  = Math.floor(rand() * 12);
    const day       = Math.floor(rand() * 28) + 1;
    const amount    = Math.floor(rand() * 2000) + 50;
    const status    = statuses[Math.floor(rand() * statuses.length)];

    orders.push({
      id: `ORD-${String(i + 1001).padStart(4, '0')}`,
      customer: `${firstName} ${lastName}`,
      category,
      amount,
      status,
      date: `2025-${String(monthIdx + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`,
      monthIndex: monthIdx,
    });
  }

  return orders.sort((a, b) => new Date(b.date) - new Date(a.date));
}

export const ALL_ORDERS = generateOrders();

export function computeMetrics(filteredOrders, salesData) {
  const totalRevenue = salesData.reduce((s, v) => s + v, 0);
  const totalOrders  = filteredOrders.length;
  const uniqueCustomers = new Set(filteredOrders.map(o => o.customer)).size;
  const completedSales  = filteredOrders.filter(o => o.status === 'Completed').reduce((s, o) => s + o.amount, 0);

  return {
    revenue:   totalRevenue,
    orders:    totalOrders,
    customers: uniqueCustomers,
    sales:     completedSales,
  };
}
