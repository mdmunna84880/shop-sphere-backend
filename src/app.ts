import express, { Application, Request, Response } from 'express';
import cors from 'cors';
import morgan from 'morgan';
import swaggerUi from 'swagger-ui-express';

import { swaggerSpec } from '@/config/swagger';
import productRoutes from '@/routes/productRoutes';
import cartRoutes from '@/routes/cartRoutes';
import wishlistRoutes from '@/routes/wishlistRoutes';

const app: Application = express();

// =======================
// 1. MIDDLEWARE
// =======================
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// =======================
// 2. DOCUMENTATION
// =======================
// Access docs at: http://localhost:8080/api-docs
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// =======================
// 3. MOUNT ROUTES
// =======================
// We mount them at the root level ('/') so the URLs stay clean
// e.g. /products, /cart, /wishlist
app.use('/', productRoutes);
app.use('/', cartRoutes);
app.use('/', wishlistRoutes);

// =======================
// 4. HEALTH CHECK
// =======================
app.get('/', (req: Request, res: Response) => {
  res.status(200).json({ message: 'Ecommerce Backend API is running 🚀' });
});

// =======================
// 5. ERROR HANDLING
// =======================
app.use((req: Request, res: Response) => {
  res.status(404).json({ message: 'Route not found' });
});

export default app;