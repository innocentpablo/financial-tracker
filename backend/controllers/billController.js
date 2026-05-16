import Bill from '../models/Bill.js';
import { getAll, createOne, updateOne, deleteOne } from './baseController.js';
export const getBills = getAll(Bill);
export const addBill = createOne(Bill);
export const updateBill = updateOne(Bill);
export const deleteBill = deleteOne(Bill);