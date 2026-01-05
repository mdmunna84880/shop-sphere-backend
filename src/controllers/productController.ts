import { Request, Response } from 'express';
import { Product } from '@/models/Product'; // Using our alias '@'

/**
 * =====================================================================
 * Handles fetching products, filtering by category, and single item view.
 * =====================================================================
 */

/**
 * @desc    Get All Products
 * @route   GET /products
 * @access  Public
 */
export const getAllProducts = async (req: Request, res: Response): Promise<void> => {
  try {
    // Fetch all documents from the 'products' collection
    const products = await Product.find();
    
    // Return the array of products with 200 OK status
    res.status(200).json(products);
  } catch (error) {
    console.error('Error in getAllProducts:', error);
    res.status(500).json({ message: 'Server Error: Could not fetch products', error });
  }
};

/**
 * @desc    Get Products by Category
 * @route   GET /categories/:category
 * @access  Public
 */
export const getProductsByCategory = async (req: Request, res: Response): Promise<void> => {
  try {
    const { category } = req.params;
    
    // Use Regex for case-insensitive matching
    // ^ checks if it starts with the string, 'i' ignores case
    const products = await Product.find({ 
      category: { $regex: new RegExp(`^${category}`, 'i') } 
    });
    
    if (products.length === 0) {
      res.status(404).json({ message: 'Product not found' }); 
      return;
    }

    res.status(200).json(products);
  } catch (error) {
    console.error('Error in getProductsByCategory:', error);
    res.status(500).json({ message: 'Server Error: Could not fetch category', error });
  }
};

/**
 * @desc    Get Single Product by ID
 * @route   GET /products/:id
 * @access  Public
 */
export const getProductById = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    
    // Mongoose helper to find document by its unique _id
    const product = await Product.findById(id);
    
    if (!product) {
       res.status(404).json({ message: 'Product not found' });
       return;
    }

    res.status(200).json(product);
  } catch (error) {
    // If ID is not a valid MongoDB ObjectId format, this catch block runs
    res.status(500).json({ message: 'Invalid Product ID or Server Error', error });
  }
};

/**
 * @desc    Get All Unique Categories
 * @route   GET /categories
 * @access  Public
 * @details Returns an array like ["electronics", "jewelery", "men's clothing"]
 */
export const getAllCategories = async (req: Request, res: Response): Promise<void> => {
  try {
    //  .distinct('category') automatically finds all unique values.
    // It's much faster than fetching all products and filtering them manually.
    const categories = await Product.distinct('category');
    
    res.status(200).json(categories);
  } catch (error) {
    console.error('Error in getAllCategories:', error);
    res.status(500).json({ message: 'Server Error: Could not fetch categories', error });
  }
};