# Deployment Guide

## Quick Start (Local Development)

### 1. Install MongoDB
- Download and install MongoDB Community Edition from https://www.mongodb.com/try/download/community
- Or use MongoDB Atlas (cloud): https://www.mongodb.com/cloud/atlas

### 2. Backend Setup
```bash
cd backend
npm install
npm run seed  # Add sample data
npm run dev   # Start development server
```

### 3. Frontend Setup
```bash
cd frontend
npm install
npm start     # Start React app
```

### 4. Test the Application
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000
- Login with admin credentials:
  - Email: admin@example.com
  - Password: admin123

---

## Production Deployment

### Backend Deployment (Render.com)

1. **Create account on Render.com**

2. **Create New Web Service**
   - Connect your GitHub repository
   - Select the `backend` directory
   - Configure:
     - Name: ecommerce-backend
     - Environment: Node
     - Build Command: `npm install`
     - Start Command: `npm start`

3. **Add Environment Variables**
   ```
   MONGO_URI=your_mongodb_atlas_connection_string
   JWT_SECRET=your_secure_random_string
   NODE_ENV=production
   PORT=5000
   ```

4. **Deploy**
   - Click "Create Web Service"
   - Note your backend URL (e.g., https://ecommerce-backend.onrender.com)

### Frontend Deployment (Vercel)

1. **Update API URLs**
   - Edit `frontend/src/features/authSlice.js`
   - Edit `frontend/src/features/productSlice.js`
   - Change `http://localhost:5000` to your Render backend URL

2. **Deploy to Vercel**
   ```bash
   cd frontend
   npm install -g vercel
   vercel login
   vercel --prod
   ```

   Or use Vercel Dashboard:
   - Import your GitHub repository
   - Select `frontend` directory
   - Deploy

### Alternative: Deploy Backend to Railway

1. **Create Railway account**

2. **New Project from GitHub**
   - Select repository
   - Add environment variables
   - Railway auto-detects Node.js

3. **Configure**
   - Root directory: `backend`
   - Start command: `npm start`

### Alternative: Deploy Frontend to Netlify

1. **Build the app**
   ```bash
   cd frontend
   npm run build
   ```

2. **Deploy to Netlify**
   - Drag and drop `build` folder to Netlify
   - Or use Netlify CLI:
   ```bash
   npm install -g netlify-cli
   netlify deploy --prod --dir=build
   ```

---

## MongoDB Atlas Setup

1. **Create Free Cluster**
   - Go to https://www.mongodb.com/cloud/atlas
   - Create account and free cluster

2. **Configure Network Access**
   - Add IP: 0.0.0.0/0 (allow from anywhere)

3. **Create Database User**
   - Username: admin
   - Password: (generate secure password)

4. **Get Connection String**
   - Click "Connect" → "Connect your application"
   - Copy connection string
   - Replace `<password>` with your password
   - Use this as MONGO_URI

---

## Environment Variables Summary

### Backend (.env)
```env
PORT=5000
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/ecommerce?retryWrites=true&w=majority
JWT_SECRET=your_super_secret_jwt_key_min_32_characters
NODE_ENV=production
```

### Frontend
Update API URLs in:
- `src/features/authSlice.js`
- `src/features/productSlice.js`

Change from:
```javascript
const API_URL = 'http://localhost:5000/api/auth';
```

To:
```javascript
const API_URL = 'https://your-backend-url.onrender.com/api/auth';
```

---

## Post-Deployment Steps

1. **Seed Database**
   ```bash
   # SSH into your backend server or run locally
   node seed.js
   ```

2. **Test API Endpoints**
   - Use Postman collection provided
   - Update base URL to production URL

3. **Create Admin Account**
   - Register through frontend with role "admin"
   - Or use seeded admin account

4. **Monitor Logs**
   - Check Render/Railway logs for errors
   - Monitor MongoDB Atlas metrics

---

## Troubleshooting

### CORS Issues
Ensure backend allows frontend origin:
```javascript
// In server.js
app.use(cors({
  origin: 'https://your-frontend-url.vercel.app'
}));
```

### MongoDB Connection Failed
- Check connection string format
- Verify network access in Atlas
- Ensure database user credentials are correct

### JWT Token Issues
- Verify JWT_SECRET is set in production
- Check token expiration settings

### Build Failures
- Clear node_modules and reinstall
- Check Node.js version compatibility
- Review build logs for specific errors

---

## Performance Tips

1. **Enable MongoDB Indexes**
   - Indexes are created automatically on first query
   - Monitor slow queries in Atlas

2. **Add Caching**
   - Consider Redis for frequently accessed data
   - Cache filter options

3. **Optimize Images**
   - Use CDN for product images
   - Implement lazy loading

4. **Enable Compression**
   ```javascript
   const compression = require('compression');
   app.use(compression());
   ```

---

## Security Checklist

- [ ] Change default JWT_SECRET
- [ ] Use strong MongoDB passwords
- [ ] Enable HTTPS (automatic on Vercel/Render)
- [ ] Implement rate limiting
- [ ] Validate all inputs
- [ ] Keep dependencies updated
- [ ] Use environment variables for secrets
- [ ] Enable MongoDB Atlas IP whitelist

---

## Monitoring

### Backend Monitoring
- Render/Railway provides built-in logs
- MongoDB Atlas provides performance metrics
- Consider adding Sentry for error tracking

### Frontend Monitoring
- Vercel Analytics
- Google Analytics
- LogRocket for session replay

---

## Backup Strategy

1. **MongoDB Atlas Backups**
   - Automatic backups enabled by default
   - Configure backup schedule in Atlas

2. **Code Backups**
   - GitHub repository serves as backup
   - Tag releases for version control

---

## Scaling Considerations

1. **Horizontal Scaling**
   - Add more server instances
   - Use load balancer

2. **Database Scaling**
   - Upgrade MongoDB Atlas tier
   - Implement read replicas

3. **CDN for Static Assets**
   - Use Cloudflare or AWS CloudFront
   - Cache product images

---

## Cost Estimates

### Free Tier (Development)
- MongoDB Atlas: Free (512MB)
- Render: Free (with limitations)
- Vercel: Free (hobby plan)
- **Total: $0/month**

### Production (Small Scale)
- MongoDB Atlas: $9/month (Shared M2)
- Render: $7/month (Starter)
- Vercel: Free or $20/month (Pro)
- **Total: $16-36/month**

### Production (Medium Scale)
- MongoDB Atlas: $57/month (M10)
- Render: $25/month (Standard)
- Vercel: $20/month (Pro)
- **Total: $102/month**

---

## Support & Maintenance

- Regular dependency updates: `npm audit fix`
- Monitor error logs weekly
- Backup database monthly
- Review security advisories
- Update documentation as needed
