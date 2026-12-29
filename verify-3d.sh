#!/bin/bash
echo "=== Real 3D Integration Verification ==="
echo ""

echo "1. Checking Three.js integration file..."
if [ -f "assets/js/3d-scene.js" ]; then
  echo "   ✓ 3d-scene.js exists ($(wc -c < assets/js/3d-scene.js) bytes)"
else
  echo "   ✗ 3d-scene.js MISSING"
fi

echo ""
echo "2. Checking CSS styles..."
if [ -f "assets/css/3d-visuals.css" ]; then
  echo "   ✓ 3d-visuals.css exists ($(wc -c < assets/css/3d-visuals.css) bytes)"
else
  echo "   ✗ 3d-visuals.css MISSING"
fi

echo ""
echo "3. Checking 3D assets..."
total_assets=$(find assets/images/3d -name "*.png" 2>/dev/null | wc -l)
total_size=$(du -sh assets/images/3d 2>/dev/null | cut -f1)
echo "   ✓ $total_assets assets found ($total_size total)"

echo ""
echo "4. Checking HTML integration..."
if grep -q "sd-hero-3d-canvas" index.html; then
  echo "   ✓ Hero 3D canvas container present"
else
  echo "   ✗ Hero 3D canvas container MISSING"
fi

if grep -q "3d-visuals.css" index.html; then
  echo "   ✓ CSS linked in HTML"
else
  echo "   ✗ CSS NOT linked in HTML"
fi

if grep -q "3d-scene.js" index.html; then
  echo "   ✓ JS linked in HTML"
else
  echo "   ✗ JS NOT linked in HTML"
fi

echo ""
echo "5. Checking JavaScript syntax..."
if node -e "new Function(require('fs').readFileSync('assets/js/3d-scene.js','utf8'))" 2>/dev/null; then
  echo "   ✓ No syntax errors"
else
  echo "   ✗ Syntax errors found"
fi

echo ""
echo "6. Checking server..."
if curl -s -o /dev/null -w "%{http_code}" http://localhost:3000/ 2>/dev/null | grep -q "200"; then
  echo "   ✓ Server running on port 3000"
else
  echo "   ! Server not running (optional)"
fi

echo ""
echo "=== Verification Complete ==="
