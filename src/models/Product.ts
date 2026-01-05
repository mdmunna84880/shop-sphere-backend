import { Schema, model, Document } from 'mongoose';

// 1. Interface: Defines the structure for TypeScript (Type Safety)
interface IRating {
  rate: number;
  count: number;
}

export interface IProduct extends Document {
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: IRating;
}

// 2. Schema: Defines the rules for MongoDB (Validation)
const productSchema = new Schema<IProduct>({
  title: { 
    type: String, 
    required: true 
  },
  price: { 
    type: Number, 
    required: true, 
    min: 0 
  },
  description: { 
    type: String, 
    required: true 
  },
  category: { 
    type: String, 
    required: true, 
    index: true  // Indexed for faster filtering by category
  },
  image: { 
    type: String, 
    required: true 
  },
  rating: {
    rate: { type: Number, default: 0 },
    count: { type: Number, default: 0 }
  }
});

// 3. Model: The tool we use to talk to the DB
export const Product = model<IProduct>('Product', productSchema);