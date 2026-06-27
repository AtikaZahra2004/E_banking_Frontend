import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getTransactions } from '../services/api'

export default function Transactions() {
  const [transactions, setTransactions] = useState([])
  const navigate = useNavigate()

  useEffect(() => {
    getTransactions()
      .then(res => setTransactions(res.data))
      .catch(() => navigate('/login'))
  }, [])

  const getColor = (type) => {
    if (type === 'DEPOSIT' || type === 'TRANSFER_RECEIVED') return 'text-green-600'
    return 'text-red-600'
  }

  const getSign = (type) => {
    if (type === 'DEPOSIT' || type === 'TRANSFER_RECEIVED') return '+'
    return '-'
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-purple-700 text-white px-6 py-4 flex justify-between items-center">
        <h1 className="text-xl font-bold">🏦 SwiftBank</h1>
        <button onClick={() => navigate('/dashboard')}
          className="bg-white text-purple-700 px-4 py-1 rounded-lg font-semibold text-sm">
          Back
        </button>
      </nav>

      <div className="max-w-2xl mx-auto mt-8 px-4">
        <h2 className="text-2xl font-bold text-gray-700 mb-6">📋 Transaction History</h2>

        {transactions.length === 0 ? (
          <p className="text-center text-gray-500">No transactions</p>
        ) : (
          <div className="space-y-3">
            {transactions.map(tx => (
              <div key={tx.id} className="bg-white p-4 rounded-xl shadow-sm flex justify-between items-center">
                <div>
                  <p className="font-semibold text-gray-700">{tx.transaction_type.replace('_', ' ')}</p>
                  <p className="text-xs text-gray-400">{tx.description}</p>
                  <p className="text-xs text-gray-400">
                    {new Date(tx.timestamp).toLocaleString()}
                  </p>
                </div>
                <p className={`text-lg font-bold ${getColor(tx.transaction_type)}`}>
                  {getSign(tx.transaction_type)}₹{parseFloat(tx.amount).toLocaleString()}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}