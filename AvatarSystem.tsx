import React, { useRef, useEffect, useState, Suspense } from 'react';
import { Canvas, useFrame, useLoader } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Environment, Text, Html } from '@react-three/drei';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader';

// ============================================================================
// 🎭 ADVANCED 3D AVATAR SYSTEM v3.0 - REVOLUTIONARY AVATAR ENGINE 🎭
// ============================================================================

export interface AvatarConfig {
  id: string;
  name: string;
  gender: 'male' | 'female' | 'non-binary';
  ethnicity: 'caucasian' | 'african' | 'asian' | 'hispanic' | 'mixed' | 'other';
  age: number;
  
  // Physical Features
  body: {
    height: number; // 0.8 - 1.2 (relative scale)
    build: 'slim' | 'average' | 'athletic' | 'heavy';
    skinTone: string; // hex color
  };
  
  face: {
    shape: 'oval' | 'round' | 'square' | 'heart' | 'diamond';
    eyeColor: string;
    eyeShape: 'almond' | 'round' | 'hooded' | 'upturned';
    noseShape: 'straight' | 'button' | 'aquiline' | 'broad';
    lipShape: 'thin' | 'medium' | 'full';
    jawline: 'soft' | 'defined' | 'strong';
    cheekbones: 'subtle' | 'prominent' | 'high';
  };
  
  hair: {
    style: 'short' | 'medium' | 'long' | 'curly' | 'straight' | 'wavy' | 'bald';
    color: string;
    texture: 'fine' | 'thick' | 'coarse';
  };
  
  // Clothing & Style
  outfit: {
    style: 'casual' | 'business' | 'formal' | 'creative' | 'trendy';
    colors: string[];
    accessories: string[];
  };
  
  // Personality Traits (affects animations)
  personality: {
    confidence: number; // 0-100
    energy: number;
    friendliness: number;
    professionalism: number;
    creativity: number;
  };
  
  // Relationship Status
  relationshipLevel: number; // -100 to 100
  lastInteraction: Date;
  mood: 'happy' | 'neutral' | 'sad' | 'angry' | 'excited' | 'nervous';
  
  // Career Info
  position: string;
  department: string;
  seniority: number;
}

interface Avatar3DProps {
  config: AvatarConfig;
  showRelationship?: boolean;
  interactive?: boolean;
  size?: 'small' | 'medium' | 'large';
  animation?: 'idle' | 'talking' | 'working' | 'walking' | 'celebrating';
}

// 3D Avatar Component
function Avatar3D({ config, showRelationship = true, interactive = true, size = 'medium', animation = 'idle' }: Avatar3DProps) {
  const meshRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);
  const [clicked, setClicked] = useState(false);
  
  // Animation state
  useFrame((state, delta) => {
    if (!meshRef.current) return;
    
    // Breathing animation
    const breathingScale = 1 + Math.sin(state.clock.elapsedTime * 2) * 0.02;
    meshRef.current.scale.y = breathingScale;
    
    // Personality-based idle movements
    if (animation === 'idle') {
      const confidence = config.personality.confidence / 100;
      const energy = config.personality.energy / 100;
      
      // Subtle swaying based on personality
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * energy) * (0.1 * (1 - confidence));
      meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 1.5) * 0.05 * energy;
    }
    
    // Relationship-based color shifting
    const relationshipHue = (config.relationshipLevel + 100) / 200; // 0 to 1
    if (meshRef.current.children[0] && 'material' in meshRef.current.children[0]) {
      const material = meshRef.current.children[0].material as THREE.MeshStandardMaterial;
      material.emissive.setHSL(relationshipHue * 0.3, 0.5, hovered ? 0.2 : 0.1);
    }
  });
  
  const sizeScale = size === 'small' ? 0.7 : size === 'large' ? 1.3 : 1.0;
  
  return (
    <group
      ref={meshRef}
      scale={[sizeScale, sizeScale, sizeScale]}
      onPointerOver={() => interactive && setHovered(true)}
      onPointerOut={() => interactive && setHovered(false)}
      onClick={() => interactive && setClicked(!clicked)}
    >
      {/* Base Avatar Mesh */}
      <AvatarMesh config={config} />
      
      {/* Relationship Indicator */}
      {showRelationship && (
        <RelationshipIndicator 
          level={config.relationshipLevel}
          position={[0, 2.5, 0]}
          visible={hovered || clicked}
        />
      )}
      
      {/* Mood Indicator */}
      <MoodIndicator 
        mood={config.mood}
        position={[0, 2.2, 0]}
        visible={hovered}
      />
      
      {/* Info Panel */}
      {clicked && (
        <Html position={[1.5, 1, 0]} style={{ pointerEvents: 'none' }}>
          <AvatarInfoPanel config={config} />
        </Html>
      )}
      
      {/* Particle Effects for Special Moods */}
      {(config.mood === 'excited' || config.mood === 'happy') && (
        <ParticleSystem type="sparkles" />
      )}
    </group>
  );
}

