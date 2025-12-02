# 🚀 Next Steps Guide - After All Tests Pass

## ✅ Current Status
All tests have passed! Your Strapi backend and React frontend are fully functional.

---

## 📋 Step-by-Step Next Steps

### **STEP 1: Data Migration (Adding ~100 Recipes)**

#### Option A: Manual Entry via Strapi Admin (Recommended for small batches)

1. **Access Strapi Admin**
   ```
   URL: http://localhost:1337/admin
   ```

2. **Login to Admin Panel**
   - Use your admin credentials
   - If you don't have an admin account, create one:
     - First time: Register at `/admin/auth/register-admin`
     - Or use existing credentials

3. **Add Recipes One by One**
   - Navigate to: **Content Manager → Recept**
   - Click **"Create new entry"**
   - Fill in all fields:
     - **Naslov** (Title): Required
     - **Tip**: Choose "slatko" or "slano" (Required)
     - **KratkiOpis** (Short Description)
     - **Opis** (Description)
     - **Sastojci** (Ingredients)
     - **Priprema** (Preparation)
     - **Slika** (Image): Upload image(s)
     - **Kategorijas**: Select category
     - **Istaknuto** (Featured): Toggle if needed
     - **Datum** (Date)
     - **Autor** (Author)
   - Click **"Save"** then **"Publish"**
   - Repeat for all recipes

#### Option B: Bulk Import via API Script (Recommended for 100+ recipes)

1. **Prepare Your Data**
   - Create a JSON file with all recipes
   - Example structure:
   ```json
   [
     {
       "Naslov": "Recipe Name",
       "Tip": "slatko",
       "KratkiOpis": "Short description",
       "Opis": "Full description",
       "Sastojci": "Ingredients list",
       "Priprema": "Preparation steps",
       "Istaknuto": false,
       "Datum": "2025-01-15T10:00:00.000Z",
       "Autor": "Author Name",
       "Kategorijas": 15,
       "imagePath": "./images/recipe1.jpg"
     }
   ]
   ```

2. **Create Migration Script**
   - Create file: `migrate-recipes.js` in backend root
   - Script will:
     - Read JSON file
     - Upload images to Strapi
     - Create recipes via API
     - Handle errors and retries

3. **Run Migration Script**
   ```bash
   cd slatkobezglutena-backend
   node migrate-recipes.js
   ```

#### Option C: Database Import (If you have existing database)

1. **Export from old database**
   - Export recipes table as JSON/CSV
   - Include all fields matching Strapi schema

2. **Transform data**
   - Map old field names to Strapi field names
   - Convert image paths to Strapi media format
   - Ensure enum values match (slatko/slano)

3. **Import via script**
   - Use migration script to import transformed data

---

### **STEP 2: Verify Data Migration**

1. **Check Recipe Count**
   ```bash
   curl http://localhost:1337/api/recepts?populate=*
   ```
   - Should return all your recipes

2. **Verify Images**
   - Check that all images are accessible
   - Test image URLs in browser

3. **Test Frontend**
   - Navigate to: `http://localhost:3000`
   - Verify all recipes display correctly
   - Check recipe detail pages
   - Test category filtering

4. **Check Relationships**
   - Verify recipes are linked to categories
   - Test category pages

---

### **STEP 3: Production Deployment**

#### Part A: Backend Deployment (Strapi on Render.com)

1. **Prepare Backend for Production**

   a. **Update Environment Variables**
   - Create `.env.production` file:
   ```env
   HOST=0.0.0.0
   PORT=1337
   APP_KEYS=your-app-keys-here
   API_TOKEN_SALT=your-api-token-salt
   ADMIN_JWT_SECRET=your-admin-jwt-secret
   TRANSFER_TOKEN_SALT=your-transfer-token-salt
   JWT_SECRET=your-jwt-secret
   
   DATABASE_CLIENT=postgres
   DATABASE_HOST=your-db-host
   DATABASE_PORT=5432
   DATABASE_NAME=your-db-name
   DATABASE_USERNAME=your-db-user
   DATABASE_PASSWORD=your-db-password
   DATABASE_SSL=true
   
   CORS_ORIGIN=https://your-frontend-domain.com
   ```

   b. **Update CORS Configuration**
   - Edit `config/middlewares.ts`:
   ```typescript
   export default [
     'strapi::logger',
     'strapi::errors',
     {
       name: 'strapi::security',
       config: {
         contentSecurityPolicy: {
           useDefaults: true,
           directives: {
             'connect-src': ["'self'", 'https:'],
             'img-src': ["'self'", 'data:', 'blob:', 'https:'],
             'media-src': ["'self'", 'data:', 'blob:', 'https:'],
             upgradeInsecureRequests: null,
           },
         },
       },
     },
     {
       name: 'strapi::cors',
       config: {
         origin: [
           'http://localhost:3000',
           'https://your-frontend-domain.com',
         ],
         credentials: true,
       },
     },
     'strapi::poweredBy',
     'strapi::query',
     'strapi::body',
     'strapi::session',
     'strapi::favicon',
     'strapi::public',
   ];
   ```

   c. **Update API Configuration**
   - Ensure `config/api.ts` has production settings

