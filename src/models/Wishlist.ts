import { Schema, model, Document, Types } from 'mongoose';

// 1. Interface
export interface IWishlist extends Document {
  productId: Types.ObjectId; 
  addedAt: Date;
}

// 2. Schema
const wishlistSchema = new Schema<IWishlist>({
  productId: { 
    type: Schema.Types.ObjectId, 
    ref: 'Product', 
    required: true 
  },
  addedAt: { 
    type: Date, 
    default: Date.now 
  }
});

// 3. Model
export const Wishlist = model<IWishlist>('Wishlist', wishlistSchema);