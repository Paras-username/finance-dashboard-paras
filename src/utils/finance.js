// src/utils/finance.js

// Total Income
export const calculateIncome = (transactions) => {
  return transactions
    .filter((t) => t.type === "income")
    .reduce((acc, curr) => acc + curr.amount, 0);
};

// Total Expense
export const calculateExpense = (transactions) => {
  return transactions
    .filter((t) => t.type === "expense")
    .reduce((acc, curr) => acc + curr.amount, 0);
};

// Balance
export const calculateBalance = (transactions) => {
  const income = calculateIncome(transactions);
  const expense = calculateExpense(transactions);
  return income - expense;
};