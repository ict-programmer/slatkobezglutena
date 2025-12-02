# Complete Testing Guide - Client Requirements

## 📋 Testing Checklist Based on Client Requirements

This guide tests all requirements from the project brief.

---

## Phase 1: Backend Setup & Verification

### Step 1: Start Backend
```bash
cd slatkobezglutena-backend
npm install
npm run build
npm run develop
```

**Expected Result:**
- Server starts on `http://localhost:1337`
- No errors in console
- Admin panel accessible at `http://localhost:1337/admin`

### Step 2: Verify Content Types Exist

1. Open: `http://localhost:1337/admin`
2. Login with admin credentials
3. Go to **Content-Type Builder**
4. Verify these content types exist:
   - ✅ **Recept** (with all required fields)
   - ✅ **Putovanje** (with all required fields)
   - ✅ **Kategorija** (with all required fields)

**Required Fields Check:**

**Recept should have:**
- ✅ `Naslov` (string)
- ✅ `Slug` (uid, auto-generated)
- ✅ Rich text fields (Opis, Sastojci, Priprema)
- ✅ `Slika` (media, multiple)
- ✅ `Kategorijas` (relation to Kategorija)
- ✅ `Datum` (datetime)
- ✅ `Istaknuto` (boolean)
- ✅ `Tip` (enum: slatko/slano)

**Putovanje should have:**
- ✅ `Naslov` (string)
- ✅ `Slug` (uid)
- ✅ `Lokacija` (string)
- ✅ `Opis` (richtext)
- ✅ `Fotografija` (media, multiple)
- ✅ `Datum` (datetime)
- ✅ `Istaknuto` (boolean)

**Kategorija should have:**
- ✅ `Naziv` (string)
- ✅ `Slug` (uid)
- ✅ `Opis` (string)
- ✅ `recepts` (relation to Recept)
- ✅ `Tip` (enum: slatko/slano)

---

## Phase 2: REST API Endpoints Testing

### Test 1: GET /api/recepts (List All Recipes)

**Command:**
```bash
curl http://localhost:1337/api/recepts?populate=*
```

**Expected Result:**
- ✅ Status: 200 OK
- ✅ Returns array of recipes
- ✅ Includes all fields (Naslov, Slug, Opis, etc.)
- ✅ Includes relations (Kategorijas populated)
- ✅ Includes media (Slika populated)

**Test with populate:**
```bash
curl "http://localhost:1337/api/recepts?populate[Kategorijas]=*&populate[Slika]=*"
```

**Expected:** Relations and media should be populated.

### Test 2: GET /api/recepts/:id (Single Recipe)

**Command:**
```bash
# Use either numeric id or documentId (both work after backend fix)
# Option 1: Numeric ID
curl http://localhost:1337/api/recepts/1?populate=*

# Option 2: DocumentId (Strapi v5)
curl http://localhost:1337/api/recepts/yf97jydzv1ljy0x93ebt1wwc?populate=*
```

**Expected Result:**
- ✅ Status: 200 OK
- ✅ Returns single recipe object
- ✅ All fields populated
- ✅ Relations populated
- ✅ Media URLs included
- ✅ Works with both numeric `id` and `documentId`

### Test 3: GET /api/putovanjas (List All Travels)

**Command:**
```bash
curl http://localhost:1337/api/putovanjas?populate=*
```

**Expected Result:**
- ✅ Status: 200 OK
- ✅ Returns array of travels
- ✅ Includes all fields
- ✅ Includes Fotografija (images)

### Test 4: GET /api/putovanjas/:id (Single Travel)

**Command:**
```bash
# Use either numeric id or documentId (both work after backend fix)
curl http://localhost:1337/api/putovanjas/2?populate=*
# OR
curl http://localhost:1337/api/putovanjas/yf97jydzv1ljy0x93ebt1wwc?populate=*
```

**Expected Result:**
- ✅ Status: 200 OK
- ✅ Returns single travel object
- ✅ All fields populated
- ✅ Works with both numeric `id` and `documentId`

### Test 5: GET /api/kategorijas (List All Categories)

**Command:**
```bash
curl http://localhost:1337/api/kategorijas?populate=*
```

**Expected Result:**
- ✅ Status: 200 OK
- ✅ Returns array of categories
- ✅ Can include recipes relation

**Test with recipes:**
```bash
curl "http://localhost:1337/api/kategorijas?populate[recepts]=*"
```

