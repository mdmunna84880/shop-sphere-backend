import { Request, Response } from 'express';
import { Wishlist } from '@/models/Wishlist';

/**
 * =====================================================================
 * WISHLIST CONTROLLER
 * Handles adding/removing items from the user's favorites list.
 * =====================================================================
 */

/**
 * @desc    Toggle Wishlist Item (Add if new, Remove if exists)
 * @route   POST /wishlist
 * @access  Public
 * @details This is the "Smart" logic. If a user clicks the Heart icon:
 * - If it's already red (in DB), we remove it.
 * - If it's grey (not in DB), we add it.
 */
export const toggleWishlist = async (req: Request, res: Response): Promise<void> => {
  try {
    const { productId } = req.body;

    // 1. Check if the product exists in the wishlist
    const existing = await Wishlist.findOne({ productId });

    if (existing) {
      // Scenario: It exists, so we REMOVE it (Toggle Off)
      await Wishlist.findByIdAndDelete(existing._id);
      
      res.status(200).json({ 
        message: 'Product removed from wishlist', 
        added: false // Flag for frontend to turn heart grey
      });
    } else {
      // Scenario: It doesn't exist, so we ADD it (Toggle On)
      const newItem = await Wishlist.create({ productId });
      
      // Populate details so frontend can show a "Added iPhone to wishlist" toast
      await newItem.populate('productId');
      
      res.status(201).json({ 
        message: 'Product added to wishlist', 
        added: true, // Flag for frontend to turn heart red
        item: newItem 
      });
    }
  } catch (error) {
    console.error('Error in toggleWishlist:', error);
    res.status(500).json({ message: 'Server Error: Could not toggle wishlist', error });
  }
};

/**
 * @desc    Get All Wishlist Items
 * @route   GET /wishlist
 * @access  Public
 */
export const getWishlist = async (req: Request, res: Response): Promise<void> => {
  try {
    // Populate is essential to show the image and title in the Wishlist Page
    const wishlistItems = await Wishlist.find().populate('productId');
    
    res.status(200).json(wishlistItems);
  } catch (error) {
    console.error('Error in getWishlist:', error);
    res.status(500).json({ message: 'Server Error: Could not fetch wishlist', error });
  }
};

/**
 * @desc    Remove Single Item from Wishlist (Explicitly)
 * @route   DELETE /wishlist/:productId
 * @access  Public
 * @details Useful for the "X" button on the Wishlist page.
 */
export const removeFromWishlist = async (req: Request, res: Response): Promise<void> => {
  try {
    const { productId } = req.params;

    const deleted = await Wishlist.findOneAndDelete({ productId });

    if (!deleted) {
      res.status(404).json({ message: 'Item not found in wishlist' });
      return;
    }

    res.status(200).json({ message: 'Item removed from wishlist' });
  } catch (error) {
    console.error('Error in removeFromWishlist:', error);
    res.status(500).json({ message: 'Server Error: Could not remove item', error });
  }
};

/**
 * @desc    Clear Entire Wishlist
 * @route   DELETE /wishlist
 * @access  Public
 */
export const clearWishlist = async (req: Request, res: Response): Promise<void> => {
  try {
    await Wishlist.deleteMany({});
    res.status(200).json({ message: 'Wishlist cleared successfully' });
  } catch (error) {
    console.error('Error in clearWishlist:', error);
    res.status(500).json({ message: 'Server Error: Could not clear wishlist', error });
  }
};