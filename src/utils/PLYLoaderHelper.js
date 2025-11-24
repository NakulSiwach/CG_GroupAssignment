import * as THREE from 'three';

/**
 * PLY File Loader Wrapper
 * Provides helper methods for loading PLY mesh files
 */
export class PLYLoaderHelper {
    constructor() {
        // Note: PLYLoader is imported from three/examples/jsm/loaders/PLYLoader.js
        this.loader = null;
    }
    
    /**
     * Load a PLY file and return a promise with the mesh
     * @param {string} url - URL to the PLY file
     * @param {Object} materialOptions - Material options for the mesh
     */
    async loadPLY(url, materialOptions = {}) {
        return new Promise((resolve, reject) => {
            // Dynamic import of PLYLoader
            import('three/examples/jsm/loaders/PLYLoader.js').then(({ PLYLoader }) => {
                this.loader = new PLYLoader();
                
                this.loader.load(
                    url,
                    (geometry) => {
                        // Compute normals if not present
                        if (!geometry.attributes.normal) {
                            geometry.computeVertexNormals();
                        }
                        
                        // Create material
                        const material = new THREE.MeshStandardMaterial({
                            color: materialOptions.color || 0xcccccc,
                            roughness: materialOptions.roughness || 0.5,
                            metalness: materialOptions.metalness || 0.3,
                            flatShading: materialOptions.flatShading || false
                        });
                        
                        // Create mesh
                        const mesh = new THREE.Mesh(geometry, material);
                        mesh.castShadow = true;
                        mesh.receiveShadow = true;
                        
                        // Center the geometry
                        geometry.center();
                        
                        resolve(mesh);
                    },
                    (progress) => {
                        const percentComplete = (progress.loaded / progress.total) * 100;
                        console.log(`Loading PLY: ${percentComplete.toFixed(2)}%`);
                    },
                    (error) => {
                        reject(error);
                    }
                );
            }).catch(reject);
        });
    }
    
    /**
     * Load multiple PLY files
     * @param {Array} urls - Array of URLs to PLY files
     */
    async loadMultiplePLY(urls, materialOptions = {}) {
        const promises = urls.map(url => this.loadPLY(url, materialOptions));
        return Promise.all(promises);
    }
    
    /**
     * Create a mesh from geometry with custom material
     */
    createMeshFromGeometry(geometry, material) {
        if (!geometry.attributes.normal) {
            geometry.computeVertexNormals();
        }
        
        const mesh = new THREE.Mesh(geometry, material);
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        
        return mesh;
    }
}

/**
 * Sample PLY files available online:
 * https://people.sc.fsu.edu/~jburkardt/data/ply/ply.html
 * 
 * Example usage:
 * const loader = new PLYLoaderHelper();
 * const mesh = await loader.loadPLY('models/bunny.ply', { color: 0xff6600 });
 * scene.add(mesh);
 */
