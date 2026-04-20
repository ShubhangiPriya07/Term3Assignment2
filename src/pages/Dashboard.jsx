import { useBudget } from '../hooks/useBudget';
import { formatCurrency } from '../utils/currencyFormatter';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  const { totalIncome, totalExpense, remainingBudget, budgetUsedPercent, monthlyBudget } = useBudget();

  const balance = totalIncome - totalExpense;

  return (
    <div className="max-w-7xl mx-auto p-6">
      <h1 className="text-4xl font-bold mb-8 text-gray-800">Welcome to Financify</h1>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="bg-white p-8 rounded-3xl shadow-lg border border-gray-200">
          <p className="text-gray-600">Total Income (This Month)</p>
          <p className="text-4xl font-bold text-green-600 mt-3">{formatCurrency(totalIncome)}</p>
        </div>

        <div className="bg-white p-8 rounded-3xl shadow-lg border border-gray-200">
          <p className="text-gray-600">Total Expense (This Month)</p>
          <p className="text-4xl font-bold text-red-600 mt-3">{formatCurrency(totalExpense)}</p>
        </div>

        <div className="bg-white p-8 rounded-3xl shadow-lg border border-gray-200">
          <p className="text-gray-600">Net Balance</p>
          <p className={`text-4xl font-bold mt-3 ${balance >= 0 ? 'text-green-600' : 'text-red-600'}`}>
            {formatCurrency(balance)}
          </p>
        </div>
      </div>

      {/* Budget Overview */}
      <div className="bg-white rounded-3xl shadow-lg p-8 mb-10 border border-gray-200">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-semibold text-gray-800">Monthly Budget</h2>
          <Link to="/budget" className="text-blue-600 hover:underline">Manage Budget →</Link>
        </div>

        <div className="flex justify-between text-lg mb-4 text-gray-700">
          <span>Spent</span>
          <span className="font-semibold">{formatCurrency(totalExpense)} / {formatCurrency(monthlyBudget)}</span>
        </div>

        <div className="w-full bg-gray-200 h-4 rounded-full overflow-hidden">
          <div 
            className="h-full bg-red-500 transition-all duration-300"
            style={{ width: `${budgetUsedPercent}%` }}
          />
        </div>

        <div className="flex justify-between mt-2 text-sm text-gray-600">
          <span>{budgetUsedPercent}% used</span>
          <span>₹{remainingBudget.toLocaleString('en-IN')} remaining</span>
        </div>
      </div>

      <div className="text-center">
        <Link 
          to="/transactions/new"
          className="inline-block bg-blue-700 hover:bg-blue-800 text-white px-10 py-4 rounded-2xl text-xl font-semibold transition"
        >
          + Add New Transaction
        </Link>
      </div>
    </div>
  );
}