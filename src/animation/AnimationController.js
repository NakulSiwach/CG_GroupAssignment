import * as THREE from 'three';
import { CollisionDetector } from './CollisionDetector.js';

/**
 * Animation Controller for Rube Goldberg Machine
 * Manages the chain reaction sequence
 */
export class AnimationController {
    constructor(sceneGraph, movingLight) {
        this.sceneGraph = sceneGraph;
        this.movingLight = movingLight;
        this.collisionDetector = new CollisionDetector();
        
        this.currentStep = 0;
        this.isRunning = false;
        this.activeObject = null;
        
        // Animation steps
        this.steps = [
            { name: 'triggerRoll', active: false, completed: false },
            { name: 'dominoFall', active: false, completed: false },
            { name: 'finalImpact', active: false, completed: false }
        ];
        
        // Physics constants
        this.gravity = new THREE.Vector3(0, -9.8, 0);
        this.friction = 0.98;
        
        // Domino fall tracker
        this.dominoFallIndex = 0;
    }
    
    start() {
        this.isRunning = true;
        this.currentStep = 0;
        this.steps[0].active = true;
        
        // Give initial velocity to trigger ball
        const trigger = this.sceneGraph.getObject('trigger');
        if (trigger) {
            trigger.userData.velocity = new THREE.Vector3(0, 0, 0);
            trigger.userData.hitDomino = false;
            this.activeObject = trigger;
        }
    }
    
    pause() {
        this.isRunning = false;
    }
    
    reset() {
        this.isRunning = false;
        this.currentStep = 0;
        this.dominoFallIndex = 0;
        this.dominoFallTimer = 0;
        this.activeObject = null;
        
        this.steps.forEach(step => {
            step.active = false;
            step.completed = false;
        });
        
        // Reset domino fall states
        const objects = this.sceneGraph.getAllObjects();
        if (objects.dominoes) {
            objects.dominoes.forEach(domino => {
                domino.userData.fallStarted = false;
                domino.userData.fallTime = 0;
            });
        }
        
        // Reset trigger ball collision state
        if (objects.trigger) {
            objects.trigger.userData.hitDomino = false;
        }
    }
    
    update(delta) {
        if (!this.isRunning) return;
        
        const objects = this.sceneGraph.getAllObjects();
        
        // Update active animations based on current step
        switch (this.currentStep) {
            case 0:
                this.animateTriggerRoll(delta, objects);
                break;
            case 1:
                this.animateDominoFall(delta, objects);
                break;
            case 2:
                this.animateFinalImpact(delta, objects);
                break;
        }
    }
    
