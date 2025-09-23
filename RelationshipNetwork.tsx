import React, { useRef, useEffect, useState, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, Text, Html, Line } from '@react-three/drei';
import * as THREE from 'three';
import { AvatarSystem, AvatarConfig, AvatarGenerator } from './AvatarSystem';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  Users, Heart, MessageCircle, Briefcase, Star, TrendingUp, 
  Network, Eye, Target, Award, Clock, Activity
} from 'lucide-react';

// ============================================================================
// 🌐 RELATIONSHIP NETWORK VISUALIZATION SYSTEM v2.0 🌐
// ============================================================================

export interface RelationshipData {
  id: string;
  name: string;
  avatar: AvatarConfig;
  relationshipLevel: number; // -100 to 100
  relationshipType: 'colleague' | 'supervisor' | 'subordinate' | 'client' | 'friend' | 'rival';
  interactions: InteractionHistory[];
  influence: number; // 0-100, how much they can affect your career
  trustLevel: number; // 0-100
  compatibility: number; // 0-100
  lastInteraction: Date;
  connectionStrength: number; // 0-1, affects visual connection thickness
  
  // Relationship dynamics
  dynamics: {
    respect: number;
    friendship: number;
    professional: number;
    romantic?: number;
    mentorship: number;
    rivalry: number;
  };
  
  // Communication preferences
  communication: {
    frequency: 'daily' | 'weekly' | 'monthly' | 'rarely';
    preferredMethod: 'face-to-face' | 'email' | 'phone' | 'text';
    responseTime: 'immediate' | 'quick' | 'slow' | 'delayed';
    formality: 'casual' | 'professional' | 'formal';
  };
  
  // Career impact
  careerImpact: {
    canPromote: boolean;
    canRecommend: boolean;
    hasConnections: boolean;
    industryReputation: number;
    mentorshipPotential: number;
  };
}

interface InteractionHistory {
  id: string;
  date: Date;
  type: 'conversation' | 'meeting' | 'email' | 'project' | 'social' | 'conflict';
  outcome: 'positive' | 'neutral' | 'negative';
  relationshipChange: number;
  description: string;
  location: string;
  duration: number; // minutes
  participants: string[];
  topics: string[];
  mood: 'professional' | 'casual' | 'tense' | 'friendly' | 'romantic';
}

interface NetworkNodeProps {
  relationship: RelationshipData;
  position: THREE.Vector3;
  isSelected: boolean;
  onSelect: (id: string) => void;
  playerPosition: THREE.Vector3;
}

// 3D Network Node Component
function NetworkNode({ relationship, position, isSelected, onSelect, playerPosition }: NetworkNodeProps) {
  const meshRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);
  
  // Calculate relationship color
  const getRelationshipColor = () => {
    const level = relationship.relationshipLevel;
    if (level > 70) return '#22c55e'; // Strong positive - Green
    if (level > 30) return '#3b82f6'; // Positive - Blue  
    if (level > -30) return '#f59e0b'; // Neutral - Yellow
    if (level > -70) return '#f97316'; // Negative - Orange
    return '#ef4444'; // Strong negative - Red
  };
  
  // Calculate node size based on influence
  const nodeSize = 0.3 + (relationship.influence / 100) * 0.4;
  
  useFrame((state, delta) => {
    if (!meshRef.current) return;
    
    // Gentle floating animation
    meshRef.current.position.y = position.y + Math.sin(state.clock.elapsedTime + position.x) * 0.1;
    
    // Pulse animation for high-influence contacts
    if (relationship.influence > 80) {
      const pulse = 1 + Math.sin(state.clock.elapsedTime * 3) * 0.1;
      meshRef.current.scale.setScalar(pulse);
    }
    
    // Rotation based on relationship dynamics
    meshRef.current.rotation.y += delta * (relationship.dynamics.friendship / 100) * 0.5;
  });
  
  return (
    <group
      ref={meshRef}
      position={position}
      onClick={() => onSelect(relationship.id)}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      {/* Main node sphere */}
      <mesh>
        <sphereGeometry args={[nodeSize, 16, 16]} />
        <meshStandardMaterial
          color={getRelationshipColor()}
          emissive={isSelected ? getRelationshipColor() : '#000000'}
          emissiveIntensity={isSelected ? 0.3 : hovered ? 0.1 : 0}
          roughness={0.4}
          metalness={0.6}
        />
      </mesh>
      
      {/* Influence ring */}
      {relationship.influence > 60 && (
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <ringGeometry args={[nodeSize * 1.2, nodeSize * 1.4, 16]} />
          <meshBasicMaterial
            color="#ffd700"
            transparent
            opacity={0.6}
          />
        </mesh>
      )}
      
      {/* Name label */}
      <Text
        position={[0, nodeSize + 0.3, 0]}
        fontSize={0.15}
        color="white"
        anchorX="center"
        anchorY="middle"
      >
        {relationship.name}
      </Text>
      
      {/* Relationship level indicator */}
      <Html position={[0, -nodeSize - 0.2, 0]} center>
        <div className={`px-2 py-1 rounded text-xs font-bold ${
          relationship.relationshipLevel > 0 ? 'bg-green-600' : 'bg-red-600'
        } text-white`}>
          {relationship.relationshipLevel > 0 ? '+' : ''}{relationship.relationshipLevel}
        </div>
      </Html>
      
      {/* Detailed info panel when selected */}
      {isSelected && (
        <Html position={[1, 0, 0]} style={{ pointerEvents: 'none' }}>
          <RelationshipInfoPanel relationship={relationship} />
        </Html>
      )}
    </group>
  );
}

