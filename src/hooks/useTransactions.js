import { useContext, useMemo, useState } from 'react';
import { FinanceContext } from '../context/FinanceContext';
import { format, parseISO, isWithinInterval } from 'date-fns';

export const useTransactions = () => {
  const context = useContext(FinanceContext);
  if (!context) throw new Error('useTransactions must be used within FinanceProvider');

  const { transactions, addTransaction, updateTransaction, deleteTransaction } = context;

  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState('All');
  const [filterType, setFilterType] = useState('all');
  const [sortBy, setSortBy] = useState('date');
  const [dateRange, setDateRange] = useState({ from: '', to: '' });

  const filteredTransactions = useMemo(() => {
    let result = [...transactions];

    // Search
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(t =>
        t.title.toLowerCase().includes(q) ||
        (t.notes && t.notes.toLowerCase().includes(q))
      );
    }

    // Filter Category
    if (filterCategory !== 'All') {
      result = result.filter(t => t.category === filterCategory);
    }

    // Filter Type
    if (filterType !== 'all') {
      result = result.filter(t => t.type === filterType);
    }

    // Date Range Filter
    if (dateRange.from && dateRange.to) {
      result = result.filter(t => {
        const txDate = parseISO(t.date);
        return isWithinInterval(txDate, {
          start: parseISO(dateRange.from),
          end: parseISO(dateRange.to)
        });
      });
    }

    // Sorting
    result.sort((a, b) => {
      if (sortBy === 'date') return new Date(b.date) - new Date(a.date);
      if (sortBy === 'amount') return b.amount - a.amount;
      if (sortBy === 'category') return a.category.localeCompare(b.category);
      return 0;
    });

    return result;
  }, [transactions, searchQuery, filterCategory, filterType, sortBy, dateRange]);

  return {
    transactions: filteredTransactions,
    allTransactions: transactions,
    addTransaction,
    updateTransaction,
    deleteTransaction,
    searchQuery,
    setSearchQuery,
    filterCategory,
    setFilterCategory,
    filterType,
    setFilterType,
    sortBy,
    setSortBy,
    dateRange,
    setDateRange,
  };
};