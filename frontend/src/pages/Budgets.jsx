
import { useState, useEffect } from 'react'
import { getBudgets, addBudget, updateBudget, deleteBudget } from '../api/budget'
import { Plus, Edit, Trash2, Target, TrendingDown } from 'lucide-react'
import Modal from '../components/Modal'
import toast from 'react-hot-toast'
import Loader from '../components/Loader'

export default function Budgets() {
  const [budgets, setBudgets] = useState([])
  const [loading, setLoading] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState({ category: '', budgetAmount: '', month: new Date().getMonth()+1, year: new Date().getFullYear() })

  useEffect(() => { loadBudgets() }, [])
  const loadBudgets = async () => {
    const { data } = await getBudgets()
    setBudgets(data)
    setLoading(false)
  }
  const handleSubmit = async () => {
    if (editing) await updateBudget(editing._id, form)
    else await addBudget(form)
    toast.success(editing ? 'Updated' : 'Added')
    setModalOpen(false)
    setForm({ category: '', budgetAmount: '', month: new Date().getMonth()+1, year: new Date().getFullYear() })
    loadBudgets()
  }
  const handleDelete = async (id) => {
    if (confirm('Delete?')) {
      await deleteBudget(id)
      loadBudgets()
      toast.success('Deleted')
    }
  }
  
  const totalBudget = budgets.reduce((sum, b) => sum + parseFloat(b.budgetAmount || 0), 0)
  const totalSpent = budgets.reduce((sum, b) => sum + parseFloat(b.spentAmount || 0), 0)
  const spendingPercentage = totalBudget > 0 ? (totalSpent / totalBudget) * 100 : 0

  if (loading) return <Loader />
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white">Budget Planner</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">Control your spending with smart budgets</p>
        </div>
        <button onClick={() => { setEditing(null); setForm({ category: '', budgetAmount: '', month: new Date().getMonth()+1, year: new Date().getFullYear() }); setModalOpen(true) }} className="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white px-6 py-3 rounded-lg flex gap-2 items-center font-medium transition shadow-lg"><Plus size={20}/> Add Budget</button>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-gradient-to-br from-purple-50 to-blue-50 dark:from-purple-900/20 dark:to-blue-900/20 p-6 rounded-lg border border-purple-200 dark:border-purple-800">
          <p className="text-sm text-purple-700 dark:text-purple-300">Total Budget</p>
          <p className="text-4xl font-bold text-purple-600 dark:text-purple-400 mt-2">${totalBudget.toFixed(2)}</p>
        </div>
        <div className="bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 p-6 rounded-lg border border-blue-200 dark:border-blue-800">
          <p className="text-sm text-blue-700 dark:text-blue-300">Total Spent</p>
          <p className="text-4xl font-bold text-blue-600 dark:text-blue-400 mt-2">${totalSpent.toFixed(2)}</p>
          <p className="text-sm text-blue-600 dark:text-blue-300 mt-2">{spendingPercentage.toFixed(1)}% of budget</p>
        </div>
      </div>

      {/* Budgets Grid */}
      {budgets.length === 0 ? (
        <div className="bg-white dark:bg-gray-800 p-12 rounded-lg shadow text-center">
          <Target size={48} className="mx-auto text-gray-400 mb-4" />
          <p className="text-gray-600 dark:text-gray-400">No budgets yet. Create your first budget to get started!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {budgets.map(b => {
            const spent = parseFloat(b.spentAmount || 0)
            const budget = parseFloat(b.budgetAmount || 0)
            const progress = (spent / budget) * 100
            const remaining = budget - spent
            const isOverBudget = spent > budget
            
            return (
              <div key={b._id} className="bg-white dark:bg-gray-800 rounded-lg shadow hover:shadow-lg transition p-5 border-t-4 border-purple-500">
                <div className="flex justify-between items-start mb-3">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white capitalize">{b.category}</h3>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{b.month}/{b.year}</p>
                  </div>
                  <div className="text-right">
                    <p className={`text-sm font-medium ${isOverBudget ? 'text-red-600' : 'text-green-600'}`}>{Math.min(100, progress).toFixed(0)}%</p>
                  </div>
                </div>

                <div className="bg-gray-50 dark:bg-gray-700/50 rounded p-3 mb-4">
                  <div className="flex justify-between mb-2">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Spent</span>
                    <span className={`font-semibold ${isOverBudget ? 'text-red-600' : 'text-gray-900 dark:text-white'}`}>${spent.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between mb-3">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Budget</span>
                    <span className="font-semibold text-gray-900 dark:text-white">${budget.toFixed(2)}</span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2.5">
                    <div className={`h-2.5 rounded-full transition-all ${isOverBudget ? 'bg-red-500' : 'bg-gradient-to-r from-purple-500 to-blue-500'}`} style={{ width: `${Math.min(100, progress)}%` }}></div>
                  </div>
                </div>

                <p className={`text-sm font-medium mb-4 ${isOverBudget ? 'text-red-600' : 'text-green-600'}`}>
                  {isOverBudget ? `Over by $${Math.abs(remaining).toFixed(2)}` : `$${remaining.toFixed(2)} remaining`}
                </p>

                <div className="flex gap-2 pt-3 border-t dark:border-gray-700">
                  <button onClick={() => { setEditing(b); setForm(b); setModalOpen(true) }} className="flex-1 bg-blue-500 hover:bg-blue-600 text-white py-2 rounded flex items-center justify-center gap-1 transition text-sm"><Edit size={16}/> Edit</button>
                  <button onClick={() => handleDelete(b._id)} className="flex-1 bg-red-500 hover:bg-red-600 text-white py-2 rounded flex items-center justify-center gap-1 transition text-sm"><Trash2 size={16}/> Delete</button>
                </div>
              </div>
            )
          })}
        </div>
      )}

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Budget' : 'Add Budget'}>
        <form onSubmit={(e) => { e.preventDefault(); handleSubmit() }} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Category *</label>
            <input placeholder="e.g., Food, Transport, Entertainment" value={form.category} onChange={e => setForm({...form, category: e.target.value})} className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white focus:border-purple-500 focus:ring-2 focus:ring-purple-200 dark:focus:ring-purple-900" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Budget Amount *</label>
            <input type="number" placeholder="0.00" step="0.01" value={form.budgetAmount} onChange={e => setForm({...form, budgetAmount: e.target.value})} className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white focus:border-purple-500 focus:ring-2 focus:ring-purple-200 dark:focus:ring-purple-900" required />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Month (1-12) *</label>
              <input type="number" placeholder="Month" min="1" max="12" value={form.month} onChange={e => setForm({...form, month: parseInt(e.target.value)})} className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white focus:border-purple-500 focus:ring-2 focus:ring-purple-200 dark:focus:ring-purple-900" required />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Year *</label>
              <input type="number" placeholder="Year" value={form.year} onChange={e => setForm({...form, year: parseInt(e.target.value)})} className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white focus:border-purple-500 focus:ring-2 focus:ring-purple-200 dark:focus:ring-purple-900" required />
            </div>
          </div>
          <div className="flex gap-3 pt-4 border-t dark:border-gray-600">
            <button type="button" onClick={() => setModalOpen(false)} className="flex-1 bg-gray-300 dark:bg-gray-600 text-gray-900 dark:text-white py-3 rounded-lg font-medium hover:bg-gray-400 dark:hover:bg-gray-500 transition">Cancel</button>
            <button type="submit" className="flex-1 bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white py-3 rounded-lg font-medium transition">Save</button>
          </div>
        </form>
      </Modal>
    </div>
  )
}