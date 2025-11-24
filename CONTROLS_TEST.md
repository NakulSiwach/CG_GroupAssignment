# Controls Testing Guide

## How to Test

1. **Start the Development Server**:
   ```bash
   npm run dev
   ```

2. **Open Browser Console** (F12 or Ctrl+Shift+I) to see debug messages

3. **Test Each Control Systematically**

---

## A3 Controls Testing (Lighting & Texture Mapping)

Make sure you're in **A3 Mode** (toggle with 'M' button or initial mode)

### Lighting Controls
- [ ] Press **1** → Should see console: "Light 0: ON/OFF" and left light toggles
- [ ] Press **2** → Should see console: "Light 1: ON/OFF" and middle light toggles  
- [ ] Press **3** → Should see console: "Light 2: ON/OFF" and right light toggles
- [ ] Press **L** → Should toggle all lights at once

### Shading & Material Controls
- [ ] Press **S** → Should see console: "Shading mode: Gouraud/Phong" and model shading changes
- [ ] Press **K** → Increase shininess (shinier highlights)
- [ ] Press **J** → Decrease shininess (duller highlights)
- [ ] Press **D** → Increase diffuse component
- [ ] Press **F** → Decrease diffuse component
- [ ] Press **R** → Increase specular component
- [ ] Press **E** → Decrease specular component

### Texture Controls
- [ ] Press **T** → Should see console: "Texture: checkerboard/gradient/brick/wood/marble/none"
- [ ] Press **M** → Should see console: "Mapping: planar/cylindrical/spherical"

**Expected Results**: Each key press should show a console message and visual change

---

## A4 Controls Testing (Rube Goldberg Animation)

Make sure you're in **A4 Mode** (toggle with 'M' button)

### Animation Controls
- [ ] Press **SPACE** → Should see console: "Animation: Started/Paused"
  - Animation should start/pause
  - Status should show "Running" or "Paused"
  
- [ ] Press **ENTER** → Should see console: "Animation: Reset"
  - Animation should reset to beginning
  - All objects return to starting positions
  - Status should show "Stopped"

### Camera Controls
- [ ] Press **C** → Should see console: "Camera mode: orbital/follow"
  - Camera should switch between orbital and follow modes
  - Display should update to show current mode

### Lighting Controls
- [ ] Press **4** → Should see console: "fixed light: ON/OFF"
  - Fixed light (white) toggles
  - Helper sphere appears/disappears

- [ ] Press **5** → Should see console: "directional light: ON/OFF"
  - Directional light (golden) toggles
  - Helper sphere appears/disappears

- [ ] Press **6** → Should see console: "moving light: ON/OFF"
  - Moving light (blue) toggles
  - Animated helper sphere appears/disappears

**Expected Results**: Each key press should show a console message and visual change

---

## Common Issues & Solutions

### Issue: Key presses don't do anything

**Solutions**:
1. **Click on the 3D canvas** - The canvas needs focus to receive keyboard events
2. **Check browser console** - Look for JavaScript errors
3. **Verify mode** - Make sure you're in the right mode (A3 or A4)
4. **Clear cache** - Press Ctrl+Shift+R to hard reload

### Issue: Console shows messages but no visual change

**Solutions**:
1. **A3 Scene**: Lights might be behind model - rotate camera to see light positions
2. **A4 Scene**: Animation objects might be out of view - adjust camera
3. **Texture changes**: Some textures are subtle - try multiple texture types
4. **Mapping changes**: Effect varies by model shape - rotate to see different angles

### Issue: Some keys work but others don't

**Solutions**:
1. **Uppercase vs Lowercase**: All keys should be lowercase (not Shift+M)
2. **NumPad numbers**: Use main keyboard numbers (1, 2, 3, not NumPad)
3. **Capslock**: Turn off Capslock - use lowercase letters

---

## Debug Console Messages Reference

When controls work properly, you should see these messages:

### A3 Console Messages
```
Light 0: ON
Light 0: OFF
Light 1: ON
Shading mode: Phong
Shading mode: Gouraud
Texture: checkerboard
Texture: gradient
Mapping: cylindrical
Mapping: spherical
```

### A4 Console Messages
```
Animation: Started
Animation: Paused
Animation: Reset
Camera mode: follow
Camera mode: orbital
fixed light: ON
directional light: OFF
moving light: ON
```

---

## Report Issues

If controls still don't work after following this guide:

1. **Copy the browser console output** (all error messages)
2. **Note which specific keys don't work**
3. **Describe what happens** (nothing? error? wrong behavior?)
4. **Report browser and OS version**

---

## Additional Notes

- **Arrow Keys**: Work in both modes for camera rotation
- **Mouse Drag**: Trackball camera control (hold and drag)
- **Mouse Wheel**: Zoom in/out
- **Mode Toggle**: 'M' button switches between A3 and A4 modes
