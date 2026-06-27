import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getDashboard } from '../services/api'

export default function Profile() {
  const [account, setAccount] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    getDashboard()
      .then(res => setAccount(res.data))
      .catch(() => navigate('/login'))
  }, [])

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Navbar */}
      <nav className="bg-purple-700 text-white px-6 py-4 flex justify-between items-center">
        <h1 className="text-xl font-bold"> SwiftBank</h1>
        <button onClick={() => navigate('/dashboard')}
          className="bg-white text-purple-700 px-4 py-1 rounded-lg font-semibold text-sm">
          Back
        </button>
      </nav>

      <div className="max-w-2xl mx-auto mt-8 px-4">
        <h2 className="text-2xl font-bold text-gray-700 mb-6">👤 My Profile</h2>

        {account ? (
          <div className="bg-white rounded-2xl shadow-md p-6">

            {/* Avatar */}
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-purple-200 rounded-full flex items-center justify-center text-2xl font-bold text-purple-700">
                {account.user.username[0].toUpperCase()}
              </div>
              <div>
                <p className="text-xl font-bold text-gray-700">{account.user.username}</p>
                <p className="text-sm text-gray-400">SwiftBank Member</p>
              </div>
            </div>

            {/* Divider */}
            <hr className="mb-6" />

            {/* Info */}
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <p className="text-gray-500 text-sm">👤 Username</p>
                <p className="font-semibold text-gray-700">{account.user.username}</p>
              </div>
              <div className="flex justify-between items-center">
                <p className="text-gray-500 text-sm">📧 Email</p>
                <p className="font-semibold text-gray-700">{account.user.email}</p>
              </div>
              <div className="flex justify-between items-center">
                <p className="text-gray-500 text-sm">🏦 Account Number</p>
                <p className="font-semibold text-gray-700 text-xs">{account.account_number}</p>
              </div>
              <div className="flex justify-between items-center">
                <p className="text-gray-500 text-sm">💰 Balance</p>
                <p className="font-semibold text-green-600">
                  ₹ {parseFloat(account.balance).toLocaleString()}
                </p>
              </div>
              <div className="flex justify-between items-center">
                <p className="text-gray-500 text-sm">📅 Member Since</p>
                <p className="font-semibold text-gray-700">
                  {new Date(account.created_at).toLocaleDateString()}
                </p>
              </div>
            </div>

            {/* Divider */}
            <hr className="my-6" />

            {/* Logout Button */}
            <button
              onClick={() => {
                localStorage.removeItem('access_token')
                navigate('/login')
              }}
              className="w-full bg-red-500 text-white py-3 rounded-lg hover:bg-red-600 font-semibold"
            >
              🚪 Logout
            </button>

          </div>
        ) : (
          <p className="text-center text-gray-500 mt-20">Loading...</p>
        )}
      </div>
    </div>
  )
}