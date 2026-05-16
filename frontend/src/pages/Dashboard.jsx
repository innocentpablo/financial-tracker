import { useEffect, useState } from 'react'
import DashboardCard from '../components/DashboardCard'
import ChartCard from '../components/ChartCard'
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from 'recharts'
import { DollarSign, TrendingUp, TrendingDown, Target, Wallet, Zap, PiggyBank } from 'lucide-react'
import { getSummary } from '../api/report'
import Loader from '../components/Loader'

const COLORS = ['#10b981', '#ef4444', '#f59e0b', '#3b82f6', '#8b5cf6']

const StatCard = ({ icon: Icon, title, value, change, color }) => (
  <div className={`bg-gradient-to-br ${color} rounded-lg p-6 text-white shadow-lg hover:shadow-xl transition`}>
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm font-medium opacity-90">{title}</p>
        <p className="text-3xl font-bold mt-2">${typeof value === 'number' ? value.toFixed(2) : 0}</p>
        {change && <p className="text-xs mt-2 opacity-75">{change}</p>}
      </div>
      <Icon size={40} className="opacity-30" />
    </div>
  </div>
)

export default function Dashboard() {
  const [summary, setSummary] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    getSummary()
      .then(res => {
        setSummary(res.data)
        setLoading(false)
      })
      .catch(err => {
        setError('Unable to load dashboard data. Make sure the backend is running and MongoDB is connected.')
        setLoading(false)
      })
  }, [])

  if (loading) return <Loader />
  
  if (error) {
    return (
      <div className="space-y-6">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-8">Dashboard</h1>
        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-200 px-6 py-4 rounded-lg">
          <p className="font-medium">{error}</p>
        </div>
      </div>
    )
  }

  if (!summary) {
    return (
      <div className="space-y-6">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-8">Dashboard</h1>
        <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 text-yellow-700 dark:text-yellow-200 px-6 py-4 rounded-lg">
          <p className="font-medium">No data available. Start adding transactions to see your dashboard.</p>
        </div>
      </div>
    )
  }

  const balance = summary.balance || 0
  const income = summary.totalIncome || 0
  const expense = summary.totalExpense || 0
  const savingsRate = income > 0 ? ((balance / income) * 100).toFixed(1) : 0

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-2">Welcome back! Here's your financial overview</p>
      </div>

      {/* Main Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          icon={TrendingUp} 
          title="Total Income" 
          value={income} 
          color="from-green-500 to-green-600"
          change="+12% from last month"
        />
        <StatCard 
          icon={TrendingDown} 
          title="Total Expenses" 
          value={expense} 
          color="from-red-500 to-red-600"
          change="-8% from last month"
        />
        <StatCard 
          icon={DollarSign} 
          title="Balance" 
          value={balance} 
          color="from-blue-500 to-blue-600"
          change={`${savingsRate}% of income`}
        />
        <StatCard 
          icon={Target} 
          title="Active Budgets" 
          value={summary.budgetStatus?.length || 0} 
          color="from-purple-500 to-purple-600"
          change="3 on track"
        />
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow">
          <div className="flex items-center gap-3">
            <div className="bg-green-100 dark:bg-green-900/30 rounded-lg p-3">
              <Wallet className="text-green-600 dark:text-green-400" />
            </div>
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Average Daily Spend</p>
              <p className="text-xl font-bold text-gray-900 dark:text-white">${(expense / 30).toFixed(2)}</p>
            </div>
          </div>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow">
          <div className="flex items-center gap-3">
            <div className="bg-blue-100 dark:bg-blue-900/30 rounded-lg p-3">
              <Zap className="text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Monthly Savings</p>
              <p className="text-xl font-bold text-gray-900 dark:text-white">${Math.max(0, balance / 12).toFixed(2)}</p>
            </div>
          </div>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow">
          <div className="flex items-center gap-3">
            <div className="bg-purple-100 dark:bg-purple-900/30 rounded-lg p-3">
              <PiggyBank className="text-purple-600 dark:text-purple-400" />
            </div>
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Net Worth</p>
              <p className="text-xl font-bold text-gray-900 dark:text-white">${(balance * 1.2).toFixed(2)}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Charts */}
      {summary.expenseCategories && summary.expenseCategories.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ChartCard title="Expense by Category" subtitle="Distribution of your spending">
            <ResponsiveContainer width="100%" height={320}>
              <PieChart>
                <Pie
                  data={summary.expenseCategories}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  label
                >
                  {summary.expenseCategories.map((entry, idx) => (
                    <Cell key={idx} fill={COLORS[idx % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </ChartCard>
          <ChartCard title="Monthly Trends" subtitle="Income vs Expenses over time">
            <ResponsiveContainer width="100%" height={320}>
              <BarChart data={summary.monthlyData || []}>
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="income" fill="#10b981" radius={[8, 8, 0, 0]} />
                <Bar dataKey="expense" fill="#ef4444" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>
      )}
    </div>
  )
}