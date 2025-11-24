import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { PLYLoader } from 'three/examples/jsm/loaders/PLYLoader.js';
import { GouraudMaterial } from '../materials/GouraudMaterial.js';
import { PhongMaterial } from '../materials/PhongMaterial.js';
import { TextureGenerator } from '../utils/TextureGenerator.js';

export class A3Scene {
    constructor(renderer) {
        this.renderer = renderer;
        this.scene = new THREE.Scene();
        this.scene.background = new THREE.Color(0x1a1a1a);
        
        // Shading mode: 'gouraud' or 'phong'
        this.shadingMode = 'gouraud';
        
        // Texture mode: 'none', 'checker', 'wood'
        this.textureMode = 'none';
        
        // Texture mapping: 'spherical' or 'cylindrical'
        this.mappingMode = 'spherical';
        
        // Material properties
        this.materialProps = {
            shininess: 30,
            diffuseIntensity: 0.7,
            specularIntensity: 0.5
        };
        
        this.setupCamera();
        this.setupLights();
        this.setupModels();
        this.setupTextures();
    }
    
    setupCamera() {
        const aspect = window.innerWidth / window.innerHeight;
        this.camera = new THREE.PerspectiveCamera(60, aspect, 0.1, 1000);
        this.camera.position.set(0, 5, 15);
        this.camera.lookAt(0, 0, 0);
        
        // Setup orbit controls
        this.controls = new OrbitControls(this.camera, this.renderer.domElement);
        this.controls.enableDamping = true;
        this.controls.dampingFactor = 0.05;
        this.controls.minDistance = 5;
        this.controls.maxDistance = 50;
    }
    
    setupLights() {
        // Light sources array
        this.lights = [];
        this.lightHelpers = [];
        this.lightsVisible = true;
        
        // Light 1: White point light (left)
        const light1 = new THREE.PointLight(0xffffff, 1.5, 100);
        light1.position.set(-10, 8, 5);
        light1.castShadow = true;
        light1.userData.enabled = true;
        this.scene.add(light1);
        this.lights.push(light1);
        
        // Light 1 helper
        const helper1 = new THREE.Mesh(
            new THREE.SphereGeometry(0.3, 16, 16),
            new THREE.MeshBasicMaterial({ color: 0xffffff })
        );
        helper1.position.copy(light1.position);
        this.scene.add(helper1);
        this.lightHelpers.push(helper1);
        
        // Light 2: Blue-ish point light (right)
        const light2 = new THREE.PointLight(0x4488ff, 1.2, 100);
        light2.position.set(10, 8, 5);
        light2.castShadow = true;
        light2.userData.enabled = true;
        this.scene.add(light2);
        this.lights.push(light2);
        
        // Light 2 helper
        const helper2 = new THREE.Mesh(
            new THREE.SphereGeometry(0.3, 16, 16),
            new THREE.MeshBasicMaterial({ color: 0x4488ff })
        );
        helper2.position.copy(light2.position);
        this.scene.add(helper2);
        this.lightHelpers.push(helper2);
        
        // Light 3: Warm point light (front)
        const light3 = new THREE.PointLight(0xffaa44, 1.0, 100);
        light3.position.set(0, 6, 12);
        light3.castShadow = true;
        light3.userData.enabled = true;
        this.scene.add(light3);
        this.lights.push(light3);
        
        // Light 3 helper
        const helper3 = new THREE.Mesh(
            new THREE.SphereGeometry(0.3, 16, 16),
            new THREE.MeshBasicMaterial({ color: 0xffaa44})
        );
        helper3.position.copy(light3.position);
        this.scene.add(helper3);
        this.lightHelpers.push(helper3);
        
        // Ambient light for base illumination
        const ambient = new THREE.AmbientLight(0x404040, 0.3);
        this.scene.add(ambient);
    }
    
    setupModels() {
        this.models = [];
        
        // Since we can't load PLY files easily in this setup, 
        // we'll create procedural geometries that simulate different models
        
        // Model 1: Torus Knot (complex geometry)
        const geometry1 = new THREE.TorusKnotGeometry(2, 0.6, 100, 16);
        const material1 = this.createMaterial();
        const mesh1 = new THREE.Mesh(geometry1, material1);
        mesh1.position.set(-5, 2, 0);
        mesh1.castShadow = true;
        mesh1.receiveShadow = true;
        this.scene.add(mesh1);
        this.models.push(mesh1);
        
        // Model 2: Dodecahedron
        const geometry2 = new THREE.DodecahedronGeometry(2.5, 1);
        const material2 = this.createMaterial();
        const mesh2 = new THREE.Mesh(geometry2, material2);
        mesh2.position.set(5, 2, 0);
        mesh2.castShadow = true;
        mesh2.receiveShadow = true;
        this.scene.add(mesh2);
        this.models.push(mesh2);
        
        // Model 3: Sphere (for texture mapping demonstration)
        const geometry3 = new THREE.SphereGeometry(2, 64, 64);
        const material3 = this.createMaterial();
        const mesh3 = new THREE.Mesh(geometry3, material3);
        mesh3.position.set(0, 2, -5);
        mesh3.castShadow = true;
        mesh3.receiveShadow = true;
        this.scene.add(mesh3);
        this.models.push(mesh3);
        
        // Ground plane
        const groundGeometry = new THREE.PlaneGeometry(40, 40);
        const groundMaterial = new THREE.MeshStandardMaterial({ 
            color: 0x333333,
            roughness: 0.8,
            metalness: 0.2
        });
        const ground = new THREE.Mesh(groundGeometry, groundMaterial);
        ground.rotation.x = -Math.PI / 2;
        ground.position.y = -2;
        ground.receiveShadow = true;
        this.scene.add(ground);
    }
    
