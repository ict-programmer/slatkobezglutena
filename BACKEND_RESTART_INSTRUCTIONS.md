# Backend Restart Instructions

## ⚠️ IMPORTANT: Backend Must Be Restarted

The custom controller code for single-item endpoints is not active until the backend is restarted.

## Steps to Restart:

1. **Stop the current backend:**
   - Go to the terminal where backend is running
   - Press `Ctrl + C` to stop it

2. **Restart the backend:**
   ```bash
   cd slatkobezglutena-backend
   npm run develop
   ```

3. **Wait for server to start:**
   - You should see: "Server started on http://localhost:1337"
   - Look for: "✅ Permissions configured successfully" (from bootstrap)

4. **Test the endpoint:**
   ```bash
   curl http://localhost:1337/api/recepts/8?populate=*
   ```
   Should return 200 OK with recipe data.

5. **Refresh frontend:**
   - Go to `http://localhost:3000/recipes`
   - Click on a recipe
   - Should now load correctly!

## Why This Is Needed:

The custom controller code in `src/api/recept/controllers/recept.ts` handles both:
- Numeric IDs (like `8`) 
- DocumentIds (like `u0su7yvo7tpt2ryq0ljvtcm4`)

But this code only runs after the backend is restarted and the TypeScript is compiled.

