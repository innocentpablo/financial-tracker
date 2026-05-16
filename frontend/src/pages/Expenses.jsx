
import { useState, useEffect } from 'react'
import { getExpenses, addExpense, updateExpense, deleteExpense } from '../api/expense'
import { Plus, Edit, Trash2, Receipt, Calendar } from 'lucide-react'
import Modal from '../components/Modal'
import toast from 'react-hot-toast'
import Loader from '../components/Loader'

export default function Expenses() {
  const [expenses, setExpenses] = useState([])
  const [loading, setLoading] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState({
    amount: '', category: '', paymentMethod: '', date: '', note: '', receiptUrl: '',
    isRecurring: false, frequency: ''
  })

  useEffect(() => { loadExpenses() }, [])
  const loadExpenses = async () => {
    const { data } = await getExpenses()
    setExpenses(data)
    setLoading(false)
  }
  const handleSubmit = async () => {
    if (editing) await updateExpense(editing._id, form)
    else await addExpense(form)
    toast.success(editing ? 'Updated' : 'Added')
    setModalOpen(false)
    setForm({ amount: '', category: '', paymentMethod: '', date: '', note: '', receiptUrl: '', isRecurring: false, frequency: '' })
    loadExpenses()
  }
  const handleDelete = async (id) => {
    if (confirm('Delete?')) {
      await deleteExpense(id)
      loadExpenses()
      toast.success('Deleted')
    }
  }
  
  const totalExpense = expenses.reduce((sum, exp) => sum + parseFloat(exp.amount || 0), 0)

  if (loading) return <Loader />
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white">Expenses</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">Track and manage your spending</p>
        </div>
        <button onClick={() => { setEditing(null); setForm({ amount: '', category: '', paymentMethod: '', date: '', note: '', receiptUrl: '', isRecurring: false, frequency: '' }); setModalOpen(true) }} className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white px-6 py-3 rounded-lg flex gap-2 items-center font-medium transition shadow-lg"><Plus size={20}/> Add Expense</button>
      </div>

      {/* Stats */}
      <div className="bg-gradient-to-br from-orange-50 to-red-50 dark:from-orange-900/20 dark:to-red-900/20 p-6 rounded-lg border border-orange-200 dark:border-orange-800">
        <p className="text-sm text-orange-700 dark:text-orange-300">Total Expenses</p>
        <p className="text-4xl font-bold text-orange-600 dark:text-orange-400 mt-2">${totalExpense.toFixed(2)}</p>
      </div>

      {/* Expenses Grid */}
      {expenses.length === 0 ? (
        <div className="bg-white dark:bg-gray-800 p-12 rounded-lg shadow text-center">
          <Receipt size={48} className="mx-auto text-gray-400 mb-4" />
          <p className="text-gray-600 dark:text-gray-400">No expenses yet. Start tracking your spending!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {expenses.map(exp => (
            <div key={exp._id} className="bg-white dark:bg-gray-800 rounded-lg shadow hover:shadow-lg transition p-5 border-l-4 border-orange-500">
              <div className="flex justify-between items-start mb-3">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white capitalize">{exp.category}</h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{exp.paymentMethod}</p>
                </div>
                <span className="text-2xl font-bold text-orange-600 dark:text-orange-400">${parseFloat(exp.amount).toFixed(2)}</span>
              </div>

              {exp.note && (
                <p className="text-sm text-gray-600 dark:text-gray-300 mb-3 bg-gray-50 dark:bg-gray-700/50 p-2 rounded">{exp.note}</p>
              )}

              <div className="flex items-center text-xs text-gray-500 dark:text-gray-400 mb-4">
                <Calendar size={14} className="mr-1" />
                {new Date(exp.date).toLocaleDateString()}
              </div>

              {exp.isRecurring && (
                <p className="text-xs font-medium text-orange-600 dark:text-orange-400 mb-3 bg-orange-50 dark:bg-orange-900/20 px-2 py-1 rounded inline-block">Recurring: {exp.frequency}</p>
              )}

              <div className="flex gap-2 pt-3 border-t dark:border-gray-700">
                <button onClick={() => { setEditing(exp); setForm(exp); setModalOpen(true) }} className="flex-1 bg-blue-500 hover:bg-blue-600 text-white py-2 rounded flex items-center justify-center gap-1 transition text-sm"><Edit size={16}/> Edit</button>
                <button onClick={() => handleDelete(exp._id)} className="flex-1 bg-red-500 hover:bg-red-600 text-white py-2 rounded flex items-center justify-center gap-1 transition text-sm"><Trash2 size={16}/> Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Expense' : 'Add Expense'}>
        <form onSubmit={(e) => { e.preventDefault(); handleSubmit() }} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Amount *</label>
            <input type="number" placeholder="0.00" step="0.01" value={form.amount} onChange={e => setForm({...form, amount: e.target.value})} className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white focus:border-orange-500 focus:ring-2 focus:ring-orange-200 dark:focus:ring-orange-900" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Category</label>
            <input placeholder="e.g., Groceries, Dining, Transport" value={form.category} onChange={e => setForm({...form, category: e.target.value})} className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white focus:border-orange-500 focus:ring-2 focus:ring-orange-200 dark:focus:ring-orange-900" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Payment Method</label>
            <input placeholder="e.g., Credit Card, Cash, Debit" value={form.paymentMethod} onChange={e => setForm({...form, paymentMethod: e.target.value})} className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white focus:border-orange-500 focus:ring-2 focus:ring-orange-200 dark:focus:ring-orange-900" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Date *</label>
            <input type="date" value={form.date?.slice(0,10)} onChange={e => setForm({...form, date: e.target.value})} className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white focus:border-orange-500 focus:ring-2 focus:ring-orange-200 dark:focus:ring-orange-900" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Note</label>
            <textarea placeholder="Add notes..." value={form.note} onChange={e => setForm({...form, note: e.target.value})} className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white focus:border-orange-500 focus:ring-2 focus:ring-orange-200 dark:focus:ring-orange-900 resize-none" rows="3" />
          </div>
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={form.isRecurring} onChange={e => setForm({...form, isRecurring: e.target.checked})} className="w-4 h-4 text-orange-600 rounded" />
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Mark as Recurring</span>
          </label>
          {form.isRecurring && (
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Frequency</label>
              <select value={form.frequency} onChange={e => setForm({...form, frequency: e.target.value})} className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white focus:border-orange-500 focus:ring-2 focus:ring-orange-200 dark:focus:ring-orange-900">
                <option value="">Select frequency</option><option value="daily">Daily</option><option value="weekly">Weekly</option><option value="monthly">Monthly</option>
              </select>
            </div>
          )}
          <div className="flex gap-3 pt-4 border-t dark:border-gray-600">
            <button type="button" onClick={() => setModalOpen(false)} className="flex-1 bg-gray-300 dark:bg-gray-600 text-gray-900 dark:text-white py-3 rounded-lg font-medium hover:bg-gray-400 dark:hover:bg-gray-500 transition">Cancel</button>
            <button type="submit" className="flex-1 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white py-3 rounded-lg font-medium transition">Save</button>
          </div>
        </form>
      </Modal>
    </div>
  )
}