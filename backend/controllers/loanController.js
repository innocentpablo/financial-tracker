import Loan from '../models/Loan.js';
import { getAll, createOne, updateOne, deleteOne } from './baseController.js';
export const getLoans = getAll(Loan);
export const addLoan = createOne(Loan);
export const updateLoan = updateOne(Loan);
export const deleteLoan = deleteOne(Loan);