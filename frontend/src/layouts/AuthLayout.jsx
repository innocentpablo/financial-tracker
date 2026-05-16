import { Outlet } from 'react-router-dom'
import { useTheme } from '../context/ThemeContext'

export default function AuthLayout() {
  const { darkMode } = useTheme()
  return (
    <div className={darkMode ? 'dark' : ''}>
      <div className="min-h-screen bg-gray-100 dark:bg-gray-900 flex items-center justify-center">
        <Outlet />
      </div>
    </div>
  )
}