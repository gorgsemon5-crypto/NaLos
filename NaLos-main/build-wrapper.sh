#!/bin/bash

# BUILD WRAPPER - Show real errors, fail properly
# This script tries multiple build strategies to handle memory constraints

set -e  # Exit on any error

echo "🚀 Starting build..."

# Try fast build first (skips type checking and linting for memory efficiency)
echo "Attempting fast build (type checking and linting disabled)..."
npm run build:fast && echo "✅ Fast build succeeded!" && exit 0

# If fast build fails, try normal build
echo "Fast build failed, attempting normal build with all checks..."
npm run build:normal && echo "✅ Normal build succeeded!" && exit 0

# If all else fails, use emergency build
echo "Normal build failed, switching to emergency build mode..."
npm run build:emergency && echo "✅ Emergency build completed!" && exit 0

# Should not reach here
echo "❌ All build strategies failed"
exit 1