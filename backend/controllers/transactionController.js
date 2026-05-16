import Transaction from '../models/Transaction.js';
import { getAll, createOne, updateOne, deleteOne } from './baseController.js';
export const getTransactions = getAll(Transaction);
export const addTransaction = createOne(Transaction);
export const updateTransaction = updateOne(Transaction);
export const deleteTransaction = deleteOne(Transaction);