import React, { createContext, useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';

export const FinanceContext = createContext();

export const FinanceProvider = ({ children }) => {
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('financifyTransactions');
    return saved ? JSON.parse(saved) : [];
  });

  const [budget, setBudget] = useState(() => {
    const saved = localStorage.getItem('financifyBudget');
    return saved ? JSON.parse(saved) : { monthlyBudget: 50000 };
  });

  useEffect(() => {
    localStorage.setItem('financifyTransactions', JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem('financifyBudget', JSON.stringify(budget));
  }, [budget]);

  const addTransaction = (newTransaction) => {
    const transaction = {
      ...newTransaction,
      id: uuidv4(),
    };
    setTransactions(prev => [transaction, ...prev]);
  };

  const updateTransaction = (id, updatedData) => {
    setTransactions(prev =>
      prev.map(t => t.id === id ? { ...t, ...updatedData } : t)
    );
  };

  const deleteTransaction = (id) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  };

  const updateBudget = (newBudgetAmount) => {
    setBudget({ monthlyBudget: newBudgetAmount });
  };

  return (
    <FinanceContext.Provider value={{
      transactions,
      budget,
      addTransaction,
      updateTransaction,
      deleteTransaction,
      updateBudget
    }}>
      {children}
    </FinanceContext.Provider>
  );
};