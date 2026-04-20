import { format } from 'date-fns';
import { FaTrash, FaEdit, FaSync } from 'react-icons/fa';
import { formatCurrency } from '../utils/currencyFormatter';

export default function TransactionCard({ transaction, onDelete, onEdit }) {
  const isIncome = transaction.type === 'income';

  return (
    <div className="bg-white p-5 rounded-2xl shadow-md border border-gray-100 hover:shadow-lg transition flex justify-between items-center">
      <div className="flex-1">
        <div className="flex items-center gap-3">
          <div className={`w-3 h-3 rounded-full ${isIncome ? 'bg-green-500' : 'bg-red-500'}`} />
          <h3 className="font-semibold text-lg">{transaction.title}</h3>
          {transaction.recurring && (
            <FaSync className="text-amber-500 text-sm" title="Recurring" />
          )}
        </div>

        <div className="text-sm text-gray-500 mt-1">
          {transaction.category} • {format(new Date(transaction.date), 'dd MMM yyyy')}
        </div>

        {transaction.notes && (
          <p className="text-gray-600 text-sm mt-2 line-clamp-2">{transaction.notes}</p>
        )}
      </div>

      <div className="text-right flex flex-col items-end">
        <p className={`text-2xl font-bold ${isIncome ? 'text-green-600' : 'text-red-600'}`}>
          {isIncome ? '+' : ''}{formatCurrency(transaction.amount)}
        </p>

        <div className="flex gap-3 mt-3">
          <button
            onClick={() => onEdit(transaction)}
            className="text-blue-600 hover:text-blue-700 p-2"
          >
            <FaEdit />
          </button>
          <button
            onClick={() => onDelete(transaction.id)}
            className="text-red-600 hover:text-red-700 p-2"
          >
            <FaTrash />
          </button>
        </div>
      </div>
    </div>
  );
}