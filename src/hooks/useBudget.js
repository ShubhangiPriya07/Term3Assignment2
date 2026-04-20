import { useContext, useMemo } from 'react';
import { FinanceContext } from '../context/FinanceContext';

export const useBudget = () => {
  const context = useContext(FinanceContext);
  if (!context) throw new Error('useBudget must be used within FinanceProvider');

  const { transactions, budget, updateBudget } = context;

  const currentMonthTransactions = useMemo(() => {
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();

    return transactions.filter(t => {
      const txDate = new Date(t.date);
      return txDate.getMonth() === currentMonth && txDate.getFullYear() === currentYear;
    });
  }, [transactions]);

  const totalIncome = currentMonthTransactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpense = currentMonthTransactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  const remainingBudget = budget.monthlyBudget - totalExpense;
  const budgetUsedPercent = budget.monthlyBudget > 0
    ? Math.min(Math.round((totalExpense / budget.monthlyBudget) * 100), 100)
    : 0;

  return {
    monthlyBudget: budget.monthlyBudget,
    totalIncome,
    totalExpense,
    remainingBudget,
    budgetUsedPercent,
    updateBudget,
    currentMonthTransactions,
  };
};