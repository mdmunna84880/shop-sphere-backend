import { Router } from 'express';
import * as wishlistController from '@/controllers/wishlistController';

const router = Router();

/**
 * @swagger
 * tags:
 *   - name: Wishlist
 *     description: User favorites management
 */

/**
 * @swagger
 * /wishlist:
 *   get:
 *     summary: Get all wishlist items
 *     tags: [Wishlist]
 *     responses:
 *       200:
 *         description: List of favorite items
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Wishlist'
 *
 *   post:
 *     summary: Toggle item (Add if new, Remove if exists)
 *     tags: [Wishlist]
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
 *         description: Item toggled
 *
 *   delete:
 *     summary: Clear entire wishlist
 *     tags: [Wishlist]
 *     responses:
 *       200:
 *         description: Wishlist cleared
 */
router
  .get('/wishlist', wishlistController.getWishlist)
  .post('/wishlist', wishlistController.toggleWishlist)
  .delete('/wishlist', wishlistController.clearWishlist);

/**
 * @swagger
 * /wishlist/{productId}:
 *   delete:
 *     summary: Remove specific item from wishlist
 *     tags: [Wishlist]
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
router.delete('/wishlist/:productId', wishlistController.removeFromWishlist);

export default router;