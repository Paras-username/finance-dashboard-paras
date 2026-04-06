import React from 'react'

const SummaryCard = ({ title, amount, color }) => {
  return (
    <div className="bg-white p-4 rounded-2xl shadow hover:shadow-md transition">
      
      <p className="text-gray-500">{title}</p>

      <h2 className={`text-xl font-bold ${color}`}>
        ₹ {amount.toLocaleString()}
      </h2>

    </div>
  )
}

export default SummaryCard