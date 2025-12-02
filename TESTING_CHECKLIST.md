# Quick Testing Checklist

## ✅ Pre-Testing Setup

- [ ] Backend installed: `cd slatkobezglutena-backend && npm install`
- [ ] Backend built: `npm run build`
- [ ] Backend running: `npm run develop` (on port 1337)
- [ ] Admin user created (first time only)
- [ ] Frontend installed: `cd slatkobezglutena-frontend && npm install`
- [ ] Frontend running: `npm start` (on port 3000)

---

## 🔧 Backend API Tests (5 minutes)

### Basic Endpoints
- [ ] `GET /api/recepts?populate=*` → Returns 200, has data
- [ ] `GET /api/recepts/1?populate=*` → Returns 200, single recipe
- [ ] `GET /api/putovanjas?populate=*` → Returns 200, has data
- [ ] `GET /api/putovanjas/1?populate=*` → Returns 200, single travel
- [ ] `GET /api/kategorijas?populate=*` → Returns 200, has data
- [ ] `GET /api/kategorijas/1?populate=*` → Returns 200, single category

### Permissions
- [ ] GET endpoints work WITHOUT authentication ✅
- [ ] POST endpoint returns 401 WITHOUT authentication ❌
- [ ] POST endpoint works WITH authentication ✅

### Populate
- [ ] `?populate=*` includes relations
- [ ] `?populate=*` includes media/images
- [ ] `?populate[Kategorijas]=*` works
- [ ] `?populate[Slika]=*` works

**Quick Test Command:**
```bash
curl http://localhost:1337/api/recepts?populate=*
```

---

## 🎨 Frontend Integration Tests (10 minutes)

### Pages & Navigation
- [ ] Home page loads (`http://localhost:3000`)
- [ ] Recipes page loads (`/recipes`)
- [ ] Recipe detail page loads (`/recipes/:id`)
- [ ] Categories page loads (if exists)
- [ ] Travel page loads (`/putovanja`)

### Functionality
- [ ] **List items**: Recipes display in grid/list
- [ ] **Open single item**: Click recipe → detail page opens
- [ ] **Category filtering**: Filter by category works
- [ ] **Fetch categories**: Categories load and display
- [ ] **Images**: Recipe images load and display
- [ ] **Rich text**: Description/ingredients render correctly

### Console & Network
- [ ] No console errors
- [ ] No CORS errors
- [ ] API calls return 200 status
- [ ] Network requests succeed

**Check Browser:**
- Open DevTools (F12)
- Check Console tab (should be clean)
- Check Network tab (all requests 200 OK)

---

## 🔐 Authentication Tests (5 minutes)

### Get JWT Token
- [ ] Register user: `POST /api/auth/local/register`
- [ ] OR Login: `POST /api/auth/local`
- [ ] Save JWT token from response

### Test CRUD with Auth
- [ ] **Create**: `POST /api/recepts` (with JWT) → Returns 200
- [ ] **Update**: `PUT /api/recepts/:id` (with JWT) → Returns 200
- [ ] **Delete**: `DELETE /api/recepts/:id` (with JWT) → Returns 200
- [ ] **Toggle Istaknuto**: `PUT /api/recepts/:id` with `{"data": {"Istaknuto": true}}`

**Test Command:**
```bash
# Get token first, then:
curl -X PUT http://localhost:1337/api/recepts/1 \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"data": {"Istaknuto": true}}'
```

---

## 📸 Image Upload Tests (5 minutes)

### Via Strapi Admin
- [ ] Go to: `http://localhost:1337/admin`
- [ ] Create/Edit a recipe
- [ ] Upload image to `Slika` field
- [ ] Save recipe
- [ ] Verify image appears in API response
- [ ] Verify image URL works: `http://localhost:1337/uploads/...`
- [ ] Verify image displays in frontend

### Verify in API
```bash
curl http://localhost:1337/api/recepts/1?populate=*
# Check Slika field has image data with URL
```

---

## 📋 Content Type Verification (5 minutes)

### Check in Strapi Admin
- [ ] Go to: `http://localhost:1337/admin` → Content-Type Builder
- [ ] **Recept** has all fields:
  - [ ] Naslov, Slug, KratkiOpis
  - [ ] Opis, Sastojci, Priprema (richtext)
  - [ ] Slika (media, multiple)
  - [ ] Kategorijas (relation)
  - [ ] Datum, Istaknuto, Tip (enum)
- [ ] **Putovanje** has all fields:
  - [ ] Naslov, Slug, Lokacija
  - [ ] Opis (richtext)
  - [ ] Fotografija (media, multiple)
  - [ ] Datum, Istaknuto
- [ ] **Kategorija** has all fields:
  - [ ] Naziv, Slug, Opis
  - [ ] recepts (relation)
  - [ ] Tip (enum)

---

## 🎯 Client Requirements Checklist

Based on original project brief:

### Backend
- [ ] ✅ Strapi v5 TypeScript backend working
- [ ] ✅ Content types: Recept, Putovanje, Kategorija created
- [ ] ✅ REST routes: GET, POST, PUT, DELETE for all
- [ ] ✅ Public permissions: Read access works
- [ ] ✅ Authenticated permissions: Write access works
- [ ] ✅ Populate=* works on all endpoints

### Frontend Integration
- [ ] ✅ List items: Recipes page works
- [ ] ✅ Open single item: Recipe detail works
- [ ] ✅ Update: Can update recipes (if admin panel exists)
- [ ] ✅ Delete: Can delete recipes (if admin panel exists)
- [ ] ✅ Toggle "Istaknuto": Can set featured flag
- [ ] ✅ Upload images: Images upload and display
- [ ] ✅ Fetch categories: Categories load correctly

---

## 🐛 Common Issues & Fixes

### Issue: 404 on endpoints
**Fix:** Rebuild backend: `npm run build && npm run develop`

### Issue: 401/403 errors
**Fix:** Check permissions in Strapi admin → Settings → Users & Permissions

### Issue: CORS errors
**Fix:** Check `config/middlewares.ts` includes `http://localhost:3000`

### Issue: Images not loading
**Fix:** 
- Verify images uploaded to Strapi
- Check image URLs in API response
- Verify CORS allows image requests

### Issue: Populate not working
**Fix:** 
- Check `config/api.ts` has populate config
- Verify query: `?populate=*`

---

## ✅ Final Verification

Run this quick test:

```bash
# 1. Test backend is running
curl http://localhost:1337/api

# 2. Test recipes endpoint
curl http://localhost:1337/api/recepts?populate=*

# 3. Open frontend
# http://localhost:3000

# 4. Check browser console (should be clean)
```

**If all pass:** ✅ Ready for data migration!

---

## 📝 Testing Notes

Document any issues found:
- [ ] Issue 1: ________________
- [ ] Issue 2: ________________
- [ ] Issue 3: ________________

---

**Total Testing Time: ~30 minutes**

**For detailed testing procedures, see: `TESTING_GUIDE.md`**

