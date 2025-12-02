@echo off
REM Quick API Testing Script for Windows
REM Run this after starting the backend server

set BASE_URL=http://localhost:1337/api

echo.
echo ========================================
echo   Testing Strapi Backend API Endpoints
echo ========================================
echo.

echo Testing GET Endpoints (Public Access)
echo ----------------------------------------
echo.

echo [1/6] Testing GET /api/recepts...
curl -s -o nul -w "Status: %%{http_code}\n" "%BASE_URL%/recepts?populate=*"

echo [2/6] Testing GET /api/recepts/:id...
curl -s -o nul -w "Status: %%{http_code}\n" "%BASE_URL%/recepts/1?populate=*"

echo [3/6] Testing GET /api/putovanjas...
curl -s -o nul -w "Status: %%{http_code}\n" "%BASE_URL%/putovanjas?populate=*"

echo [4/6] Testing GET /api/putovanjas/:id...
curl -s -o nul -w "Status: %%{http_code}\n" "%BASE_URL%/putovanjas/1?populate=*"

echo [5/6] Testing GET /api/kategorijas...
curl -s -o nul -w "Status: %%{http_code}\n" "%BASE_URL%/kategorijas?populate=*"

echo [6/6] Testing GET /api/kategorijas/:id...
curl -s -o nul -w "Status: %%{http_code}\n" "%BASE_URL%/kategorijas/1?populate=*"

echo.
echo Testing Permissions (POST without auth should fail)
echo ---------------------------------------------------
curl -s -o nul -w "Status: %%{http_code} (Should be 401)\n" -X POST "%BASE_URL%/recepts" -H "Content-Type: application/json" -d "{\"data\":{\"Naslov\":\"Test\"}}"

echo.
echo ========================================
echo   Testing Complete!
echo ========================================
echo.
echo Next steps:
echo 1. Test frontend integration (start frontend and check pages)
echo 2. Test authenticated endpoints (POST/PUT/DELETE with JWT token)
echo 3. Test image uploads via Strapi admin
echo.
echo For detailed testing, see TESTING_GUIDE.md
echo.
pause

