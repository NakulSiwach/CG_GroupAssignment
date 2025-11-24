# Computer Graphics Group Assignment - A3 & A4

**Course**: CS606 Computer Graphics  
**Institution**: International Institute of Information Technology Bangalore  
**Term**: 1 (2025-26)

This project implements both Assignment 3 (Lighting & Texture Mapping) and Assignment 4 (Rube Goldberg Machine Animation) using Three.js and WebGL.

## 📋 Table of Contents

- [Features](#features)
- [Requirements](#requirements)
- [Installation](#installation)
- [Running the Project](#running-the-project)
- [Controls](#controls)
- [Project Structure](#project-structure)
- [Implementation Details](#implementation-details)
- [Assignment Requirements](#assignment-requirements)
- [Screenshots](#screenshots)
- [Credits](#credits)

## ✨ Features

### Assignment 3 (A3) - Lighting & Texture Mapping

- **Shading Models**: Toggle between Gouraud and Phong shading
- **Blinn-Phong Illumination**: Multiple light sources with individual control
- **Texture Mapping**: 
  - Procedurally generated checkerboard texture
  - Wood grain texture
  - Spherical and cylindrical mapping modes
- **Interactive Material Properties**: 
  - Adjustable shininess
  - Adjustable diffuse intensity
  - Adjustable specular intensity
- **Light Visualization**: Show/hide light source helpers

### Assignment 4 (A4) - Rube Goldberg Machine Animation

- **Scene Graph**: Hierarchical object management with dependencies
- **Chain Reaction Animation** (6 steps):
  1. Trigger marble rolls down ramp
  2. Marble collides with second ball
  3. Ball knocks over dominoes in sequence
  4. Last domino hits seesaw
  5. Seesaw launches third ball (projectile motion with gravity)
  6. Ball hits final trigger
- **Collision Detection**: Real-time collision detection and response
- **Dynamic Lighting**:
  - Fixed point light (illuminates entire scene)
  - Directional spotlight (fixed location)
  - Moving spotlight (follows active object)
- **Dual Camera System**:
  - Orbital camera with trackball controls
  - Follow camera (tracks moving objects)
- **Physics Simulation**: Gravity, friction, rolling, and projectile motion

## 📦 Requirements

- Node.js (v16 or higher)
- npm or yarn
- Modern web browser with WebGL support

## 🚀 Installation

1. **Clone or extract the project**:
   ```bash
   cd CG_GroupAssignment
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

## ▶️ Running the Project

1. **Start the development server**:
   ```bash
   npm run dev
   ```

2. **Open your browser** and navigate to:
   ```
   http://localhost:5173
   ```

3. **Build for production** (optional):
   ```bash
   npm run build
   npm run preview
   ```

## 🎮 Controls

### Mode Switching
- **Button**: "Switch to A4/A3 Mode" - Toggle between assignments
- **Button**: "Reset Camera" - Return camera to default position

### A3 - Lighting & Texture Controls

| Key | Action |
|-----|--------|
| `S` | Toggle shading mode (Gouraud ↔ Phong) |
| `1` | Toggle Light 1 on/off |
| `2` | Toggle Light 2 on/off |
| `3` | Toggle Light 3 on/off |
| `L` | Show/Hide all light helpers |
| `T` | Cycle texture (None → Checker → Wood → None) |
| `M` | Cycle mapping mode (Spherical ↔ Cylindrical) |
| `K` | Increase shininess |
| `J` | Decrease shininess |
| `D` | Increase diffuse intensity |
| `F` | Decrease diffuse intensity |
| `R` | Increase specular intensity |
| `E` | Decrease specular intensity |

### A4 - Animation Controls

| Key | Action |
|-----|--------|
| `SPACE` | Start/Pause animation |
| `ENTER` | Reset animation to beginning |
| `C` | Toggle camera mode (Orbital ↔ Follow) |
| `4` | Toggle fixed point light |
| `5` | Toggle directional spotlight |
| `6` | Toggle moving spotlight |
| `←/→` | Rotate follow camera around vertical axis |

### Camera Controls (Both Modes)

| Input | Action |
|-------|--------|
| `↑/↓` | Move camera up/down |
| `←/→` | Rotate camera (A3 mode) |
| `Mouse Drag` | Orbit camera around scene (Orbital mode) |
| `Mouse Wheel` | Zoom in/out |

## 📁 Project Structure

```
CG_GroupAssignment/
├── index.html                      # Main HTML entry point
├── package.json                    # Dependencies and scripts
├── ProblemStatement.md            # Assignment requirements
├── README.md                      # This file
└── src/
    ├── main.js                    # Application entry point
    ├── scenes/
    │   ├── A3Scene.js            # Assignment 3 implementation
    │   └── A4Scene.js            # Assignment 4 implementation
    ├── materials/
    │   ├── GouraudMaterial.js    # Gouraud shading (vertex shader)
    │   └── PhongMaterial.js      # Phong shading (fragment shader)
    ├── animation/
    │   ├── RGMSceneGraph.js      # Scene graph for Rube Goldberg Machine
    │   ├── CollisionDetector.js  # Collision detection system
    │   └── AnimationController.js # Animation sequence controller
    └── utils/
        ├── TextureGenerator.js    # Procedural texture generation
        ├── ControlsManager.js     # Keyboard/mouse input handling
        ├── QuaternionUtils.js     # Quaternion operations
        ├── Trackball.js           # Trackball camera controller
        └── PLYLoaderHelper.js     # PLY file loading utilities
```

## 🔧 Implementation Details

### A3 - Lighting & Texture Mapping

#### Task 1: Shading Models

**Gouraud Shading** (`GouraudMaterial.js`):
- Lighting calculated **per vertex** in the vertex shader
- Interpolated colors across fragments
- Faster but less accurate for specular highlights

**Phong Shading** (`PhongMaterial.js`):
- Lighting calculated **per fragment** in the fragment shader
- Higher quality, smoother specular highlights
- More computationally intensive

Both shaders implement the **Blinn-Phong illumination model**:
```glsl
// Diffuse component (Lambertian)
diffuse = max(dot(normal, lightDir), 0.0)

// Blinn-Phong specular (using half vector)
halfDir = normalize(lightDir + viewDir)
specular = pow(max(dot(normal, halfDir), 0.0), shininess)

// Final color with attenuation
color = ambient + Σ(lightColor * attenuation * (kd*diffuse + ks*specular))
```

#### Task 2: Blinn-Phong Illumination

- **3 Point Lights** with different colors and positions
- **Attenuation**: `1.0 / (1.0 + 0.01*d + 0.001*d²)`
- **Shadow Mapping**: Enabled for all light sources
- **Ambient Light**: Base illumination (0x404040)

#### Task 3: Texture Mapping

**Checkerboard Texture** (Procedural):
```javascript
// Based on OpenGL Red Book makeCheckImage
for (i = 0; i < squares; i++) {
    for (j = 0; j < squares; j++) {
        color = (i + j) % 2 === 0 ? white : black;
    }
}
```

**Wood Texture** (Procedural):
```javascript
// Concentric rings with noise
distance = sqrt(dx² + dy²)
noise = sin(angle*7)*3 + sin(distance*0.3)*5
ring = sin((distance + noise)*0.15)
```

**Mapping Modes**:
- **Spherical**: `u = 0.5 + atan(z,x)/(2π)`, `v = 0.5 - asin(y)/π`
- **Cylindrical**: `u = 0.5 + atan(z,x)/(2π)`, `v = (y+1)/2`

### A4 - Rube Goldberg Machine Animation

#### Task 1: Scene Graph

**Hierarchical Structure**:
```
RGM_Root
├── Ground
├── Trigger (silver marble)
├── Ramp1 (with supports)
│   └── Support1, Support2
├── Ball2 (red ball)
├── Dominoes[0..9] (colored sequence)
├── Seesaw
│   └── Plank
├── Ball3 (blue ball)
└── FinalTrigger (target)
```

**Dependencies**:
- Ball3 position depends on Seesaw rotation (constraint)
- Moving spotlight target depends on active object position
- Follow camera position depends on active object position

#### Task 2: Animation & Collision Detection

**Animation Sequence**:
1. **Trigger Roll**: Marble rolls down ramp with gravity and rotation
2. **Ball Collision**: Elastic collision between marbles
3. **Domino Fall**: Sequential domino fall with timing
4. **Seesaw Tilt**: Rotation from domino impact
5. **Ball Launch**: Projectile motion under gravity
6. **Final Impact**: Target hit detection and visual feedback

**Physics Implementation**:
```javascript
// Gravity
velocity += gravity * deltaTime

// Position update
position += velocity * deltaTime

// Friction
velocity *= 0.98

// Rolling rotation
rotation.x += velocity.length() * deltaTime

// Elastic collision (equal mass)
impulse = -(1 + restitution) * velocityAlongNormal / 2
```

**Collision Detection**:
- Sphere-sphere: `distance < (r1 + r2)`
- Sphere-box: Closest point on box to sphere center
- Runtime detection based on object positions

#### Task 3: Dynamic Lights & Camera

**Three Lights**:
1. **Fixed Point Light** (white, 0xffffff):
   - Position: (0, 20, 0)
   - Illuminates entire scene
   - Intensity: 1.5

2. **Directional Spotlight** (blue, 0x4488ff):
   - Position: (-15, 15, 0)
   - Target: (0, 0, 0) - center of scene
   - Angle: 30°, Intensity: 2.0

3. **Moving Spotlight** (red, 0xff4444):
   - Follows active object in animation
   - Updates target position each frame
   - Angle: 22.5°, Intensity: 2.5

**Two Camera Modes**:
1. **Orbital Camera**:
   - OrbitControls enabled
   - Mouse drag to rotate
   - Trackball-style interaction
   - Position: (0, 20, 30)

2. **Follow Camera**:
   - Fixed offset from active object
   - Offset: (0, 5, 10)
   - Can rotate around vertical axis
   - Always looks at active object

## 📝 Assignment Requirements

### A3 Requirements Met ✅

- [x] **Task 1**: Gouraud and Phong shading with toggle (Key: S)
- [x] **Task 2**: Blinn-Phong illumination with 3 light sources
- [x] **Task 3**: Checkerboard and wood textures with spherical/cylindrical mapping
- [x] Multiple mesh objects (TorusKnot, Dodecahedron, Sphere)
- [x] Interactive material properties (shininess, diffuse, specular)
- [x] Light visibility controls
- [x] Custom shaders (vertex and fragment)

### A4 Requirements Met ✅

- [x] **Task 1**: Scene graph with hierarchical relationships
- [x] **Task 2**: Animation with 3+ chain reaction steps
- [x] **Task 2**: Collision detection (sphere-sphere, sphere-box)
- [x] **Task 2**: Fallen dominoes rendered with different shade
- [x] **Task 3**: Fixed point light
- [x] **Task 3**: Directional spotlight
- [x] **Task 3**: Moving spotlight (follows active object)
- [x] **Task 3**: Orbital camera with trackball
- [x] **Task 3**: Follow camera with rotation controls
- [x] At least one gravity-based motion (ball launch)
- [x] Rolling motion with proper rotation
- [x] Silver/mirror-like trigger marble

## 📸 Screenshots

Screenshots should be captured showing:

1. **A3 - Gouraud Shading**: Multiple objects with different optical properties
2. **A3 - Phong Shading**: Same scene showing smoother specular highlights
3. **A3 - Checkerboard Texture**: Spherical mapping on sphere
4. **A3 - Wood Texture**: Cylindrical mapping on objects
5. **A3 - Multiple Lights**: Scene illuminated by 3 colored lights
6. **A4 - Initial State**: Rube Goldberg machine before animation
7. **A4 - Marble Roll**: Trigger marble rolling down ramp
8. **A4 - Domino Fall**: Sequential domino collapse
9. **A4 - Ball Launch**: Blue ball in projectile motion
10. **A4 - Follow Camera**: Camera following active object

## 🎥 Demo Video Guidelines

For A4 video submission:
- Show complete animation sequence (15-20 seconds)
- Demonstrate camera mode switching
- Show dynamic spotlight following objects
- Highlight collision detection moments
- Display final target being hit

## 🔬 Technical Highlights

### Modular Architecture
- Separate scene classes for A3 and A4
- Reusable material classes
- Independent animation and collision systems
- Utility modules for common operations

### Performance Optimizations
- Efficient shader compilation
- Instanced geometry where possible
- Optimized collision detection (bounding volumes)
- Conditional rendering of helpers

### Code Quality
- ES6 modules
- JSDoc comments
- Consistent naming conventions
- Clear separation of concerns

## 🎓 Learning Outcomes

### A3 Achievements
- Implemented vertex and fragment shaders from scratch
- Understanding of Gouraud vs Phong shading trade-offs
- Blinn-Phong illumination model implementation
- Procedural texture generation algorithms
- UV mapping for spherical and cylindrical projections

### A4 Achievements
- Scene graph design and hierarchical transforms
- Physics simulation (gravity, friction, collisions)
- Real-time collision detection algorithms
- Animation sequencing and state management
- Dynamic camera and lighting systems

## 🐛 Known Issues & Future Improvements

### Current Limitations
- PLY loader implemented but requires external files
- Simplified physics (no momentum conservation in all cases)
- Fixed animation timing (could be more dynamic)

### Potential Enhancements
- Load actual PLY models (Stanford Bunny, Beethoven, etc.)
- More complex collision shapes (convex hulls)
- Sound effects for collisions
- Particle effects for impacts
- More domino patterns
- Additional chain reaction mechanisms
- Export animation as video

## 📚 References

- **Three.js Documentation**: https://threejs.org/docs/
- **OpenGL Red Book** (Chapter 9 - Texture Mapping)
- **Blinn-Phong Shading Model**: James F. Blinn, "Models of Light Reflection for Computer Synthesized Pictures"
- **PLY Files**: https://people.sc.fsu.edu/~jburkardt/data/ply/ply.html
- **Rube Goldberg Examples**: https://www.youtube.com/watch?v=Oszl95YWfbs

## 👥 Credits

**Institution**: International Institute of Information Technology Bangalore  
**Course**: CS606 Computer Graphics  
**Assignment**: A3 & A4 Group Assignment  
**Submission**: December 8, 2025

### Libraries Used
- **Three.js** (r159): 3D graphics library
- **Vite**: Build tool and dev server

### Image Credits
- Reference images from problem statement (Figure 1, 2, 3, 4)
- All code implementations are original

## 📄 License

This project is created for academic purposes as part of the CS606 Computer Graphics course at IIIT Bangalore.

---

**For questions or issues, please contact the team members during the demo session on December 09, 2025.**
