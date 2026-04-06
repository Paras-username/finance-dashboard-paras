import React, { useState } from 'react'
import { initialTransactions } from '../data/transactions'
import {
  calculateIncome,
  calculateExpense,
  calculateBalance
} from '../utils/finance'
import SummaryCard from '../components/SummaryCard'
import TransactionTable from '../components/TransactionTable'
import ChartSection from '../components/ChartSection'
import Insights from '../components/Insights'
import AddTransactionForm from '../components/AddTransactionForm'
import DarkModeToggle from '../components/DarkModeToggle'

const Dashboard = () => {
  // State for transactions
  const [transactions, setTransactions] = useState(initialTransactions)
  
  // State for filters
  const [search, setSearch] = useState('')
  const [filterType, setFilterType] = useState('all')
  
  // State for sorting
  const [sortBy, setSortBy] = useState('date')
  const [sortOrder, setSortOrder] = useState('desc')
  
  // State for role
  const [role, setRole] = useState('viewer')
  
  // State for dark mode
  const [darkMode, setDarkMode] = useState(false)

  // Calculate summary numbers
  const income = calculateIncome(transactions)
  const expense = calculateExpense(transactions)
  const balance = calculateBalance(transactions)

  // Filter transactions
  let filteredData = transactions.filter((item) => {
    const matchesSearch = item.category.toLowerCase().includes(search.toLowerCase())
    const matchesType = filterType === 'all' || item.type === filterType
    return matchesSearch && matchesType
  })

  // Sort transactions
  filteredData = [...filteredData].sort((a, b) => {
    if (sortBy === 'date') {
      return sortOrder === 'asc' 
        ? new Date(a.date) - new Date(b.date)
        : new Date(b.date) - new Date(a.date)
    }
    if (sortBy === 'amount') {
      return sortOrder === 'asc' ? a.amount - b.amount : b.amount - a.amount
    }
    if (sortBy === 'category') {
      return sortOrder === 'asc' 
        ? a.category.localeCompare(b.category)
        : b.category.localeCompare(a.category)
    }
    return 0
  })

  // Handle sorting
  const handleSort = (column) => {
    if (sortBy === column) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')
    } else {
      setSortBy(column)
      setSortOrder('asc')
    }
  }

  // Add transaction (only for admin)
  const handleAddTransaction = (newTransaction) => {
    setTransactions([...transactions, newTransaction])
  }

  // Delete transaction (only for admin)
  const handleDeleteTransaction = (id) => {
    if (window.confirm('Are you sure you want to delete this transaction?')) {
      setTransactions(transactions.filter(t => t.id !== id))
    }
  }

  return (
    <div className={darkMode ? 'dark bg-gray-900 min-h-screen' : 'bg-gray-100 min-h-screen'}>
      <div className="p-4 md:p-6">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <div>
            <h1 className={`text-2xl md:text-3xl font-bold ${darkMode ? 'text-white' : ''}`}>
              Finance Dashboard
            </h1>
            <p className={darkMode ? 'text-gray-400' : 'text-gray-500'}>
              Track your financial activity
            </p>
          </div>
          
          <div className="flex gap-3">
            <DarkModeToggle darkMode={darkMode} setDarkMode={setDarkMode} />
            <select
              className={`border p-2 rounded ${darkMode ? 'bg-gray-800 text-white border-gray-700' : ''}`}
              value={role}
              onChange={(e) => setRole(e.target.value)}
            >
              <option value="viewer">👁️ Viewer</option>
              <option value="admin">👑 Admin</option>
            </select>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
          <SummaryCard title="Total Balance" amount={balance} color="text-black" />
          <SummaryCard title="Income" amount={income} color="text-green-600" />
          <SummaryCard title="Expenses" amount={expense} color="text-red-600" />
        </div>

        {/* Charts */}
        <ChartSection data={transactions} />

        {/* Insights Section - NEW */}
        <Insights transactions={transactions} />

        {/* Add Transaction Form - Only for Admin */}
        {role === 'admin' && (
          <AddTransactionForm onAdd={handleAddTransaction} />
        )}

        {/* Transactions Section */}
        <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} p-4 rounded-2xl shadow`}>
          <div className="flex justify-between items-center mb-4">
            <h2 className={`text-lg font-semibold ${darkMode ? 'text-white' : ''}`}>
              Transactions
            </h2>
            {role === 'viewer' && (
              <span className="text-sm text-gray-400">View only mode</span>
            )}
          </div>

          {/* Search and Filter */}
          <div className="flex flex-col md:flex-row gap-3 mb-4">
            <input
              type="text"
              placeholder="Search by category..."
              className={`border p-2 rounded w-full md:w-1/3 ${darkMode ? 'bg-gray-700 text-white border-gray-600' : ''}`}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            
            <select
              className={`border p-2 rounded w-full md:w-1/4 ${darkMode ? 'bg-gray-700 text-white border-gray-600' : ''}`}
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
            >
              <option value="all">All Types</option>
              <option value="income">Income Only</option>
              <option value="expense">Expense Only</option>
            </select>
          </div>

          {/* Transaction Table */}
          <TransactionTable 
            data={filteredData}
            onDelete={handleDeleteTransaction}
            role={role}
            onSort={handleSort}
            sortBy={sortBy}
            sortOrder={sortOrder}
          />
        </div>

      </div>
    </div>
  )
}

export default Dashboard