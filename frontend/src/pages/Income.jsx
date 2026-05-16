import { useState, useEffect } from 'react'
import { getIncomes, addIncome, updateIncome, deleteIncome } from '../api/income'
import { 
  Plus, Edit, Trash2, Search, TrendingUp, 
  Calendar, DollarSign, Tag, Repeat, X 
} from 'lucide-react'
import Modal from '../components/Modal'
import toast from 'react-hot-toast'
import Loader from '../components/Loader'

export default function Income() {
  const [incomes, setIncomes] = useState([])
  const [filteredIncomes, setFilteredIncomes] = useState([])
  const [loading, setLoading] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [form, setForm] = useState({
    amount: '', source: '', category: '', date: '', note: '',
    isRecurring: false, frequency: ''
  })

  useEffect(() => { loadIncomes() }, [])
  
  const loadIncomes = async () => {
    const { data } = await getIncomes()
    setIncomes(data)
    setFilteredIncomes(data)
    setLoading(false)
  }

  // Filter incomes by search term
  useEffect(() => {
    if (!searchTerm.trim()) {
      setFilteredIncomes(incomes)
    } else {
      const term = searchTerm.toLowerCase()
      const filtered = incomes.filter(inc => 
        inc.source?.toLowerCase().includes(term) ||
        inc.category?.toLowerCase().includes(term) ||
        inc.note?.toLowerCase().includes(term)
      )
      setFilteredIncomes(filtered)
    }
  }, [searchTerm, incomes])

  const handleSubmit = async () => {
    if (editing) await updateIncome(editing._id, form)
    else await addIncome(form)
    toast.success(editing ? 'Updated' : 'Added')
    setModalOpen(false)
    loadIncomes()
  }

  const handleDelete = async (id) => {
    if (confirm('Delete this income?')) {
      await deleteIncome(id)
      loadIncomes()
      toast.success('Deleted')
    }
  }

  // Calculate total income (all time)
  const totalIncome = incomes.reduce((sum, inc) => sum + inc.amount, 0)
  // Current month income
  const currentMonthIncome = incomes
    .filter(inc => {
      const date = new Date(inc.date)
      const now = new Date()
      return date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear()
    })
    .reduce((sum, inc) => sum + inc.amount, 0)
  // Average income per entry
  const avgIncome = incomes.length ? totalIncome / incomes.length : 0

  if (loading) return <Loader />

  return (
    <div className="space-y-6 p-4 md:p-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Income</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Manage all your income sources</p>
        </div>
        <button
          onClick={() => { setEditing(null); setForm({}); setModalOpen(true) }}
          className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-5 py-2.5 rounded-xl flex items-center gap-2 shadow-md hover:shadow-lg transition-all"
        >
          <Plus size={18} /> Add Income
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/30 dark:to-green-800/30 rounded-xl p-4 border border-green-200 dark:border-green-800 shadow-sm">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-green-700 dark:text-green-300 text-sm font-medium">Total Income</p>
              <p className="text-2xl font-bold text-green-800 dark:text-green-200">${totalIncome.toLocaleString()}</p>
            </div>
            <div className="bg-green-200 dark:bg-green-800 p-2 rounded-lg"><DollarSign size={20} /></div>
          </div>
        </div>
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/30 dark:to-blue-800/30 rounded-xl p-4 border border-blue-200 dark:border-blue-800 shadow-sm">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-blue-700 dark:text-blue-300 text-sm font-medium">This Month</p>
              <p className="text-2xl font-bold text-blue-800 dark:text-blue-200">${currentMonthIncome.toLocaleString()}</p>
            </div>
            <div className="bg-blue-200 dark:bg-blue-800 p-2 rounded-lg"><Calendar size={20} /></div>
          </div>
        </div>
        <div className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/30 dark:to-purple-800/30 rounded-xl p-4 border border-purple-200 dark:border-purple-800 shadow-sm">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-purple-700 dark:text-purple-300 text-sm font-medium">Average Income</p>
              <p className="text-2xl font-bold text-purple-800 dark:text-purple-200">${avgIncome.toLocaleString()}</p>
            </div>
            <div className="bg-purple-200 dark:bg-purple-800 p-2 rounded-lg"><TrendingUp size={20} /></div>
          </div>
        </div>
      </div>

      {/* Search Bar */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
        <input
          type="text"
          placeholder="Search by source, category or note..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-green-500"
        />
        {searchTerm && (
          <button onClick={() => setSearchTerm('')} className="absolute right-3 top-1/2 transform -translate-y-1/2">
            <X size={16} className="text-gray-400 hover:text-gray-600" />
          </button>
        )}
      </div>

      {/* Income Cards Grid */}
      {filteredIncomes.length === 0 ? (
        <div className="text-center py-12 bg-white dark:bg-gray-800 rounded-xl shadow">
          <p className="text-gray-500 dark:text-gray-400">No income entries found.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredIncomes.map(inc => (
            <div key={inc._id} className="bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-lg transition-all duration-200 border border-gray-100 dark:border-gray-700 overflow-hidden group">
              <div className="p-5">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 dark:text-white flex items-center gap-2">
                      {inc.category || 'Uncategorized'} <Tag size={14} className="text-gray-400" />
                    </h3>
                    <p className="text-2xl font-bold text-green-600 dark:text-green-400 mt-1">
                      ${inc.amount.toLocaleString()}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button 
                      onClick={() => { setEditing(inc); setForm(inc); setModalOpen(true) }}
                      className="text-blue-500 hover:text-blue-700 p-1 rounded-full hover:bg-blue-50 dark:hover:bg-blue-900/30 transition"
                    >
                      <Edit size={18} />
                    </button>
                    <button 
                      onClick={() => handleDelete(inc._id)}
                      className="text-red-500 hover:text-red-700 p-1 rounded-full hover:bg-red-50 dark:hover:bg-red-900/30 transition"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
                <div className="mt-3 space-y-2 text-sm text-gray-600 dark:text-gray-300">
                  <div className="flex items-center gap-2"><DollarSign size={14} /> Source: {inc.source || '—'}</div>
                  <div className="flex items-center gap-2"><Calendar size={14} /> Date: {new Date(inc.date).toLocaleDateString()}</div>
                  {inc.isRecurring && (
                    <div className="flex items-center gap-2 text-green-600"><Repeat size={14} /> Recurring ({inc.frequency})</div>
                  )}
                  {inc.note && <div className="text-gray-500 text-xs border-t pt-2 mt-2">{inc.note}</div>}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add/Edit Modal */}
      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Income' : 'Add Income'}>
        <form onSubmit={(e) => { e.preventDefault(); handleSubmit() }} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Amount *</label>
            <input type="number" placeholder="0.00" value={form.amount} onChange={e => setForm({...form, amount: e.target.value})} className="w-full p-2 border rounded-lg dark:bg-gray-700" required />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium mb-1">Source</label>
              <input placeholder="e.g., Salary" value={form.source} onChange={e => setForm({...form, source: e.target.value})} className="w-full p-2 border rounded-lg" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Category</label>
              <input placeholder="e.g., Work" value={form.category} onChange={e => setForm({...form, category: e.target.value})} className="w-full p-2 border rounded-lg" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Date</label>
            <input type="date" value={form.date?.slice(0,10)} onChange={e => setForm({...form, date: e.target.value})} className="w-full p-2 border rounded-lg" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Note</label>
            <textarea placeholder="Optional note" value={form.note} onChange={e => setForm({...form, note: e.target.value})} className="w-full p-2 border rounded-lg" rows="2" />
          </div>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={form.isRecurring} onChange={e => setForm({...form, isRecurring: e.target.checked})} />
            Recurring income
          </label>
          {form.isRecurring && (
            <select value={form.frequency} onChange={e => setForm({...form, frequency: e.target.value})} className="w-full p-2 border rounded-lg" required>
              <option value="">Select frequency</option>
              <option value="daily">Daily</option><option value="weekly">Weekly</option>
              <option value="monthly">Monthly</option><option value="yearly">Yearly</option>
            </select>
          )}
          <button type="submit" className="w-full bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg transition">Save</button>
        </form>
      </Modal>
    </div>
  )
}