2. **Deploy to Render.com**

   a. **Create Render Account**
   - Go to: https://render.com
   - Sign up/login

   b. **Create PostgreSQL Database**
   - Click **"New +"** → **"PostgreSQL"**
   - Name: `slatkobezglutena-db`
   - Plan: Free tier (or paid)
   - Note the connection string

   c. **Create Web Service (Backend)**
   - Click **"New +"** → **"Web Service"**
   - Connect your GitHub repository
   - Settings:
     - **Name**: `slatkobezglutena-backend`
     - **Environment**: `Node`
     - **Build Command**: `npm install && npm run build`
     - **Start Command**: `npm start`
     - **Root Directory**: `slatkobezglutena-backend`
   
   d. **Add Environment Variables**
   - In Render dashboard, go to **Environment** tab
   - Add all variables from `.env.production`
   - Add database connection string

   e. **Deploy**
   - Click **"Create Web Service"**
   - Wait for build to complete
   - Note the service URL: `https://your-backend.onrender.com`

3. **Post-Deployment Steps**

   a. **Access Admin Panel**
   - Go to: `https://your-backend.onrender.com/admin`
   - Create admin account (first time only)

   b. **Run Migrations** (if needed)
   - Access admin panel
   - Or run via API

   c. **Upload Images**
   - Use admin panel to upload images
   - Or use migration script

   d. **Test Backend**
   ```bash
   curl https://your-backend.onrender.com/api/recepts?populate=*
   ```

#### Part B: Frontend Deployment (React on Vercel/Netlify)

1. **Prepare Frontend for Production**

   a. **Update API Base URL**
   - Edit `src/api/index.js`:
   ```javascript
   const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:1337';
   export default axios.create({
     baseURL: API_BASE_URL,
   });
   ```

   b. **Create Environment File**
   - Create `.env.production`:
   ```env
   REACT_APP_API_URL=https://your-backend.onrender.com
   ```

   c. **Update Image URLs** (if hardcoded)
   - Search for `http://localhost:1337`
   - Replace with environment variable

2. **Deploy to Vercel**

   a. **Create Vercel Account**
   - Go to: https://vercel.com
   - Sign up/login with GitHub

   b. **Import Project**
   - Click **"Add New"** → **"Project"**
   - Import your GitHub repository
   - Select `slatkobezglutena-frontend` folder

   c. **Configure Build**
   - **Framework Preset**: Create React App
   - **Root Directory**: `slatkobezglutena-frontend`
   - **Build Command**: `npm run build`
   - **Output Directory**: `build`

   d. **Add Environment Variables**
   - Go to **Settings** → **Environment Variables**
   - Add: `REACT_APP_API_URL=https://your-backend.onrender.com`

   e. **Deploy**
   - Click **"Deploy"**
   - Wait for build
   - Note the URL: `https://your-app.vercel.app`

3. **Alternative: Deploy to Netlify**

   a. **Create Netlify Account**
   - Go to: https://netlify.com
   - Sign up/login

   b. **Import Project**
   - Click **"Add new site"** → **"Import an existing project"**
   - Connect GitHub repository

   c. **Configure Build**
   - **Base directory**: `slatkobezglutena-frontend`
   - **Build command**: `npm run build`
   - **Publish directory**: `build`

   d. **Add Environment Variables**
   - Go to **Site settings** → **Environment variables**
   - Add: `REACT_APP_API_URL`

   e. **Deploy**
   - Click **"Deploy site"**

---

### **STEP 4: Post-Deployment Checklist**

- [ ] Backend accessible at production URL
- [ ] Admin panel accessible
- [ ] All recipes migrated
- [ ] Images accessible
- [ ] Frontend connected to production backend
- [ ] CORS configured correctly
- [ ] Environment variables set
- [ ] Database connected
- [ ] SSL certificates working (HTTPS)
- [ ] Test all CRUD operations
- [ ] Test frontend features
- [ ] Test image uploads
- [ ] Test category filtering
- [ ] Test recipe detail pages
- [ ] Monitor error logs

---

### **STEP 5: Maintenance & Monitoring**

1. **Set Up Monitoring**
   - Use Render/Vercel dashboard for uptime
   - Set up error tracking (Sentry, etc.)
   - Monitor API response times

2. **Backup Strategy**
   - Regular database backups
   - Backup uploaded images
   - Version control for code

3. **Updates**
   - Keep dependencies updated
   - Monitor security advisories
   - Test updates in staging first

---

## 🆘 Troubleshooting

### Common Issues

1. **CORS Errors**
   - Check CORS configuration in `middlewares.ts`
   - Verify frontend URL in allowed origins

2. **Database Connection**
   - Verify connection string
   - Check database credentials
   - Ensure database is accessible

3. **Image Upload Issues**
   - Check file permissions
   - Verify storage configuration
   - Check file size limits

4. **Build Failures**
   - Check build logs
   - Verify environment variables
   - Check Node.js version compatibility

---

## 📞 Need Help?

If you encounter issues:
1. Check error logs in deployment dashboard
2. Verify all environment variables
3. Test endpoints individually
4. Check CORS and security settings

---

## ✅ Success Criteria

Your deployment is successful when:
- ✅ Backend accessible via HTTPS
- ✅ Frontend accessible via HTTPS
- ✅ All recipes display correctly
- ✅ Images load correctly
- ✅ CRUD operations work
- ✅ Admin panel accessible
- ✅ No CORS errors
- ✅ Fast response times

---

**Good luck with your deployment! 🚀**

