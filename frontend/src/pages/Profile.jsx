import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { updateProfile } from '../api/auth'
import toast from 'react-hot-toast'
import { User, Mail, DollarSign } from 'lucide-react'

export default function Profile() {
  const { user, setUser } = useAuth()
  const [fullName, setFullName] = useState(user?.fullName || '')
  const [currency, setCurrency] = useState(user?.currency || 'USD')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const { data } = await updateProfile({ fullName, currency, password: password || undefined })
      setUser(data)
      toast.success('Profile updated')
      setPassword('')
    } catch (err) {
      toast.error('Update failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white">Profile</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-2">Update your personal information</p>
      </div>
      <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow space-y-5 max-w-md">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Full Name</label>
          <div className="flex items-center gap-2 border border-gray-300 dark:border-gray-600 rounded p-3 dark:bg-gray-700">
            <User size={18} className="text-gray-600 dark:text-gray-400"/>
            <input type="text" value={fullName} onChange={e => setFullName(e.target.value)} className="flex-1 outline-none bg-transparent dark:text-white" required />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Email</label>
          <div className="flex items-center gap-2 border border-gray-300 dark:border-gray-600 rounded p-3 bg-gray-100 dark:bg-gray-700">
            <Mail size={18} className="text-gray-600 dark:text-gray-400"/>
            <input type="email" value={user?.email} disabled className="flex-1 bg-transparent cursor-not-allowed dark:text-gray-400" />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Currency</label>
          <div className="flex items-center gap-2 border border-gray-300 dark:border-gray-600 rounded p-3 dark:bg-gray-700">
            <DollarSign size={18} className="text-gray-600 dark:text-gray-400"/>
            <select value={currency} onChange={e => setCurrency(e.target.value)} className="flex-1 outline-none bg-transparent dark:text-white">
              <option value="USD">USD</option>
              <option value="EUR">EUR</option>
              <option value="GBP">GBP</option>
              <option value="INR">INR</option>
            </select>
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">New Password (optional)</label>
          <input type="password" value={password} onChange={e => setPassword(e.target.value)} className="w-full border border-gray-300 dark:border-gray-600 rounded p-3 dark:bg-gray-700 dark:text-white" />
        </div>
        <button type="submit" disabled={loading} className="w-full bg-blue-500 hover:bg-blue-600 text-white py-3 rounded font-medium transition">{loading ? 'Updating...' : 'Update Profile'}</button>
      </form>
    </div>
  )
}