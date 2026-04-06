import React from 'react'

const Insights = ({ transactions }) => {
  // Don't show anything if no transactions
  if (!transactions || transactions.length === 0) {
    return (
      <div className="bg-white p-4 rounded-2xl shadow mb-6">
        <h3 className="font-semibold mb-2">💡 Insights</h3>
        <p className="text-gray-500 text-center py-4">
          Add transactions to see insights
        </p>
      </div>
    )
  }

  // Find highest spending category (only expenses)
  const categorySpending = {}
  transactions.forEach(t => {
    if (t.type === 'expense') {
      if (!categorySpending[t.category]) {
        categorySpending[t.category] = 0
      }
      categorySpending[t.category] += t.amount
    }
  })

  let highestCategory = { name: 'None', amount: 0 }
  for (let category in categorySpending) {
    if (categorySpending[category] > highestCategory.amount) {
      highestCategory = { name: category, amount: categorySpending[category] }
    }
  }

  // Calculate total income and expense for current month
  const now = new Date()
  const currentMonth = now.getMonth()
  const currentYear = now.getFullYear()
  
  let monthlyIncome = 0
  let monthlyExpense = 0
  
  transactions.forEach(t => {
    const date = new Date(t.date)
    if (date.getMonth() === currentMonth && date.getFullYear() === currentYear) {
      if (t.type === 'income') monthlyIncome += t.amount
      else monthlyExpense += t.amount
    }
  })

  return (
    <div className="bg-white p-4 rounded-2xl shadow mb-6">
      <h3 className="font-semibold mb-3">💡 Spending Insights</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        
        <div className="bg-red-50 p-3 rounded-lg">
          <p className="text-sm text-gray-600">Highest Spending</p>
          <p className="text-lg font-bold text-red-600">
            {highestCategory.name}
          </p>
          <p className="text-sm">₹ {highestCategory.amount.toLocaleString()}</p>
        </div>

        
        <div className="bg-green-50 p-3 rounded-lg">
          <p className="text-sm text-gray-600">This Month</p>
          <p className="text-lg font-bold text-green-600">
            ₹ {(monthlyIncome - monthlyExpense).toLocaleString()}
          </p>
          <p className="text-sm">Saved this month</p>
        </div>

        
        <div className="bg-blue-50 p-3 rounded-lg">
          <p className="text-sm text-gray-600">Expense Ratio</p>
          <p className="text-lg font-bold text-blue-600">
            {monthlyIncome > 0 ? Math.round((monthlyExpense / monthlyIncome) * 100) : 0}%
          </p>
          <p className="text-sm">of income spent</p>
        </div>
      </div>
    </div>
  )
}

export default Insights