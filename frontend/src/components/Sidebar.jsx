import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard, TrendingUp, Wallet, Target, PiggyBank,
  Receipt, HandCoins, FileText, BarChart, Star, Bell, User, Settings, Home, X
} from 'lucide-react'
import { useState } from 'react'

const navItems = [
  { path: '/', icon: Home, label: 'Home', color: 'from-indigo-500 to-blue-500' },
  { path: '/income', icon: TrendingUp, label: 'Income', color: 'from-green-500 to-emerald-500' },
  { path: '/expenses', icon: Wallet, label: 'Expenses', color: 'from-red-500 to-rose-500' },
  { path: '/budgets', icon: Target, label: 'Budgets', color: 'from-purple-500 to-violet-500' },
  { path: '/savings', icon: PiggyBank, label: 'Savings', color: 'from-emerald-500 to-teal-500' },
  { path: '/transactions', icon: Receipt, label: 'Transactions', color: 'from-cyan-500 to-blue-500' },
  { path: '/loans', icon: HandCoins, label: 'Loans', color: 'from-amber-500 to-orange-500' },
  { path: '/bills', icon: FileText, label: 'Bills', color: 'from-orange-500 to-red-500' },
  { path: '/investments', icon: TrendingUp, label: 'Investments', color: 'from-pink-500 to-rose-500' },
  { path: '/wishlist', icon: Star, label: 'Wishlist', color: 'from-yellow-500 to-amber-500' },
  { path: '/reports', icon: BarChart, label: 'Reports', color: 'from-slate-500 to-gray-500' },
  { path: '/notifications', icon: Bell, label: 'Notifications', color: 'from-blue-500 to-indigo-500' },
  { path: '/profile', icon: User, label: 'Profile', color: 'from-teal-500 to-green-500' },
  { path: '/settings', icon: Settings, label: 'Settings', color: 'from-gray-500 to-slate-500' },
]

export default function Sidebar({ isOpen, onClose }) {
  const [hoveredItem, setHoveredItem] = useState(null)

  const handleNavigation = () => {
    // Close sidebar after navigation (on mobile)
    if (window.innerWidth < 1024) {
      onClose()
    }
  }

  return (
    <>
      {/* Sidebar */}
      <aside className={`
        fixed lg:relative z-40 h-full bg-white dark:bg-gray-900 shadow-xl flex flex-col transition-all duration-300 ease-in-out
        ${isOpen ? 'translate-x-0 w-64' : '-translate-x-full lg:translate-x-0 lg:w-20'}
      `}>
        {/* Logo & Close Button */}
        <div className="p-4 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
          <NavLink 
            to="/" 
            onClick={handleNavigation}
            className={`
              font-bold text-xl bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent flex items-center gap-2
              ${!isOpen && 'lg:justify-center lg:w-full'}
            `}
          >
            <Home size={20} className="text-indigo-500" />
            <span className={`${!isOpen && 'lg:hidden'} transition-opacity duration-200`}>
              FinanceTracker
            </span>
          </NavLink>
          
          {/* Close button - visible on mobile or when sidebar is open */}
          <button 
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition lg:hidden"
          >
            <X size={20} className="text-gray-500 dark:text-gray-400" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 py-6 overflow-y-auto">
          <div className="px-3 space-y-1">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={handleNavigation}
                onMouseEnter={() => setHoveredItem(item.path)}
                onMouseLeave={() => setHoveredItem(null)}
                className={({ isActive }) => `
                  relative flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200
                  ${isActive 
                    ? `bg-gradient-to-r ${item.color} text-white shadow-lg` 
                    : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                  }
                  ${!isOpen && 'lg:justify-center lg:px-2'}
                `}
              >
                {/* Icon with animation */}
                <item.icon 
                  size={20} 
                  className={`transition-all duration-200 flex-shrink-0 ${hoveredItem === item.path ? 'scale-110 rotate-3' : ''}`}
                />
                
                {/* Label - hidden when sidebar is collapsed */}
                <span className={`${!isOpen && 'lg:hidden'} transition-opacity duration-200`}>
                  {item.label}
                </span>
                
                {/* Active indicator bar */}
                {({ isActive }) => isActive && (
                  <div className="absolute left-0 w-1 h-8 bg-white rounded-r-full shadow-sm"></div>
                )}
                
                {/* Hover tooltip for collapsed state */}
                {!isOpen && hoveredItem === item.path && (
                  <div className="absolute left-full ml-2 px-2 py-1 bg-gray-900 text-white text-xs rounded-lg whitespace-nowrap z-50 shadow-lg">
                    {item.label}
                  </div>
                )}
              </NavLink>
            ))}
          </div>
        </nav>

        {/* User Footer */}
        <div className={`p-4 border-t border-gray-200 dark:border-gray-700 ${!isOpen && 'lg:px-2'}`}>
          <div className={`flex items-center gap-3 ${!isOpen && 'lg:justify-center'}`}>
            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center text-white text-sm font-bold shadow-md flex-shrink-0">
              U
            </div>
            <div className={`flex-1 min-w-0 ${!isOpen && 'lg:hidden'}`}>
              <p className="text-sm font-medium text-gray-700 dark:text-gray-300 truncate">My Account</p>
              <p className="text-xs text-gray-500 dark:text-gray-400 truncate">Premium</p>
            </div>
            {!isOpen && (
              <div className="hidden lg:block w-8 h-8"></div>
            )}
          </div>
        </div>
      </aside>
    </>
  )
}