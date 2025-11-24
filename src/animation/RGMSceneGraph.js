import * as THREE from 'three';

/**
 * Scene Graph for Rube Goldberg Machine
 * Manages hierarchical relationships between objects
 */
export class RGMSceneGraph {
    constructor(scene) {
        this.scene = scene;
        this.rootNode = new THREE.Group();
        this.rootNode.name = 'RGM_Root';
        this.scene.add(this.rootNode);
        
        // Store all interactive objects
        this.objects = {
            trigger: null,        // Starting marble
            ramp1: null,          // First ramp
            ball2: null,          // Second ball that gets hit
            dominoes: [],         // Array of dominoes
            seesaw: null,         // Seesaw mechanism
            ball3: null,          // Ball on seesaw
            finalTrigger: null    // Final trigger object
        };
        
        // Store initial states for reset
        this.initialStates = {};
    }
    
    buildMachine() {
        // Build the Rube Goldberg machine with at least 3 chain reaction steps
        this.createGround();
        this.createStep1_RollingMarble();
        this.createStep2_DominoEffect();
        this.createStep3_SeesawAndGravity();
        this.createEnvironment();
        
        // Save initial states
        this.saveInitialStates();
    }
    
    createGround() {
        // Ground plane - bright white with grid
        const groundGeometry = new THREE.PlaneGeometry(120, 90);
        const groundMaterial = new THREE.MeshStandardMaterial({
            color: 0xf0f0f0,
            roughness: 0.7,
            metalness: 0.1
        });
        const ground = new THREE.Mesh(groundGeometry, groundMaterial);
        ground.rotation.x = -Math.PI / 2;
        ground.position.y = 0;
        ground.receiveShadow = true;
        this.rootNode.add(ground);
        
        // Add grid lines for better visibility
        const gridHelper = new THREE.GridHelper(120, 40, 0xcccccc, 0xdddddd);
        gridHelper.position.y = 0.01;
        this.rootNode.add(gridHelper);
    }
    
    createStep1_RollingMarble() {
        // Step 1: Trigger marble rolls down a ramp and hits another ball
        
        // Starting marble - vibrant orange/gold
        const marbleGeometry = new THREE.SphereGeometry(1.0, 32, 32);
        const marbleMaterial = new THREE.MeshStandardMaterial({
            color: 0xff8c00,
            metalness: 0.8,
            roughness: 0.2,
            emissive: 0xff6600,
            emissiveIntensity: 0.3
        });
        const marble = new THREE.Mesh(marbleGeometry, marbleMaterial);
        // Position at top of ramp: ramp center is at (-35, 4), high end is 7 units left, ~3.6 units higher
        const marbleRampLength = 14;
        const marbleRampAngle = Math.PI / 6;
        const highEndOffset = (marbleRampLength / 2) * Math.sin(marbleRampAngle);
        marble.position.set(-39, 4 + highEndOffset, 17); // Top of ramp + ball radius + extra height
        marble.castShadow = true;
        marble.receiveShadow = true;
        marble.userData.velocity = new THREE.Vector3(0, 0, 0);
        marble.userData.type = 'trigger';
        this.rootNode.add(marble);
        this.objects.trigger = marble;
        
        // Ramp for marble to roll down - bright yellow in line with dominoes
        const rampGroup = new THREE.Group();
        rampGroup.position.set(-35, 4, 17);
        
        // Ramp geometry: length along X, width along Z, thin height
        const rampGeometry = new THREE.BoxGeometry(14, 0.4, 3.5);
        const rampMaterial = new THREE.MeshStandardMaterial({
            color: 0xffdd00,
            roughness: 0.5,
            emissive: 0xddaa00,
            emissiveIntensity: 0.2
        });
        const ramp = new THREE.Mesh(rampGeometry, rampMaterial);
        // Rotate around Z axis to tilt lengthwise - high end at negative X, low end at positive X
        ramp.rotation.z = -Math.PI / 6; // -30 degree tilt (left side up, right side down)
        ramp.castShadow = true;
        ramp.receiveShadow = true;
        rampGroup.add(ramp);
        
        // Ramp supports - colorful (connecting ramp to ground)
        // Calculate support height: ramp center is at y=4, high end offset is ~3.6 units up due to tilt
        const rampLength = 14;
        const rampTiltAngle = Math.PI / 6;
        const highEndHeight = (rampLength / 2) * Math.sin(rampTiltAngle); // ~3.6
        const supportHeight = 4 + highEndHeight; // ~7.6 to reach ground from high end
        
        const supportGeometry = new THREE.CylinderGeometry(0.3, 0.7, supportHeight, 8);
        const supportMaterial = new THREE.MeshStandardMaterial({
            color: 0xff0099,
            roughness: 0.4,
            metalness: 0.3
        });
        const support1 = new THREE.Mesh(supportGeometry, supportMaterial);
        // Position so bottom of pillar is at ground level (y=0 in world coords = y=-4 relative to ramp group)
        support1.position.set(-5.5, -4 + supportHeight/2, -1.5); // Bottom at ground, top touching ramp
        rampGroup.add(support1);
        
        const support2 = new THREE.Mesh(supportGeometry, supportMaterial);
        support2.position.set(-5.5, -4 + supportHeight/2, 1.5); // Bottom at ground, top touching ramp
        rampGroup.add(support2);
        
        this.rootNode.add(rampGroup);
        this.objects.ramp1 = rampGroup;
    }
    
