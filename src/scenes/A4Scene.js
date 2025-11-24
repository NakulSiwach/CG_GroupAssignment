import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RGMSceneGraph } from '../animation/RGMSceneGraph.js';
import { CollisionDetector } from '../animation/CollisionDetector.js';
import { AnimationController } from '../animation/AnimationController.js';

export class A4Scene {
    constructor(renderer) {
        this.renderer = renderer;
        this.scene = new THREE.Scene();
        this.scene.background = new THREE.Color(0x87ceeb); // Bright sky blue background
        
        // Animation state
        this.isAnimating = false;
        this.animationTime = 0;
        
        // Camera modes: 'orbital' or 'follow'
        this.cameraMode = 'orbital';
        
        this.setupCameras();
        this.setupLights();
        this.setupSceneGraph();
        this.setupAnimationController();
    }
    
    setupCameras() {
        const aspect = window.innerWidth / window.innerHeight;
        
        // Camera 1: Orbital camera (overhead view)
        this.orbitalCamera = new THREE.PerspectiveCamera(60, aspect, 0.1, 1000);
        this.orbitalCamera.position.set(0, 20, 30);
        this.orbitalCamera.lookAt(0, 0, 0);
        
        // Orbit controls for camera 1
        this.orbitControls = new OrbitControls(this.orbitalCamera, this.renderer.domElement);
        this.orbitControls.enableDamping = true;
        this.orbitControls.dampingFactor = 0.05;
        this.orbitControls.minDistance = 10;
        this.orbitControls.maxDistance = 100;
        
        // Camera 2: Follow camera (follows moving object)
        this.followCamera = new THREE.PerspectiveCamera(60, aspect, 0.1, 1000);
        this.followCamera.position.set(0, 5, 10);
        
        // Start with orbital camera
        this.activeCamera = this.orbitalCamera;
        this.activeControls = this.orbitControls;
    }
    
    setupLights() {
        this.lights = {
            fixed: null,
            directional: null,
            moving: null
        };
        
        // Light 1: Fixed point light (illuminates entire scene)
        const fixedLight = new THREE.PointLight(0xffffff, 1.5, 100);
        fixedLight.position.set(0, 20, 0);
        fixedLight.castShadow = true;
        fixedLight.userData.enabled = true;
        this.scene.add(fixedLight);
        this.lights.fixed = fixedLight;
        
        // Fixed light helper
        const fixedHelper = new THREE.Mesh(
            new THREE.SphereGeometry(0.5, 16, 16),
            new THREE.MeshBasicMaterial({ color: 0xffffff })
        );
        fixedHelper.position.copy(fixedLight.position);
        this.scene.add(fixedHelper);
        fixedLight.userData.helper = fixedHelper;
        
        // Light 2: Directional spotlight (fixed location, lights middle)
        const dirLight = new THREE.SpotLight(0x4488ff, 2.0, 50, Math.PI / 6, 0.5, 2);
        dirLight.position.set(-15, 15, 0);
        dirLight.target.position.set(0, 0, 0);
        dirLight.castShadow = true;
        dirLight.userData.enabled = true;
        this.scene.add(dirLight);
        this.scene.add(dirLight.target);
        this.lights.directional = dirLight;
        
        // Directional light helper
        const dirHelper = new THREE.Mesh(
            new THREE.ConeGeometry(0.5, 1, 8),
            new THREE.MeshBasicMaterial({ color: 0x4488ff })
        );
        dirHelper.position.copy(dirLight.position);
        dirHelper.lookAt(dirLight.target.position);
        this.scene.add(dirHelper);
        dirLight.userData.helper = dirHelper;
        
        // Light 3: Moving spotlight (follows active object)
        const movingLight = new THREE.SpotLight(0xff4444, 2.5, 40, Math.PI / 8, 0.3, 2);
        movingLight.position.set(0, 15, 10);
        movingLight.castShadow = true;
        movingLight.userData.enabled = true;
        this.scene.add(movingLight);
        this.scene.add(movingLight.target);
        this.lights.moving = movingLight;
        
        // Moving light helper
        const movingHelper = new THREE.Mesh(
            new THREE.ConeGeometry(0.5, 1, 8),
            new THREE.MeshBasicMaterial({ color: 0xff4444 })
        );
        movingHelper.position.copy(movingLight.position);
        this.scene.add(movingHelper);
        movingLight.userData.helper = movingHelper;
        
        // Ambient light for base illumination
        const ambient = new THREE.AmbientLight(0x303030, 0.4);
        this.scene.add(ambient);
    }
    
