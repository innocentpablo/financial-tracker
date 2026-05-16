import Expense from '../models/Expense.js';
import { getAll, createOne, updateOne, deleteOne } from './baseController.js';
export const getExpenses = getAll(Expense);
export const addExpense = createOne(Expense);
export const updateExpense = updateOne(Expense);
export const deleteExpense = deleteOne(Expense);