    createStep2_DominoEffect() {
        // Step 2: Ball 2 rolls and knocks over dominoes - lined up sideways along X axis
        
        const dominoCount = 12;
        const spacing = 2.5;
        const startX = -22; // Start position
        const startZ = 17; // Aligned with ramp exit
        
        for (let i = 0; i < dominoCount; i++) {
            const dominoGeometry = new THREE.BoxGeometry(0.4, 5, 1.5); // Rotated dimensions (thin along X)
            const dominoMaterial = new THREE.MeshStandardMaterial({
                color: new THREE.Color().setHSL(i / dominoCount, 1.0, 0.6),
                roughness: 0.3,
                metalness: 0.4,
                emissive: new THREE.Color().setHSL(i / dominoCount, 1.0, 0.3),
                emissiveIntensity: 0.3
            });
            
            const domino = new THREE.Mesh(dominoGeometry, dominoMaterial);
            domino.position.set(startX + i * spacing, 2.5, startZ); // Line along X axis
            domino.castShadow = true;
            domino.receiveShadow = true;
            domino.userData.fallen = false;
            domino.userData.type = 'domino';
            domino.userData.index = i;
            
            this.rootNode.add(domino);
            this.objects.dominoes.push(domino);
        }
    }
    
    createStep3_SeesawAndGravity() {
        // Step 3: Final target after dominoes
        
        // Final target - bright glowing red
        const targetGeometry = new THREE.CylinderGeometry(2, 2, 1, 16);
        const targetMaterial = new THREE.MeshStandardMaterial({
            color: 0xff0000,
            roughness: 0.2,
            metalness: 0.4,
            emissive: 0xff3300,
            emissiveIntensity: 0.6
        });
        const target = new THREE.Mesh(targetGeometry, targetMaterial);
        target.position.set(10, 0.5, 17); // Aligned with dominoes at the end
        target.castShadow = true;
        target.receiveShadow = true;
        this.rootNode.add(target);
        this.objects.finalTrigger = target;
    }
    
    createEnvironment() {
        // Add simple back wall for visual reference
        const wallGeometry = new THREE.BoxGeometry(120, 20, 2);
        const wallMaterial = new THREE.MeshStandardMaterial({
            color: 0xaaddff,
            roughness: 0.8
        });
        const wall = new THREE.Mesh(wallGeometry, wallMaterial);
        wall.position.set(0, 10, -30);
        wall.receiveShadow = true;
        this.rootNode.add(wall);
    }
    
    saveInitialStates() {
        // Save initial positions and rotations for reset
        Object.keys(this.objects).forEach(key => {
            if (key === 'dominoes') {
                this.objects.dominoes.forEach((domino, i) => {
                    this.initialStates[`domino_${i}`] = {
                        position: domino.position.clone(),
                        rotation: domino.rotation.clone(),
                        fallen: false
                    };
                });
            } else if (this.objects[key]) {
                this.initialStates[key] = {
                    position: this.objects[key].position.clone(),
                    rotation: this.objects[key].rotation.clone()
                };
                if (this.objects[key].userData.velocity) {
                    this.initialStates[key].velocity = new THREE.Vector3(0, 0, 0);
                }
            }
        });
    }
    
    reset() {
        // Restore all objects to initial state
        Object.keys(this.objects).forEach(key => {
            if (key === 'dominoes') {
                this.objects.dominoes.forEach((domino, i) => {
                    const state = this.initialStates[`domino_${i}`];
                    domino.position.copy(state.position);
                    domino.rotation.copy(state.rotation);
                    domino.userData.fallen = false;
                    
                    // Reset color to original vibrant rainbow
                    domino.material.color.setHSL(i / this.objects.dominoes.length, 1.0, 0.6);
                    domino.material.emissiveIntensity = 0.3;
                });
            } else if (this.objects[key] && this.initialStates[key]) {
                const state = this.initialStates[key];
                this.objects[key].position.copy(state.position);
                this.objects[key].rotation.copy(state.rotation);
                
                if (this.objects[key].userData.velocity) {
                    this.objects[key].userData.velocity.set(0, 0, 0);
                }
                if (this.objects[key].userData.fallen !== undefined) {
                    this.objects[key].userData.fallen = false;
                }
            }
        });
    }
    
    getObject(name) {
        return this.objects[name];
    }
    
    getAllObjects() {
        return this.objects;
    }
}
