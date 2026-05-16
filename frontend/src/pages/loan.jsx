import { useState, useEffect } from 'react'
import { getLoans, addLoan, updateLoan, deleteLoan } from '../api/loan'
import { 
  Plus, Edit, Trash2, Search, HandCoins, 
  Calendar, DollarSign, User, X, TrendingUp, CheckCircle, Clock 
} from 'lucide-react'
import Modal from '../components/Modal'
import toast from 'react-hot-toast'
import Loader from '../components/Loader'

// Gradient stat card (same style as Dashboard)
const StatCard = ({ icon: Icon, title, value, color, iconBg }) => (
  <div className={`bg-gradient-to-br ${color} rounded-xl p-5 text-white shadow-lg hover:shadow-xl transition`}>
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm font-medium opacity-90">{title}</p>
        <p className="text-2xl font-bold mt-2">${typeof value === 'number' ? value.toLocaleString() : 0}</p>
      </div>
      <div className={`p-2 rounded-lg ${iconBg} bg-opacity-30`}>
        <Icon size={28} className="opacity-90" />
      </div>
    </div>
  </div>
)

export default function Loans() {
  const [loans, setLoans] = useState([])
  const [filteredLoans, setFilteredLoans] = useState([])
  const [loading, setLoading] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [form, setForm] = useState({ 
    personName: '', type: 'borrowed', amount: '', dueDate: '', 
    status: 'unpaid', note: '' 
  })

  useEffect(() => { loadLoans() }, [])

  const loadLoans = async () => {
    try {
      const { data } = await getLoans()
      setLoans(data)
      setFilteredLoans(data)
      setLoading(false)
    } catch (err) {
      toast.error('Failed to load loans')
      setLoading(false)
    }
  }

  // Filter loans
  useEffect(() => {
    if (!searchTerm.trim()) {
      setFilteredLoans(loans)
    } else {
      const term = searchTerm.toLowerCase()
      const filtered = loans.filter(loan => 
        loan.personName?.toLowerCase().includes(term) ||
        loan.note?.toLowerCase().includes(term) ||
        loan.type?.toLowerCase().includes(term)
      )
      setFilteredLoans(filtered)
    }
  }, [searchTerm, loans])

  const handleSubmit = async () => {
    if (!form.personName || !form.amount || !form.dueDate) {
      toast.error('Please fill all required fields')
      return
    }
    try {
      if (editing) await updateLoan(editing._id, form)
      else await addLoan(form)
      toast.success(editing ? 'Loan updated' : 'Loan added')
      setModalOpen(false)
      setForm({ personName: '', type: 'borrowed', amount: '', dueDate: '', status: 'unpaid', note: '' })
      loadLoans()
    } catch (err) {
      toast.error('Failed to save loan')
    }
  }

  const handleDelete = async (id) => {
    if (confirm('Are you sure you want to delete this loan?')) {
      try {
        await deleteLoan(id)
        loadLoans()
        toast.success('Loan deleted')
      } catch (err) {
        toast.error('Failed to delete loan')
      }
    }
  }

  // Statistics
  const totalBorrowed = loans
    .filter(l => l.type === 'borrowed')
    .reduce((sum, l) => sum + parseFloat(l.amount || 0), 0)
  
  const totalLent = loans
    .filter(l => l.type === 'lent')
    .reduce((sum, l) => sum + parseFloat(l.amount || 0), 0)

  const activeLoans = loans.filter(l => l.status !== 'paid').length
  const repaidLoans = loans.filter(l => l.status === 'paid').length

  if (loading) return <Loader />

  return (
    <div className="space-y-6 p-4 md:p-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Loans & Debt</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">Track money you owe and money owed to you</p>
      </div>

      {/* Gradient Stat Cards (same style as Dashboard) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <StatCard 
          icon={HandCoins} 
          title="Total Borrowed" 
          value={totalBorrowed} 
          color="from-amber-500 to-orange-600"
          iconBg="bg-amber-800"
        />
        <StatCard 
          icon={TrendingUp} 
          title="Total Lent" 
          value={totalLent} 
          color="from-orange-500 to-red-600"
          iconBg="bg-orange-800"
        />
        <StatCard 
          icon={Clock} 
          title="Active Loans" 
          value={activeLoans} 
          color="from-yellow-500 to-amber-600"
          iconBg="bg-yellow-800"
        />
        <StatCard 
          icon={CheckCircle} 
          title="Repaid Loans" 
          value={repaidLoans} 
          color="from-emerald-500 to-green-600"
          iconBg="bg-emerald-800"
        />
      </div>

      {/* Search + Add Button */}
      <div className="flex flex-col sm:flex-row justify-between gap-4">
        <div className="relative max-w-md w-full">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
          <input
            type="text"
            placeholder="Search by person, type or note..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-amber-500"
          />
          {searchTerm && (
            <button onClick={() => setSearchTerm('')} className="absolute right-3 top-1/2 transform -translate-y-1/2">
              <X size={16} className="text-gray-400 hover:text-gray-600" />
            </button>
          )}
        </div>
        <button
          onClick={() => { setEditing(null); setForm({ personName: '', type: 'borrowed', amount: '', dueDate: '', status: 'unpaid', note: '' }); setModalOpen(true) }}
          className="bg-gradient-to-r from-amber-500 to-orange-500 text-white px-5 py-2 rounded-xl flex items-center gap-2 shadow-md hover:shadow-lg transition-all"
        >
          <Plus size={18} /> Add Loan
        </button>
      </div>

      {/* Loans Grid */}
      {filteredLoans.length === 0 ? (
        <div className="text-center py-16 bg-white dark:bg-gray-800 rounded-xl shadow">
          <HandCoins size={48} className="mx-auto text-gray-400 mb-3" />
          <p className="text-gray-500 dark:text-gray-400">No loans found. Add your first loan to track.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredLoans.map(loan => {
            const isBorrowed = loan.type === 'borrowed'
            return (
              <div key={loan._id} className="bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-lg transition-all border border-gray-100 dark:border-gray-700 overflow-hidden">
                {/* Card header with person and type */}
                <div className="p-5 pb-3 border-b border-gray-100 dark:border-gray-700">
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="flex items-center gap-2">
                        <User size={16} className={isBorrowed ? 'text-amber-500' : 'text-emerald-500'} />
                        <h3 className="text-lg font-semibold text-gray-800 dark:text-white">{loan.personName}</h3>
                      </div>
                      <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                        {isBorrowed ? '💰 I owe' : '🤝 Owed to me'}
                      </p>
                    </div>
                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                      loan.status === 'paid' 
                        ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300'
                        : 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300'
                    }`}>
                      {loan.status === 'paid' ? 'Paid' : 'Unpaid'}
                    </span>
                  </div>
                </div>

                {/* Amount highlight */}
                <div className={`m-4 p-3 rounded-lg ${isBorrowed ? 'bg-amber-50 dark:bg-amber-900/20' : 'bg-emerald-50 dark:bg-emerald-900/20'}`}>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600 dark:text-gray-400 text-sm">Amount</span>
                    <div className="flex items-center gap-1">
                      <DollarSign size={16} className={isBorrowed ? 'text-amber-600' : 'text-emerald-600'} />
                      <span className={`text-xl font-bold ${isBorrowed ? 'text-amber-700 dark:text-amber-400' : 'text-emerald-700 dark:text-emerald-400'}`}>
                        {parseFloat(loan.amount).toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Due date and note */}
                <div className="px-5 pb-3 space-y-2 text-sm">
                  <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
                    <Calendar size={14} />
                    <span>Due: <span className="font-medium">{new Date(loan.dueDate).toLocaleDateString()}</span></span>
                  </div>
                  {loan.note && (
                    <div className="text-gray-500 dark:text-gray-400 text-xs border-t pt-2 mt-2">
                      📝 {loan.note}
                    </div>
                  )}
                </div>

                {/* Action buttons */}
                <div className="flex gap-2 p-4 pt-0">
                  <button 
                    onClick={() => { setEditing(loan); setForm(loan); setModalOpen(true) }}
                    className="flex-1 bg-amber-500 hover:bg-amber-600 text-white py-2 rounded-lg flex items-center justify-center gap-1 transition text-sm"
                  >
                    <Edit size={16} /> Edit
                  </button>
                  <button 
                    onClick={() => handleDelete(loan._id)}
                    className="flex-1 bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg flex items-center justify-center gap-1 transition text-sm"
                  >
                    <Trash2 size={16} /> Delete
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      )}

      {/* Modal */}
      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Loan' : 'Add Loan'}>
        <form onSubmit={(e) => { e.preventDefault(); handleSubmit() }} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Person Name *</label>
            <input 
              type="text" 
              placeholder="e.g., John Doe" 
              value={form.personName} 
              onChange={e => setForm({...form, personName: e.target.value})}
              className="w-full p-2 border rounded-lg dark:bg-gray-700 focus:ring-2 focus:ring-amber-500" 
              required 
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium mb-1">Type</label>
              <select 
                value={form.type} 
                onChange={e => setForm({...form, type: e.target.value})}
                className="w-full p-2 border rounded-lg dark:bg-gray-700"
              >
                <option value="borrowed">Borrowed (I owe)</option>
                <option value="lent">Lent (Owed to me)</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Amount *</label>
              <input 
                type="number" 
                placeholder="0.00" 
                step="0.01"
                value={form.amount} 
                onChange={e => setForm({...form, amount: e.target.value})}
                className="w-full p-2 border rounded-lg dark:bg-gray-700" 
                required 
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium mb-1">Due Date</label>
              <input 
                type="date" 
                value={form.dueDate?.slice(0,10)} 
                onChange={e => setForm({...form, dueDate: e.target.value})}
                className="w-full p-2 border rounded-lg dark:bg-gray-700" 
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Status</label>
              <select 
                value={form.status} 
                onChange={e => setForm({...form, status: e.target.value})}
                className="w-full p-2 border rounded-lg dark:bg-gray-700"
              >
                <option value="unpaid">Unpaid</option>
                <option value="paid">Paid</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Note</label>
            <textarea 
              placeholder="Optional note" 
              value={form.note} 
              onChange={e => setForm({...form, note: e.target.value})}
              className="w-full p-2 border rounded-lg dark:bg-gray-700" 
              rows="2"
            />
          </div>
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="flex-1 bg-gray-300 dark:bg-gray-600 text-gray-800 dark:text-white py-2 rounded-lg hover:bg-gray-400 transition"
            >
              Cancel
            </button>
            <button type="submit" className="flex-1 bg-amber-500 hover:bg-amber-600 text-white py-2 rounded-lg transition">
              {editing ? 'Update Loan' : 'Add Loan'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  )
}