// Avatar Mesh Generator
function AvatarMesh({ config }: { config: AvatarConfig }) {
  const bodyGeometry = useRef<THREE.CapsuleGeometry>();
  const headGeometry = useRef<THREE.SphereGeometry>();
  
  // Generate body based on build type
  const getBodyDimensions = () => {
    switch (config.body.build) {
      case 'slim': return { radiusTop: 0.3, radiusBottom: 0.25, height: 1.8 };
      case 'athletic': return { radiusTop: 0.4, radiusBottom: 0.35, height: 1.9 };
      case 'heavy': return { radiusTop: 0.5, radiusBottom: 0.45, height: 1.75 };
      default: return { radiusTop: 0.35, radiusBottom: 0.3, height: 1.8 };
    }
  };
  
  const bodyDims = getBodyDimensions();
  
  return (
    <group>
      {/* Body */}
      <mesh position={[0, 0, 0]}>
        <capsuleGeometry args={[bodyDims.radiusTop, bodyDims.height, 8, 16]} />
        <meshStandardMaterial 
          color={config.body.skinTone}
          roughness={0.8}
          metalness={0.1}
        />
      </mesh>
      
      {/* Head */}
      <mesh position={[0, bodyDims.height * 0.6, 0]}>
        <sphereGeometry args={[0.35, 16, 16]} />
        <meshStandardMaterial 
          color={config.body.skinTone}
          roughness={0.8}
          metalness={0.1}
        />
      </mesh>
      
      {/* Hair */}
      <HairComponent config={config} headPosition={[0, bodyDims.height * 0.6, 0]} />
      
      {/* Eyes */}
      <EyesComponent config={config} headPosition={[0, bodyDims.height * 0.6, 0]} />
      
      {/* Outfit */}
      <OutfitComponent config={config} bodyDims={bodyDims} />
    </group>
  );
}

// Hair Component
function HairComponent({ config, headPosition }: { config: AvatarConfig; headPosition: number[] }) {
  if (config.hair.style === 'bald') return null;
  
  const getHairGeometry = () => {
    switch (config.hair.style) {
      case 'short':
        return <sphereGeometry args={[0.37, 12, 12]} />;
      case 'medium':
        return <sphereGeometry args={[0.42, 12, 12]} />;
      case 'long':
        return <capsuleGeometry args={[0.4, 0.8, 8, 12]} />;
      default:
        return <sphereGeometry args={[0.37, 12, 12]} />;
    }
  };
  
  return (
    <mesh position={[headPosition[0], headPosition[1] + 0.1, headPosition[2]]}>
      {getHairGeometry()}
      <meshStandardMaterial 
        color={config.hair.color}
        roughness={0.9}
        metalness={0.0}
      />
    </mesh>
  );
}

// Eyes Component
function EyesComponent({ config, headPosition }: { config: AvatarConfig; headPosition: number[] }) {
  return (
    <group>
      {/* Left Eye */}
      <mesh position={[headPosition[0] - 0.12, headPosition[1] + 0.05, headPosition[2] + 0.25]}>
        <sphereGeometry args={[0.06, 8, 8]} />
        <meshStandardMaterial color="white" />
      </mesh>
      <mesh position={[headPosition[0] - 0.12, headPosition[1] + 0.05, headPosition[2] + 0.28]}>
        <sphereGeometry args={[0.04, 8, 8]} />
        <meshStandardMaterial color={config.face.eyeColor} />
      </mesh>
      
      {/* Right Eye */}
      <mesh position={[headPosition[0] + 0.12, headPosition[1] + 0.05, headPosition[2] + 0.25]}>
        <sphereGeometry args={[0.06, 8, 8]} />
        <meshStandardMaterial color="white" />
      </mesh>
      <mesh position={[headPosition[0] + 0.12, headPosition[1] + 0.05, headPosition[2] + 0.28]}>
        <sphereGeometry args={[0.04, 8, 8]} />
        <meshStandardMaterial color={config.face.eyeColor} />
      </mesh>
    </group>
  );
}

