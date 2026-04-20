import { useTransactions } from '../hooks/useTransactions';
import TransactionCard from '../components/TransactionCard';
import { toast } from 'react-toastify';

export default function Transactions() {
  const {
    transactions,
    searchQuery,
    setSearchQuery,
    filterCategory,
    setFilterCategory,
    filterType,
    setFilterType,
    sortBy,
    setSortBy,
    deleteTransaction
  } = useTransactions();

  const categories = ["Food", "Travel", "Rent", "Shopping", "Entertainment", "Health", "Utilities", "Subscriptions", "Education", "Others"];

  const handleDelete = (id) => {
    if (window.confirm("Delete this transaction?")) {
      deleteTransaction(id);
      toast.success("Transaction deleted");
    }
  };

  const handleEdit = (transaction) => {
    // For simplicity, we'll navigate to add page with pre-filled data in future
    // For now, just alert
    alert(`Edit functionality coming soon!\n\nTitle: ${transaction.title}`);
  };

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-4xl font-bold mb-8">All Transactions</h1>

      {/* Search & Filters */}
      <div className="bg-white p-6 rounded-2xl shadow mb-8">
        <input
          type="text"
          placeholder="Search by title or notes..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full p-4 border border-gray-300 rounded-xl mb-6 focus:outline-none focus:border-blue-500"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <select 
            value={filterCategory} 
            onChange={(e) => setFilterCategory(e.target.value)}
            className="p-4 border border-gray-300 rounded-xl"
          >
            <option value="All">All Categories</option>
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>

          <select 
            value={filterType} 
            onChange={(e) => setFilterType(e.target.value)}
            className="p-4 border border-gray-300 rounded-xl"
          >
            <option value="all">All Types</option>
            <option value="income">Income Only</option>
            <option value="expense">Expense Only</option>
          </select>

          <select 
            value={sortBy} 
            onChange={(e) => setSortBy(e.target.value)}
            className="p-4 border border-gray-300 rounded-xl"
          >
            <option value="date">Sort by Date (Newest)</option>
            <option value="amount">Sort by Amount (High to Low)</option>
            <option value="category">Sort by Category</option>
          </select>
        </div>
      </div>

      {transactions.length === 0 ? (
        <div className="text-center py-20 text-gray-500">
          <p className="text-2xl">No transactions found</p>
          <p className="mt-2">Start by adding your first transaction</p>
        </div>
      ) : (
        <div className="space-y-4">
          {transactions.map(tx => (
            <TransactionCard 
              key={tx.id} 
              transaction={tx} 
              onDelete={handleDelete}
              onEdit={handleEdit}
            />
          ))}
        </div>
      )}
    </div>
  );
}