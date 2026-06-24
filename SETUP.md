# Complete Setup Instructions

## 🎯 System Requirements

- **Node.js**: v14.0.0 or higher
- **npm**: v6.0.0 or higher
- **MongoDB**: v4.4 or higher (local or cloud)
- **RAM**: Minimum 2GB
- **Disk Space**: Minimum 500MB

## 📥 Installation Steps

### Phase 1: Initial Setup (5 minutes)

1. **Extract/Clone Project**
```bash
cd "d:\plant nursery"
```

2. **Install Backend Dependencies**
```bash
cd backend
npm install
```

3. **Install Frontend Dependencies**
```bash
cd ../frontend
npm install
cd ..
```

### Phase 2: MongoDB Configuration (2 minutes)

#### Option A: Local MongoDB
```bash
# Install MongoDB Community Edition from https://www.mongodb.com/try/download/community

# Windows: Start MongoDB service
net start MongoDB

# Mac: Start with Homebrew
brew services start mongodb-community

# Linux: Start with service
sudo systemctl start mongod
```

#### Option B: MongoDB Atlas (Cloud)
1. Go to https://www.mongodb.com/cloud/atlas
2. Create free account
3. Create cluster
4. Get connection string
5. Update `backend/.env`:
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/plant_nursery
```

### Phase 3: Environment Configuration (2 minutes)

**Backend Setup:**
```bash
cd backend

# Copy example environment file
cp .env.example .env

# Edit .env with your settings
# Windows: notepad .env
# Mac: nano .env
# Linux: vim .env
```

**Example `.backend/.env`:**
```
MONGODB_URI=mongodb://localhost:27017/plant_nursery
JWT_SECRET=your_super_secret_key_change_in_production
JWT_EXPIRE=7d
PORT=5000
NODE_ENV=development
MAX_FILE_SIZE=5242880
FRONTEND_URL=http://localhost:5173
```

### Phase 4: Database Seeding (1 minute)

```bash
cd backend
npm run seed
```

This creates:
- ✅ Sample users (Super Admin, Admin, Customer)
- ✅ 10 sample plants with details
- ✅ 5 services
- ✅ Pre-configured database collections

### Phase 5: Start Servers

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

Output should show:
```
MongoDB Connected: localhost
Server is running on port 5000
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

Output should show:
```
  VITE v4.4.5  ready in 512 ms

  ➜  Local:   http://localhost:5173/
  ➜  press h to show help
```

## 🔓 Login Credentials

Use these test accounts immediately after seeding:

| Role | Email | Password | Access |
|------|-------|----------|--------|
| Super Admin | superadmin@example.com | password123 | All features |
| Admin | admin@example.com | password123 | Admin dashboard |
| Customer | customer@example.com | password123 | Customer features |

## 🗂️ Project File Structure

```
plant nursery/
│
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   ├── Plant.js
│   │   ├── Service.js
│   │   ├── Order.js
│   │   ├── Review.js
│   │   ├── Cart.js
│   │   └── Wishlist.js
│   │
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── plantController.js
│   │   ├── serviceController.js
│   │   ├── orderController.js
│   │   ├── cartController.js
│   │   ├── userController.js
│   │   ├── reviewController.js
│   │   └── wishlistController.js
│   │
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── plantRoutes.js
│   │   ├── serviceRoutes.js
│   │   ├── orderRoutes.js
│   │   ├── cartRoutes.js
│   │   ├── userRoutes.js
│   │   ├── reviewRoutes.js
│   │   └── wishlistRoutes.js
│   │
│   ├── middleware/
│   │   ├── auth.js
│   │   ├── errorHandler.js
│   │   └── multer.js
│   │
│   ├── config/
│   │   └── database.js
│   │
│   ├── utils/
│   │   ├── asyncHandler.js
│   │   └── errorHandler.js
│   │
│   ├── scripts/
│   │   └── seedData.js
│   │
│   ├── uploads/
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── Footer.jsx
│   │   │   └── PlantCard.jsx
│   │   │
│   │   ├── pages/
│   │   │   ├── HomePage.jsx
│   │   │   ├── LoginPage.jsx
│   │   │   ├── RegisterPage.jsx
│   │   │   ├── PlantsPage.jsx
│   │   │   ├── PlantDetailPage.jsx
│   │   │   ├── CartPage.jsx
│   │   │   ├── OrdersPage.jsx
│   │   │   ├── AboutPage.jsx
│   │   │   ├── AdminDashboard.jsx
│   │   │   ├── ManagePlantsPage.jsx
│   │   │   ├── UnauthorizedPage.jsx
│   │   │   └── NotFoundPage.jsx
│   │   │
│   │   ├── context/
│   │   │   ├── AuthContext.jsx
│   │   │   └── CartContext.jsx
│   │   │
│   │   ├── services/
│   │   │   └── api.js
│   │   │
│   │   ├── hooks/
│   │   │   └── ProtectedRoute.jsx
│   │   │
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   │
│   ├── index.html
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── vite.config.js
│   ├── package.json
│   ├── .gitignore
│
├── README.md
├── QUICK_START.md
└── SETUP.md (this file)
```

