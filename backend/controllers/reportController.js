import Income from '../models/Income.js';
import Expense from '../models/Expense.js';
import Budget from '../models/Budget.js';

export const getSummary = async (req, res) => {
  const userId = req.user.id;
  const now = new Date();
  const currentMonth = now.getMonth() + 1;
  const currentYear = now.getFullYear();

  const totalIncomeAgg = await Income.aggregate([{ $match: { userId } }, { $group: { _id: null, total: { $sum: '$amount' } } }]);
  const totalExpenseAgg = await Expense.aggregate([{ $match: { userId } }, { $group: { _id: null, total: { $sum: '$amount' } } }]);
  const totalIncome = totalIncomeAgg[0]?.total || 0;
  const totalExpense = totalExpenseAgg[0]?.total || 0;
  const balance = totalIncome - totalExpense;

  const expenseCategories = await Expense.aggregate([
    { $match: { userId } },
    { $group: { _id: '$category', value: { $sum: '$amount' } } },
    { $project: { name: '$_id', value: 1, _id: 0 } }
  ]);

  const monthlyIncome = await Income.aggregate([
    { $match: { userId } },
    { $group: { _id: { month: { $month: '$date' }, year: { $year: '$date' } }, income: { $sum: '$amount' } } },
    { $sort: { '_id.year': 1, '_id.month': 1 } }
  ]);
  const monthlyExpense = await Expense.aggregate([
    { $match: { userId } },
    { $group: { _id: { month: { $month: '$date' }, year: { $year: '$date' } }, expense: { $sum: '$amount' } } }
  ]);
  const monthlyData = monthlyIncome.map(m => ({
    month: `${m._id.month}/${m._id.year}`,
    income: m.income,
    expense: monthlyExpense.find(e => e._id.month === m._id.month && e._id.year === m._id.year)?.expense || 0
  }));

  const budgetStatus = await Budget.find({ userId, month: currentMonth, year: currentYear });
  res.json({ totalIncome, totalExpense, balance, expenseCategories, monthlyData, budgetStatus });
};