import { useState, useEffect } from 'react'
import { getWishlist, addWishlistItem, updateWishlistItem, deleteWishlistItem } from '../api/wishlist'
import { Plus, Edit, Trash2, Star, Heart } from 'lucide-react'
import Modal from '../components/Modal'
import toast from 'react-hot-toast'
import Loader from '../components/Loader'

export default function Wishlist() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState({ itemName: '', price: '', priority: 3, savedAmount: 0 })

  useEffect(() => { loadWishlist() }, [])
  const loadWishlist = async () => { const { data } = await getWishlist(); setItems(data); setLoading(false) }
  const handleSubmit = async () => {
    if (!form.itemName || !form.price) {
      toast.error('Please fill required fields')
      return
    }
    if (editing) await updateWishlistItem(editing._id, form)
    else await addWishlistItem(form)
    toast.success(editing ? 'Updated' : 'Added')
    setModalOpen(false)
    setForm({ itemName: '', price: '', priority: 3, savedAmount: 0 })
    loadWishlist()
  }
  const handleDelete = async (id) => { if (confirm('Delete?')) { await deleteWishlistItem(id); loadWishlist(); toast.success('Deleted') } }

  const totalWishValue = items.reduce((sum, i) => sum + parseFloat(i.price || 0), 0)
  const totalSaved = items.reduce((sum, i) => sum + parseFloat(i.savedAmount || 0), 0)
  const completedItems = items.filter(i => parseFloat(i.savedAmount) >= parseFloat(i.price)).length

  if (loading) return <Loader />
  
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white">Wishlist</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">Track your dream purchases</p>
        </div>
        <button onClick={() => { setEditing(null); setForm({ itemName: '', price: '', priority: 3, savedAmount: 0 }); setModalOpen(true) }} className="bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white px-6 py-3 rounded-lg flex gap-2 items-center font-medium transition shadow-lg"><Plus size={20}/> Add Item</button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-gradient-to-br from-pink-50 to-rose-50 dark:from-pink-900/20 dark:to-rose-900/20 p-6 rounded-lg border border-pink-200 dark:border-pink-800">
          <p className="text-sm text-pink-700 dark:text-pink-300">Total Items</p>
          <p className="text-4xl font-bold text-pink-600 dark:text-pink-400 mt-2">{items.length}</p>
        </div>
        <div className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 p-6 rounded-lg border border-purple-200 dark:border-purple-800">
          <p className="text-sm text-purple-700 dark:text-purple-300">Total Value</p>
          <p className="text-4xl font-bold text-purple-600 dark:text-purple-400 mt-2">${totalWishValue.toFixed(2)}</p>
        </div>
        <div className="bg-gradient-to-br from-rose-50 to-orange-50 dark:from-rose-900/20 dark:to-orange-900/20 p-6 rounded-lg border border-rose-200 dark:border-rose-800">
          <p className="text-sm text-rose-700 dark:text-rose-300">Completed</p>
          <p className="text-4xl font-bold text-rose-600 dark:text-rose-400 mt-2">{completedItems}/{items.length}</p>
        </div>
      </div>

      {/* Items Grid */}
      {items.length === 0 ? (
        <div className="bg-white dark:bg-gray-800 p-12 rounded-lg shadow text-center">
          <Heart size={48} className="mx-auto text-gray-400 mb-4" />
          <p className="text-gray-600 dark:text-gray-400">No wishlist items yet. Add your first item to start saving!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map(i => {
            const progress = (parseFloat(i.savedAmount || 0) / parseFloat(i.price)) * 100
            const isCompleted = parseFloat(i.savedAmount) >= parseFloat(i.price)
            const priorityColors = {
              1: 'bg-red-500', 2: 'bg-orange-500', 3: 'bg-yellow-500', 4: 'bg-blue-500', 5: 'bg-green-500'
            }
            
            return (
              <div key={i._id} className={`bg-white dark:bg-gray-800 rounded-lg shadow hover:shadow-lg transition p-5 border-l-4 ${isCompleted ? 'border-green-500' : 'border-pink-500'}`}>
                <div className="flex justify-between items-start mb-3">
                  <div className="flex-1">
                    <h3 className={`text-lg font-semibold ${isCompleted ? 'line-through text-gray-500' : 'text-gray-900 dark:text-white'}`}>{i.itemName}</h3>
                    <div className="flex gap-2 mt-2">
                      {isCompleted && <span className="text-xs font-bold text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/20 px-2 py-1 rounded">✓ Completed</span>}
                      <span className={`text-xs font-bold text-white px-2 py-1 rounded ${priorityColors[i.priority]}`}>Priority: {i.priority}</span>
                    </div>
                  </div>
                  <span className="text-2xl font-bold text-pink-600 dark:text-pink-400">${parseFloat(i.price).toFixed(2)}</span>
                </div>

                <div className="bg-gray-50 dark:bg-gray-700/50 rounded p-3 mb-4">
                  <div className="flex justify-between mb-2">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Saved</span>
                    <span className="font-semibold text-gray-900 dark:text-white">${parseFloat(i.savedAmount || 0).toFixed(2)}</span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2.5">
                    <div className={`h-2.5 rounded-full transition-all ${isCompleted ? 'bg-green-500' : 'bg-gradient-to-r from-pink-500 to-rose-500'}`} style={{ width: `${Math.min(100, progress)}%` }}></div>
                  </div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">{progress.toFixed(0)}% saved</p>
                </div>

                <div className="flex gap-2 pt-3 border-t dark:border-gray-700">
                  <button onClick={() => { setEditing(i); setForm(i); setModalOpen(true) }} className="flex-1 bg-blue-500 hover:bg-blue-600 text-white py-2 rounded flex items-center justify-center gap-1 transition text-sm"><Edit size={16}/> Edit</button>
                  <button onClick={() => handleDelete(i._id)} className="flex-1 bg-red-500 hover:bg-red-600 text-white py-2 rounded flex items-center justify-center gap-1 transition text-sm"><Trash2 size={16}/> Delete</button>
                </div>
              </div>
            )
          })}
        </div>
      )}

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Wishlist Item' : 'Add Wishlist Item'}>
        <form onSubmit={(e) => { e.preventDefault(); handleSubmit() }} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Item Name *</label>
            <input placeholder="e.g., AirPods Pro, Gaming Laptop" value={form.itemName} onChange={e => setForm({...form, itemName: e.target.value})} className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white focus:border-pink-500 focus:ring-2 focus:ring-pink-200 dark:focus:ring-pink-900" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Price *</label>
            <input type="number" placeholder="0.00" step="0.01" value={form.price} onChange={e => setForm({...form, price: e.target.value})} className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white focus:border-pink-500 focus:ring-2 focus:ring-pink-200 dark:focus:ring-pink-900" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Priority (1-5)</label>
            <select value={form.priority} onChange={e => setForm({...form, priority: parseInt(e.target.value)})} className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white focus:border-pink-500 focus:ring-2 focus:ring-pink-200 dark:focus:ring-pink-900">
              <option value="1">1 - Low Priority</option>
              <option value="2">2 - Medium-Low</option>
              <option value="3">3 - Medium</option>
              <option value="4">4 - High</option>
              <option value="5">5 - Must Have</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Saved Amount</label>
            <input type="number" placeholder="0.00" step="0.01" value={form.savedAmount} onChange={e => setForm({...form, savedAmount: e.target.value})} className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white focus:border-pink-500 focus:ring-2 focus:ring-pink-200 dark:focus:ring-pink-900" />
          </div>
          <div className="flex gap-3 pt-4 border-t dark:border-gray-600">
            <button type="button" onClick={() => setModalOpen(false)} className="flex-1 bg-gray-300 dark:bg-gray-600 text-gray-900 dark:text-white py-3 rounded-lg font-medium hover:bg-gray-400 dark:hover:bg-gray-500 transition">Cancel</button>
            <button type="submit" className="flex-1 bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white py-3 rounded-lg font-medium transition">Save</button>
          </div>
        </form>
      </Modal>
    </div>
  )
}