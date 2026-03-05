<<<<<<< HEAD
# MERN E-Commerce Product Listing System

A full-stack e-commerce product listing application built with MongoDB, Express.js, React.js, Node.js, and Redux Toolkit.

## Features

### Authentication
- User Registration with role selection (admin/user)
- User Login with JWT authentication
- Role-based access control
- Persistent authentication state

### Product Management (Admin Only)
- Create new products
- Update existing products
- Delete products
- View all products in admin dashboard

### Product Listing
- Responsive grid layout
- Server-side pagination
- Real-time search functionality
- Multi-select filters (Category, Brand)
- Price range filtering (min/max)
- Rating filter (≥ selected rating)
- In-stock filter
- Sorting options:
  - Price: Low to High
  - Price: High to Low
  - Newest First
  - Top Rated

## Tech Stack

**Backend:**
- Node.js & Express.js
- MongoDB with Mongoose
- JWT for authentication
- bcryptjs for password hashing
- express-validator for input validation

**Frontend:**
- React.js
- Redux Toolkit for state management
- React Router for navigation
- Axios for API calls

## Project Structure

```
mern-project/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   └── productController.js
│   ├── middleware/
│   │   └── auth.js
│   ├── models/
│   │   ├── User.js
│   │   └── Product.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── productRoutes.js
│   ├── .env
│   ├── package.json
│   └── server.js
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── Login.js
    │   │   ├── Register.js
    │   │   └── Navbar.js
    │   ├── features/
    │   │   ├── authSlice.js
    │   │   └── productSlice.js
    │   ├── pages/
    │   │   ├── ProductList.js
    │   │   └── AdminDashboard.js
    │   ├── store/
    │   │   └── store.js
    │   ├── App.js
    │   ├── index.js
    │   └── index.css
    └── package.json
```

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables in `.env`:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/ecommerce
JWT_SECRET=your_jwt_secret_key_here_change_in_production
NODE_ENV=development
```

4. Start the server:
```bash
npm start
# or for development with auto-reload
npm run dev
```

Backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the React app:
```bash
npm start
```

Frontend will run on `http://localhost:3000`

## API Documentation

### Authentication Endpoints

#### Register User
```
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "user" // or "admin"
}

Response: 201 Created
{
  "_id": "...",
  "name": "John Doe",
  "email": "john@example.com",
  "role": "user",
  "token": "jwt_token..."
}
```

#### Login User
```
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}

Response: 200 OK
{
  "_id": "...",
  "name": "John Doe",
  "email": "john@example.com",
  "role": "user",
  "token": "jwt_token..."
}
```

### Product Endpoints

#### Get All Products (with filters)
```
GET /api/products?search=laptop&category=Electronics&brand=Apple&minPrice=500&maxPrice=2000&rating=4&inStock=true&sort=priceLowHigh&page=1&limit=12

Response: 200 OK
{
  "products": [...],
  "currentPage": 1,
  "totalPages": 5,
  "totalProducts": 60
}
```

**Query Parameters:**
- `search`: Text search in name and description
- `category`: Comma-separated categories
- `brand`: Comma-separated brands
- `minPrice`: Minimum price
- `maxPrice`: Maximum price
- `rating`: Minimum rating (≥)
- `inStock`: true/false
- `sort`: priceLowHigh | priceHighLow | newest | topRated
- `page`: Page number (default: 1)
- `limit`: Items per page (default: 12)

#### Get Single Product
```
GET /api/products/:id

Response: 200 OK
{
  "_id": "...",
  "name": "Product Name",
  "description": "...",
  "price": 999,
  "category": "Electronics",
  "brand": "Apple",
  "stock": 50,
  "rating": 4.5,
  "createdAt": "2024-01-01T00:00:00.000Z"
}
```

#### Get Available Filters
```
GET /api/products/filters

Response: 200 OK
{
  "categories": ["Electronics", "Clothing", "Books"],
  "brands": ["Apple", "Samsung", "Nike"]
}
```

#### Create Product (Admin Only)
```
POST /api/products
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "iPhone 15",
  "description": "Latest iPhone model",
  "price": 999,
  "category": "Electronics",
  "brand": "Apple",
  "stock": 100,
  "rating": 4.8
}

Response: 201 Created
```

#### Update Product (Admin Only)
```
PUT /api/products/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "price": 899,
  "stock": 80
}

Response: 200 OK
```

#### Delete Product (Admin Only)
```
DELETE /api/products/:id
Authorization: Bearer <token>

Response: 200 OK
{
  "message": "Product deleted"
}
```

## Database Schema

### User Schema
```javascript
{
  name: String (required),
  email: String (required, unique),
  password: String (required, hashed),
  role: String (enum: ['user', 'admin'], default: 'user'),
  timestamps: true
}
```

### Product Schema
```javascript
{
  name: String (required),
  description: String (required),
  price: Number (required, min: 0),
  category: String (required),
  brand: String (required),
  stock: Number (required, min: 0, default: 0),
  rating: Number (default: 0, min: 0, max: 5),
  createdAt: Date (default: Date.now)
}

Indexes:
- Text index on name and description
- Compound index on category, brand, price, rating
```

## Usage Guide

### For Users
1. Register an account or login
2. Browse products on the product listing page
3. Use filters to narrow down products:
   - Search by name/description
   - Filter by category and brand (multi-select)
   - Set price range
   - Filter by minimum rating
   - Show only in-stock items
4. Sort products by price, date, or rating
5. Navigate through pages

### For Admins
1. Register with role "admin" or login with admin credentials
2. Access the Admin Dashboard from the navbar
3. Create new products using the form
4. Edit existing products
5. Delete products
6. View all products in a table format

## Testing with Sample Data

You can use MongoDB Compass or mongosh to insert sample products:

```javascript
db.products.insertMany([
  {
    name: "iPhone 15 Pro",
    description: "Latest Apple flagship smartphone",
    price: 999,
    category: "Electronics",
    brand: "Apple",
    stock: 50,
    rating: 4.8,
    createdAt: new Date()
  },
  {
    name: "Samsung Galaxy S24",
    description: "Premium Android smartphone",
    price: 899,
    category: "Electronics",
    brand: "Samsung",
    stock: 30,
    rating: 4.6,
    createdAt: new Date()
  },
  {
    name: "Nike Air Max",
    description: "Comfortable running shoes",
    price: 120,
    category: "Footwear",
    brand: "Nike",
    stock: 100,
    rating: 4.5,
    createdAt: new Date()
  }
]);
```

## Performance Optimizations

- MongoDB indexes for faster queries
- Server-side pagination to reduce data transfer
- Compound indexes on frequently filtered fields
- Text indexes for search functionality

## Security Features

- Password hashing with bcryptjs
- JWT-based authentication
- Protected admin routes
- Input validation with express-validator
- Role-based access control

## Deployment

### Backend Deployment (Heroku/Railway/Render)
1. Set environment variables
2. Ensure MongoDB Atlas connection string is configured
3. Deploy using platform-specific instructions

### Frontend Deployment (Vercel/Netlify)
1. Update API_URL in Redux slices to production backend URL
2. Build the app: `npm run build`
3. Deploy the build folder

## Future Enhancements

- Product images upload
- User reviews and ratings
- Shopping cart functionality
- Order management
- Payment integration
- Email notifications
- Advanced analytics dashboard

## License

MIT

## Author

Your Name

## Support

For issues and questions, please open an issue on GitHub.
=======
# -MERN-E-Commerce-Product-Listing-System-
 MERN E-Commerce Product Listing System 
>>>>>>> 8ce81a2afe2a2ece07f697b6d896cf5d1ffa1786