    animateTriggerRoll(delta, objects) {
        const trigger = objects.trigger;
        if (!trigger) return;
        
        this.activeObject = trigger;
        
        const rampAngle = Math.PI / 6; // 30 degrees
        const ballRadius = 1.0;
        const rampCenterX = -35;
        const rampCenterY = 4;
        const rampLength = 14;
        const rampWidth = 3.5;
        
        // Check if ball is still on the ramp
        // Ramp extends from (rampCenterX - rampLength/2) to (rampCenterX + rampLength/2)
        const rampStartX = rampCenterX - rampLength / 2; // -42 (high end)
        const rampEndX = rampCenterX + rampLength / 2;   // -28 (low end)
        const onRamp = trigger.position.x >= rampStartX && trigger.position.x <= rampEndX && trigger.position.y > 2;
        
        if (onRamp) {
            // Ball is on ramp - roll down the slope (positive X direction, downward Y)
            const slopeAcceleration = 9.8 * Math.sin(rampAngle) * 1.5; // Increased by 50%
            trigger.userData.velocity.x += slopeAcceleration * delta; // Accelerate along X
            trigger.userData.velocity.z = 0; // Keep straight along X axis
            trigger.userData.velocity.y = 0; // Velocity Y controlled by ramp constraint
            trigger.userData.velocity.multiplyScalar(0.998); // Reduced friction for more speed
            
            // Update X position
            trigger.position.x += trigger.userData.velocity.x * delta;
            
            // Constrain to ramp surface (Y decreases as X increases)
            // Prevent ball from going through ramp surface
            const distFromRampCenter = trigger.position.x - rampCenterX;
            const rampSurfaceY = rampCenterY - distFromRampCenter * Math.tan(rampAngle);
            trigger.position.y = rampSurfaceY + ballRadius + 0.2; // Keep ball above surface with small margin
            trigger.position.z = 17; // Keep aligned with dominoes
        } else {
            // Ball left the ramp - apply normal gravity and continue rolling
            trigger.userData.velocity.add(this.gravity.clone().multiplyScalar(delta));
            trigger.userData.velocity.z = 0; // Keep straight
            
            trigger.position.add(trigger.userData.velocity.clone().multiplyScalar(delta));
            
            // Ground collision
            if (trigger.position.y <= ballRadius) {
                trigger.position.y = ballRadius;
                trigger.userData.velocity.y = 0;
                trigger.userData.velocity.multiplyScalar(0.98); // Rolling friction on ground
            }
        }
        
        // Rotate ball based on rolling along X axis
        const rollingSpeed = trigger.userData.velocity.x;
        trigger.rotation.z -= rollingSpeed * delta * 2; // Rotate around Z for X movement
        
        // Check collision with first domino
        if (objects.dominoes.length > 0 && !trigger.userData.hitDomino) {
            const firstDomino = objects.dominoes[0];
            const distance = Math.sqrt(
                Math.pow(trigger.position.x - firstDomino.position.x, 2) +
                Math.pow(trigger.position.z - firstDomino.position.z, 2)
            );
            // Ball hits domino when close enough (considering ball radius + domino width)
            if (distance < ballRadius + 1.5 && trigger.position.y <= 2.0) {
                console.log('Ball hit first domino!');
                // Stop ball from passing through
                trigger.userData.velocity.x = 0;
                trigger.userData.velocity.z = 0;
                trigger.userData.hitDomino = true;
                // Prevent ball from moving further
                trigger.position.x = firstDomino.position.x - 2.0; // Keep ball before domino
                this.advanceStep();
                this.dominoFallIndex = 0;
            }
        }
    }
    

    
    animateDominoFall(delta, objects) {
        const dominoes = objects.dominoes;
        if (dominoes.length === 0) return;
        
        console.log('Domino fall animation running, index:', this.dominoFallIndex);
        
        // Fall dominoes in sequence - slower for better visibility
        const fallSpeed = 3.0; // Slowed down for smoother animation
        const chainDelay = 0.12; // Slightly longer delay between dominoes
        
        // Track fall progress for smooth chaining
        if (!this.dominoFallTimer) this.dominoFallTimer = 0;
        this.dominoFallTimer += delta;
        
        for (let i = 0; i <= Math.min(this.dominoFallIndex, dominoes.length - 1); i++) {
            const domino = dominoes[i];
            if (!domino.userData.fallen) {
                if (!domino.userData.fallStarted) {
                    domino.userData.fallStarted = true;
                    domino.userData.fallTime = 0;
                }
                
                domino.userData.fallTime += delta;
                
                // Rotate domino sideways (around Z axis) in negative direction
                if (domino.rotation.z > -Math.PI / 2.2) {
                    domino.rotation.z -= fallSpeed * delta; // Faster rotation
                    // Smooth position adjustment as it falls
                    const fallProgress = Math.abs(domino.rotation.z) / (Math.PI / 2.2);
                    domino.position.y = 2.5 - fallProgress * 2.0;
                    domino.position.x -= delta * 1.2; // Faster X movement
                } else {
                    domino.userData.fallen = true;
                    domino.rotation.z = -Math.PI / 2.2;
                    
                    // Change color when fallen
                    domino.material.color.multiplyScalar(0.7);
                    domino.material.emissiveIntensity *= 0.5;
                }
            }
        }
        
        // Advance domino index faster for quicker chain reaction
        if (dominoes[this.dominoFallIndex]) {
            const currentDomino = dominoes[this.dominoFallIndex];
            if (currentDomino.userData.fallTime && currentDomino.userData.fallTime > chainDelay) {
                this.dominoFallIndex++;
            }
        }
        
        // Track active domino
        if (this.dominoFallIndex < dominoes.length) {
            this.activeObject = dominoes[this.dominoFallIndex];
        }
        
        // Check if all dominoes have fallen
        if (this.dominoFallIndex >= dominoes.length) {
            console.log('All dominoes fallen - triggering final impact');
            // Last domino triggers final target
            const lastDomino = dominoes[dominoes.length - 1];
            const target = objects.finalTrigger;
            if (target && lastDomino.userData.fallen) {
                this.advanceStep();
            }
        }
    }
    

    
    animateFinalImpact(delta, objects) {
        const finalTrigger = objects.finalTrigger;
        if (!finalTrigger) return;
        
        this.activeObject = finalTrigger;
        
        // Make target glow/pulsate when hit
        if (!finalTrigger.userData.hit) {
            finalTrigger.userData.hit = true;
            finalTrigger.userData.pulseTime = 0;
        }
        
        finalTrigger.userData.pulseTime += delta;
        const pulse = Math.sin(finalTrigger.userData.pulseTime * 5) * 0.5 + 0.5;
        finalTrigger.material.emissive.setHex(0x00ff00);
        finalTrigger.material.emissiveIntensity = pulse;
        
        // Animation complete after 3 seconds
        if (finalTrigger.userData.pulseTime > 3) {
            this.pause();
        }
    }
    
    advanceStep() {
        if (this.currentStep < this.steps.length - 1) {
            this.steps[this.currentStep].completed = true;
            this.steps[this.currentStep].active = false;
            this.currentStep++;
            this.steps[this.currentStep].active = true;
        }
    }
    
    getActiveObject() {
        return this.activeObject;
    }
    
    getCurrentStep() {
        return this.currentStep;
    }
}
