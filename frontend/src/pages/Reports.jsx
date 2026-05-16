import { useState, useEffect } from 'react'
import { getSummary } from '../api/report'
import { getTransactions } from '../api/transaction'
import ChartCard from '../components/ChartCard'
import TransactionTable from '../components/TransactionTable'
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { exportToCSV } from '../utils/exportCSV'
import Loader from '../components/Loader'
import { Download } from 'lucide-react'

export default function Reports() {
  const [summary, setSummary] = useState(null)
  const [transactions, setTransactions] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([getSummary(), getTransactions()])
      .then(([summaryRes, txRes]) => {
        setSummary(summaryRes.data)
        setTransactions(txRes.data)
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  const handleExport = () => {
    const exportData = transactions.map(t => ({
      Date: new Date(t.date).toLocaleDateString(),
      Description: t.description,
      Category: t.category,
      Amount: t.amount,
      Type: t.type
    }))
    exportToCSV(exportData, 'transactions_report')
  }

  if (loading) return <Loader />

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white">Reports & Analytics</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">Comprehensive financial overview and insights</p>
        </div>
        <button
          onClick={handleExport}
          className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg flex items-center gap-2 font-medium transition"
        >
          <Download size={20} /> Export CSV
        </button>
      </div>

      {/* Summary Stats */}
      {summary && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow">
            <p className="text-sm text-gray-600 dark:text-gray-400">Total Income</p>
            <p className="text-3xl font-bold text-green-600 mt-2">${summary.totalIncome?.toFixed(2) || '0.00'}</p>
          </div>
          <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow">
            <p className="text-sm text-gray-600 dark:text-gray-400">Total Expenses</p>
            <p className="text-3xl font-bold text-red-600 mt-2">${summary.totalExpenses?.toFixed(2) || '0.00'}</p>
          </div>
          <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow">
            <p className="text-sm text-gray-600 dark:text-gray-400">Net Balance</p>
            <p className={`text-3xl font-bold mt-2 ${(summary.totalIncome - summary.totalExpenses) >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              ${((summary.totalIncome || 0) - (summary.totalExpenses || 0)).toFixed(2)}
            </p>
          </div>
          <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow">
            <p className="text-sm text-gray-600 dark:text-gray-400">Savings Rate</p>
            <p className="text-3xl font-bold text-blue-600 mt-2">
              {summary.totalIncome > 0 ? (((summary.totalIncome - summary.totalExpenses) / summary.totalIncome) * 100).toFixed(1) : '0'}%
            </p>
          </div>
        </div>
      )}

      <ChartCard title="Income vs Expense Trends">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={summary?.monthlyData || []}>
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="income" fill="#10b981" />
            <Bar dataKey="expense" fill="#ef4444" />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>
      <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow">
        <h2 className="text-xl font-semibold mb-4">All Transactions</h2>
        <TransactionTable transactions={transactions} />
      </div>
    </div>
  )
}