# Testing & Validation Guide

This guide helps you test all features before submission.

## Pre-Flight Checklist

Before starting tests, ensure:
- [x] All dependencies installed (`npm install`)
- [x] Development server running (`npm run dev`)
- [x] Browser is open to `http://localhost:5173`
- [x] No console errors (press F12)

## A3 Testing Protocol

### Test 1: Shading Toggle

**Steps**:
1. Start in A3 mode (default)
2. Press `S` key
3. Observe shading mode indicator

**Expected Results**:
- Status shows "Gouraud" initially
- Press `S` → Status changes to "Phong"
- Press `S` again → Status changes back to "Gouraud"
- Visual difference: Phong has smoother highlights

**Pass Criteria**: ✅ Shading toggles and visual difference is noticeable

---

### Test 2: Light Controls

**Steps**:
1. Press `1` - Toggle Light 1 (white)
2. Press `2` - Toggle Light 2 (blue)
3. Press `3` - Toggle Light 3 (warm)
4. Press `L` - Toggle all light helpers

**Expected Results**:
- Each light toggles independently
- Scene brightness changes with each toggle
- Colored lighting is visible
- Light spheres appear/disappear with `L`

**Pass Criteria**: ✅ All 3 lights toggle, colors visible

---

### Test 3: Texture Mapping

**Steps**:
1. Press `T` once - Apply checkerboard
2. Press `T` again - Apply wood grain
3. Press `T` again - Remove texture
4. Press `T` to reapply
5. Press `M` - Toggle mapping mode

**Expected Results**:
- Checkerboard pattern appears (black & white squares)
- Wood grain appears (brown concentric rings)
- Textures cycle: None → Checker → Wood → None
- Mapping mode affects texture appearance

**Pass Criteria**: ✅ Both textures visible, mapping affects appearance

---

### Test 4: Material Properties

**Steps**:
1. Press `K` multiple times - Increase shininess
2. Press `J` multiple times - Decrease shininess
3. Press `D` and `F` - Adjust diffuse
4. Press `R` and `E` - Adjust specular

**Expected Results**:
- Higher shininess → Smaller, sharper highlights
- Lower shininess → Larger, diffuse highlights
- Diffuse changes overall brightness
- Specular changes highlight intensity

**Pass Criteria**: ✅ All properties adjust visibly

---

### Test 5: Camera Controls

**Steps**:
1. Drag mouse on canvas - Orbit camera
2. Scroll mouse wheel - Zoom in/out
3. Press arrow keys - Move camera
4. Click "Reset Camera" button

**Expected Results**:
- Camera orbits smoothly around scene
- Zoom maintains focus point
- Arrow keys adjust position
- Reset returns to default view

**Pass Criteria**: ✅ All camera controls responsive

---

## A4 Testing Protocol

### Test 6: Mode Switching

**Steps**:
1. Click "Switch to A4 Mode" button
2. Observe scene change
3. Check status indicator

**Expected Results**:
- Scene changes from A3 to A4
- Rube Goldberg machine visible
- Status shows "A4 - Animation"
- Button text changes to "Switch to A3 Mode"

**Pass Criteria**: ✅ Modes switch correctly

---

### Test 7: Animation Sequence

**Steps**:
1. In A4 mode, press `Space` to start
2. Watch complete sequence
3. Press `Space` to pause
4. Press `Enter` to reset

**Expected Results**:

**Step 1** (0-2s): 
- Silver marble rolls down ramp
- Marble rotates while rolling

**Step 2** (2-4s):
- Marble hits red ball
- Red ball starts moving

**Step 3** (4-8s):
- Red ball reaches dominoes
- Dominoes fall in sequence (10 total)
- Each domino darkens when fallen

**Step 4** (8-10s):
- Last domino hits seesaw
- Seesaw tilts left

**Step 5** (10-13s):
- Blue ball launches from seesaw
- Parabolic trajectory (gravity)
- Ball rotates in flight

**Step 6** (13-15s):
- Ball hits green target
- Target glows/pulsates
- Animation completes

**Pass Criteria**: ✅ All 6 steps execute in order without issues

---

### Test 8: Collision Detection

**Steps**:
1. Start animation
2. Watch marble-ball collision
3. Watch ball-domino collision
4. Watch ball-target collision

**Expected Results**:
- Marble transfers momentum to red ball
- Red ball stops when hitting dominoes
- Blue ball triggers target response
- No objects passing through each other

**Pass Criteria**: ✅ All collisions detected and resolved correctly

---

### Test 9: Dynamic Lighting

**Steps**:
1. Start animation
2. Press `4` - Toggle fixed light
3. Press `5` - Toggle directional spotlight
4. Press `6` - Toggle moving spotlight
5. Watch moving spotlight follow objects

**Expected Results**:
- Fixed light (white) at top, lights whole scene
- Directional spotlight (blue) from side, cone shape
- Moving spotlight (red) follows active object
- Each light toggles independently
- Scene lighting changes dramatically

**Pass Criteria**: ✅ All 3 lights function, moving light tracks objects

---

### Test 10: Camera Modes

**Steps**:
1. Press `C` to switch to follow camera
2. Start animation (Space)
3. Watch camera follow active object
4. Press left/right arrows to rotate camera
5. Press `C` to switch back to orbital
6. Use mouse to orbit scene

