import { useEffect, useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { getDashboard } from '../services/api'

export default function Dashboard() {
  const [account, setAccount] = useState(null)
  const [copied, setCopied] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    getDashboard()
      .then(res => setAccount(res.data))
      .catch(() => navigate('/login'))
  }, [])

  const logout = () => {
    localStorage.removeItem('access_token')
    navigate('/login')
  }

  const copyAccountNumber = () => {
    navigator.clipboard.writeText(account.account_number)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Navbar */}
     <nav className="bg-purple-700 text-white px-6 py-4 flex justify-between items-center">
  <h1 className="text-xl font-bold"> SwiftBank</h1>
  <div className="flex gap-2">
    <button onClick={() => navigate('/profile')}
      className="bg-purple-500 text-white px-4 py-1 rounded-lg font-semibold text-sm">
      👤 Profile
    </button>
    <button onClick={logout}
      className="bg-white text-purple-700 px-4 py-1 rounded-lg font-semibold text-sm">
      Logout
    </button>
  </div>
</nav>

      <div className="max-w-2xl mx-auto mt-8 px-4">
        {account ? (
          <>
            <h2 className="text-2xl font-bold text-gray-700 mb-6">
              Hi, {account.user.username}! 
            </h2>

            {/* Balance Card */}
            <div className="bg-purple-700 text-white rounded-2xl p-6 mb-6 shadow-lg">
              <p className="text-purple-200 text-sm">Total Balance</p>
              <p className="text-4xl font-bold mt-1">
                ₹ {parseFloat(account.balance).toLocaleString()}
              </p>

              {/* Account Number + Copy Button */}
              <div className="flex items-center gap-2 mt-3">
                <p className="text-purple-200 text-xs">
                  Acc: {account.account_number}
                </p>
                <button
                  onClick={copyAccountNumber}
                  className="bg-purple-500 hover:bg-purple-400 text-white text-xs px-2 py-1 rounded-lg"
                >
                  {copied ? '✅ Copied!' : '📋 Copy'}
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              <Link to="/deposit"
                className="bg-green-500 text-white p-4 rounded-xl text-center font-semibold hover:bg-green-600">
                ⬇️ Deposit
              </Link>
              <Link to="/withdraw"
                className="bg-red-500 text-white p-4 rounded-xl text-center font-semibold hover:bg-red-600">
                ⬆️ Withdraw
              </Link>
              <Link to="/transfer"
                className="bg-blue-500 text-white p-4 rounded-xl text-center font-semibold hover:bg-blue-600">
                🔄 Transfer
              </Link>
              <Link to="/transactions"
                className="bg-gray-500 text-white p-4 rounded-xl text-center font-semibold hover:bg-gray-600">
                📋 History
              </Link>
            </div>
          </>
        ) : (
          <p className="text-center text-gray-500 mt-20">Loading...</p>
        )}
      </div>
    </div>
  )
}