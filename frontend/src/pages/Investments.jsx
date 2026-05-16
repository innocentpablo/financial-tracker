import { useState, useEffect } from 'react'
import { getTransactions, addTransaction, updateTransaction, deleteTransaction } from '../api/transaction'
import { 
  Plus, Edit, Trash2, Search, X, Filter, 
  ArrowUpRight, ArrowDownRight, Calendar, 
  Tag, DollarSign, Download, ChevronLeft, ChevronRight
} from 'lucide-react'
import Modal from '../components/Modal'
import toast from 'react-hot-toast'
import Loader from '../components/Loader'
import { format } from 'date-fns'

// Transaction Type Badge
const TypeBadge = ({ type }) => {
  return (
    <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
      type === 'income' 
        ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' 
        : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
    }`}>
      {type === 'income' ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
      {type === 'income' ? 'Income' : 'Expense'}
    </span>
  )
}

// Stat Card Component
const StatCard = ({ title, value, icon: Icon, color }) => {
  const colors = {
    income: 'bg-gradient-to-br from-green-500 to-emerald-600',
    expense: 'bg-gradient-to-br from-red-500 to-rose-600',
    balance: 'bg-gradient-to-br from-blue-500 to-indigo-600',
    total: 'bg-gradient-to-br from-purple-500 to-violet-600'
  }
  return (
    <div className={`${colors[color]} rounded-xl p-5 text-white shadow-lg`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium opacity-90">{title}</p>
          <p className="text-2xl font-bold mt-1">${value.toLocaleString()}</p>
        </div>
        <Icon size={28} className="opacity-80" />
      </div>
    </div>
  )
}

export default function Transactions() {
  const [transactions, setTransactions] = useState([])
  const [filteredTransactions, setFilteredTransactions] = useState([])
  const [loading, setLoading] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [typeFilter, setTypeFilter] = useState('all')
  const [currentPage, setCurrentPage] = useState(1)
  const [itemsPerPage] = useState(10)
  const [form, setForm] = useState({
    type: 'expense', amount: '', category: '', description: '', date: ''
  })

  useEffect(() => { loadTransactions() }, [])
  
  const loadTransactions = async () => {
    try {
      const { data } = await getTransactions()
      // Sort by date (newest first)
      const sortedData = data.sort((a, b) => new Date(b.date) - new Date(a.date))
      setTransactions(sortedData)
      setFilteredTransactions(sortedData)
      setLoading(false)
    } catch (err) {
      toast.error('Failed to load transactions')
      setLoading(false)
    }
  }

  // Filter transactions
  useEffect(() => {
    let filtered = [...transactions]
    
    // Search filter
    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase()
      filtered = filtered.filter(tx => 
        tx.description?.toLowerCase().includes(term) ||
        tx.category?.toLowerCase().includes(term)
      )
    }
    
    // Type filter
    if (typeFilter !== 'all') {
      filtered = filtered.filter(tx => tx.type === typeFilter)
    }
    
    setFilteredTransactions(filtered)
    setCurrentPage(1)
  }, [searchTerm, typeFilter, transactions])

  const handleSubmit = async () => {
    if (!form.amount || !form.description) {
      toast.error('Please fill all required fields')
      return
    }
    try {
      if (editing) await updateTransaction(editing._id, form)
      else await addTransaction(form)
      toast.success(editing ? 'Transaction updated' : 'Transaction added')
      setModalOpen(false)
      setForm({ type: 'expense', amount: '', category: '', description: '', date: new Date().toISOString().slice(0,10) })
      loadTransactions()
    } catch (err) {
      toast.error('Failed to save transaction')
    }
  }

  const handleDelete = async (id) => {
    if (confirm('Are you sure you want to delete this transaction?')) {
      try {
        await deleteTransaction(id)
        loadTransactions()
        toast.success('Transaction deleted')
      } catch (err) {
        toast.error('Failed to delete transaction')
      }
    }
  }

  // Pagination
  const totalPages = Math.ceil(filteredTransactions.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const endIndex = startIndex + itemsPerPage
  const currentTransactions = filteredTransactions.slice(startIndex, endIndex)

  // Calculate totals
  const totalIncome = transactions.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0)
  const totalExpense = transactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0)
  const balance = totalIncome - totalExpense

  if (loading) return <Loader />

  return (
    <div className="space-y-6 p-4 md:p-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Transactions</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Track all your financial activities</p>
        </div>
        <button
          onClick={() => { setEditing(null); setForm({ type: 'expense', amount: '', category: '', description: '', date: new Date().toISOString().slice(0,10) }); setModalOpen(true) }}
          className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-5 py-2.5 rounded-xl flex items-center gap-2 shadow-md hover:shadow-lg transition-all"
        >
          <Plus size={18} /> Add Transaction
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard title="Total Income" value={totalIncome} icon={ArrowUpRight} color="income" />
        <StatCard title="Total Expenses" value={totalExpense} icon={ArrowDownRight} color="expense" />
        <StatCard title="Balance" value={balance} icon={DollarSign} color="balance" />
      </div>

      {/* Filters Bar */}
      <div className="flex flex-col sm:flex-row gap-4">
        {/* Search Input */}
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
          <input
            type="text"
            placeholder="Search by description or category..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:text-white"
          />
          {searchTerm && (
            <button onClick={() => setSearchTerm('')} className="absolute right-3 top-1/2 transform -translate-y-1/2">
              <X size={16} className="text-gray-400 hover:text-gray-600" />
            </button>
          )}
        </div>

        {/* Type Filter */}
        <div className="flex gap-2">
          <button
            onClick={() => setTypeFilter('all')}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition ${
              typeFilter === 'all' 
                ? 'bg-indigo-500 text-white' 
                : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
            }`}
          >
            All
          </button>
          <button
            onClick={() => setTypeFilter('income')}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition ${
              typeFilter === 'income' 
                ? 'bg-green-500 text-white' 
                : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
            }`}
          >
            Income
          </button>
          <button
            onClick={() => setTypeFilter('expense')}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition ${
              typeFilter === 'expense' 
                ? 'bg-red-500 text-white' 
                : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
            }`}
          >
            Expense
          </button>
        </div>
      </div>

      {/* Transactions Table */}
      {filteredTransactions.length === 0 ? (
        <div className="text-center py-16 bg-white dark:bg-gray-800 rounded-xl shadow">
          <DollarSign size={48} className="mx-auto text-gray-400 mb-3" />
          <p className="text-gray-500 dark:text-gray-400">No transactions found. Add your first transaction to get started.</p>
        </div>
      ) : (
        <>
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden">
            {/* Table - Responsive */}
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 dark:bg-gray-700/50 border-b border-gray-200 dark:border-gray-700">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase">Date</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase">Description</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase">Category</th>
                    <th className="px-4 py-3 text-right text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase">Amount</th>
                    <th className="px-4 py-3 text-center text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase">Type</th>
                    <th className="px-4 py-3 text-center text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                  {currentTransactions.map((tx) => (
                    <tr key={tx._id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition group">
                      <td className="px-4 py-3 text-sm text-gray-700 dark:text-gray-300 whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          <Calendar size={14} className="text-gray-400" />
                          {format(new Date(tx.date), 'dd MMM yyyy')}
                        </div>
                      </td>
                      <td className="px-4 py-3 text-sm font-medium text-gray-900 dark:text-white">
                        {tx.description || '-'}
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-600 dark:text-gray-400">
                        <div className="flex items-center gap-1">
                          <Tag size={12} className="text-gray-400" />
                          {tx.category || 'Uncategorized'}
                        </div>
                      </td>
                      <td className={`px-4 py-3 text-right text-sm font-semibold whitespace-nowrap ${
                        tx.type === 'income' 
                          ? 'text-green-600 dark:text-green-400' 
                          : 'text-red-600 dark:text-red-400'
                      }`}>
                        {tx.type === 'income' ? '+' : '-'}${tx.amount.toLocaleString()}
                      </td>
                      <td className="px-4 py-3 text-center">
                        <TypeBadge type={tx.type} />
                      </td>
                      <td className="px-4 py-3 text-center">
                        <div className="flex items-center justify-center gap-2">
                          <button 
                            onClick={() => { setEditing(tx); setForm(tx); setModalOpen(true) }}
                            className="text-indigo-500 hover:text-indigo-700 p-1 rounded-lg hover:bg-indigo-50 dark:hover:bg-indigo-900/30 transition"
                          >
                            <Edit size={16} />
                          </button>
                          <button 
                            onClick={() => handleDelete(tx._id)}
                            className="text-red-500 hover:text-red-700 p-1 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/30 transition"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-between px-4 py-3 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-700/30">
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  Showing {startIndex + 1} to {Math.min(endIndex, filteredTransactions.length)} of {filteredTransactions.length} transactions
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                    disabled={currentPage === 1}
                    className="p-2 rounded-lg bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-100 dark:hover:bg-gray-700 transition border border-gray-300 dark:border-gray-600"
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <div className="flex gap-1">
                    {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                      let pageNum
                      if (totalPages <= 5) pageNum = i + 1
                      else if (currentPage <= 3) pageNum = i + 1
                      else if (currentPage >= totalPages - 2) pageNum = totalPages - 4 + i
                      else pageNum = currentPage - 2 + i
                      
                      return (
                        <button
                          key={pageNum}
                          onClick={() => setCurrentPage(pageNum)}
                          className={`w-8 h-8 rounded-lg text-sm font-medium transition ${
                            currentPage === pageNum
                              ? 'bg-indigo-500 text-white'
                              : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 border border-gray-300 dark:border-gray-600'
                          }`}
                        >
                          {pageNum}
                        </button>
                      )
                    })}
                  </div>
                  <button
                    onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                    disabled={currentPage === totalPages}
                    className="p-2 rounded-lg bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-100 dark:hover:bg-gray-700 transition border border-gray-300 dark:border-gray-600"
                  >
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            )}
          </div>
        </>
      )}

      {/* Add/Edit Modal */}
      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Transaction' : 'Add Transaction'}>
        <form onSubmit={(e) => { e.preventDefault(); handleSubmit() }} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-semibold mb-2">Type</label>
              <select 
                value={form.type} 
                onChange={e => setForm({...form, type: e.target.value})}
                className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700"
              >
                <option value="expense">Expense</option>
                <option value="income">Income</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2">Amount *</label>
              <div className="relative">
                <DollarSign size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input 
                  type="number" 
                  placeholder="0.00" 
                  step="0.01"
                  value={form.amount} 
                  onChange={e => setForm({...form, amount: e.target.value})}
                  className="w-full pl-8 p-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700" 
                  required 
                />
              </div>
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold mb-2">Description *</label>
            <input 
              type="text" 
              placeholder="e.g., Grocery shopping, Salary, etc." 
              value={form.description} 
              onChange={e => setForm({...form, description: e.target.value})}
              className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700" 
              required 
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-semibold mb-2">Category</label>
              <input 
                type="text" 
                placeholder="e.g., Food, Rent, Salary" 
                value={form.category} 
                onChange={e => setForm({...form, category: e.target.value})}
                className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700" 
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2">Date</label>
              <div className="relative">
                <Calendar size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input 
                  type="date" 
                  value={form.date?.slice(0,10)} 
                  onChange={e => setForm({...form, date: e.target.value})}
                  className="w-full pl-8 p-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700" 
                />
              </div>
            </div>
          </div>
          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="flex-1 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white py-2 rounded-lg hover:bg-gray-300 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 bg-gradient-to-r from-indigo-500 to-purple-500 text-white py-2 rounded-lg hover:from-indigo-600 hover:to-purple-600 transition"
            >
              {editing ? 'Update' : 'Add'} Transaction
            </button>
          </div>
        </form>
      </Modal>
    </div>
  )
}