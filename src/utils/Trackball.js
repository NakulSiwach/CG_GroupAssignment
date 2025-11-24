import * as THREE from 'three';

/**
 * Trackball controller for intuitive 3D rotation
 * Based on virtual trackball algorithm
 */
export class Trackball {
    constructor(camera, domElement, radius = 1.0) {
        this.camera = camera;
        this.domElement = domElement;
        this.radius = radius;
        
        this.isRotating = false;
        this.previousPosition = new THREE.Vector2();
        this.currentPosition = new THREE.Vector2();
        
        this.rotationSpeed = 2.0;
        
        this.setupEventListeners();
    }
    
    setupEventListeners() {
        this.domElement.addEventListener('mousedown', (e) => this.onMouseDown(e));
        this.domElement.addEventListener('mousemove', (e) => this.onMouseMove(e));
        this.domElement.addEventListener('mouseup', (e) => this.onMouseUp(e));
        this.domElement.addEventListener('mouseleave', (e) => this.onMouseUp(e));
    }
    
    onMouseDown(event) {
        if (event.button === 0) { // Left mouse button
            this.isRotating = true;
            this.updatePosition(event, this.previousPosition);
        }
    }
    
    onMouseMove(event) {
        if (!this.isRotating) return;
        
        this.updatePosition(event, this.currentPosition);
        
        // Calculate rotation
        const deltaX = this.currentPosition.x - this.previousPosition.x;
        const deltaY = this.currentPosition.y - this.previousPosition.y;
        
        if (Math.abs(deltaX) > 0.001 || Math.abs(deltaY) > 0.001) {
            this.rotateCamera(deltaX, deltaY);
        }
        
        this.previousPosition.copy(this.currentPosition);
    }
    
    onMouseUp(event) {
        this.isRotating = false;
    }
    
    updatePosition(event, target) {
        const rect = this.domElement.getBoundingClientRect();
        target.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
        target.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
    }
    
    rotateCamera(deltaX, deltaY) {
        // Project mouse movement to trackball sphere
        const angle = Math.sqrt(deltaX * deltaX + deltaY * deltaY) * this.rotationSpeed;
        
        if (angle === 0) return;
        
        // Calculate rotation axis (perpendicular to mouse movement)
        const axis = new THREE.Vector3(-deltaY, deltaX, 0).normalize();
        
        // Transform axis to camera space
        const cameraAxis = axis.applyQuaternion(this.camera.quaternion);
        
        // Create rotation quaternion
        const quaternion = new THREE.Quaternion();
        quaternion.setFromAxisAngle(cameraAxis, angle);
        
        // Apply rotation to camera
        const position = this.camera.position.clone();
        position.applyQuaternion(quaternion);
        this.camera.position.copy(position);
        
        // Keep camera looking at origin
        this.camera.lookAt(0, 0, 0);
    }
    
    reset() {
        this.isRotating = false;
    }
}
