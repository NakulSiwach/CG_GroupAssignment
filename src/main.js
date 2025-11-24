import * as THREE from 'three';
import { A3Scene } from './scenes/A3Scene.js';
import { A4Scene } from './scenes/A4Scene.js';
import { ControlsManager } from './utils/ControlsManager.js';

class Application {
    constructor() {
        this.container = document.getElementById('canvas-container');
        this.currentMode = 'A3'; // A3 or A4
        
        this.init();
        this.setupScenes();
        this.setupControls();
        this.setupEventListeners();
        this.animate();
    }
    
    init() {
        // Create renderer
        this.renderer = new THREE.WebGLRenderer({ antialias: true });
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.setPixelRatio(window.devicePixelRatio);
        this.renderer.shadowMap.enabled = true;
        this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        this.container.appendChild(this.renderer.domElement);
        
        // Clock for animations
        this.clock = new THREE.Clock();
    }
    
    setupScenes() {
        // Initialize both scenes
        this.a3Scene = new A3Scene(this.renderer);
        this.a4Scene = new A4Scene(this.renderer);
        
        // Start with A3
        this.activeScene = this.a3Scene;
    }
    
    setupControls() {
        this.controlsManager = new ControlsManager(this);
    }
    
    setupEventListeners() {
        // Window resize
        window.addEventListener('resize', () => this.onWindowResize());
        
        // Mode toggle button
        document.getElementById('toggleA3').addEventListener('click', () => {
            this.toggleMode();
        });
        
        // Reset camera button
        document.getElementById('resetCamera').addEventListener('click', () => {
            this.activeScene.resetCamera();
        });
    }
    
    toggleMode() {
        this.currentMode = this.currentMode === 'A3' ? 'A4' : 'A3';
        this.activeScene = this.currentMode === 'A3' ? this.a3Scene : this.a4Scene;
        
        // Update UI
        const btn = document.getElementById('toggleA3');
        btn.textContent = this.currentMode === 'A3' ? 'Switch to A4 Mode' : 'Switch to A3 Mode';
        
        document.getElementById('current-mode').textContent = 
            this.currentMode === 'A3' ? 'A3 - Lighting' : 'A4 - Animation';
        
        // Update camera mode display
        this.updateCameraDisplay();
    }
    
    updateCameraDisplay() {
        const cameraMode = this.activeScene.getCurrentCameraMode();
        document.getElementById('camera-mode').textContent = cameraMode;
    }
    
    onWindowResize() {
        const width = window.innerWidth;
        const height = window.innerHeight;
        
        this.a3Scene.onResize(width, height);
        this.a4Scene.onResize(width, height);
        
        this.renderer.setSize(width, height);
    }
    
    animate() {
        requestAnimationFrame(() => this.animate());
        
        const delta = this.clock.getDelta();
        
        // Update active scene
        this.activeScene.update(delta);
        
        // Render active scene
        this.activeScene.render(this.renderer);
    }
}

// Start the application
new Application();
