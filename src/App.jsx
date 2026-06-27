import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import Deposit from './pages/Deposit'
import Withdraw from './pages/Withdraw'
import Transfer from './pages/Transfer'
import Transactions from './pages/Transactions'
import Profile from './pages/Profile'  
const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem('access_token')
  return token ? children : <Navigate to="/login" />
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={
          <ProtectedRoute><Dashboard /></ProtectedRoute>
        } />
        <Route path="/deposit" element={
          <ProtectedRoute><Deposit /></ProtectedRoute>
        } />
        <Route path="/withdraw" element={
          <ProtectedRoute><Withdraw /></ProtectedRoute>
        } />
        <Route path="/transfer" element={
          <ProtectedRoute><Transfer /></ProtectedRoute>
        } />
        <Route path="/transactions" element={
          <ProtectedRoute><Transactions /></ProtectedRoute>
        } />

        // Routes me ye add karo
<Route path="/profile" element={
  <ProtectedRoute><Profile /></ProtectedRoute>
} />
      </Routes>
    </BrowserRouter>
  )
}

export default App