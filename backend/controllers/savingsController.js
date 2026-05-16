import SavingsGoal from '../models/SavingsGoal.js';
import { getAll, createOne, updateOne, deleteOne } from './baseController.js';
export const getSavingsGoals = getAll(SavingsGoal);
export const addSavingsGoal = createOne(SavingsGoal);
export const updateSavingsGoal = updateOne(SavingsGoal);
export const deleteSavingsGoal = deleteOne(SavingsGoal);