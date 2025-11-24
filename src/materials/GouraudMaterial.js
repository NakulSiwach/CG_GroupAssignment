import * as THREE from 'three';

// Gouraud Shading: Lighting calculated per vertex in vertex shader
export class GouraudMaterial extends THREE.ShaderMaterial {
    constructor(lights, shininess = 30, diffuseIntensity = 0.7, specularIntensity = 0.5) {
        const vertexShader = `
            varying vec3 vColor;
            varying vec2 vUv;
            
            uniform vec3 uLightPositions[3];
            uniform vec3 uLightColors[3];
            uniform bool uLightEnabled[3];
            uniform float uShininess;
            uniform float uDiffuseIntensity;
            uniform float uSpecularIntensity;
            uniform vec3 uAmbient;
            
            void main() {
                vUv = uv;
                
                // Transform vertex to world space
                vec4 worldPosition = modelMatrix * vec4(position, 1.0);
                vec3 worldNormal = normalize(mat3(modelMatrix) * normal);
                
                // Camera position in world space
                vec3 viewDir = normalize(cameraPosition - worldPosition.xyz);
                
                // Initialize color with ambient
                vec3 color = uAmbient;
                
                // Calculate lighting for each light source (Blinn-Phong model)
                for(int i = 0; i < 3; i++) {
                    if(uLightEnabled[i]) {
                        vec3 lightDir = normalize(uLightPositions[i] - worldPosition.xyz);
                        
                        // Diffuse component (Lambertian)
                        float diffuse = max(dot(worldNormal, lightDir), 0.0);
                        
                        // Blinn-Phong specular
                        vec3 halfDir = normalize(lightDir + viewDir);
                        float specAngle = max(dot(worldNormal, halfDir), 0.0);
                        float specular = pow(specAngle, uShininess);
                        
                        // Attenuation based on distance
                        float distance = length(uLightPositions[i] - worldPosition.xyz);
                        float attenuation = 1.0 / (1.0 + 0.01 * distance + 0.001 * distance * distance);
                        
                        color += uLightColors[i] * attenuation * (
                            uDiffuseIntensity * diffuse + 
                            uSpecularIntensity * specular
                        );
                    }
                }
                
                vColor = clamp(color, 0.0, 1.0);
                
                gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
            }
        `;
        
        const fragmentShader = `
            varying vec3 vColor;
            varying vec2 vUv;
            
            uniform bool uUseTexture;
            uniform sampler2D uTexture;
            uniform int uMappingMode; // 0: spherical, 1: cylindrical
            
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
                vec3 baseColor = vColor;
                
                if(uUseTexture) {
                    vec2 texCoord;
                    if(uMappingMode == 0) {
                        // Spherical mapping - approximate from UV
                        texCoord = vUv;
                    } else {
                        // Cylindrical mapping
                        texCoord = vUv;
                    }
                    vec4 texColor = texture2D(uTexture, texCoord);
                    baseColor *= texColor.rgb;
                }
                
                gl_FragColor = vec4(baseColor, 1.0);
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
