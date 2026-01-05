import { Schema, model, Document, Types } from 'mongoose';

// 1. Interface
export interface ICart extends Document {
  productId: Types.ObjectId; // This is a special type for MongoDB IDs
  quantity: number;
}

// 2. Schema
const cartSchema = new Schema<ICart>({
  productId: { 
    type: Schema.Types.ObjectId, 
    ref: 'Product',  // <--- CRITICAL: Links this field to the 'Product' collection
    required: true 
  },
  quantity: { 
    type: Number, 
    default: 1,      // Default to 1 if user doesn't specify
    min: 1 
  }
});

// 3. Model
export const Cart = model<ICart>('Cart', cartSchema);