**Expected:** Categories with their recipes populated.

### Test 6: GET /api/kategorijas/:id (Single Category)

**Command:**
```bash
# Use either numeric id or documentId (both work after backend fix)
curl http://localhost:1337/api/kategorijas/1?populate[recepts]=*
# OR use documentId from list response
```

**Expected Result:**
- ✅ Status: 200 OK
- ✅ Returns single category
- ✅ Recipes relation populated
- ✅ Works with both numeric `id` and `documentId`

---

## Phase 3: Permissions Testing

### Test 7: Public Access (No Auth Required)

**Test GET endpoints without authentication:**
```bash
# Should work without any auth
curl http://localhost:1337/api/recepts?populate=*
curl http://localhost:1337/api/recepts/1?populate=*
curl http://localhost:1337/api/putovanjas?populate=*
curl http://localhost:1337/api/kategorijas?populate=*
```

**Expected Result:**
- ✅ All return 200 OK
- ✅ No authentication required
- ✅ Data is returned

### Test 8: Authenticated Access (POST/PUT/DELETE)

**Step 1: Get JWT Token**

**Option A: Register a user**
```bash
curl -X POST http://localhost:1337/api/auth/local/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "email": "test@example.com",
    "password": "test123456"
  }'
```

**Option B: Login (if user exists)**
```bash
curl -X POST http://localhost:1337/api/auth/local \
  -H "Content-Type: application/json" \
  -d '{
    "identifier": "test@example.com",
    "password": "test123456"
  }'
```

**Save the JWT token from response.**

**Step 2: Test POST (Create)**

```bash
curl -X POST http://localhost:1337/api/recepts \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "data": {
      "Naslov": "Test Recipe",
      "KratkiOpis": "Test description",
      "Tip": "slatko",
      "Istaknuto": false,
      "Datum": "2024-01-01T00:00:00.000Z"
    }
  }'
```

**Expected Result:**
- ✅ Status: 200 OK
- ✅ Recipe created
- ✅ Returns created recipe with ID

**Step 3: Test PUT (Update)**

```bash
curl -X PUT http://localhost:1337/api/recepts/1 \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "data": {
      "Istaknuto": true
    }
  }'
```

**Expected Result:**
- ✅ Status: 200 OK
- ✅ Recipe updated
- ✅ `Istaknuto` field changed to `true`

**Step 4: Test DELETE**

```bash
curl -X DELETE http://localhost:1337/api/recepts/1 \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

**Expected Result:**
- ✅ Status: 200 OK
- ✅ Recipe deleted

**Step 5: Test Without Auth (Should Fail)**

```bash
curl -X POST http://localhost:1337/api/recepts \
  -H "Content-Type: application/json" \
  -d '{"data": {"Naslov": "Test"}}'
```

**Expected Result:**
- ❌ Status: 401 Unauthorized or 403 Forbidden
- ❌ Recipe NOT created

---

## Phase 4: Populate Functionality Testing

### Test 9: Populate All Fields

```bash
curl "http://localhost:1337/api/recepts?populate=*"
```

**Expected Result:**
- ✅ All relations populated
- ✅ All media fields populated
- ✅ Nested data included

### Test 10: Selective Populate

```bash
# Only populate category
curl "http://localhost:1337/api/recepts?populate[Kategorijas]=*"

# Only populate images
curl "http://localhost:1337/api/recepts?populate[Slika]=*"

# Populate both
curl "http://localhost:1337/api/recepts?populate[Kategorijas]=*&populate[Slika]=*"
```

**Expected Result:**
- ✅ Only specified fields populated
- ✅ Other fields not populated (or null)

### Test 11: Nested Populate

```bash
# Populate category with its recipes
curl "http://localhost:1337/api/kategorijas?populate[recepts][populate]=*"
```

**Expected Result:**
- ✅ Category populated
- ✅ Recipes in category populated
- ✅ Recipe fields and relations included

---

## Phase 5: Frontend Integration Testing

### Step 1: Start Frontend
```bash
cd slatkobezglutena-frontend
npm install
npm start
```

### Test 12: List Items (Recipes Page)

1. Open: `http://localhost:3000/recipes`
2. **Expected:**
   - ✅ Page loads without errors
   - ✅ Recipes displayed in grid/list
   - ✅ Images load correctly
   - ✅ No console errors
   - ✅ Loading state works

