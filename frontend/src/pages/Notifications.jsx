import { useState, useEffect } from 'react'
import { getNotifications, markAsRead } from '../api/notification'
import { Bell, CheckCircle } from 'lucide-react'
import Loader from '../components/Loader'
import toast from 'react-hot-toast'

export default function Notifications() {
  const [notifications, setNotifications] = useState([])
  const [loading, setLoading] = useState(true)

  const loadNotifications = async () => {
    const { data } = await getNotifications()
    setNotifications(data)
    setLoading(false)
  }
  useEffect(() => { loadNotifications() }, [])

  const handleMarkAsRead = async (id) => {
    await markAsRead(id)
    loadNotifications()
    toast.success('Marked as read')
  }

  if (loading) return <Loader />
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white">Notifications</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-2">Stay updated with your financial alerts</p>
      </div>
      <div className="space-y-3">
        {notifications.map(n => (
          <div key={n._id} className={`bg-white dark:bg-gray-800 p-4 rounded-lg shadow hover:shadow-md transition flex justify-between items-center ${!n.isRead ? 'border-l-4 border-blue-500' : ''}`}>
            <div className="flex-1">
              <h3 className="font-semibold text-gray-900 dark:text-white">{n.title}</h3>
              <p className="text-gray-600 dark:text-gray-300 mt-1">{n.message}</p>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">{new Date(n.createdAt).toLocaleString()}</p>
            </div>
            {!n.isRead && (
              <button onClick={() => handleMarkAsRead(n._id)} className="text-blue-500 hover:text-blue-600 ml-4">
                <CheckCircle size={20}/>
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}