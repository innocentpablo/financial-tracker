import Budget from '../models/Budget.js';
import { getAll, createOne, updateOne, deleteOne } from './baseController.js';
export const getBudgets = getAll(Budget);
export const addBudget = createOne(Budget);
export const updateBudget = updateOne(Budget);
export const deleteBudget = deleteOne(Budget);