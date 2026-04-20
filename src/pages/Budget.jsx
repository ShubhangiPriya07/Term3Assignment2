import { useBudget } from '../hooks/useBudget';
import { formatCurrency } from '../utils/currencyFormatter';
import { useState } from 'react';
import { toast } from 'react-toastify';

export default function Budget() {
  const { monthlyBudget, totalExpense, remainingBudget, budgetUsedPercent, updateBudget } = useBudget();
  
  const [newBudget, setNewBudget] = useState(monthlyBudget);

  const handleSaveBudget = () => {
    if (newBudget > 0) {
      updateBudget(newBudget);
      toast.success("Monthly budget updated successfully!");
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-8">
      <h1 className="text-4xl font-bold mb-10 text-center">Budget Management</h1>

      <div className="bg-white rounded-3xl shadow-xl p-10">
        <div className="mb-10">
          <label className="block text-gray-600 mb-3 text-lg">Set Monthly Budget (₹)</label>
          <input
            type="number"
            value={newBudget}
            onChange={(e) => setNewBudget(Number(e.target.value))}
            className="w-full text-5xl font-bold p-6 border border-gray-300 rounded-2xl focus:outline-none focus:border-blue-600"
          />
        </div>

        <button 
          onClick={handleSaveBudget}
          className="w-full bg-blue-700 hover:bg-blue-800 text-white py-5 rounded-2xl text-xl font-semibold mb-12"
        >
          Save Budget
        </button>

        <div className="space-y-8">
          <div>
            <p className="text-gray-500">Spent this month</p>
            <p className="text-3xl font-semibold text-red-600">{formatCurrency(totalExpense)}</p>
          </div>
          
          <div>
            <p className="text-gray-500">Remaining</p>
            <p className={`text-3xl font-semibold ${remainingBudget >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              {formatCurrency(remainingBudget)}
            </p>
          </div>

          <div>
            <p className="text-gray-500 mb-2">Budget Usage</p>
            <div className="w-full bg-gray-200 h-5 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-blue-500 to-red-500"
                style={{ width: `${budgetUsedPercent}%` }}
              />
            </div>
            <p className="text-right mt-1 text-sm font-medium">{budgetUsedPercent}% used</p>
          </div>
        </div>
      </div>
    </div>
  );
}