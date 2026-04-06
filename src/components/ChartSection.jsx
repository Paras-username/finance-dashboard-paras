import React from 'react'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts'

const ChartSection = ({ data }) => {

  const trendData = data.reduce((acc, item) => {
    const prevBalance = acc.length > 0 ? acc[acc.length - 1].balance : 0
    const newBalance = prevBalance + (item.type === 'income' ? item.amount : -item.amount)
    acc.push({ date: item.date, balance: newBalance })
    return acc
  }, [])

  
  const categoryMap = data.reduce((acc, item) => {
    if (item.type === 'expense') {
      acc[item.category] = (acc[item.category] || 0) + item.amount
    }
    return acc
  }, {})

  const pieData = Object.keys(categoryMap).map((key) => ({
    name: key,
    value: categoryMap[key]
  }))

  const COLORS = ['#4ade80', '#f87171', '#60a5fa', '#facc15', '#a78bfa']

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6">

     
      <div className="bg-white p-4 rounded-2xl shadow h-64">
        <h3 className="mb-2 font-semibold">Balance Trend</h3>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={trendData}>
            <XAxis dataKey="date" hide />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="balance" stroke="#3b82f6" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-white p-4 rounded-2xl shadow h-64">
        <h3 className="mb-2 font-semibold">Spending Breakdown</h3>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={pieData} dataKey="value" outerRadius={80} label>
              {pieData.map((entry, index) => (
                <Cell key={index} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>

    </div>
  )
}

export default ChartSection