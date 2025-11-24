import * as THREE from 'three';

/**
 * Quaternion utilities for smooth rotations
 * Reusable from A2
 */
export class QuaternionUtils {
    /**
     * Create quaternion from axis and angle
     */
    static fromAxisAngle(axis, angle) {
        const quaternion = new THREE.Quaternion();
        quaternion.setFromAxisAngle(axis, angle);
        return quaternion;
    }
    
    /**
     * Spherical linear interpolation between two quaternions
     */
    static slerp(q1, q2, t) {
        const result = new THREE.Quaternion();
        result.slerpQuaternions(q1, q2, t);
        return result;
    }
    
    /**
     * Multiply two quaternions
     */
    static multiply(q1, q2) {
        const result = new THREE.Quaternion();
        result.multiplyQuaternions(q1, q2);
        return result;
    }
    
    /**
     * Convert quaternion to Euler angles
     */
    static toEuler(quaternion) {
        const euler = new THREE.Euler();
        euler.setFromQuaternion(quaternion);
        return euler;
    }
    
    /**
     * Create quaternion from Euler angles
     */
    static fromEuler(euler) {
        const quaternion = new THREE.Quaternion();
        quaternion.setFromEuler(euler);
        return quaternion;
    }
    
    /**
     * Get rotation quaternion between two vectors
     */
    static fromVectors(from, to) {
        const quaternion = new THREE.Quaternion();
        quaternion.setFromUnitVectors(from.normalize(), to.normalize());
        return quaternion;
    }
    
    /**
     * Inverse of a quaternion
     */
    static inverse(quaternion) {
        const result = quaternion.clone();
        result.invert();
        return result;
    }
}
