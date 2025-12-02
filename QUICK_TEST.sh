#!/bin/bash

# Quick API Testing Script
# Run this after starting the backend server

BASE_URL="http://localhost:1337/api"

echo "🧪 Testing Strapi Backend API Endpoints"
echo "========================================"
echo ""

# Colors
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Test function
test_endpoint() {
    local name=$1
    local url=$2
    local expected_status=${3:-200}
    
    echo -n "Testing $name... "
    response=$(curl -s -o /dev/null -w "%{http_code}" "$url")
    
    if [ "$response" -eq "$expected_status" ]; then
        echo -e "${GREEN}✅ PASS${NC} (Status: $response)"
        return 0
    else
        echo -e "${RED}❌ FAIL${NC} (Expected: $expected_status, Got: $response)"
        return 1
    fi
}

# Test GET endpoints (should work without auth)
echo "📋 Testing GET Endpoints (Public Access)"
echo "----------------------------------------"
test_endpoint "GET /api/recepts" "$BASE_URL/recepts?populate=*"
test_endpoint "GET /api/recepts/:id" "$BASE_URL/recepts/1?populate=*"
test_endpoint "GET /api/putovanjas" "$BASE_URL/putovanjas?populate=*"
test_endpoint "GET /api/putovanjas/:id" "$BASE_URL/putovanjas/1?populate=*"
test_endpoint "GET /api/kategorijas" "$BASE_URL/kategorijas?populate=*"
test_endpoint "GET /api/kategorijas/:id" "$BASE_URL/kategorijas/1?populate=*"

echo ""
echo "🔐 Testing Permissions (POST without auth should fail)"
echo "------------------------------------------------------"
test_endpoint "POST /api/recepts (no auth)" "$BASE_URL/recepts" 401

echo ""
echo "📊 Testing Populate Functionality"
echo "---------------------------------"
echo -n "Testing populate=*... "
response=$(curl -s "$BASE_URL/recepts?populate=*" | grep -o '"data"' | head -1)
if [ ! -z "$response" ]; then
    echo -e "${GREEN}✅ PASS${NC}"
else
    echo -e "${RED}❌ FAIL${NC}"
fi

echo ""
echo "✅ Testing Complete!"
echo ""
echo "Next steps:"
echo "1. Test frontend integration (start frontend and check pages)"
echo "2. Test authenticated endpoints (POST/PUT/DELETE with JWT token)"
echo "3. Test image uploads via Strapi admin"
echo ""
echo "For detailed testing, see TESTING_GUIDE.md"

