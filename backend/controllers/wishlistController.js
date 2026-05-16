import Wishlist from '../models/Wishlist.js';
import { getAll, createOne, updateOne, deleteOne } from './baseController.js';
export const getWishlist = getAll(Wishlist);
export const addWishlistItem = createOne(Wishlist);
export const updateWishlistItem = updateOne(Wishlist);
export const deleteWishlistItem = deleteOne(Wishlist);