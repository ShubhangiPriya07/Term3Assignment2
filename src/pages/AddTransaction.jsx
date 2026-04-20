import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useContext, useState, useEffect } from 'react';
import { FinanceContext } from '../context/FinanceContext';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

const schema = yup.object().shape({
  title: yup.string().required('Title is required'),
  amount: yup.number().positive('Amount must be greater than 0').required('Amount is required'),
  type: yup.mixed().oneOf(['income', 'expense']).required(),
  date: yup.string().required('Date is required'),
  notes: yup.string(),
  recurring: yup.boolean(),
  category: yup.string().when('type', {
    is: 'expense',
    then: () => yup.string().required('Category is required for expenses'),
    otherwise: () => yup.string().nullable(),
  }),
});

const expenseCategories = [
  "Food", "Travel", "Rent", "Shopping", "Entertainment",
  "Health", "Utilities", "Subscriptions", "Education", "Others"
];

export default function AddTransaction() {
  const { addTransaction } = useContext(FinanceContext);
  const navigate = useNavigate();

  const [transactionType, setTransactionType] = useState("expense");

  const { register, handleSubmit, reset, watch, formState: { errors } } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      type: "expense",
      date: new Date().toISOString().split('T')[0],
      recurring: false,
      category: "",
    }
  });

  // Watch the type field to show/hide category
  const watchedType = watch("type");

  useEffect(() => {
    if (watchedType) {
      setTransactionType(watchedType);
    }
  }, [watchedType]);

  const onSubmit = (data) => {
    addTransaction({
      title: data.title,
      amount: Number(data.amount),
      category: data.type === 'expense' ? data.category : 'Income',
      type: data.type,
      date: data.date,
      notes: data.notes || '',
      recurring: data.recurring || false,
    });

    toast.success(`${data.type === 'income' ? 'Income' : 'Expense'} added successfully!`);
    reset();
    navigate('/transactions');
  };

  return (
    <div className="max-w-2xl mx-auto p-8 bg-white rounded-2xl shadow-xl mt-10">
      <h2 className="text-4xl font-bold text-center mb-8 text-gray-800">Add New Transaction</h2>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Transaction Type */}
        <div className="flex gap-6">
          <label className="flex items-center gap-2 cursor-pointer">
            <input 
              type="radio" 
              value="income" 
              {...register('type')} 
              className="w-5 h-5 accent-green-600" 
            />
            <span className="text-lg">Income</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input 
              type="radio" 
              value="expense" 
              {...register('type')} 
              className="w-5 h-5 accent-red-600" 
            />
            <span className="text-lg">Expense</span>
          </label>
        </div>

        <input
          {...register('title')}
          placeholder="Transaction Title"
          className="w-full p-4 border border-gray-300 rounded-xl focus:outline-none focus:border-blue-500"
        />
        {errors.title && <p className="text-red-500 text-sm">{errors.title.message}</p>}

        <input
          type="number"
          {...register('amount')}
          placeholder="Amount in ₹"
          className="w-full p-4 border border-gray-300 rounded-xl focus:outline-none focus:border-blue-500"
        />
        {errors.amount && <p className="text-red-500 text-sm">{errors.amount.message}</p>}

        {/* Category Dropdown - Show only for Expense */}
        {transactionType === 'expense' && (
          <>
            <select
              {...register('category')}
              className="w-full p-4 border border-gray-300 rounded-xl focus:outline-none focus:border-blue-500"
            >
              <option value="">Select Category</option>
              {expenseCategories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
            {errors.category && <p className="text-red-500 text-sm">{errors.category.message}</p>}
          </>
        )}

        <input
          type="date"
          {...register('date')}
          className="w-full p-4 border border-gray-300 rounded-xl"
        />

        <textarea
          {...register('notes')}
          placeholder="Additional notes (optional)"
          className="w-full p-4 border border-gray-300 rounded-xl h-28"
        />

        <label className="flex items-center gap-3 text-lg cursor-pointer">
          <input type="checkbox" {...register('recurring')} />
          Recurring Expense (Rent, Netflix, etc.)
        </label>

        <button
          type="submit"
          className="w-full bg-blue-700 hover:bg-blue-800 text-white py-4 rounded-xl text-xl font-semibold transition"
        >
          Add Transaction
        </button>
      </form>
    </div>
  );
}