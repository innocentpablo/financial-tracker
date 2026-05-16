import Income from '../models/Income.js';
import { getAll, createOne, updateOne, deleteOne } from './baseController.js';
export const getIncomes = getAll(Income);
export const addIncome = createOne(Income);
export const updateIncome = updateOne(Income);
export const deleteIncome = deleteOne(Income);