**Check Browser Console:**
- No CORS errors
- No 404 errors
- API calls succeed (200 status)

**Check Network Tab:**
- Request to: `http://localhost:1337/api/recepts?populate=*`
- Status: 200 OK
- Response includes data

### Test 13: Open Single Item (Recipe Detail)

1. Click on a recipe card
2. Navigate to: `http://localhost:3000/recipes/:id`
3. **Expected:**
   - ✅ Recipe detail page loads
   - ✅ All fields displayed (title, description, ingredients, instructions)
   - ✅ Image displays correctly
   - ✅ Category shown
   - ✅ Rich text renders correctly
   - ✅ No console errors

**Check Browser Console:**
- Request to: `http://localhost:1337/api/recepts/:id?populate=*`
- Status: 200 OK
- All data loaded

### Test 14: Category Filtering

1. Navigate to: `http://localhost:3000/recipes?category=category-slug`
2. **Expected:**
   - ✅ Only recipes from that category shown
   - ✅ Category name displayed
   - ✅ Filter works correctly

**Check Network Tab:**
- Request includes filter: `?filters[Kategorijas][id][$eq]=1`
- Only filtered recipes returned

### Test 15: Fetch Categories

1. Check where categories are used (likely in navigation or category page)
2. **Expected:**
   - ✅ Categories load
   - ✅ Categories displayed correctly
   - ✅ Can navigate to category pages

**Check Network Tab:**
- Request to: `http://localhost:1337/api/kategorijas?populate=*`
- Status: 200 OK

### Test 16: Update Recipe (If Admin Panel Exists)

1. Navigate to admin panel in frontend (if exists)
2. Or use Strapi admin: `http://localhost:1337/admin`
3. **Test Update:**
   - Edit a recipe
   - Change `Istaknuto` to `true`
   - Save
4. **Expected:**
   - ✅ Recipe updates
   - ✅ Changes saved
   - ✅ Frontend reflects changes

### Test 17: Delete Recipe (If Admin Panel Exists)

1. In admin panel, delete a recipe
2. **Expected:**
   - ✅ Recipe deleted
   - ✅ Removed from list
   - ✅ No errors

### Test 18: Toggle "Istaknuto" (Featured)

**Option A: Via API (if frontend has this feature)**
```bash
curl -X PUT http://localhost:1337/api/recepts/1 \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"data": {"Istaknuto": true}}'
```

**Option B: Via Strapi Admin**
1. Go to: `http://localhost:1337/admin`
2. Edit a recipe
3. Toggle `Istaknuto` checkbox
4. Save

**Expected:**
- ✅ `Istaknuto` field updates
- ✅ Can filter by `Istaknuto: true`
- ✅ Frontend can display featured recipes

**Test Filter:**
```bash
curl "http://localhost:1337/api/recepts?filters[Istaknuto][$eq]=true&populate=*"
```

**Expected:** Only featured recipes returned.

### Test 19: Upload Images

**Option A: Via Strapi Admin**
1. Go to: `http://localhost:1337/admin`
2. Create/Edit a recipe
3. Upload image(s) to `Slika` field
4. Save

**Expected:**
- ✅ Images upload successfully
- ✅ Images appear in media library
- ✅ Images accessible via API
- ✅ Image URLs work in frontend

**Option B: Via API**
```bash
# First, upload image to Strapi media library
curl -X POST http://localhost:1337/api/upload \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -F "files=@/path/to/image.jpg"

# Then, use the returned file ID in recipe creation
curl -X POST http://localhost:1337/api/recepts \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "data": {
      "Naslov": "Recipe with Image",
      "Slika": [1, 2]  // Use file IDs from upload response
    }
  }'
```

**Verify:**
```bash
curl http://localhost:1337/api/recepts/1?populate=*
```

**Expected:**
- ✅ `Slika` field includes image data
- ✅ Image URLs accessible: `http://localhost:1337/uploads/...`
- ✅ Images display in frontend

---

## Phase 6: Edge Cases & Error Handling

### Test 20: Invalid ID

```bash
curl http://localhost:1337/api/recepts/99999?populate=*
```

**Expected:**
- ✅ Status: 404 Not Found
- ✅ Error message returned

### Test 21: Empty Results

```bash
curl "http://localhost:1337/api/recepts?filters[Naslov][$eq]=NonExistentRecipe"
```

