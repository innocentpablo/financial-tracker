import Investment from '../models/Investment.js';
import { getAll, createOne, updateOne, deleteOne } from './baseController.js';
export const getInvestments = getAll(Investment);
export const addInvestment = createOne(Investment);
export const updateInvestment = updateOne(Investment);
export const deleteInvestment = deleteOne(Investment);