**Expected Results**:
- **Follow Mode**: 
  - Camera stays behind active object
  - Maintains fixed offset
  - Rotates with arrow keys
  - Status shows "Follow Object"
  
- **Orbital Mode**:
  - Camera orbits around scene
  - Mouse drag controls rotation
  - Scroll controls zoom
  - Status shows "Orbital"

**Pass Criteria**: ✅ Both camera modes work correctly

---

## Performance Testing

### Frame Rate Check

**Steps**:
1. Press F12 → Console tab
2. Type: `performance.now()`
3. Run animation
4. Watch for stuttering

**Expected Results**:
- Smooth 60fps on modern hardware
- No visible stuttering or freezing
- Animation completes in ~15 seconds

**Pass Criteria**: ✅ Smooth performance throughout

---

## Visual Quality Testing

### Test 11: Shading Quality

**Checklist**:
- [ ] Specular highlights are smooth (Phong mode)
- [ ] No visible polygon edges on spheres
- [ ] Lighting transitions are gradual
- [ ] Shadows appear under objects
- [ ] Colors are vivid and saturated

---

### Test 12: Texture Quality

**Checklist**:
- [ ] Checkerboard squares are crisp
- [ ] No texture stretching or distortion
- [ ] Wood grain pattern is visible
- [ ] Textures wrap correctly on spheres
- [ ] No texture aliasing or moire patterns

---

### Test 13: Animation Quality

**Checklist**:
- [ ] Rolling motion looks natural
- [ ] Gravity acceleration is realistic
- [ ] Domino fall timing is smooth
- [ ] No objects floating or jittering
- [ ] Collision responses look physical

---

## Error Testing

### Test 14: Rapid Input

**Steps**:
1. Rapidly press `S` key 10 times
2. Rapidly toggle lights (1-2-3)
3. Spam `Space` bar during animation

**Expected Results**:
- No crashes or freezing
- States update correctly
- Animation handles pause/resume
- No console errors

**Pass Criteria**: ✅ System handles rapid input gracefully

---

### Test 15: Edge Cases

**Steps**:
1. Start animation, immediately reset
2. Switch modes during animation
3. Toggle all lights off
4. Zoom camera very close to objects

**Expected Results**:
- Reset stops animation properly
- Mode switch works during animation
- Scene still visible with all lights off (ambient)
- No z-fighting or clipping at close range

**Pass Criteria**: ✅ No crashes or visual glitches

---

## Browser Compatibility

Test in multiple browsers if possible:

| Browser | Version | Status |
|---------|---------|--------|
| Chrome | Latest | ✅ Primary |
| Edge | Latest | ✅ Recommended |
| Firefox | Latest | ⚠️ Test if available |
| Safari | Latest | ⚠️ Mac only |

---

## Final Validation

### Code Quality
- [ ] No console errors
- [ ] No console warnings
- [ ] Proper error handling
- [ ] Clean code organization

### Functionality
- [ ] All A3 features work
- [ ] All A4 features work
- [ ] Controls are responsive
- [ ] UI updates correctly

### Performance
- [ ] 60fps during A3
- [ ] Smooth animation in A4
- [ ] No memory leaks
- [ ] Quick load time

### Documentation
- [ ] README is complete
- [ ] Controls are documented
- [ ] Setup instructions work
- [ ] Comments in code

---

## Issue Resolution

### If shading doesn't toggle:
```javascript
// Check in console:
scene.shadingMode  // Should be 'gouraud' or 'phong'
```

### If lights don't work:
```javascript
// Check in console:
scene.lights.forEach(l => console.log(l.intensity))
```

### If animation doesn't start:
```javascript
// Check in console:
scene.isAnimating  // Should be true
scene.animationController.currentStep  // Should increment
```

### If textures don't appear:
```javascript
// Check in console:
scene.textureMode  // Should be 'checker' or 'wood'
model.material.uniforms.uUseTexture.value  // Should be true
```

---

## Demo Day Preparation

**Before December 9 demo**:

1. **Test Run** (30 minutes before):
   - Run through all features
   - Verify no errors
   - Have backup plan

2. **Code Walkthrough Prep**:
   - Know your part (A3 or A4)
   - Explain key algorithms
   - Point to specific code sections

3. **Questions to Expect**:
   - Why Blinn-Phong vs standard Phong?
   - How does collision detection work?
   - What's the scene graph structure?
   - How did you implement texture mapping?

4. **Be Ready to Show**:
   - Toggle features live
   - Explain shader code
   - Show scene graph hierarchy
   - Demonstrate collision detection

---

## Success Criteria

**Assignment 3**: ✅ All features working
- Gouraud & Phong shading toggle
- 3 independent lights
- 2 textures with 2 mapping modes
- Interactive material properties

**Assignment 4**: ✅ Complete chain reaction
- 6-step animation sequence
- Realistic physics simulation
- 3 dynamic lights
- 2 camera modes
- Collision detection

**Overall**: ✅ Production ready
- No crashes or errors
- Smooth performance
- Professional UI
- Complete documentation

---

**Good luck with your demo! 🎓**
