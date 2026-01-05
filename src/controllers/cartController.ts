import { Request, Response } from 'express';
import { Cart } from '@/models/Cart'; // Using our clean alias

/**
 * =====================================================================
 * CART CONTROLLER
 * Responsible for managing the shopping cart state in the database.
 * Supports: Adding, Decreasing, Manual Updates, Removal, and Clearing.
 * =====================================================================
 */

/**
 * @desc    Add item to Cart (or Increment quantity if exists)
 * @route   POST /cart
 * @access  Public
 * @details Checks if item exists. If yes, adds +1. If no, creates new entry with quantity 1.
 */
export const addToCart = async (req: Request, res: Response): Promise<void> => {
  try {
    const { productId } = req.body;

    // 1. Search for existing item in the cart
    let cartItem = await Cart.findOne({ productId });

    if (cartItem) {
      // Scenario: Item exists
      // Logic: Just increase the number by 1
      cartItem.quantity += 1;
      await cartItem.save();
    } else {
      // Scenario: New Item
      // Logic: Create a new document in MongoDB
      cartItem = await Cart.create({ productId, quantity: 1 });
    }

    // POPULATE: Swaps the 'productId' string for the actual Product object.
    // This allows the frontend to immediately show the image/price of the added item.
    await cartItem.populate('productId');

    res.status(201).json({ message: 'Item quantity increased', cartItem });
  } catch (error) {
    console.error('Error in addToCart:', error);
    res.status(500).json({ message: 'Server Error: Could not add to cart', error });
  }
};

/**
 * @desc    Decrease item quantity (Decrement -1)
 * @route   POST /cart/decrease
 * @access  Public
 * @details If quantity > 1, it subtracts 1. If quantity is 1, it removes the item entirely.
 */
export const decreaseCartItem = async (req: Request, res: Response): Promise<void> => {
  try {
    const { productId } = req.body;
    
    // 1. Find the cart item
    const cartItem = await Cart.findOne({ productId });

    if (!cartItem) {
      res.status(404).json({ message: 'Item not found in cart' });
      return;
    }

    // 2. Decide: Decrease or Delete?
    if (cartItem.quantity > 1) {
      // Case 1: Quantity is generic (e.g., 5 -> 4)
      cartItem.quantity -= 1;
      await cartItem.save();
      
      // Return updated item so frontend updates the UI number
      await cartItem.populate('productId');
      res.status(200).json({ message: 'Item quantity decreased', cartItem });
    } else {
      // Case 2: Quantity is 1 (1 -> 0 means Delete)
      await Cart.findByIdAndDelete(cartItem._id);
      
      // Return null or specific flag so frontend knows to remove the row
      res.status(200).json({ message: 'Item removed from cart', cartItem: null });
    }
  } catch (error) {
    console.error('Error in decreaseCartItem:', error);
    res.status(500).json({ message: 'Server Error: Could not decrease item', error });
  }
};

/**
 * @desc    Get all Cart Items
 * @route   GET /cart
 * @access  Public
 */
export const getCart = async (req: Request, res: Response): Promise<void> => {
  try {
    // 💡 .populate('productId') is critical here.
    // Without it, we only get: { productId: "64f...", quantity: 2 }
    // With it, we get: { productId: { title: "iPhone", price: 999 }, quantity: 2 }
    const cartItems = await Cart.find().populate('productId');
    
    res.status(200).json(cartItems);
  } catch (error) {
    console.error('Error in getCart:', error);
    res.status(500).json({ message: 'Server Error: Could not fetch cart', error });
  }
};

/**
 * @desc    Update Quantity Manually
 * @route   PUT /cart
 * @access  Public
 * @details Handles direct inputs like "10" or "4". Removes item if input is 0.
 */
export const updateCartQuantity = async (req: Request, res: Response): Promise<void> => {
  try {
    const { productId, quantity } = req.body;
    
    const cartItem = await Cart.findOne({ productId });

    if (!cartItem) {
      res.status(404).json({ message: 'Item not found' });
      return;
    }

    if (quantity > 0) {
      // Update to specific number
      cartItem.quantity = quantity;
      await cartItem.save();
      await cartItem.populate('productId'); 
      res.status(200).json({ message: 'Cart updated', cartItem });
    } else {
      // User entered 0, remove item
      await Cart.findByIdAndDelete(cartItem._id);
      res.status(200).json({ message: 'Item removed due to 0 quantity' });
    }
  } catch (error) {
    console.error('Error in updateCartQuantity:', error);
    res.status(500).json({ message: 'Server Error: Could not update quantity', error });
  }
};

/**
 * @desc    Remove Single Item entirely
 * @route   DELETE /cart/:productId
 * @access  Public
 */
export const removeFromCart = async (req: Request, res: Response): Promise<void> => {
  try {
    // Note: We expect the PRODUCT ID in the URL params
    const { productId } = req.params; 
    
    const deleted = await Cart.findOneAndDelete({ productId });

    if (!deleted) {
       res.status(404).json({ message: 'Item not found' });
       return;
    }
    
    res.status(200).json({ message: 'Item removed successfully' });
  } catch (error) {
    console.error('Error in removeFromCart:', error);
    res.status(500).json({ message: 'Server Error: Could not remove item', error });
  }
};

/**
 * @desc    Clear Entire Cart
 * @route   DELETE /cart
 * @access  Public
 * @details Dangerous operation: wipes the whole collection.
 */
export const clearCart = async (req: Request, res: Response): Promise<void> => {
  try {
    // Deletes ALL documents in the 'carts' collection
    await Cart.deleteMany({});
    
    res.status(200).json({ message: 'Cart cleared successfully' });
  } catch (error) {
    console.error('Error in clearCart:', error);
    res.status(500).json({ message: 'Server Error: Could not clear cart', error });
  }
};