    setupSceneGraph() {
        // Create Rube Goldberg Machine using scene graph
        this.sceneGraph = new RGMSceneGraph(this.scene);
        this.sceneGraph.buildMachine();
    }
    
    setupAnimationController() {
        // Animation controller manages the chain reactions
        this.animationController = new AnimationController(
            this.sceneGraph,
            this.lights.moving
        );
        this.collisionDetector = new CollisionDetector();
    }
    
    // Control methods
    toggleAnimation() {
        this.isAnimating = !this.isAnimating;
        
        if (this.isAnimating) {
            this.animationController.start();
        } else {
            this.animationController.pause();
        }
        
        // Update UI
        document.getElementById('animation-status').textContent = 
            this.isAnimating ? 'Running' : 'Paused';
        
        console.log(`Animation: ${this.isAnimating ? 'Started' : 'Paused'}`);
    }
    
    resetAnimation() {
        this.isAnimating = false;
        this.animationTime = 0;
        this.animationController.reset();
        this.sceneGraph.reset();
        
        document.getElementById('animation-status').textContent = 'Stopped';
        console.log('Animation: Reset');
    }
    
    toggleCameraMode() {
        this.cameraMode = this.cameraMode === 'orbital' ? 'follow' : 'orbital';
        this.activeCamera = this.cameraMode === 'orbital' ? this.orbitalCamera : this.followCamera;
        
        // Update UI
        document.getElementById('camera-mode').textContent = 
            this.cameraMode === 'orbital' ? 'Orbital' : 'Follow';
        
        console.log(`Camera mode: ${this.cameraMode}`);
    }
    
    toggleLight(lightName) {
        const light = this.lights[lightName];
        if (light) {
            light.userData.enabled = !light.userData.enabled;
            light.intensity = light.userData.enabled ? 
                (lightName === 'fixed' ? 1.5 : lightName === 'directional' ? 2.0 : 2.5) : 0;
            
            if (light.userData.helper) {
                light.userData.helper.visible = light.userData.enabled;
            }
            
            console.log(`${lightName} light: ${light.userData.enabled ? 'ON' : 'OFF'}`);
        }
    }
    
    rotateCameraVertical(angle) {
        if (this.cameraMode === 'follow') {
            // Rotate follow camera around vertical axis
            const radius = 10;
            const currentAngle = Math.atan2(
                this.followCamera.position.x,
                this.followCamera.position.z
            );
            const newAngle = currentAngle + angle;
            
            this.followCamera.position.x = radius * Math.sin(newAngle);
            this.followCamera.position.z = radius * Math.cos(newAngle);
        }
    }
    
    resetCamera() {
        if (this.cameraMode === 'orbital') {
            this.orbitalCamera.position.set(0, 20, 30);
            this.orbitControls.reset();
        } else {
            this.followCamera.position.set(0, 5, 10);
        }
    }
    
    getCurrentCameraMode() {
        return this.cameraMode === 'orbital' ? 'Orbital' : 'Follow Object';
    }
    
    onResize(width, height) {
        this.orbitalCamera.aspect = width / height;
        this.orbitalCamera.updateProjectionMatrix();
        
        this.followCamera.aspect = width / height;
        this.followCamera.updateProjectionMatrix();
    }
    
    update(delta) {
        // Update controls
        if (this.cameraMode === 'orbital') {
            this.orbitControls.update();
        }
        
        // Update animation if running
        if (this.isAnimating) {
            this.animationTime += delta;
            this.animationController.update(delta);
            
            // Update follow camera to track active object
            if (this.cameraMode === 'follow') {
                const activeObject = this.animationController.getActiveObject();
                if (activeObject) {
                    const offset = new THREE.Vector3(0, 5, 10);
                    this.followCamera.position.copy(activeObject.position).add(offset);
                    this.followCamera.lookAt(activeObject.position);
                }
            }
            
            // Update moving spotlight to follow active object
            if (this.lights.moving.userData.enabled) {
                const activeObject = this.animationController.getActiveObject();
                if (activeObject) {
                    this.lights.moving.target.position.copy(activeObject.position);
                    
                    // Update helper orientation
                    const helper = this.lights.moving.userData.helper;
                    if (helper) {
                        helper.lookAt(activeObject.position);
                    }
                }
            }
        }
    }
    
    render(renderer) {
        renderer.render(this.scene, this.activeCamera);
    }
}
