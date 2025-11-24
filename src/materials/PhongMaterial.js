import * as THREE from 'three';

// Phong Shading: Lighting calculated per fragment in fragment shader
export class PhongMaterial extends THREE.ShaderMaterial {
    constructor(lights, shininess = 30, diffuseIntensity = 0.7, specularIntensity = 0.5) {
        const vertexShader = `
            varying vec3 vWorldPosition;
            varying vec3 vWorldNormal;
            varying vec2 vUv;
            
            void main() {
                vUv = uv;
                
                // Transform to world space
                vec4 worldPosition = modelMatrix * vec4(position, 1.0);
                vWorldPosition = worldPosition.xyz;
                vWorldNormal = normalize(mat3(modelMatrix) * normal);
                
                gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
            }
        `;
        
        const fragmentShader = `
            varying vec3 vWorldPosition;
            varying vec3 vWorldNormal;
            varying vec2 vUv;
            
            uniform vec3 uLightPositions[3];
            uniform vec3 uLightColors[3];
            uniform bool uLightEnabled[3];
            uniform vec3 uCameraPosition;
            uniform float uShininess;
            uniform float uDiffuseIntensity;
            uniform float uSpecularIntensity;
            uniform vec3 uAmbient;
            uniform bool uUseTexture;
            uniform sampler2D uTexture;
            uniform int uMappingMode;
            
            vec2 sphericalMapping(vec3 normal) {
                float u = 0.5 + atan(normal.z, normal.x) / (2.0 * 3.14159265359);
                float v = 0.5 - asin(normal.y) / 3.14159265359;
                return vec2(u, v);
            }
            
            vec2 cylindricalMapping(vec3 normal) {
                float u = 0.5 + atan(normal.z, normal.x) / (2.0 * 3.14159265359);
                float v = (normal.y + 1.0) * 0.5;
                return vec2(u, v);
            }
            
            void main() {
                vec3 normal = normalize(vWorldNormal);
                vec3 viewDir = normalize(uCameraPosition - vWorldPosition);
                
                // Initialize with ambient
                vec3 color = uAmbient;
                
                // Calculate lighting per fragment (Blinn-Phong model)
                for(int i = 0; i < 3; i++) {
                    if(uLightEnabled[i]) {
                        vec3 lightDir = normalize(uLightPositions[i] - vWorldPosition);
                        
                        // Diffuse component
                        float diffuse = max(dot(normal, lightDir), 0.0);
                        
                        // Blinn-Phong specular
                        vec3 halfDir = normalize(lightDir + viewDir);
                        float specAngle = max(dot(normal, halfDir), 0.0);
                        float specular = pow(specAngle, uShininess);
                        
                        // Attenuation
                        float distance = length(uLightPositions[i] - vWorldPosition);
                        float attenuation = 1.0 / (1.0 + 0.01 * distance + 0.001 * distance * distance);
                        
                        color += uLightColors[i] * attenuation * (
                            uDiffuseIntensity * diffuse + 
                            uSpecularIntensity * specular
                        );
                    }
                }
                
                vec3 finalColor = clamp(color, 0.0, 1.0);
                
                // Apply texture if enabled
                if(uUseTexture) {
                    vec2 texCoord;
                    if(uMappingMode == 0) {
                        // Spherical mapping
                        texCoord = sphericalMapping(normal);
                    } else {
                        // Cylindrical mapping
                        texCoord = cylindricalMapping(normal);
                    }
                    vec4 texColor = texture2D(uTexture, texCoord);
                    finalColor *= texColor.rgb;
                }
                
                gl_FragColor = vec4(finalColor, 1.0);
            }
        `;
        
        // Prepare light data
        const lightPositions = [];
        const lightColors = [];
        const lightEnabled = [];
        
        for (let i = 0; i < 3; i++) {
            if (i < lights.length) {
                lightPositions.push(lights[i].position);
                lightColors.push(lights[i].color);
                lightEnabled.push(true);
            } else {
                lightPositions.push(new THREE.Vector3());
                lightColors.push(new THREE.Color(0x000000));
                lightEnabled.push(false);
            }
        }
        
        super({
            uniforms: {
                uLightPositions: { value: lightPositions },
                uLightColors: { value: lightColors },
                uLightEnabled: { value: lightEnabled },
                uCameraPosition: { value: new THREE.Vector3() },
                uShininess: { value: shininess },
                uDiffuseIntensity: { value: diffuseIntensity },
                uSpecularIntensity: { value: specularIntensity },
                uAmbient: { value: new THREE.Color(0x202020) },
                uUseTexture: { value: false },
                uTexture: { value: null },
                uMappingMode: { value: 0 }
            },
            vertexShader,
            fragmentShader
        });
        
        this.lights = lights;
    }
}