// Connection Line Component
function ConnectionLine({ 
  start, 
  end, 
  strength, 
  relationshipType 
}: { 
  start: THREE.Vector3; 
  end: THREE.Vector3; 
  strength: number; 
  relationshipType: string;
}) {
  const getConnectionColor = () => {
    switch (relationshipType) {
      case 'supervisor': return '#8b5cf6';
      case 'subordinate': return '#06b6d4';
      case 'friend': return '#22c55e';
      case 'rival': return '#ef4444';
      case 'client': return '#f59e0b';
      default: return '#6b7280';
    }
  };
  
  const points = [start, end];
  
  return (
    <Line
      points={points}
      color={getConnectionColor()}
      lineWidth={strength * 5}
      transparent
      opacity={0.6}
    />
  );
}

// Relationship Info Panel
function RelationshipInfoPanel({ relationship }: { relationship: RelationshipData }) {
  return (
    <Card className="w-80 bg-black/95 border-gray-600 text-white">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg flex items-center gap-2">
          <Users className="w-5 h-5" />
          {relationship.name}
        </CardTitle>
        <Badge className={`w-fit ${
          relationship.relationshipLevel > 50 ? 'bg-green-600' :
          relationship.relationshipLevel > 0 ? 'bg-blue-600' :
          relationship.relationshipLevel > -50 ? 'bg-yellow-600' : 'bg-red-600'
        }`}>
          {relationship.relationshipType}
        </Badge>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {/* Relationship Metrics */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <div className="flex items-center justify-between mb-1">
              <span className="text-sm text-gray-400">Relationship</span>
              <span className="text-sm font-bold">
                {relationship.relationshipLevel > 0 ? '+' : ''}{relationship.relationshipLevel}
              </span>
            </div>
            <Progress 
              value={Math.abs(relationship.relationshipLevel)} 
              className="h-2"
            />
          </div>
          
          <div>
            <div className="flex items-center justify-between mb-1">
              <span className="text-sm text-gray-400">Influence</span>
              <span className="text-sm font-bold">{relationship.influence}%</span>
            </div>
            <Progress value={relationship.influence} className="h-2" />
          </div>
          
          <div>
            <div className="flex items-center justify-between mb-1">
              <span className="text-sm text-gray-400">Trust</span>
              <span className="text-sm font-bold">{relationship.trustLevel}%</span>
            </div>
            <Progress value={relationship.trustLevel} className="h-2" />
          </div>
          
          <div>
            <div className="flex items-center justify-between mb-1">
              <span className="text-sm text-gray-400">Compatibility</span>
              <span className="text-sm font-bold">{relationship.compatibility}%</span>
            </div>
            <Progress value={relationship.compatibility} className="h-2" />
          </div>
        </div>
        
        {/* Relationship Dynamics */}
        <div className="space-y-2">
          <h4 className="text-sm font-semibold text-gray-300">Dynamics</h4>
          <div className="grid grid-cols-3 gap-2 text-xs">
            <div className="flex items-center gap-1">
              <Star className="w-3 h-3" />
              <span>Respect: {relationship.dynamics.respect}%</span>
            </div>
            <div className="flex items-center gap-1">
              <Heart className="w-3 h-3" />
              <span>Friendship: {relationship.dynamics.friendship}%</span>
            </div>
            <div className="flex items-center gap-1">
              <Briefcase className="w-3 h-3" />
              <span>Professional: {relationship.dynamics.professional}%</span>
            </div>
          </div>
        </div>
        
        {/* Career Impact */}
        <div className="space-y-2">
          <h4 className="text-sm font-semibold text-gray-300">Career Impact</h4>
          <div className="flex flex-wrap gap-2">
            {relationship.careerImpact.canPromote && (
              <Badge className="bg-purple-600 text-xs">Can Promote</Badge>
            )}
            {relationship.careerImpact.canRecommend && (
              <Badge className="bg-blue-600 text-xs">References</Badge>
            )}
            {relationship.careerImpact.hasConnections && (
              <Badge className="bg-green-600 text-xs">Well Connected</Badge>
            )}
          </div>
        </div>
        
        {/* Recent Interactions */}
        <div className="space-y-2">
          <h4 className="text-sm font-semibold text-gray-300">Recent Interaction</h4>
          <div className="text-xs text-gray-400">
            <div className="flex items-center gap-1 mb-1">
              <Clock className="w-3 h-3" />
              <span>{relationship.lastInteraction.toLocaleDateString()}</span>
            </div>
            <div className="flex items-center gap-1">
              <MessageCircle className="w-3 h-3" />
              <span>
                {relationship.interactions.length > 0 
                  ? relationship.interactions[relationship.interactions.length - 1].description
                  : 'No recent interactions'
                }
              </span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

// Main Network Visualization
function NetworkVisualization({ 
  relationships, 
  selectedId, 
  onSelectRelationship 
}: { 
  relationships: RelationshipData[];
  selectedId: string | null;
  onSelectRelationship: (id: string) => void;
}) {
  const playerPosition = new THREE.Vector3(0, 0, 0);
  
  // Calculate positions for relationships in a circular layout
  const nodePositions = useMemo(() => {
    const positions = new Map<string, THREE.Vector3>();
    const radius = 4;
    
    relationships.forEach((rel, index) => {
      const angle = (index / relationships.length) * Math.PI * 2;
      const distance = radius + (rel.influence / 100) * 2; // Closer if more influential
      const x = Math.cos(angle) * distance;
      const z = Math.sin(angle) * distance;
      const y = (rel.relationshipLevel / 100) * 2; // Height based on relationship level
      
      positions.set(rel.id, new THREE.Vector3(x, y, z));
    });
    
    return positions;
  }, [relationships]);
  
  return (
    <group>
      {/* Player node (center) */}
      <mesh position={playerPosition}>
        <sphereGeometry args={[0.4, 16, 16]} />
        <meshStandardMaterial
          color="#3b82f6"
          emissive="#3b82f6"
          emissiveIntensity={0.2}
        />
      </mesh>
      
      <Text
        position={[0, 0.7, 0]}
        fontSize={0.2}
        color="white"
        anchorX="center"
        anchorY="middle"
      >
        YOU
      </Text>
      
      {/* Relationship nodes */}
      {relationships.map((relationship) => {
        const position = nodePositions.get(relationship.id)!;
        return (
          <NetworkNode
            key={relationship.id}
            relationship={relationship}
            position={position}
            isSelected={selectedId === relationship.id}
            onSelect={onSelectRelationship}
            playerPosition={playerPosition}
          />
        );
      })}
      
      {/* Connection lines */}
      {relationships.map((relationship) => {
        const position = nodePositions.get(relationship.id)!;
        return (
          <ConnectionLine
            key={`connection-${relationship.id}`}
            start={playerPosition}
            end={position}
            strength={relationship.connectionStrength}
            relationshipType={relationship.relationshipType}
          />
        );
      })}
    </group>
  );
}

// Analytics Panel
function NetworkAnalytics({ relationships }: { relationships: RelationshipData[] }) {
  const analytics = useMemo(() => {
    const totalRelationships = relationships.length;
    const positiveRelationships = relationships.filter(r => r.relationshipLevel > 0).length;
    const negativeRelationships = relationships.filter(r => r.relationshipLevel < 0).length;
    const neutralRelationships = totalRelationships - positiveRelationships - negativeRelationships;
    
    const averageRelationship = relationships.reduce((sum, r) => sum + r.relationshipLevel, 0) / totalRelationships;
    const averageInfluence = relationships.reduce((sum, r) => sum + r.influence, 0) / totalRelationships;
    const averageTrust = relationships.reduce((sum, r) => sum + r.trustLevel, 0) / totalRelationships;
    
    const strongConnections = relationships.filter(r => r.relationshipLevel > 70).length;
    const mentors = relationships.filter(r => r.careerImpact.mentorshipPotential > 70).length;
    const influentialContacts = relationships.filter(r => r.influence > 80).length;
    
    return {
      totalRelationships,
      positiveRelationships,
      negativeRelationships,
      neutralRelationships,
      averageRelationship: Math.round(averageRelationship),
      averageInfluence: Math.round(averageInfluence),
      averageTrust: Math.round(averageTrust),
      strongConnections,
      mentors,
      influentialContacts
    };
  }, [relationships]);
  
  return (
    <Card className="bg-gray-800/50 border-gray-600">
      <CardHeader>
        <CardTitle className="text-white flex items-center gap-2">
          <Network className="w-5 h-5" />
          Network Analytics
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-400">{analytics.totalRelationships}</div>
            <div className="text-sm text-gray-400">Total Connections</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-400">{analytics.strongConnections}</div>
            <div className="text-sm text-gray-400">Strong Bonds</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-purple-400">{analytics.mentors}</div>
            <div className="text-sm text-gray-400">Mentors</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-yellow-400">{analytics.influentialContacts}</div>
            <div className="text-sm text-gray-400">VIP Contacts</div>
          </div>
        </div>
        
        <div className="space-y-3">
          <div>
            <div className="flex justify-between mb-1">
              <span className="text-sm text-gray-400">Average Relationship</span>
              <span className="text-sm text-white">{analytics.averageRelationship}</span>
            </div>
            <Progress value={Math.abs(analytics.averageRelationship)} className="h-2" />
          </div>
          
          <div>
            <div className="flex justify-between mb-1">
              <span className="text-sm text-gray-400">Network Influence</span>
              <span className="text-sm text-white">{analytics.averageInfluence}%</span>
            </div>
            <Progress value={analytics.averageInfluence} className="h-2" />
          </div>
          
          <div>
            <div className="flex justify-between mb-1">
              <span className="text-sm text-gray-400">Trust Level</span>
              <span className="text-sm text-white">{analytics.averageTrust}%</span>
            </div>
            <Progress value={analytics.averageTrust} className="h-2" />
          </div>
        </div>
        
        <div className="pt-3 border-t border-gray-600">
          <div className="flex justify-between text-sm">
            <span className="text-green-400">Positive: {analytics.positiveRelationships}</span>
            <span className="text-gray-400">Neutral: {analytics.neutralRelationships}</span>
            <span className="text-red-400">Negative: {analytics.negativeRelationships}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

// Main Relationship Network Component
export function RelationshipNetwork({ 
  relationships: gameRelationships 
}: { 
  relationships: any[] 
}) {
  const [selectedRelationship, setSelectedRelationship] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'3d' | 'list'>('3d');
  
  // Convert game relationships to detailed relationship data
  const relationships: RelationshipData[] = useMemo(() => {
    return gameRelationships.map(rel => ({
      id: `rel_${rel.name.replace(/\s+/g, '_')}`,
      name: rel.name,
      avatar: AvatarGenerator.generateRandomAvatar(rel.name, rel.role),
      relationshipLevel: rel.relationship,
      relationshipType: rel.role.includes('Manager') ? 'supervisor' : 'colleague',
      interactions: [],
      influence: Math.min(100, Math.abs(rel.relationship) + Math.random() * 40 + 30),
      trustLevel: Math.max(0, rel.relationship + 50 + Math.random() * 30),
      compatibility: Math.random() * 100,
      lastInteraction: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000),
      connectionStrength: Math.min(1, (Math.abs(rel.relationship) + 50) / 150),
      
      dynamics: {
        respect: Math.max(0, rel.relationship + 50 + Math.random() * 30),
        friendship: Math.max(0, rel.relationship + Math.random() * 50),
        professional: Math.min(100, 70 + Math.random() * 30),
        mentorship: rel.role.includes('Manager') ? Math.random() * 100 : Math.random() * 30,
        rivalry: rel.relationship < -30 ? Math.random() * 60 + 40 : Math.random() * 20
      },
      
      communication: {
        frequency: 'weekly',
        preferredMethod: 'face-to-face',
        responseTime: 'quick',
        formality: rel.role.includes('Manager') ? 'professional' : 'casual'
      },
      
      careerImpact: {
        canPromote: rel.role.includes('Manager') && rel.relationship > 30,
        canRecommend: rel.relationship > 50,
        hasConnections: Math.random() > 0.5,
        industryReputation: Math.random() * 100,
        mentorshipPotential: rel.role.includes('Manager') ? Math.random() * 100 : Math.random() * 40
      }
    }));
  }, [gameRelationships]);
  
  return (
    <div className="h-full w-full">
      <Tabs value={viewMode} onValueChange={(value) => setViewMode(value as any)} className="h-full">
        <div className="flex justify-between items-center mb-4">
          <TabsList className="bg-gray-800">
            <TabsTrigger value="3d" className="text-white data-[state=active]:bg-blue-600">
              <Network className="w-4 h-4 mr-2" />
              3D Network
            </TabsTrigger>
            <TabsTrigger value="list" className="text-white data-[state=active]:bg-blue-600">
              <Users className="w-4 h-4 mr-2" />
              List View
            </TabsTrigger>
          </TabsList>
        </div>
        
        <TabsContent value="3d" className="h-full mt-0">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 h-full">
            <div className="lg:col-span-3 bg-gray-900 rounded-lg overflow-hidden">
              <Canvas camera={{ position: [0, 5, 10], fov: 60 }}>
                <ambientLight intensity={0.3} />
                <directionalLight position={[10, 10, 5]} intensity={0.8} />
                <pointLight position={[-10, -10, -5]} intensity={0.3} />
                
                <NetworkVisualization
                  relationships={relationships}
                  selectedId={selectedRelationship}
                  onSelectRelationship={setSelectedRelationship}
                />
                
                <OrbitControls enablePan={true} enableZoom={true} />
              </Canvas>
            </div>
            
            <div className="space-y-4">
              <NetworkAnalytics relationships={relationships} />
              
              {selectedRelationship && (
                <Card className="bg-gray-800/50 border-gray-600">
                  <CardHeader>
                    <CardTitle className="text-white text-sm">Quick Actions</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-3 rounded text-sm">
                      Send Message
                    </button>
                    <button className="w-full bg-green-600 hover:bg-green-700 text-white py-2 px-3 rounded text-sm">
                      Schedule Meeting
                    </button>
                    <button className="w-full bg-purple-600 hover:bg-purple-700 text-white py-2 px-3 rounded text-sm">
                      View History
                    </button>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </TabsContent>
        
        <TabsContent value="list" className="mt-0">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {relationships.map((relationship) => (
              <Card key={relationship.id} className="bg-gray-800/50 border-gray-600">
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-white text-lg">{relationship.name}</CardTitle>
                    <Badge className={`${
                      relationship.relationshipLevel > 50 ? 'bg-green-600' :
                      relationship.relationshipLevel > 0 ? 'bg-blue-600' :
                      relationship.relationshipLevel > -50 ? 'bg-yellow-600' : 'bg-red-600'
                    }`}>
                      {relationship.relationshipLevel > 0 ? '+' : ''}{relationship.relationshipLevel}
                    </Badge>
                  </div>
                  <p className="text-gray-400 text-sm">{relationship.relationshipType}</p>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <div className="text-xs text-gray-400 mb-1">Influence</div>
                      <Progress value={relationship.influence} className="h-2" />
                    </div>
                    <div>
                      <div className="text-xs text-gray-400 mb-1">Trust</div>
                      <Progress value={relationship.trustLevel} className="h-2" />
                    </div>
                  </div>
                  
                  <div className="flex gap-2 flex-wrap">
                    {relationship.careerImpact.canPromote && (
                      <Badge className="bg-purple-600 text-xs">Promoter</Badge>
                    )}
                    {relationship.influence > 80 && (
                      <Badge className="bg-yellow-600 text-xs">VIP</Badge>
                    )}
                    {relationship.careerImpact.mentorshipPotential > 70 && (
                      <Badge className="bg-green-600 text-xs">Mentor</Badge>
                    )}
                  </div>
                  
                  <div className="flex gap-2">
                    <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-1 px-2 rounded text-xs">
                      Contact
                    </button>
                    <button className="flex-1 bg-gray-600 hover:bg-gray-700 text-white py-1 px-2 rounded text-xs">
                      Details
                    </button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

export type { RelationshipData, InteractionHistory };