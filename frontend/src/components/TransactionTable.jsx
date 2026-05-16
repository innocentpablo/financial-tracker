import { format } from 'date-fns'
import { ArrowUpRight, ArrowDownRight } from 'lucide-react'

export default function TransactionTable({ transactions }) {
  if (!transactions?.length) {
    return (
      <div className="text-center py-8 text-gray-500 dark:text-gray-400">
        No transactions found.
      </div>
    )
  }

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full">
        <thead className="bg-gray-50 dark:bg-gray-700/50">
          <tr>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Date</th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Description</th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Category</th>
            <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Amount</th>
            <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Type</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
          {transactions.map((tx) => (
            <tr key={tx._id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition">
              <td className="px-4 py-3 text-sm text-gray-900 dark:text-gray-300">
                {format(new Date(tx.date), 'dd/MM/yyyy')}
              </td>
              <td className="px-4 py-3 text-sm text-gray-900 dark:text-gray-300">{tx.description}</td>
              <td className="px-4 py-3 text-sm text-gray-600 dark:text-gray-400">{tx.category}</td>
              <td className={`px-4 py-3 text-sm text-right font-semibold ${tx.type === 'income' ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                ${tx.amount.toLocaleString()}
              </td>
              <td className="px-4 py-3 text-center">
                {tx.type === 'income' ? (
                  <ArrowUpRight size={16} className="text-green-600 dark:text-green-400 inline" />
                ) : (
                  <ArrowDownRight size={16} className="text-red-600 dark:text-red-400 inline" />
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}