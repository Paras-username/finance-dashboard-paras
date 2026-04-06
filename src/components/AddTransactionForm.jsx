import React, { useState } from 'react'

const AddTransactionForm = ({ onAdd }) => {
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    category: '',
    amount: '',
    type: 'expense'
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (!formData.category || !formData.amount) {
      alert('Please fill all fields')
      return
    }

    const newTransaction = {
      id: Date.now(),
      date: formData.date,
      category: formData.category,
      amount: parseFloat(formData.amount),
      type: formData.type
    }

    onAdd(newTransaction)
    
    // Reset form
    setFormData({
      date: new Date().toISOString().split('T')[0],
      category: '',
      amount: '',
      type: 'expense'
    })
  }

  return (
    <div className="bg-white p-4 rounded-2xl shadow mb-6">
      <h3 className="font-semibold mb-3">Add New Transaction</h3>
      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          <input
            type="date"
            className="border p-2 rounded"
            value={formData.date}
            onChange={(e) => setFormData({...formData, date: e.target.value})}
            required
          />
          
          <select
            className="border p-2 rounded"
            value={formData.category}
            onChange={(e) => setFormData({...formData, category: e.target.value})}
            required
          >
            <option value="">Select Category</option>
            <option value="Food">Food</option>
            <option value="Rent">Rent</option>
            <option value="Transport">Transport</option>
            <option value="Shopping">Shopping</option>
            <option value="Salary">Salary</option>
            <option value="Freelance">Freelance</option>
          </select>
          
          <input
            type="number"
            placeholder="Amount"
            className="border p-2 rounded"
            value={formData.amount}
            onChange={(e) => setFormData({...formData, amount: e.target.value})}
            required
          />
          
          <select
            className="border p-2 rounded"
            value={formData.type}
            onChange={(e) => setFormData({...formData, type: e.target.value})}
          >
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>
          
          <button
            type="submit"
            className="bg-blue-600 text-white p-2 rounded hover:bg-blue-700"
          >
            + Add Transaction
          </button>
        </div>
      </form>
    </div>
  )
}

export default AddTransactionForm