// Outfit Component
function OutfitComponent({ config, bodyDims }: { config: AvatarConfig; bodyDims: any }) {
  const getOutfitColor = () => {
    switch (config.outfit.style) {
      case 'business': return '#1a365d';
      case 'formal': return '#000000';
      case 'casual': return '#4a5568';
      case 'creative': return '#9f7aea';
      default: return config.outfit.colors[0] || '#4a5568';
    }
  };
  
  return (
    <group>
      {/* Shirt/Top */}
      <mesh position={[0, bodyDims.height * 0.2, 0]}>
        <capsuleGeometry args={[bodyDims.radiusTop + 0.05, bodyDims.height * 0.6, 8, 12]} />
        <meshStandardMaterial 
          color={getOutfitColor()}
          roughness={0.7}
          metalness={0.1}
        />
      </mesh>
      
      {/* Pants/Bottom */}
      <mesh position={[0, -bodyDims.height * 0.3, 0]}>
        <capsuleGeometry args={[bodyDims.radiusBottom + 0.03, bodyDims.height * 0.4, 8, 12]} />
        <meshStandardMaterial 
          color={getOutfitColor()}
          roughness={0.8}
          metalness={0.0}
        />
      </mesh>
    </group>
  );
}

// Relationship Indicator
function RelationshipIndicator({ level, position, visible }: { level: number; position: number[]; visible: boolean }) {
  if (!visible) return null;
  
  const getColor = () => {
    if (level > 50) return '#22c55e'; // Green
    if (level > 0) return '#3b82f6'; // Blue
    if (level > -50) return '#f59e0b'; // Yellow
    return '#ef4444'; // Red
  };
  
  const getIcon = () => {
    if (level > 70) return '💚';
    if (level > 30) return '😊';
    if (level > -30) return '😐';
    return '😠';
  };
  
  return (
    <group position={position}>
      <Html center>
        <div className="bg-black/80 text-white px-3 py-1 rounded-full text-sm flex items-center gap-2">
          <span>{getIcon()}</span>
          <span>{level > 0 ? '+' : ''}{level}</span>
        </div>
      </Html>
    </group>
  );
}

// Mood Indicator
function MoodIndicator({ mood, position, visible }: { mood: string; position: number[]; visible: boolean }) {
  if (!visible) return null;
  
  const getMoodEmoji = () => {
    switch (mood) {
      case 'happy': return '😊';
      case 'excited': return '🤩';
      case 'sad': return '😢';
      case 'angry': return '😠';
      case 'nervous': return '😰';
      default: return '😐';
    }
  };
  
  return (
    <group position={position}>
      <Html center>
        <div className="text-2xl">{getMoodEmoji()}</div>
      </Html>
    </group>
  );
}

// Particle System
function ParticleSystem({ type }: { type: 'sparkles' | 'hearts' | 'stars' }) {
  const particlesRef = useRef<THREE.Points>(null);
  
  useFrame((state, delta) => {
    if (particlesRef.current) {
      particlesRef.current.rotation.y += delta * 0.5;
    }
  });
  
  const particleCount = 20;
  const positions = new Float32Array(particleCount * 3);
  
  for (let i = 0; i < particleCount; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 2;
    positions[i * 3 + 1] = Math.random() * 3;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 2;
  }
  
  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particleCount}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#ffd700"
        size={0.05}
        transparent
        opacity={0.8}
      />
    </points>
  );
}

