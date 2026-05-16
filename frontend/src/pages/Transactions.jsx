import { useState, useEffect } from 'react'
import { getTransactions, addTransaction, updateTransaction, deleteTransaction } from '../api/transaction'
import { Plus, Edit, Trash2, ArrowUpRight, ArrowDownRight, TrendingUp, Filter } from 'lucide-react'
import Modal from '../components/Modal'
import toast from 'react-hot-toast'
import Loader from '../components/Loader'

const TypeBadge = ({ type }) => {
  const isIncome = type === 'income'
  return (
    <div className={`flex items-center gap-2 px-3 py-1 rounded-full text-sm font-semibold ${isIncome ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300' : 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300'}`}>
      {isIncome ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
      {isIncome ? 'Income' : 'Expense'}
    </div>
  )
}

const CategoryBadge = ({ category }) => {
  const colors = {
    groceries: 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300',
    salary: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300',
    freelance: 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300',
    utilities: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300',
    entertainment: 'bg-pink-100 text-pink-800 dark:bg-pink-900/30 dark:text-pink-300',
    transport: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/30 dark:text-indigo-300',
  }
  const color = colors[category?.toLowerCase()] || 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-300'
  return (
    <span className={`px-3 py-1 rounded-full text-xs font-semibold capitalize ${color}`}>
      {category || 'Uncategorized'}
    </span>
  )
}

export default function Transactions() {
  const [transactions, setTransactions] = useState([])
  const [loading, setLoading] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [filterType, setFilterType] = useState('all')
  const [form, setForm] = useState({
    type: 'expense', amount: '', category: '', description: '', date: ''
  })

  useEffect(() => { loadTransactions() }, [])
  const loadTransactions = async () => {
    const { data } = await getTransactions()
    setTransactions(data)
    setLoading(false)
  }
  const handleSubmit = async () => {
    if (!form.amount) {
      toast.error('Please fill required fields')
      return
    }
    if (editing) await updateTransaction(editing._id, form)
    else await addTransaction(form)
    toast.success(editing ? 'Updated' : 'Added')
    setModalOpen(false)
    setForm({ type: 'expense', amount: '', category: '', description: '', date: new Date().toISOString().slice(0,10) })
    loadTransactions()
  }
  const handleDelete = async (id) => {
    if (confirm('Delete transaction?')) {
      await deleteTransaction(id)
      loadTransactions()
      toast.success('Deleted')
    }
  }

  const income = transactions.filter(t => t.type === 'income').reduce((sum, t) => sum + parseFloat(t.amount || 0), 0)
  const expense = transactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + parseFloat(t.amount || 0), 0)
  const balance = income - expense

  const filteredTransactions = filterType === 'all' ? transactions : transactions.filter(t => t.type === filterType)
  const sortedTransactions = [...filteredTransactions].sort((a, b) => new Date(b.date) - new Date(a.date))

  if (loading) return <Loader />

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white">Transactions</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">Track all your income and expenses</p>
        </div>
        <button
          onClick={() => { setEditing(null); setForm({ type: 'expense', amount: '', category: '', description: '', date: new Date().toISOString().slice(0,10) }); setModalOpen(true) }}
          className="bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white px-6 py-3 rounded-lg flex gap-2 items-center font-medium transition shadow-lg"
        >
          <Plus size={20} /> Add Transaction
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 p-6 rounded-xl border border-green-200 dark:border-green-800 shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-green-700 dark:text-green-300">Total Income</p>
              <p className="text-3xl font-bold text-green-600 dark:text-green-400 mt-2">${income.toFixed(2)}</p>
              <p className="text-xs text-green-600 dark:text-green-400 mt-1">{transactions.filter(t => t.type === 'income').length} transactions</p>
            </div>
            <ArrowUpRight size={40} className="text-green-400" strokeWidth={1.5} />
          </div>
        </div>

        <div className="bg-gradient-to-br from-red-50 to-rose-50 dark:from-red-900/20 dark:to-rose-900/20 p-6 rounded-xl border border-red-200 dark:border-red-800 shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-red-700 dark:text-red-300">Total Expense</p>
              <p className="text-3xl font-bold text-red-600 dark:text-red-400 mt-2">${expense.toFixed(2)}</p>
              <p className="text-xs text-red-600 dark:text-red-400 mt-1">{transactions.filter(t => t.type === 'expense').length} transactions</p>
            </div>
            <ArrowDownRight size={40} className="text-red-400" strokeWidth={1.5} />
          </div>
        </div>

        <div className={`bg-gradient-to-br ${balance >= 0 ? 'from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20' : 'from-orange-50 to-amber-50 dark:from-orange-900/20 dark:to-amber-900/20'} p-6 rounded-xl border ${balance >= 0 ? 'border-blue-200 dark:border-blue-800' : 'border-orange-200 dark:border-orange-800'} shadow-lg`}>
          <div className="flex items-center justify-between">
            <div>
              <p className={`text-sm font-medium ${balance >= 0 ? 'text-blue-700 dark:text-blue-300' : 'text-orange-700 dark:text-orange-300'}`}>Net Balance</p>
              <p className={`text-3xl font-bold mt-2 ${balance >= 0 ? 'text-blue-600 dark:text-blue-400' : 'text-orange-600 dark:text-orange-400'}`}>${balance.toFixed(2)}</p>
              <p className={`text-xs mt-1 ${balance >= 0 ? 'text-blue-600 dark:text-blue-400' : 'text-orange-600 dark:text-orange-400'}`}>{balance >= 0 ? 'Positive' : 'Negative'}</p>
            </div>
            <TrendingUp size={40} className={balance >= 0 ? 'text-blue-400' : 'text-orange-400'} strokeWidth={1.5} />
          </div>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm flex flex-wrap gap-2 items-center">
        <Filter size={20} className="text-gray-600 dark:text-gray-400" />
        <button
          onClick={() => setFilterType('all')}
          className={`px-4 py-2 rounded-lg font-medium transition ${filterType === 'all' ? 'bg-indigo-500 text-white' : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'}`}
        >
          All
        </button>
        <button
          onClick={() => setFilterType('income')}
          className={`px-4 py-2 rounded-lg font-medium transition flex items-center gap-1 ${filterType === 'income' ? 'bg-green-500 text-white' : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'}`}
        >
          <ArrowUpRight size={16} /> Income
        </button>
        <button
          onClick={() => setFilterType('expense')}
          className={`px-4 py-2 rounded-lg font-medium transition flex items-center gap-1 ${filterType === 'expense' ? 'bg-red-500 text-white' : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'}`}
        >
          <ArrowDownRight size={16} /> Expense
        </button>
      </div>

      {/* Transactions List */}
      {sortedTransactions.length === 0 ? (
        <div className="bg-white dark:bg-gray-800 p-12 rounded-xl shadow text-center">
          <TrendingUp size={48} className="mx-auto text-gray-400 mb-4" />
          <p className="text-gray-600 dark:text-gray-400">No transactions found. Start tracking your financial flow!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {sortedTransactions.map((tx) => (
            <div key={tx._id} className="bg-white dark:bg-gray-800 rounded-xl shadow hover:shadow-lg transition p-5 border border-gray-100 dark:border-gray-700">
              <div className="flex items-start justify-between gap-4 flex-wrap">
                {/* Left Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-3 flex-wrap">
                    <div className={`p-3 rounded-lg ${tx.type === 'income' ? 'bg-green-100 dark:bg-green-900/30' : 'bg-red-100 dark:bg-red-900/30'}`}>
                      {tx.type === 'income' ? <ArrowUpRight size={20} className="text-green-600 dark:text-green-400" /> : <ArrowDownRight size={20} className="text-red-600 dark:text-red-400" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white truncate">{tx.description || 'Transaction'}</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{new Date(tx.date).toLocaleDateString('en-US', { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' })}</p>
                    </div>
                  </div>
                  <div className="flex gap-2 flex-wrap">
                    <TypeBadge type={tx.type} />
                    <CategoryBadge category={tx.category} />
                  </div>
                </div>

                {/* Right Content */}
                <div className="text-right flex flex-col items-end gap-3">
                  <div>
                    <p className={`text-2xl font-bold ${tx.type === 'income' ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                      {tx.type === 'income' ? '+' : '-'}${parseFloat(tx.amount).toFixed(2)}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => { setEditing(tx); setForm(tx); setModalOpen(true) }}
                      className="bg-blue-500 hover:bg-blue-600 text-white p-2.5 rounded-lg transition shadow-sm"
                      title="Edit"
                    >
                      <Edit size={16} />
                    </button>
                    <button
                      onClick={() => handleDelete(tx._id)}
                      className="bg-red-500 hover:bg-red-600 text-white p-2.5 rounded-lg transition shadow-sm"
                      title="Delete"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Transaction' : 'Add Transaction'}>
        <form onSubmit={(e) => { e.preventDefault(); handleSubmit() }} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Type *</label>
            <select value={form.type} onChange={e => setForm({...form, type: e.target.value})} className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 dark:focus:ring-indigo-900">
              <option value="expense">Expense</option>
              <option value="income">Income</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Amount *</label>
              <input type="number" placeholder="0.00" step="0.01" value={form.amount} onChange={e => setForm({...form, amount: e.target.value})} className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 dark:focus:ring-indigo-900" required />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Date *</label>
              <input type="date" value={form.date?.slice(0,10)} onChange={e => setForm({...form, date: e.target.value})} className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 dark:focus:ring-indigo-900" required />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Category</label>
            <select value={form.category} onChange={e => setForm({...form, category: e.target.value})} className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 dark:focus:ring-indigo-900">
              <option value="">Select Category</option>
              <option value="groceries">Groceries</option>
              <option value="salary">Salary</option>
              <option value="freelance">Freelance</option>
              <option value="utilities">Utilities</option>
              <option value="entertainment">Entertainment</option>
              <option value="transport">Transport</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Description</label>
            <textarea placeholder="Add details..." value={form.description} onChange={e => setForm({...form, description: e.target.value})} rows="3" className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 dark:focus:ring-indigo-900" />
          </div>

          <div className="flex gap-3 pt-4 border-t dark:border-gray-600">
            <button type="button" onClick={() => setModalOpen(false)} className="flex-1 bg-gray-300 dark:bg-gray-600 text-gray-900 dark:text-white py-3 rounded-lg font-medium hover:bg-gray-400 dark:hover:bg-gray-500 transition">Cancel</button>
            <button type="submit" className="flex-1 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white py-3 rounded-lg font-medium transition">Save Transaction</button>
          </div>
        </form>
      </Modal>
    </div>
  )
}