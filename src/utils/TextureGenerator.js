import * as THREE from 'three';

export class TextureGenerator {
    /**
     * Creates a procedural checkerboard texture
     * Based on the makeCheckImage function from OpenGL Red Book
     * @param {number} size - Texture resolution (power of 2)
     * @param {number} squares - Number of squares per side (default: 8)
     */
    createCheckerboardTexture(size = 512, squares = 8) {
        const squareSize = size / squares;
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        
        // Draw checkerboard pattern
        for (let i = 0; i < squares; i++) {
            for (let j = 0; j < squares; j++) {
                // Alternate between black and white
                const isEven = (i + j) % 2 === 0;
                ctx.fillStyle = isEven ? '#ffffff' : '#000000';
                ctx.fillRect(
                    i * squareSize,
                    j * squareSize,
                    squareSize,
                    squareSize
                );
            }
        }
        
        // Create Three.js texture from canvas
        const texture = new THREE.CanvasTexture(canvas);
        texture.wrapS = THREE.RepeatWrapping;
        texture.wrapT = THREE.RepeatWrapping;
        texture.minFilter = THREE.LinearMipMapLinearFilter;
        texture.magFilter = THREE.LinearFilter;
        
        return texture;
    }
    
    /**
     * Creates a procedural wood grain texture
     * @param {number} size - Texture resolution
     */
    createWoodTexture(size = 512) {
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        
        // Create wood-like gradient with rings
        const centerX = size / 2;
        const centerY = size / 2;
        
        // Base wood color
        ctx.fillStyle = '#8B4513';
        ctx.fillRect(0, 0, size, size);
        
        const imageData = ctx.getImageData(0, 0, size, size);
        const data = imageData.data;
        
        // Generate wood grain pattern
        for (let y = 0; y < size; y++) {
            for (let x = 0; x < size; x++) {
                const dx = x - centerX;
                const dy = y - centerY;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                // Create rings with some noise
                const angle = Math.atan2(dy, dx);
                const noise = Math.sin(angle * 7) * 3 + Math.sin(distance * 0.3) * 5;
                const ring = Math.sin((distance + noise) * 0.15) * 0.5 + 0.5;
                
                // Wood color variations
                const brown = 139 + ring * 60;
                const tan = 69 + ring * 40;
                const sienna = 19 + ring * 20;
                
                const idx = (y * size + x) * 4;
                data[idx] = brown;
                data[idx + 1] = tan;
                data[idx + 2] = sienna;
                data[idx + 3] = 255;
            }
        }
        
        ctx.putImageData(imageData, 0, 0);
        
        // Create Three.js texture
        const texture = new THREE.CanvasTexture(canvas);
        texture.wrapS = THREE.RepeatWrapping;
        texture.wrapT = THREE.RepeatWrapping;
        texture.minFilter = THREE.LinearMipMapLinearFilter;
        texture.magFilter = THREE.LinearFilter;
        
        return texture;
    }
    
    /**
     * Creates a domino-style checkerboard pattern
     * @param {number} size - Texture resolution
     */
    createDominoTexture(size = 512) {
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        
        // White background
        ctx.fillStyle = '#f0f0f0';
        ctx.fillRect(0, 0, size, size);
        
        // Draw domino dots
        const dotRadius = size / 20;
        const spacing = size / 4;
        
        ctx.fillStyle = '#000000';
        
        // Pattern of 6 dots like a die
        const positions = [
            [spacing, spacing],
            [spacing, size / 2],
            [spacing, size - spacing],
            [size - spacing, spacing],
            [size - spacing, size / 2],
            [size - spacing, size - spacing]
        ];
        
        positions.forEach(([x, y]) => {
            ctx.beginPath();
            ctx.arc(x, y, dotRadius, 0, Math.PI * 2);
            ctx.fill();
        });
        
        const texture = new THREE.CanvasTexture(canvas);
        texture.wrapS = THREE.RepeatWrapping;
        texture.wrapT = THREE.RepeatWrapping;
        
        return texture;
    }
}