// Avatar Info Panel
function AvatarInfoPanel({ config }: { config: AvatarConfig }) {
  return (
    <div className="bg-black/90 text-white p-4 rounded-lg border border-gray-600 min-w-64">
      <h3 className="text-lg font-bold mb-2">{config.name}</h3>
      <div className="space-y-2 text-sm">
        <div className="flex justify-between">
          <span>Position:</span>
          <span className="text-blue-400">{config.position}</span>
        </div>
        <div className="flex justify-between">
          <span>Department:</span>
          <span className="text-green-400">{config.department}</span>
        </div>
        <div className="flex justify-between">
          <span>Relationship:</span>
          <span className={config.relationshipLevel > 0 ? 'text-green-400' : 'text-red-400'}>
            {config.relationshipLevel > 0 ? '+' : ''}{config.relationshipLevel}
          </span>
        </div>
        <div className="flex justify-between">
          <span>Mood:</span>
          <span className="capitalize text-yellow-400">{config.mood}</span>
        </div>
        
        <div className="mt-3 pt-2 border-t border-gray-600">
          <h4 className="font-semibold mb-1">Personality</h4>
          <div className="grid grid-cols-2 gap-1 text-xs">
            <div>Confidence: {config.personality.confidence}%</div>
            <div>Energy: {config.personality.energy}%</div>
            <div>Friendly: {config.personality.friendliness}%</div>
            <div>Professional: {config.personality.professionalism}%</div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Main Avatar System Component
export function AvatarSystem({ 
  config, 
  showRelationship = true, 
  interactive = true, 
  size = 'medium',
  animation = 'idle',
  environment = 'studio'
}: Avatar3DProps & { environment?: 'studio' | 'office' | 'outdoor' }) {
  return (
    <div className="w-full h-full">
      <Canvas>
        <PerspectiveCamera makeDefault position={[0, 0, 4]} />
        
        {/* Lighting */}
        <ambientLight intensity={0.4} />
        <directionalLight position={[10, 10, 5]} intensity={0.8} />
        <pointLight position={[-10, -10, -5]} intensity={0.3} />
        
        {/* Environment */}
        <Environment preset={environment === 'office' ? 'city' : environment === 'outdoor' ? 'park' : 'studio'} />
        
        {/* Avatar */}
        <Suspense fallback={null}>
          <Avatar3D 
            config={config}
            showRelationship={showRelationship}
            interactive={interactive}
            size={size}
            animation={animation}
          />
        </Suspense>
        
        {/* Controls */}
        {interactive && <OrbitControls enablePan={false} enableZoom={true} />}
      </Canvas>
    </div>
  );
}

// Avatar Generator Utility
export class AvatarGenerator {
  static generateRandomAvatar(name: string, role: string): AvatarConfig {
    const genders = ['male', 'female', 'non-binary'];
    const ethnicities = ['caucasian', 'african', 'asian', 'hispanic', 'mixed'];
    const builds = ['slim', 'average', 'athletic', 'heavy'];
    const hairStyles = ['short', 'medium', 'long', 'curly', 'straight', 'wavy'];
    const outfitStyles = ['casual', 'business', 'formal', 'creative', 'trendy'];
    const moods = ['happy', 'neutral', 'sad', 'angry', 'excited', 'nervous'];
    
    return {
      id: `avatar_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      name,
      gender: genders[Math.floor(Math.random() * genders.length)] as any,
      ethnicity: ethnicities[Math.floor(Math.random() * ethnicities.length)] as any,
      age: Math.floor(Math.random() * 40) + 20,
      
      body: {
        height: 0.8 + Math.random() * 0.4,
        build: builds[Math.floor(Math.random() * builds.length)] as any,
        skinTone: this.generateSkinTone()
      },
      
      face: {
        shape: 'oval',
        eyeColor: this.generateEyeColor(),
        eyeShape: 'almond',
        noseShape: 'straight',
        lipShape: 'medium',
        jawline: 'soft',
        cheekbones: 'subtle'
      },
      
      hair: {
        style: hairStyles[Math.floor(Math.random() * hairStyles.length)] as any,
        color: this.generateHairColor(),
        texture: 'fine'
      },
      
      outfit: {
        style: outfitStyles[Math.floor(Math.random() * outfitStyles.length)] as any,
        colors: [this.generateClothingColor()],
        accessories: []
      },
      
      personality: {
        confidence: Math.floor(Math.random() * 100),
        energy: Math.floor(Math.random() * 100),
        friendliness: Math.floor(Math.random() * 100),
        professionalism: Math.floor(Math.random() * 100),
        creativity: Math.floor(Math.random() * 100)
      },
      
      relationshipLevel: Math.floor(Math.random() * 200) - 100,
      lastInteraction: new Date(),
      mood: moods[Math.floor(Math.random() * moods.length)] as any,
      
      position: role,
      department: 'Hotel Operations',
      seniority: Math.floor(Math.random() * 10) + 1
    };
  }
  
  private static generateSkinTone(): string {
    const tones = ['#F5DEB3', '#DEB887', '#D2B48C', '#CD853F', '#A0522D', '#8B4513'];
    return tones[Math.floor(Math.random() * tones.length)];
  }
  
  private static generateEyeColor(): string {
    const colors = ['#4A90E2', '#8B4513', '#228B22', '#A0522D', '#2F4F4F'];
    return colors[Math.floor(Math.random() * colors.length)];
  }
  
  private static generateHairColor(): string {
    const colors = ['#000000', '#8B4513', '#D2691E', '#FFD700', '#A0522D', '#696969'];
    return colors[Math.floor(Math.random() * colors.length)];
  }
  
  private static generateClothingColor(): string {
    const colors = ['#1a365d', '#2d3748', '#4a5568', '#9f7aea', '#38a169', '#d69e2e'];
    return colors[Math.floor(Math.random() * colors.length)];
  }
}

export type { AvatarConfig };