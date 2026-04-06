import React from 'react'

const TransactionTable = ({ data, onDelete, role, onSort, sortBy, sortOrder }) => {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left">
        <thead>
          <tr className="border-b">
            <th className="p-2 cursor-pointer" onClick={() => onSort('date')}>
              Date {sortBy === 'date' && (sortOrder === 'asc' ? '↑' : '↓')}
            </th>
            <th className="p-2 cursor-pointer" onClick={() => onSort('category')}>
              Category {sortBy === 'category' && (sortOrder === 'asc' ? '↑' : '↓')}
            </th>
            <th className="p-2">Type</th>
            <th className="p-2 cursor-pointer" onClick={() => onSort('amount')}>
              Amount {sortBy === 'amount' && (sortOrder === 'asc' ? '↑' : '↓')}
            </th>
            {role === 'admin' && <th className="p-2">Actions</th>}
           </tr>
        </thead>
        <tbody>
          {data.length === 0 ? (
            <tr>
              <td colSpan="5" className="text-center p-8 text-gray-500">
                No transactions found
              </td>
            </tr>
          ) : (
            data.map((item) => (
              <tr key={item.id} className="border-b hover:bg-gray-50">
                <td className="p-2">{item.date}</td>
                <td className="p-2">{item.category}</td>
                <td className="p-2">
                  <span className={`px-2 py-1 rounded text-sm ${
                    item.type === 'income' 
                      ? 'bg-green-100 text-green-600' 
                      : 'bg-red-100 text-red-600'
                  }`}>
                    {item.type}
                  </span>
                </td>
                <td className="p-2 font-semibold">
                  ₹ {item.amount.toLocaleString()}
                </td>
                {role === 'admin' && (
                  <td className="p-2">
                    <button 
                      onClick={() => onDelete(item.id)}
                      className="text-red-600 hover:text-red-800"
                    >
                      Delete
                    </button>
                  </td>
                )}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  )
}

export default TransactionTable