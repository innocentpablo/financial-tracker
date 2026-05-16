import { useState, useEffect } from 'react'
import { getSavingsGoals, addSavingsGoal, updateSavingsGoal, deleteSavingsGoal } from '../api/savings'
import { Plus, Edit, Trash2, PiggyBank } from 'lucide-react'
import Modal from '../components/Modal'
import toast from 'react-hot-toast'
import Loader from '../components/Loader'

export default function Savings() {
  const [goals, setGoals] = useState([])
  const [loading, setLoading] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState({ goalName: '', targetAmount: '', currentAmount: '', deadline: '' })

  useEffect(() => { loadGoals() }, [])
  
  const loadGoals = async () => {
    try {
      const { data } = await getSavingsGoals()
      setGoals(data)
      setLoading(false)
    } catch (err) {
      toast.error('Failed to load savings goals')
      setLoading(false)
    }
  }
  
  const handleSubmit = async () => {
    if (!form.goalName || !form.targetAmount || !form.currentAmount) {
      toast.error('Please fill all required fields')
      return
    }
    try {
      if (editing) await updateSavingsGoal(editing._id, form)
      else await addSavingsGoal(form)
      toast.success(editing ? 'Goal updated' : 'Goal added')
      setModalOpen(false)
      setForm({ goalName: '', targetAmount: '', currentAmount: '', deadline: '' })
      loadGoals()
    } catch (err) {
      toast.error('Failed to save goal')
    }
  }
  
  const handleDelete = async (id) => {
    if (confirm('Are you sure you want to delete this goal?')) {
      try {
        await deleteSavingsGoal(id)
        loadGoals()
        toast.success('Goal deleted')
      } catch (err) {
        toast.error('Failed to delete goal')
      }
    }
  }

  const openModal = (goal = null) => {
    if (goal) {
      setEditing(goal)
      setForm(goal)
    } else {
      setEditing(null)
      setForm({ goalName: '', targetAmount: '', currentAmount: '', deadline: '' })
    }
    setModalOpen(true)
  }

  if (loading) return <Loader />

  const totalTarget = goals.reduce((sum, g) => sum + parseFloat(g.targetAmount || 0), 0)
  const totalSaved = goals.reduce((sum, g) => sum + parseFloat(g.currentAmount || 0), 0)
  const overallProgress = totalTarget > 0 ? (totalSaved / totalTarget) * 100 : 0

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white">Savings Goals</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">Track progress towards your financial goals</p>
        </div>
        <button
          onClick={() => openModal()}
          className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white px-6 py-3 rounded-lg flex gap-2 items-center font-medium transition shadow-lg"
        >
          <Plus size={20} /> Add Goal
        </button>
      </div>

      {/* Overall Progress Card */}
      <div className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 p-6 rounded-lg border border-green-200 dark:border-green-800 shadow hover:shadow-lg transition">
        <div className="flex justify-between items-center mb-4">
          <div>
            <p className="text-sm text-green-700 dark:text-green-300 font-semibold">Overall Progress</p>
            <p className="text-3xl font-bold text-green-900 dark:text-green-100 mt-2">${totalSaved.toFixed(2)} / ${totalTarget.toFixed(2)}</p>
          </div>
          <div className="text-right">
            <p className="text-4xl font-bold text-green-600 dark:text-green-400">{overallProgress.toFixed(0)}%</p>
            <p className="text-sm text-green-700 dark:text-green-300">Complete</p>
          </div>
        </div>
        <div className="w-full bg-green-200 dark:bg-green-900 rounded-full h-4">
          <div className="bg-gradient-to-r from-green-500 via-emerald-500 to-teal-500 h-4 rounded-full transition-all duration-300" style={{ width: `${Math.min(100, overallProgress)}%` }} />
        </div>
      </div>

      {/* Goals List */}
      <div>
        {goals.length === 0 ? (
          <div className="bg-white dark:bg-gray-800 p-12 rounded-lg shadow text-center">
            <PiggyBank size={48} className="mx-auto text-gray-400 mb-4" />
            <p className="text-gray-600 dark:text-gray-400">No savings goals yet. Create your first goal to start saving.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {goals.map(g => {
              const progress = (parseFloat(g.currentAmount || 0) / parseFloat(g.targetAmount || 1)) * 100
              const remaining = parseFloat(g.targetAmount) - parseFloat(g.currentAmount)
              const isCompleted = progress >= 100
              return (
                <div key={g._id} className={`bg-white dark:bg-gray-800 rounded-lg shadow hover:shadow-lg transition p-5 border-t-4 ${isCompleted ? 'border-green-500' : 'border-emerald-500'}`}>
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex-1">
                      <h3 className={`text-lg font-semibold ${isCompleted ? 'line-through text-gray-500' : 'text-gray-900 dark:text-white'}`}>{g.goalName}</h3>
                      {g.deadline && (
                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Due: {new Date(g.deadline).toLocaleDateString()}</p>
                      )}
                    </div>
                    <div className="text-right">
                      <span className={`text-3xl font-bold ${isCompleted ? 'text-green-600 dark:text-green-400' : 'text-emerald-600 dark:text-emerald-400'}`}>{Math.min(100, progress).toFixed(0)}%</span>
                      {isCompleted && <p className="text-xs font-bold text-green-600 dark:text-green-400 mt-1">✓ Goal Met!</p>}
                    </div>
                  </div>

                  <div className="bg-gray-50 dark:bg-gray-700/50 rounded p-3 mb-4">
                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-medium text-gray-600 dark:text-gray-400">Saved</span>
                      <span className="font-semibold text-gray-900 dark:text-white">${parseFloat(g.currentAmount).toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between mb-3">
                      <span className="text-sm font-medium text-gray-600 dark:text-gray-400">Target</span>
                      <span className="font-semibold text-gray-900 dark:text-white">${parseFloat(g.targetAmount).toFixed(2)}</span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-3">
                      <div className={`h-3 rounded-full transition-all duration-300 ${isCompleted ? 'bg-green-500' : 'bg-gradient-to-r from-emerald-500 to-teal-500'}`} style={{ width: `${Math.min(100, progress)}%` }}></div>
                    </div>
                  </div>

                  <p className={`text-sm font-medium mb-4 ${isCompleted ? 'text-green-600 dark:text-green-400' : 'text-emerald-600 dark:text-emerald-400'}`}>
                    {remaining > 0 ? `$${remaining.toFixed(2)} remaining` : '🎉 Goal completed!'}
                  </p>

                  <div className="flex gap-2">
                    <button
                      onClick={() => openModal(g)}
                      className="flex-1 bg-blue-500 hover:bg-blue-600 text-white py-2 rounded flex items-center justify-center gap-1 transition text-sm font-medium"
                    >
                      <Edit size={16} /> Edit
                    </button>
                    <button
                      onClick={() => handleDelete(g._id)}
                      className="flex-1 bg-red-500 hover:bg-red-600 text-white py-2 rounded flex items-center justify-center gap-1 transition text-sm font-medium"
                    >
                      <Trash2 size={16} /> Delete
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>

      {/* Modal */}
      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Goal' : 'Add Savings Goal'}>
        <form onSubmit={(e) => { e.preventDefault(); handleSubmit() }} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Goal Name *</label>
            <input
              type="text"
              placeholder="e.g., Vacation Fund, Emergency Fund"
              value={form.goalName}
              onChange={e => setForm({...form, goalName: e.target.value})}
              className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white focus:border-green-500 focus:ring-2 focus:ring-green-200 dark:focus:ring-green-900"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Target Amount *</label>
              <input
                type="number"
                placeholder="0.00"
                step="0.01"
                value={form.targetAmount}
                onChange={e => setForm({...form, targetAmount: e.target.value})}
                className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white focus:border-green-500 focus:ring-2 focus:ring-green-200 dark:focus:ring-green-900"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Current Amount *</label>
              <input
                type="number"
                placeholder="0.00"
                step="0.01"
                value={form.currentAmount}
                onChange={e => setForm({...form, currentAmount: e.target.value})}
                className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white focus:border-green-500 focus:ring-2 focus:ring-green-200 dark:focus:ring-green-900"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Deadline</label>
            <input
              type="date"
              value={form.deadline?.slice(0, 10) || ''}
              onChange={e => setForm({...form, deadline: e.target.value})}
              className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white focus:border-green-500 focus:ring-2 focus:ring-green-200 dark:focus:ring-green-900"
            />
          </div>

          <div className="flex gap-3 pt-4 border-t dark:border-gray-600">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="flex-1 bg-gray-300 dark:bg-gray-600 text-gray-900 dark:text-white py-3 rounded-lg font-medium hover:bg-gray-400 dark:hover:bg-gray-500 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white py-3 rounded-lg font-medium transition"
            >
              {editing ? 'Update Goal' : 'Create Goal'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  )
}