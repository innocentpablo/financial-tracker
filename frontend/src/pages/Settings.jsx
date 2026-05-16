import { useTheme } from '../context/ThemeContext'
import { Moon, Sun } from 'lucide-react'

export default function Settings() {
  const { darkMode, setDarkMode } = useTheme()
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white">Settings</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-2">Manage your preferences and account settings</p>
      </div>
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow space-y-4">
        <div className="flex justify-between items-center">
          <div>
            <span className="font-medium text-gray-900 dark:text-white text-lg">Dark Mode</span>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Toggle dark mode for comfortable viewing</p>
          </div>
          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`relative inline-flex h-10 w-20 items-center rounded-full transition-all duration-300 ${darkMode ? 'bg-indigo-600' : 'bg-gray-300'}`}
            title={darkMode ? 'Dark Mode On' : 'Dark Mode Off'}
          >
            <span className={`inline-block h-8 w-8 transform rounded-full bg-white shadow transition-all duration-300 flex items-center justify-center ${darkMode ? 'translate-x-11' : 'translate-x-1'}`}>
              {darkMode ? (
                <Moon size={18} className="text-indigo-600" />
              ) : (
                <Sun size={18} className="text-yellow-500" />
              )}
            </span>
          </button>
        </div>
        <hr className="dark:border-gray-700" />
        <p className="text-sm text-gray-500 dark:text-gray-400">More settings (export data, delete account, etc.) can be added here.</p>
      </div>
    </div>
  )
}