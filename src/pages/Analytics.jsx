import { useBudget } from '../hooks/useBudget';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { formatCurrency } from '../utils/currencyFormatter';

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8', '#82ca9d'];

export default function Analytics() {
  const { currentMonthTransactions, totalIncome, totalExpense } = useBudget();

  // Spending by Category (Pie Chart)
  const categoryData = currentMonthTransactions
    .filter(t => t.type === 'expense')
    .reduce((acc, t) => {
      const existing = acc.find(item => item.name === t.category);
      if (existing) {
        existing.value += t.amount;
      } else {
        acc.push({ name: t.category, value: t.amount });
      }
      return acc;
    }, []);

  // Simple Monthly Trend (demo data - you can enhance later)
  const trendData = [
    { month: 'Jan', expense: 32000, income: 45000 },
    { month: 'Feb', expense: 28000, income: 42000 },
    { month: 'Mar', expense: 35000, income: 48000 },
  ];

  return (
    <div className="max-w-7xl mx-auto p-6">
      <h1 className="text-4xl font-bold mb-10">Financial Analytics</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Pie Chart - Spending by Category */}
        <div className="bg-white p-8 rounded-3xl shadow">
          <h2 className="text-2xl font-semibold mb-6">Spending by Category</h2>
          <ResponsiveContainer width="100%" height={350}>
            <PieChart>
              <Pie
                data={categoryData.length ? categoryData : [{name: 'No Data', value: 1}]}
                cx="50%"
                cy="50%"
                innerRadius={80}
                outerRadius={140}
                fill="#8884d8"
                dataKey="value"
                label
              >
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => formatCurrency(value)} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Income vs Expense Bar */}
        <div className="bg-white p-8 rounded-3xl shadow">
          <h2 className="text-2xl font-semibold mb-6">Income vs Expense (This Month)</h2>
          <ResponsiveContainer width="100%" height={350}>
            <BarChart data={[{ name: 'Current Month', Income: totalIncome, Expense: totalExpense }]}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip formatter={(value) => formatCurrency(value)} />
              <Bar dataKey="Income" fill="#16A34A" />
              <Bar dataKey="Expense" fill="#DC2626" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Line Chart - Trend */}
      <div className="mt-10 bg-white p-8 rounded-3xl shadow">
        <h2 className="text-2xl font-semibold mb-6">Spending Trend</h2>
        <ResponsiveContainer width="100%" height={400}>
          <LineChart data={trendData}>
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip formatter={(value) => formatCurrency(value)} />
            <Line type="monotone" dataKey="expense" stroke="#DC2626" strokeWidth={4} name="Expense" />
            <Line type="monotone" dataKey="income" stroke="#16A34A" strokeWidth={4} name="Income" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}