## 🔌 API Endpoints Reference

### Auth
- `POST /api/auth/register` - Create account
- `POST /api/auth/login` - Login
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/profile` - Update profile

### Plants
- `GET /api/plants` - List plants
- `GET /api/plants/:id` - Plant details
- `POST /api/plants` - Create (Admin)
- `PUT /api/plants/:id` - Update (Admin)
- `DELETE /api/plants/:id` - Delete (Admin)

### Orders
- `POST /api/orders` - Create order
- `GET /api/orders/user/orders` - My orders
- `GET /api/orders` - All orders (Admin)
- `PUT /api/orders/status/:id` - Update status (Admin)

### Other
- Cart: `/api/cart/*`
- Reviews: `/api/reviews/*`
- Wishlist: `/api/wishlist/*`
- Services: `/api/services/*`
- Users: `/api/users/*` (Super Admin)

## ⚙️ Configuration Options

### Backend (.env)
```
# Database
MONGODB_URI=                    # MongoDB connection string
MONGODB_USER=                   # Optional user
MONGODB_PASSWORD=              # Optional password

# Security
JWT_SECRET=                     # Change to random string!
JWT_EXPIRE=7d                  # Token expiration

# Server
PORT=5000                       # Server port
NODE_ENV=development           # development/production

# Files
MAX_FILE_SIZE=5242880          # 5MB in bytes

# CORS
FRONTEND_URL=http://localhost:5173
```

### Frontend (vite.config.js)
```javascript
// Proxy API calls to backend
proxy: {
  '/api': {
    target: 'http://localhost:5000',
    changeOrigin: true,
  }
}
```

## 🧪 Testing the Application

### 1. Test User Registration
- Go to http://localhost:5173/register
- Fill form and submit
- Should redirect to home

### 2. Test Login
- Go to http://localhost:5173/login
- Use: customer@example.com / password123
- Should show dashboard

### 3. Test Plant Browsing
- Go to http://localhost:5173/plants
- Try searching and filtering
- Click on plant to see details

### 4. Test Shopping Cart
- As customer, add plants to cart
- Go to /cart and proceed to checkout
- Fill shipping address and create order

### 5. Test Admin Features
- Login as admin@example.com
- Go to /admin-dashboard
- Try managing plants

## 🐛 Troubleshooting

### "Cannot find module" error
```bash
# Clear dependencies and reinstall
rm -rf node_modules package-lock.json
npm install
```

### "MongoDB connection refused"
```bash
# Check if MongoDB is running
# Windows: Check Services or Task Manager
# Mac: brew services list | grep mongodb
# Linux: systemctl status mongod

# Restart MongoDB
# Windows: net stop MongoDB && net start MongoDB
# Mac: brew services restart mongodb-community
```

### Port already in use
```bash
# Find and kill process using port 5000
lsof -ti:5000 | xargs kill -9

# Find and kill process using port 5173
lsof -ti:5173 | xargs kill -9
```

### CORS errors
```
- Check backend FRONTEND_URL in .env
- Check frontend API proxy in vite.config.js
- Ensure both URLs match exactly
```

### Blank page after login
```
- Check browser console for errors (F12)
- Verify JWT token is stored in localStorage
- Check backend logs for API errors
```

## 🚀 Deployment Checklist

Before deploying to production:

- [ ] Update JWT_SECRET to random string
- [ ] Set NODE_ENV=production
- [ ] Enable HTTPS
- [ ] Set secure CORS origins
- [ ] Configure MongoDB Atlas
- [ ] Set up email notifications
- [ ] Enable payment gateway
- [ ] Set up backup strategy
- [ ] Test all user flows
- [ ] Set up monitoring

## 📱 Browser Support

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+

## 💾 Database Backup

```bash
# Backup MongoDB local
mongodump --out ./backup

# Restore MongoDB local
mongorestore ./backup

# For MongoDB Atlas, use backup feature in dashboard
```

## 🎯 Next Development Steps

1. Add payment gateway integration
2. Set up email notifications
3. Implement advanced search
4. Add inventory alerts
5. Create mobile app
6. Set up analytics
7. Add AI recommendations
8. Implement chat support

## 📖 Additional Resources

- MongoDB Docs: https://docs.mongodb.com/
- Express Docs: https://expressjs.com/
- React Docs: https://react.dev/
- Tailwind Docs: https://tailwindcss.com/
- Vite Docs: https://vitejs.dev/

## 📞 Support Contacts

- Technical Issues: support@plantnursery.com
- Documentation: See README.md
- Quick Start: See QUICK_START.md

---

**Installation Complete! Start building! 🚀**
