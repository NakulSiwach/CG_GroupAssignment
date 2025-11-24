/**
 * Controls Manager
 * Handles all keyboard and mouse interactions
 */
export class ControlsManager {
    constructor(app) {
        this.app = app;
        this.setupKeyboardControls();
        this.setupMouseControls();
    }
    
    setupKeyboardControls() {
        window.addEventListener('keydown', (e) => {
            const key = e.key.toLowerCase();
            
            // Get active scene
            const scene = this.app.activeScene;
            const isA3 = this.app.currentMode === 'A3';
            
            // A3 Controls
            if (isA3) {
                switch(key) {
                    case 's':
                        scene.toggleShading();
                        break;
                    case '1':
                        scene.toggleLight(0);
                        break;
                    case '2':
                        scene.toggleLight(1);
                        break;
                    case '3':
                        scene.toggleLight(2);
                        break;
                    case 'l':
                        scene.toggleAllLights();
                        break;
                    case 't':
                        scene.cycleTexture();
                        break;
                    case 'm':
                        scene.cycleMapping();
                        break;
                    case 'k':
                        scene.adjustShininess(5);
                        break;
                    case 'j':
                        scene.adjustShininess(-5);
                        break;
                    case 'd':
                        scene.adjustDiffuse(0.05);
                        break;
                    case 'f':
                        scene.adjustDiffuse(-0.05);
                        break;
                    case 'r':
                        scene.adjustSpecular(0.05);
                        break;
                    case 'e':
                        scene.adjustSpecular(-0.05);
                        break;
                }
            }
            
            // A4 Controls
            if (!isA3) {
                switch(key) {
                    case ' ':
                        e.preventDefault();
                        scene.toggleAnimation();
                        break;
                    case 'enter':
                        scene.resetAnimation();
                        break;
                    case 'c':
                        scene.toggleCameraMode();
                        this.app.updateCameraDisplay();
                        break;
                    case '4':
                        scene.toggleLight('fixed');
                        break;
                    case '5':
                        scene.toggleLight('directional');
                        break;
                    case '6':
                        scene.toggleLight('moving');
                        break;
                    case 'arrowleft':
                        e.preventDefault();
                        scene.rotateCameraVertical(-0.1);
                        break;
                    case 'arrowright':
                        e.preventDefault();
                        scene.rotateCameraVertical(0.1);
                        break;
                }
            }
            
            // Arrow keys for camera rotation (both modes)
            switch(key) {
                case 'arrowup':
                    e.preventDefault();
                    this.rotateCameraUp();
                    break;
                case 'arrowdown':
                    e.preventDefault();
                    this.rotateCameraDown();
                    break;
                case 'arrowleft':
                    if (isA3) {
                        e.preventDefault();
                        this.rotateCameraLeft();
                    }
                    break;
                case 'arrowright':
                    if (isA3) {
                        e.preventDefault();
                        this.rotateCameraRight();
                    }
                    break;
            }
        });
    }
    
    setupMouseControls() {
        const canvas = this.app.renderer.domElement;
        
        // Mouse wheel for zoom
        canvas.addEventListener('wheel', (e) => {
            e.preventDefault();
            
            const scene = this.app.activeScene;
            if (scene.controls) {
                // OrbitControls handles this automatically
            }
        });
    }
    
    rotateCameraUp() {
        const scene = this.app.activeScene;
        if (scene.controls) {
            const camera = scene.camera || scene.activeCamera;
            camera.position.y += 0.5;
        }
    }
    
    rotateCameraDown() {
        const scene = this.app.activeScene;
        if (scene.controls) {
            const camera = scene.camera || scene.activeCamera;
            camera.position.y -= 0.5;
        }
    }
    
    rotateCameraLeft() {
        const scene = this.app.activeScene;
        if (scene.controls) {
            const camera = scene.camera || scene.activeCamera;
            const angle = -0.1;
            const x = camera.position.x;
            const z = camera.position.z;
            camera.position.x = x * Math.cos(angle) - z * Math.sin(angle);
            camera.position.z = x * Math.sin(angle) + z * Math.cos(angle);
        }
    }
    
    rotateCameraRight() {
        const scene = this.app.activeScene;
        if (scene.controls) {
            const camera = scene.camera || scene.activeCamera;
            const angle = 0.1;
            const x = camera.position.x;
            const z = camera.position.z;
            camera.position.x = x * Math.cos(angle) - z * Math.sin(angle);
            camera.position.z = x * Math.sin(angle) + z * Math.cos(angle);
        }
    }
}
