import swaggerJsdoc from 'swagger-jsdoc';

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Shopsphere Backend API',
      version: '1.0.0',
      description: 'API Documentation for the Ecommerce Backend (Products, Cart, Wishlist)',
      contact: {
        name: 'Md Munna',
        email: 'mdmunna19434@gmail.com'
      },
    },
    servers: [
      {
        url: 'http://localhost:8080',
        description: 'Local Development Server',
      },
      {
        url: 'https://your-production-url.onrender.com',
        description: 'Production Server',
      },
    ],
    components: {
      schemas: {
        Product: {
          type: 'object',
          properties: {
            _id: { type: 'string', example: '64f8a123...' },
            title: { type: 'string', example: 'iPhone 13' },
            price: { type: 'number', example: 999 },
            category: { type: 'string', example: 'electronics' },
            image: { type: 'string' },
            rating: {
              type: 'object',
              properties: {
                rate: { type: 'number', example: 4.5 },
                count: { type: 'number', example: 100 },
              },
            },
          },
        },
        CartItem: {
          type: 'object',
          properties: {
            productId: { type: 'string', example: '64f8a123...' },
            quantity: { type: 'number', example: 2 },
          },
        },
        Wishlist: {
          type: 'object',
          properties: {
            productId: { type: 'string', example: '64f8a123...' },
            addedAt: { type: 'string', format: 'date-time', example: "2026-01-04T23:22:00.000Z" }
          }
        }
      },
    },
  },
  apis: ['./src/routes/*.ts'], 
};

export const swaggerSpec = swaggerJsdoc(options);