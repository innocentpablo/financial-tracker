import { useState, useEffect } from 'react'
import { getBills, addBill, updateBill, deleteBill } from '../api/bill'
import { Plus, Edit, Trash2, FileText, Calendar, DollarSign } from 'lucide-react'
import Modal from '../components/Modal'
import toast from 'react-hot-toast'
import Loader from '../components/Loader'

const StatusBadge = ({ status }) => {
  const colors = {
    paid: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300',
    unpaid: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300',
    overdue: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300'
  }
  return (
    <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${colors[status] || colors.unpaid}`}>
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  )
}

export default function Bills() {
  const [bills, setBills] = useState([])
  const [loading, setLoading] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState({ billName: '', amount: '', dueDate: '', status: 'unpaid', isRecurring: false, frequency: '' })

  useEffect(() => { loadBills() }, [])
  
  const loadBills = async () => {
    try {
      const { data } = await getBills()
      setBills(data)
      setLoading(false)
    } catch (err) {
      toast.error('Failed to load bills')
      setLoading(false)
    }
  }
  
  const handleSubmit = async () => {
    if (!form.billName || !form.amount || !form.dueDate) {
      toast.error('Please fill all required fields')
      return
    }
    try {
      if (editing) await updateBill(editing._id, form)
      else await addBill(form)
      toast.success(editing ? 'Bill updated' : 'Bill added')
      setModalOpen(false)
      setForm({ billName: '', amount: '', dueDate: '', status: 'unpaid', isRecurring: false, frequency: '' })
      loadBills()
    } catch (err) {
      toast.error('Failed to save bill')
    }
  }
  
  const handleDelete = async (id) => {
    if (confirm('Are you sure you want to delete this bill?')) {
      try {
        await deleteBill(id)
        loadBills()
        toast.success('Bill deleted')
      } catch (err) {
        toast.error('Failed to delete bill')
      }
    }
  }

  const openModal = (bill = null) => {
    if (bill) {
      setEditing(bill)
      setForm(bill)
    } else {
      setEditing(null)
      setForm({ billName: '', amount: '', dueDate: '', status: 'unpaid', isRecurring: false, frequency: '' })
    }
    setModalOpen(true)
  }

  if (loading) return <Loader />

  const totalBills = bills.reduce((sum, b) => sum + parseFloat(b.amount || 0), 0)
  const paidBills = bills.filter(b => b.status === 'paid').length
  const overdueBills = bills.filter(b => b.status === 'overdue').length

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white">Bills & Payments</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">Track and manage your upcoming bills</p>
        </div>
        <button
          onClick={() => openModal()}
          className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg flex gap-2 items-center font-medium transition"
        >
          <Plus size={20} /> Add Bill
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow">
          <p className="text-sm text-gray-600 dark:text-gray-400">Total Bills</p>
          <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">${totalBills.toFixed(2)}</p>
          <p className="text-xs text-gray-500 dark:text-gray-500 mt-2">{bills.length} bills</p>
        </div>
        <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow">
          <p className="text-sm text-gray-600 dark:text-gray-400">Paid</p>
          <p className="text-3xl font-bold text-green-600 mt-2">{paidBills}</p>
          <p className="text-xs text-gray-500 dark:text-gray-500 mt-2">Completed</p>
        </div>
        <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow">
          <p className="text-sm text-gray-600 dark:text-gray-400">Overdue</p>
          <p className="text-3xl font-bold text-red-600 mt-2">{overdueBills}</p>
          <p className="text-xs text-gray-500 dark:text-gray-500 mt-2">Need attention</p>
        </div>
      </div>

      {/* Bills List */}
      <div>
        {bills.length === 0 ? (
          <div className="bg-white dark:bg-gray-800 p-12 rounded-lg shadow text-center">
            <FileText size={48} className="mx-auto text-gray-400 mb-4" />
            <p className="text-gray-600 dark:text-gray-400">No bills yet. Add your first bill to get started.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {bills.map(bill => (
              <div key={bill._id} className="bg-white dark:bg-gray-800 rounded-lg shadow hover:shadow-lg transition p-5">
                <div className="flex justify-between items-start mb-3">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{bill.billName}</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Due {new Date(bill.dueDate).toLocaleDateString()}</p>
                  </div>
                  <StatusBadge status={bill.status} />
                </div>

                <div className="bg-gray-50 dark:bg-gray-700/50 rounded p-3 mb-4">
                  <div className="flex items-center gap-2 text-2xl font-bold text-orange-600 dark:text-orange-400">
                    <DollarSign size={24} />
                    {bill.amount}
                  </div>
                </div>

                {bill.isRecurring && (
                  <div className="bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 text-xs px-3 py-2 rounded mb-4">
                    📅 Recurring {bill.frequency}
                  </div>
                )}

                <div className="flex gap-2">
                  <button
                    onClick={() => openModal(bill)}
                    className="flex-1 bg-blue-500 hover:bg-blue-600 text-white py-2 rounded flex items-center justify-center gap-1 transition text-sm"
                  >
                    <Edit size={16} /> Edit
                  </button>
                  <button
                    onClick={() => handleDelete(bill._id)}
                    className="flex-1 bg-red-500 hover:bg-red-600 text-white py-2 rounded flex items-center justify-center gap-1 transition text-sm"
                  >
                    <Trash2 size={16} /> Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Modal */}
      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Bill' : 'Add Bill'}>
        <form onSubmit={(e) => { e.preventDefault(); handleSubmit() }} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Bill Name *</label>
            <input
              type="text"
              placeholder="e.g., Electricity Bill"
              value={form.billName}
              onChange={e => setForm({...form, billName: e.target.value})}
              className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Amount *</label>
              <input
                type="number"
                placeholder="0.00"
                step="0.01"
                value={form.amount}
                onChange={e => setForm({...form, amount: e.target.value})}
                className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Due Date *</label>
              <input
                type="date"
                value={form.dueDate?.slice(0, 10) || ''}
                onChange={e => setForm({...form, dueDate: e.target.value})}
                className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Status</label>
            <select
              value={form.status}
              onChange={e => setForm({...form, status: e.target.value})}
              className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white"
            >
              <option value="unpaid">Unpaid</option>
              <option value="paid">Paid</option>
              <option value="overdue">Overdue</option>
            </select>
          </div>

          <div className="border-t dark:border-gray-600 pt-4">
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={form.isRecurring}
                onChange={e => setForm({...form, isRecurring: e.target.checked, frequency: e.target.checked ? 'monthly' : ''})}
                className="w-4 h-4 rounded"
              />
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">This is a recurring bill</span>
            </label>
          </div>

          {form.isRecurring && (
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Frequency</label>
              <select
                value={form.frequency}
                onChange={e => setForm({...form, frequency: e.target.value})}
                className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white"
              >
                <option value="">Select frequency</option>
                <option value="daily">Daily</option>
                <option value="weekly">Weekly</option>
                <option value="monthly">Monthly</option>
                <option value="yearly">Yearly</option>
              </select>
            </div>
          )}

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
              className="flex-1 bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-lg font-medium transition"
            >
              {editing ? 'Update Bill' : 'Add Bill'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  )
}