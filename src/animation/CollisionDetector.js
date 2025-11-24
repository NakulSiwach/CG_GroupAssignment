import * as THREE from 'three';

/**
 * Collision Detection for Rube Goldberg Machine
 */
export class CollisionDetector {
    constructor() {
        this.collisionThreshold = 0.1;
    }
    
    /**
     * Check if two spheres are colliding
     */
    checkSphereCollision(obj1, obj2) {
        const distance = obj1.position.distanceTo(obj2.position);
        
        // Get radii from geometry
        const radius1 = this.getRadius(obj1);
        const radius2 = this.getRadius(obj2);
        
        return distance < (radius1 + radius2);
    }
    
    /**
     * Check if a sphere collides with a box
     */
    checkSphereBoxCollision(sphere, box) {
        const sphereRadius = this.getRadius(sphere);
        const boxSize = this.getBoxSize(box);
        
        // Get closest point on box to sphere
        const spherePos = sphere.position;
        const boxPos = box.position;
        
        const closestX = Math.max(
            boxPos.x - boxSize.x / 2,
            Math.min(spherePos.x, boxPos.x + boxSize.x / 2)
        );
        const closestY = Math.max(
            boxPos.y - boxSize.y / 2,
            Math.min(spherePos.y, boxPos.y + boxSize.y / 2)
        );
        const closestZ = Math.max(
            boxPos.z - boxSize.z / 2,
            Math.min(spherePos.z, boxPos.z + boxSize.z / 2)
        );
        
        const distance = Math.sqrt(
            Math.pow(spherePos.x - closestX, 2) +
            Math.pow(spherePos.y - closestY, 2) +
            Math.pow(spherePos.z - closestZ, 2)
        );
        
        return distance < sphereRadius;
    }
    
    /**
     * Check if object is on a ramp/platform
     */
    checkOnRamp(object, ramp) {
        // Simplified check - is object near ramp height and within bounds
        const objPos = object.position;
        const rampPos = ramp.position;
        
        // Get ramp's rotated bounds
        const rampRotation = ramp.rotation;
        
        // For simplified physics, check if within X and Z bounds
        const xDist = Math.abs(objPos.x - rampPos.x);
        const zDist = Math.abs(objPos.z - rampPos.z);
        
        return xDist < 1.5 && zDist < 4 && objPos.y > rampPos.y - 1 && objPos.y < rampPos.y + 5;
    }
    
    /**
     * Get radius of a sphere object
     */
    getRadius(obj) {
        if (obj.geometry && obj.geometry.parameters) {
            return obj.geometry.parameters.radius || 0.5;
        }
        return 0.5;
    }
    
    /**
     * Get size of a box object
     */
    getBoxSize(obj) {
        if (obj.geometry && obj.geometry.parameters) {
            return {
                x: obj.geometry.parameters.width || 1,
                y: obj.geometry.parameters.height || 1,
                z: obj.geometry.parameters.depth || 1
            };
        }
        return { x: 1, y: 1, z: 1 };
    }
    
    /**
     * Calculate collision response for two spheres
     */
    calculateSphereCollisionResponse(obj1, obj2) {
        // Calculate collision normal
        const normal = new THREE.Vector3()
            .subVectors(obj2.position, obj1.position)
            .normalize();
        
        // Get velocities
        const v1 = obj1.userData.velocity || new THREE.Vector3();
        const v2 = obj2.userData.velocity || new THREE.Vector3();
        
        // Simple elastic collision (assuming equal mass)
        const relativeVelocity = v1.clone().sub(v2);
        const velocityAlongNormal = relativeVelocity.dot(normal);
        
        // Don't resolve if objects are separating
        if (velocityAlongNormal > 0) return;
        
        // Calculate impulse
        const restitution = 0.7; // Coefficient of restitution
        const impulse = (-(1 + restitution) * velocityAlongNormal) / 2;
        
        // Apply impulse
        const impulseVector = normal.clone().multiplyScalar(impulse);
        
        if (!obj2.userData.velocity) {
            obj2.userData.velocity = new THREE.Vector3();
        }
        
        obj2.userData.velocity.add(impulseVector);
        obj1.userData.velocity.sub(impulseVector);
        
        // Separate objects to prevent overlap
        const overlap = (this.getRadius(obj1) + this.getRadius(obj2)) - 
                       obj1.position.distanceTo(obj2.position);
        if (overlap > 0) {
            const separation = normal.clone().multiplyScalar(overlap / 2);
            obj1.position.sub(separation);
            obj2.position.add(separation);
        }
    }
    
    /**
     * Check if point is within bounds
     */
    isInBounds(position, bounds) {
        return position.x > bounds.min.x && position.x < bounds.max.x &&
               position.y > bounds.min.y && position.y < bounds.max.y &&
               position.z > bounds.min.z && position.z < bounds.max.z;
    }
}
