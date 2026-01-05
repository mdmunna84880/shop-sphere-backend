import { Router } from 'express';
import * as cartController from '@/controllers/cartController';

const router = Router();

/**
 * @swagger
 * tags:
 *   - name: Cart
 *     description: Shopping cart operations
 */

/**
 * @swagger
 * /cart:
 *   get:
 *     summary: Get user cart
 *     tags: [Cart]
 *     responses:
 *       200:
 *         description: Current cart items
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/CartItem'
 *
 *   post:
 *     summary: Add item to cart (or increment quantity)
 *     tags: [Cart]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - productId
 *             properties:
 *               productId:
 *                 type: string
 *     responses:
 *       201:
 *         description: Item added
 *
 *   put:
 *     summary: Update quantity manually
 *     tags: [Cart]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - productId
 *               - quantity
 *             properties:
 *               productId:
 *                 type: string
 *               quantity:
 *                 type: number
 *     responses:
 *       200:
 *         description: Quantity updated
 *
 *   delete:
 *     summary: Clear the entire cart
 *     tags: [Cart]
 *     responses:
 *       200:
 *         description: Cart cleared
 */
router
  .get('/cart', cartController.getCart)
  .post('/cart', cartController.addToCart)
  .put('/cart', cartController.updateCartQuantity)
  .delete('/cart', cartController.clearCart);

/**
 * @swagger
 * /cart/decrease:
 *   post:
 *     summary: Decrease item quantity by 1
 *     tags: [Cart]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - productId
 *             properties:
 *               productId:
 *                 type: string
 *     responses:
 *       200:
 *         description: Quantity decreased
 */
router.post('/cart/decrease', cartController.decreaseCartItem);

/**
 * @swagger
 * /cart/{productId}:
 *   delete:
 *     summary: Remove a specific item from cart
 *     tags: [Cart]
 *     parameters:
 *       - in: path
 *         name: productId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Item removed
 */
router.delete('/cart/:productId', cartController.removeFromCart);

export default router;
