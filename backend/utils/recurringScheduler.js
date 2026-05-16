import cron from 'node-cron';
import Income from '../models/Income.js';
import Expense from '../models/Expense.js';
import { addIncome } from '../controllers/incomeController.js';
import { addExpense } from '../controllers/expenseController.js';

// Run daily at midnight
cron.schedule('0 0 * * *', async () => {
  console.log('Running recurring scheduler...');
  const today = new Date();
  
  // Handle recurring incomes
  const recurringIncomes = await Income.find({ isRecurring: true });
  for (const inc of recurringIncomes) {
    // Logic: if last created date matches frequency, create new one
    // For simplicity, you can check `inc.createdAt` and `inc.frequency`
    // This is a placeholder – implement according to your needs
  }
  
  // Handle recurring expenses similarly
  const recurringExpenses = await Expense.find({ isRecurring: true });
  for (const exp of recurringExpenses) {
    // same logic
  }
});