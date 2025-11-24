# Implementation Guide

This document provides detailed implementation notes for understanding and extending the codebase.

## Architecture Overview

### Modular Design

The project follows a modular architecture with clear separation of concerns:

```
Application (main.js)
├── A3Scene (Lighting & Textures)
│   ├── GouraudMaterial (Vertex Lighting)
│   ├── PhongMaterial (Fragment Lighting)
│   └── TextureGenerator (Procedural Textures)
└── A4Scene (Animation)
    ├── RGMSceneGraph (Hierarchical Scene)
    ├── AnimationController (Chain Reactions)
    └── CollisionDetector (Physics)
```

## A3 Implementation Details

### Shader Architecture

Both Gouraud and Phong materials share the same lighting model (Blinn-Phong) but differ in **where** the calculation happens:

**Gouraud** (GouraudMaterial.js):
- Calculate lighting in **vertex shader**
- Pass interpolated color to fragment shader
- Pros: Faster, less GPU computation
- Cons: Less accurate highlights, visible faceting

**Phong** (PhongMaterial.js):
- Pass normal and position to fragment shader
- Calculate lighting **per fragment**
- Pros: Accurate highlights, smooth shading
- Cons: More GPU intensive

### Blinn-Phong Implementation

The Blinn-Phong model improves on Phong by using a **half vector**:

```glsl
// Traditional Phong uses reflection vector:
vec3 reflectDir = reflect(-lightDir, normal);
float spec = pow(max(dot(viewDir, reflectDir), 0.0), shininess);

// Blinn-Phong uses half vector (more efficient):
vec3 halfDir = normalize(lightDir + viewDir);
float spec = pow(max(dot(normal, halfDir), 0.0), shininess);
```

Benefits of Blinn-Phong:
- Faster computation (no reflection calculation)
- More stable at grazing angles
- Physically plausible highlights

### Texture Mapping

**Spherical Mapping**:
```javascript
// Convert 3D normal to 2D UV coordinates
u = 0.5 + atan(normal.z, normal.x) / (2 * PI)
v = 0.5 - asin(normal.y) / PI
```

Best for: Spheres, planets, round objects

**Cylindrical Mapping**:
```javascript
// Project onto cylinder
u = 0.5 + atan(normal.z, normal.x) / (2 * PI)
v = (normal.y + 1.0) * 0.5  // Normalized height
```

Best for: Columns, cans, domino pieces

### Material Properties

The three adjustable properties control appearance:

1. **Shininess** (1-200):
   - Controls specular highlight size
   - Higher = smaller, sharper highlights
   - Lower = larger, diffuse highlights

2. **Diffuse Intensity** (0-1):
   - Controls surface matte appearance
   - Higher = brighter colors
   - Lower = darker, less saturated

3. **Specular Intensity** (0-1):
   - Controls highlight brightness
   - Higher = shinier, more reflective
   - Lower = duller, less reflective

## A4 Implementation Details

### Scene Graph Design

The scene graph uses Three.js Groups for hierarchical transforms:

```javascript
// Example: Ball3 position depends on Seesaw rotation
ball3.position.x = seesawCenter.x + cos(seesaw.rotation.z) * offset
ball3.position.y = seesawCenter.y + sin(seesaw.rotation.z) * offset
```

This creates a **dependency** where ball3's position is **constrained** by the seesaw's rotation.

### Animation State Machine

The AnimationController uses a step-based state machine:

```
Step 0: Trigger Roll → Check collision with Ball2
Step 1: Ball2 Roll → Check proximity to dominoes
Step 2: Domino Fall → Check all fallen
Step 3: Seesaw Tilt → Check rotation complete
Step 4: Ball3 Launch → Check ground hit
Step 5: Final Impact → Check target collision
```

Each step has:
- Active flag
- Completion check
- Transition condition

### Collision Detection

**Sphere-Sphere**:
```javascript
distance = |pos1 - pos2|
collision = distance < (radius1 + radius2)
```

**Sphere-Box**:
```javascript
// Find closest point on box to sphere
closestPoint = clamp(spherePos, boxMin, boxMax)
distance = |spherePos - closestPoint|
collision = distance < sphereRadius
```

**Collision Response**:
```javascript
// Elastic collision (conservation of momentum)
normal = normalize(pos2 - pos1)
relVel = vel1 - vel2
velAlongNormal = dot(relVel, normal)

// Apply impulse
impulse = -(1 + restitution) * velAlongNormal / 2
vel1 -= impulse * normal
vel2 += impulse * normal
```

### Physics Simulation

**Gravity**:
```javascript
const g = 9.8 m/s²
velocity.y += -g * deltaTime
position += velocity * deltaTime
```

**Friction**:
```javascript
velocity *= 0.98  // 2% energy loss per frame
```

**Rolling Rotation**:
```javascript
// Linear velocity determines angular velocity
// For sphere: v = ωr, so ω = v/r
angularVelocity = velocity.length() / radius
rotation.x += angularVelocity * deltaTime
```

### Dynamic Lighting

**Moving Spotlight**:
```javascript
// Update every frame
spotlight.target.position.copy(activeObject.position)
spotlight.position.x = activeObject.position.x
spotlight.position.y = activeObject.position.y + 15
spotlight.position.z = activeObject.position.z + 10
```

**Light Attenuation**:
```javascript
// Physically-based falloff
attenuation = 1.0 / (1.0 + kl*d + kq*d²)

// Our values:
kl = 0.01  (linear term)
kq = 0.001 (quadratic term)
```

### Camera Systems

**Orbital Camera**:
- Uses Three.js OrbitControls
- Damping for smooth motion
- Min/max distance constraints

