# Setup Instructions

Follow these steps to set up and run the project:

## Prerequisites

1. **Install Node.js** (if not already installed):
   - Download from: https://nodejs.org/
   - Recommended version: 16.x or higher
   - Verify installation: `node --version`

## Quick Start

### Option 1: Using NPM (Recommended)

```bash
# Navigate to project directory
cd "C:\Users\Rakesh Kumar\Desktop\CG_GroupAssignment"

# Install dependencies
npm install

# Start development server
npm run dev
```

The application will automatically open in your browser at `http://localhost:5173`

### Option 2: Using Yarn

```bash
# Install Yarn if needed
npm install -g yarn

# Navigate to project directory
cd "C:\Users\Rakesh Kumar\Desktop\CG_GroupAssignment"

# Install dependencies
yarn

# Start development server
yarn dev
```

## First Time Setup

If this is your first time running the project:

1. **Install dependencies** (this may take 2-3 minutes):
   ```bash
   npm install
   ```

2. **Verify installation**:
   ```bash
   npm run dev
   ```
   
3. **Check browser console** for any errors
   - Press F12 to open Developer Tools
   - Go to Console tab
   - Should see no red errors

## Troubleshooting

### Issue: "npm: command not found"
**Solution**: Install Node.js from https://nodejs.org/

### Issue: Port 5173 already in use
**Solution**: Change port in `vite.config.js`:
```javascript
server: {
  port: 3000  // Use different port
}
```

### Issue: Dependencies fail to install
**Solution**: Clear cache and retry:
```bash
npm cache clean --force
npm install
```

### Issue: Browser shows blank page
**Solution**: 
1. Check console for errors (F12)
2. Verify all files are present
3. Try hard refresh (Ctrl+Shift+R)

### Issue: Three.js import errors
**Solution**: Reinstall Three.js:
```bash
npm uninstall three
npm install three@^0.159.0
```

## Building for Production

To create optimized production build:

```bash
npm run build
```

This creates a `dist/` folder with optimized files.

To preview the production build:

```bash
npm run preview
```

## Project Structure Verification

After installation, verify these directories exist:

```
CG_GroupAssignment/
├── node_modules/        ← Should appear after npm install
├── src/
│   ├── main.js
│   ├── scenes/
│   ├── materials/
│   ├── animation/
│   └── utils/
├── index.html
├── package.json
└── README.md
```

## Testing the Application

### Test A3 (Lighting & Textures):

1. Start the server: `npm run dev`
2. Press `S` - Should toggle shading mode
3. Press `T` - Should apply textures
4. Press `1` - Should toggle light

### Test A4 (Animation):

1. Click "Switch to A4 Mode" button
2. Press `Space` - Animation should start
3. Watch the chain reaction
4. Press `C` - Camera mode should change

## Performance Notes

For best performance:
- Use Chrome or Edge browser (best WebGL support)
- Close other applications to free up GPU
- Reduce window size if frame rate is low

## Development Tips

### Hot Reload

Vite supports hot module replacement. When you edit files:
- Changes appear instantly in browser
- No need to refresh manually
- State is preserved when possible

### Debug Mode

To see debug information:
1. Open browser console (F12)
2. Edit `main.js` and add:
```javascript
console.log('Current mode:', this.currentMode);
```

### View Shader Compilation

In browser console:
```javascript
renderer.capabilities.getMaxAnisotropy()
renderer.info.programs.length  // Number of shader programs
```

## Next Steps

1. ✅ Run `npm install`
2. ✅ Run `npm run dev`
3. ✅ Test A3 features (press S, T, 1-3, L, M)
4. ✅ Test A4 features (Space, Enter, C)
5. ✅ Take screenshots for submission
6. ✅ Record demo video

## Submission Preparation

### Screenshots Needed (A3):

1. Gouraud shading with multiple objects
2. Phong shading (same scene)
3. Checkerboard texture with spherical mapping
4. Wood texture with cylindrical mapping
5. Scene with all 3 lights on

### Video Needed (A4):

- Duration: 15-20 seconds
- Show complete animation sequence
- Demonstrate camera modes
- Show light toggles

To record:
- Use OBS Studio (free): https://obsproject.com/
- Or Windows Game Bar (Win+G)
- Or browser extension like Loom

## Contact

For technical issues during setup, refer to:
- README.md - Complete documentation
- IMPLEMENTATION_GUIDE.md - Technical details
- Problem Statement - Assignment requirements

---

**Last Updated**: November 24, 2025