**Expected:**
- ✅ Status: 200 OK
- ✅ Empty array: `{"data": []}`
- ✅ No errors

### Test 22: Missing Relations

```bash
# Get recipe without category
curl "http://localhost:1337/api/recepts?populate[Kategorijas]=*"
```

**Expected:**
- ✅ Status: 200 OK
- ✅ Recipe returned
- ✅ `Kategorijas` is `null` or empty if no category assigned

### Test 23: Invalid Enum Value

```bash
curl -X POST http://localhost:1337/api/recepts \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "data": {
      "Naslov": "Test",
      "Tip": "invalid_value"
    }
  }'
```

**Expected:**
- ❌ Status: 400 Bad Request
- ❌ Validation error message
- ❌ Recipe NOT created

---

## Phase 7: Complete Workflow Test

### Test 24: Full CRUD Workflow

1. **Create** a recipe via API or admin
2. **Read** the recipe via API
3. **Update** the recipe (change Istaknuto to true)
4. **Read** again to verify update
5. **Delete** the recipe
6. **Read** again (should return 404)

**Expected:**
- ✅ All operations succeed
- ✅ Data persists correctly
- ✅ Changes reflected immediately

### Test 25: Category-Recipe Relationship

1. Create a category
2. Create a recipe
3. Assign recipe to category
4. Fetch category with recipes
5. Fetch recipe with category

**Expected:**
- ✅ Relationship works both ways
- ✅ Populate works correctly
- ✅ Can filter recipes by category

---

## 📊 Testing Results Checklist

### Backend API
- [ ] GET /api/recepts works
- [ ] GET /api/recepts/:id works
- [ ] GET /api/putovanjas works
- [ ] GET /api/putovanjas/:id works
- [ ] GET /api/kategorijas works
- [ ] GET /api/kategorijas/:id works
- [ ] POST /api/recepts works (with auth)
- [ ] PUT /api/recepts/:id works (with auth)
- [ ] DELETE /api/recepts/:id works (with auth)
- [ ] Populate=* works on all endpoints
- [ ] Public permissions work (GET without auth)
- [ ] Authenticated permissions work (POST/PUT/DELETE with auth)

### Frontend Integration
- [ ] List items works
- [ ] Open single item works
- [ ] Update works (if implemented)
- [ ] Delete works (if implemented)
- [ ] Toggle "Istaknuto" works
- [ ] Upload images works
- [ ] Fetch categories works
- [ ] Images display correctly
- [ ] Rich text renders correctly
- [ ] Category filtering works
- [ ] No console errors
- [ ] No CORS errors

### Content Types
- [ ] Recept has all required fields
- [ ] Putovanje has all required fields
- [ ] Kategorija has all required fields
- [ ] Relations work correctly
- [ ] Enums work correctly (slatko/slano)
- [ ] Media uploads work

---

## 🐛 Troubleshooting

### Issue: 404 on API endpoints
**Solution:** 
- Check backend is running
- Verify routes are fixed (check files)
- Rebuild: `npm run build`

### Issue: 401/403 errors
**Solution:**
- Check permissions in Strapi admin
- Verify JWT token is valid
- Check bootstrap permissions ran successfully

### Issue: Populate not working
**Solution:**
- Check `config/api.ts` has populate config
- Verify query parameter: `?populate=*`
- Check permissions allow populate

### Issue: CORS errors in frontend
**Solution:**
- Check `config/middlewares.ts` includes frontend URL
- Verify backend is running
- Check browser console for exact error

### Issue: Images not loading
**Solution:**
- Verify images uploaded to Strapi
- Check image URLs in API response
- Verify CORS allows image requests
- Check image paths are correct

---

## ✅ Success Criteria

All tests should pass:
- ✅ All REST endpoints return 200 OK
- ✅ Frontend can fetch and display data
- ✅ Populate works on all endpoints
- ✅ Permissions work correctly
- ✅ Images load and display
- ✅ Rich text renders
- ✅ No console/network errors
- ✅ CRUD operations work
- ✅ Relations work correctly

---

## 📝 Next Steps After Testing

1. **If all tests pass:** ✅ Ready for data migration
2. **If tests fail:** Fix issues, then retest
3. **Data Migration:** Add ~100 recipes (see migration guide)
4. **Production:** Deploy to Render.com or similar

---

**Run all tests systematically and document any failures!** 🚀