**Follow Camera**:
- Fixed offset from target
- Updates position each frame
- Can rotate independently
- Always faces target

## Extension Ideas

### Adding New Models

To add PLY models:

```javascript
import { PLYLoaderHelper } from './utils/PLYLoaderHelper.js';

const loader = new PLYLoaderHelper();
const bunny = await loader.loadPLY('models/bunny.ply', {
    color: 0xff6600,
    roughness: 0.4,
    metalness: 0.6
});
scene.add(bunny);
```

### Adding New Textures

Create new textures in TextureGenerator:

```javascript
createBrickTexture(size = 512) {
    const canvas = document.createElement('canvas');
    // ... draw brick pattern
    return new THREE.CanvasTexture(canvas);
}
```

Then add to texture cycle in A3Scene.

### Adding Animation Steps

To add new RGM steps:

1. Add objects to RGMSceneGraph:
```javascript
createStep4_NewMechanism() {
    // Create geometry and add to scene
}
```

2. Add step to AnimationController:
```javascript
animateNewStep(delta, objects) {
    // Update positions
    // Check collisions
    // Advance when complete
}
```

3. Add to switch statement in update().

### Custom Materials

Create new material types:

```javascript
export class ToonMaterial extends THREE.ShaderMaterial {
    constructor() {
        super({
            vertexShader: `...`,
            fragmentShader: `
                // Quantize lighting for cel-shading
                float intensity = dot(normal, lightDir);
                intensity = floor(intensity * 3.0) / 3.0;
            `
        });
    }
}
```

## Performance Optimization

### Profiling

Use Chrome DevTools:
1. Performance tab
2. Record during animation
3. Look for long frames (>16ms for 60fps)

### Optimization Strategies

1. **Reduce Draw Calls**:
   - Merge static geometry
   - Use instanced rendering for dominoes

2. **Shader Optimization**:
   - Move calculations to vertex shader when possible
   - Precompute constants
   - Use texture lookups instead of calculations

3. **Collision Detection**:
   - Use spatial partitioning (octree/grid)
   - Broad phase (AABB) before narrow phase
   - Only check relevant pairs

4. **Rendering**:
   - Frustum culling (automatic in Three.js)
   - Level of detail (LOD) for distant objects
   - Reduce shadow map resolution if needed

## Debugging Tips

### Shader Debugging

Add debug outputs:
```glsl
// Visualize normals
gl_FragColor = vec4(normal * 0.5 + 0.5, 1.0);

// Visualize UVs
gl_FragColor = vec4(vUv, 0.0, 1.0);

// Visualize lighting
gl_FragColor = vec4(vec3(diffuse), 1.0);
```

### Animation Debugging

Log state transitions:
```javascript
advanceStep() {
    console.log(`Step ${this.currentStep} → ${this.currentStep + 1}`);
    // ...
}
```

Slow down time:
```javascript
update(delta) {
    delta *= 0.1;  // 10x slower
    // ...
}
```

### Collision Debugging

Visualize collision shapes:
```javascript
const helper = new THREE.BoxHelper(object, 0xff0000);
scene.add(helper);
```

## Testing Checklist

### A3 Tests

- [ ] Toggle between Gouraud and Phong - visible difference?
- [ ] Adjust shininess - highlights change size?
- [ ] Toggle each light - scene changes?
- [ ] Apply textures - visible on all models?
- [ ] Switch mapping modes - different appearance?
- [ ] Rotate camera - lighting updates correctly?

### A4 Tests

- [ ] Press Space - animation starts?
- [ ] Trigger rolls down ramp - follows path?
- [ ] Ball collision - both objects move?
- [ ] Dominoes fall in sequence - timing correct?
- [ ] Ball launches - parabolic trajectory?
- [ ] Moving spotlight follows - tracks active object?
- [ ] Toggle camera modes - both work?
- [ ] Reset animation - returns to start?

## Common Issues

### Issue: Textures appear black
**Solution**: Check uniforms are set, texture is loaded

### Issue: Lights don't affect objects
**Solution**: Verify light positions, check shader uniforms

### Issue: Animation doesn't start
**Solution**: Check isAnimating flag, verify step 0 is active

### Issue: Collision not detected
**Solution**: Log positions, verify collision threshold

### Issue: Camera doesn't move
**Solution**: Check controls.update() is called

## Code Style Guide

### Naming Conventions

- Classes: PascalCase (e.g., `AnimationController`)
- Methods: camelCase (e.g., `updatePosition`)
- Constants: UPPER_SNAKE_CASE (e.g., `MAX_LIGHTS`)
- Private properties: prefix with underscore (e.g., `_internalState`)

### File Organization

- One class per file
- Related classes in same directory
- Utility functions in utils/
- Shaders as string literals in material classes

### Comments

Use JSDoc for public APIs:
```javascript
/**
 * Calculate collision between two spheres
 * @param {THREE.Mesh} obj1 - First sphere
 * @param {THREE.Mesh} obj2 - Second sphere
 * @returns {boolean} True if colliding
 */
checkSphereCollision(obj1, obj2) {
    // Implementation
}
```

## Submission Checklist

### Code
- [ ] All files present and organized
- [ ] No console errors
- [ ] Code comments added
- [ ] README completed

### A3
- [ ] 5+ screenshots showing different features
- [ ] All shading modes captured
- [ ] Textures visible
- [ ] Multiple lights shown

### A4
- [ ] Video showing complete animation
- [ ] All 6 steps visible
- [ ] Camera modes demonstrated
- [ ] Lights toggled

### Documentation
- [ ] README with setup instructions
- [ ] Controls documented
- [ ] Implementation notes added
- [ ] Credits included

---

**Good luck with your assignment! 🚀**