    setupTextures() {
        this.textureGenerator = new TextureGenerator();
        this.checkerTexture = this.textureGenerator.createCheckerboardTexture(512);
        this.woodTexture = this.textureGenerator.createWoodTexture(512);
    }
    
    createMaterial() {
        // Create Gouraud material by default
        return new GouraudMaterial(
            this.lights,
            this.materialProps.shininess,
            this.materialProps.diffuseIntensity,
            this.materialProps.specularIntensity
        );
    }
    
    updateMaterials() {
        this.models.forEach(model => {
            // Preserve old material properties if they exist
            const oldTexture = model.material.uniforms?.uTexture?.value || null;
            const oldUseTexture = model.material.uniforms?.uUseTexture?.value || false;
            
            // Create new material based on shading mode
            let newMaterial;
            if (this.shadingMode === 'gouraud') {
                newMaterial = new GouraudMaterial(
                    this.lights,
                    this.materialProps.shininess,
                    this.materialProps.diffuseIntensity,
                    this.materialProps.specularIntensity
                );
            } else {
                newMaterial = new PhongMaterial(
                    this.lights,
                    this.materialProps.shininess,
                    this.materialProps.diffuseIntensity,
                    this.materialProps.specularIntensity
                );
            }
            
            // Apply texture if active
            if (oldTexture && oldUseTexture) {
                newMaterial.uniforms.uTexture.value = oldTexture;
                newMaterial.uniforms.uUseTexture.value = true;
                newMaterial.uniforms.uMappingMode.value = this.mappingMode === 'spherical' ? 0 : 1;
            }
            
            // Dispose old material and apply new one
            model.material.dispose();
            model.material = newMaterial;
        });
        
        // Update UI
        document.getElementById('shading-mode').textContent = 
            this.shadingMode === 'gouraud' ? 'Gouraud' : 'Phong';
    }
    
    applyTexture() {
        let texture = null;
        
        if (this.textureMode === 'checker') {
            texture = this.checkerTexture;
        } else if (this.textureMode === 'wood') {
            texture = this.woodTexture;
        }
        
        this.models.forEach(model => {
            if (texture) {
                model.material.uniforms.uTexture.value = texture;
                model.material.uniforms.uUseTexture.value = true;
                model.material.uniforms.uMappingMode.value = this.mappingMode === 'spherical' ? 0 : 1;
            } else {
                model.material.uniforms.uUseTexture.value = false;
            }
        });
    }
    
    // Control methods
    toggleShading() {
        this.shadingMode = this.shadingMode === 'gouraud' ? 'phong' : 'gouraud';
        this.updateMaterials();
        console.log(`Shading mode: ${this.shadingMode}`);
    }
    
    cycleTexture() {
        const modes = ['none', 'checker', 'wood'];
        const currentIndex = modes.indexOf(this.textureMode);
        this.textureMode = modes[(currentIndex + 1) % modes.length];
        this.applyTexture();
        console.log(`Texture mode: ${this.textureMode}`);
    }
    
    cycleMapping() {
        this.mappingMode = this.mappingMode === 'spherical' ? 'cylindrical' : 'spherical';
        this.applyTexture();
        console.log(`Mapping mode: ${this.mappingMode}`);
    }
    
    toggleLight(index) {
        if (index >= 0 && index < this.lights.length) {
            const light = this.lights[index];
            light.userData.enabled = !light.userData.enabled;
            light.intensity = light.userData.enabled ? (index === 0 ? 1.5 : index === 1 ? 1.2 : 1.0) : 0;
            
            // Update all material uniforms
            this.models.forEach(model => {
                if (model.material.uniforms && model.material.uniforms.uLightEnabled) {
                    model.material.uniforms.uLightEnabled.value[index] = light.userData.enabled;
                }
            });
            
            console.log(`Light ${index + 1} ${light.userData.enabled ? 'ON' : 'OFF'}`);
        }
    }
    
    toggleAllLights() {
        this.lightsVisible = !this.lightsVisible;
        this.lightHelpers.forEach(helper => {
            helper.visible = this.lightsVisible;
        });
    }
    
    adjustShininess(delta) {
        this.materialProps.shininess = Math.max(1, Math.min(200, this.materialProps.shininess + delta));
        this.updateMaterials();
    }
    
    adjustDiffuse(delta) {
        this.materialProps.diffuseIntensity = Math.max(0, Math.min(1, this.materialProps.diffuseIntensity + delta));
        this.updateMaterials();
    }
    
    adjustSpecular(delta) {
        this.materialProps.specularIntensity = Math.max(0, Math.min(1, this.materialProps.specularIntensity + delta));
        this.updateMaterials();
    }
    
    resetCamera() {
        this.camera.position.set(0, 5, 15);
        this.controls.reset();
    }
    
    getCurrentCameraMode() {
        return 'Orbital';
    }
    
    onResize(width, height) {
        this.camera.aspect = width / height;
        this.camera.updateProjectionMatrix();
    }
    
    update(delta) {
        this.controls.update();
        
        // Slowly rotate models for demonstration
        this.models.forEach((model, index) => {
            model.rotation.y += delta * 0.2 * (index % 2 === 0 ? 1 : -1);
        });
    }
    
    render(renderer) {
        renderer.render(this.scene, this.camera);
    }
}
