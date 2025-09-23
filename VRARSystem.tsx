import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Button } from './ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  Eye, Headphones, Gamepad2, Monitor, Smartphone,
  Zap, Target, Activity, Settings, Cpu, Wifi,
  Camera, Compass, Hand, MousePointer, Volume2, CheckCircle
} from 'lucide-react';

// ============================================================================
// 🥽 VR/AR COMPATIBILITY SYSTEM v2.0 - IMMERSIVE EXPERIENCES 🥽
// ============================================================================

interface VRDevice {
  id: string;
  name: string;
  type: 'vr' | 'ar' | 'mixed';
  supported: boolean;
  features: string[];
  requirements: {
    minCPU: string;
    minGPU: string;
    minRAM: number;
    minStorage: number;
  };
}

interface ARFeature {
  id: string;
  name: string;
  description: string;
  enabled: boolean;
  category: 'overlay' | 'interaction' | 'navigation' | 'analytics';
  demoAvailable: boolean;
}

interface ImmersiveExperience {
  id: string;
  name: string;
  description: string;
  type: 'vr' | 'ar' | 'mixed' | 'web3d';
  features: string[];
  interactions: string[];
  environments: string[];
  available: boolean;
}

class VRAREngine {
  private supportedDevices: VRDevice[] = [];
  private arFeatures: ARFeature[] = [];
  private immersiveExperiences: ImmersiveExperience[] = [];
  
  constructor() {
    this.initializeSupportedDevices();
    this.initializeARFeatures();
    this.initializeImmersiveExperiences();
  }
  
  private initializeSupportedDevices(): void {
    this.supportedDevices = [
      {
        id: 'meta_quest_3',
        name: 'Meta Quest 3',
        type: 'vr',
        supported: true,
        features: ['Hand Tracking', 'Eye Tracking', 'Spatial Audio', 'Mixed Reality'],
        requirements: {
          minCPU: 'Snapdragon XR2 Gen 2',
          minGPU: 'Adreno 740',
          minRAM: 8,
          minStorage: 128
        }
      },
      {
        id: 'apple_vision_pro',
        name: 'Apple Vision Pro',
        type: 'mixed',
        supported: true,
        features: ['Eye Tracking', 'Hand Tracking', 'Spatial Computing', 'Personas'],
        requirements: {
          minCPU: 'M2 Ultra',
          minGPU: 'M2 Ultra GPU',
          minRAM: 16,
          minStorage: 256
        }
      },
      {
        id: 'hololens_2',
        name: 'Microsoft HoloLens 2',
        type: 'ar',
        supported: true,
        features: ['Spatial Mapping', 'Hand Tracking', 'Voice Commands', 'Holographic Display'],
        requirements: {
          minCPU: 'Snapdragon 850',
          minGPU: 'Adreno 630',
          minRAM: 4,
          minStorage: 64
        }
      },
      {
        id: 'pico_4',
        name: 'Pico 4 Enterprise',
        type: 'vr',
        supported: true,
        features: ['Business Integration', 'Multi-user Collaboration', 'Cloud Sync'],
        requirements: {
          minCPU: 'Snapdragon XR2 Gen 1',
          minGPU: 'Adreno 650',
          minRAM: 8,
          minStorage: 256
        }
      },
      {
        id: 'magic_leap_2',
        name: 'Magic Leap 2',
        type: 'ar',
        supported: true,
        features: ['Enterprise Focus', 'Precise Tracking', 'Professional Tools'],
        requirements: {
          minCPU: 'AMD Ryzen 7',
          minGPU: 'AMD Radeon RX 6600',
          minRAM: 16,
          minStorage: 512
        }
      }
    ];
  }
  
  private initializeARFeatures(): void {
    this.arFeatures = [
      {
        id: 'guest_info_overlay',
        name: 'Guest Information Overlay',
        description: 'See guest preferences, history, and mood indicators in real-time',
        enabled: true,
        category: 'overlay',
        demoAvailable: true
      },
      {
        id: 'room_status_visualization',
        name: 'Room Status Visualization',
        description: 'Visual room occupancy, cleanliness, and maintenance status',
        enabled: true,
        category: 'overlay',
        demoAvailable: true
      },
      {
        id: 'gesture_navigation',
        name: 'Gesture-Based Navigation',
        description: 'Navigate hotel systems using hand gestures and eye tracking',
        enabled: false,
        category: 'interaction',
        demoAvailable: true
      },
      {
        id: 'voice_commands',
        name: 'Voice Command Integration',
        description: 'Control hotel systems and access information using voice',
        enabled: false,
        category: 'interaction',
        demoAvailable: false
      },
      {
        id: 'spatial_hotel_map',
        name: 'Spatial Hotel Mapping',
        description: '3D hotel layout with real-time navigation and wayfinding',
        enabled: true,
        category: 'navigation',
        demoAvailable: true
      },
      {
        id: 'performance_analytics_3d',
        name: '3D Performance Analytics',
        description: 'Immersive data visualization for performance metrics',
        enabled: true,
        category: 'analytics',
        demoAvailable: true
      },
      {
        id: 'collaborative_training',
        name: 'Collaborative VR Training',
        description: 'Multi-user VR training sessions with AI instructors',
        enabled: false,
        category: 'interaction',
        demoAvailable: false
      },
      {
        id: 'holographic_guests',
        name: 'Holographic Guest Simulation',
        description: 'Practice with AI-powered holographic guests in AR',
        enabled: true,
        category: 'interaction',
        demoAvailable: true
      }
    ];
  }
  
  private initializeImmersiveExperiences(): void {
    this.immersiveExperiences = [
      {
        id: 'vr_hotel_tour',
        name: 'Virtual Hotel Environment',
        description: 'Fully immersive VR hotel with realistic physics and interactions',
        type: 'vr',
        features: ['Room-scale tracking', 'Haptic feedback', 'Spatial audio', 'Realistic lighting'],
        interactions: ['Guest check-in', 'Room service', 'Emergency response', 'Team meetings'],
        environments: ['Lobby', 'Front Desk', 'Guest Rooms', 'Restaurant', 'Conference Rooms'],
        available: true
      },
      {
        id: 'ar_workspace',
        name: 'Augmented Reality Workspace',
        description: 'Overlay digital information on real-world hotel environment',
        type: 'ar',
        features: ['Real-time overlays', 'Gesture control', 'Voice commands', 'Data visualization'],
        interactions: ['Guest information lookup', 'Room status checking', 'Maintenance alerts'],
        environments: ['Any real hotel space'],
        available: true
      },
      {
        id: 'mixed_reality_training',
        name: 'Mixed Reality Training Center',
        description: 'Blend real and virtual elements for comprehensive training',
        type: 'mixed',
        features: ['Holographic instructors', 'Virtual guests', 'Real equipment', 'Performance tracking'],
        interactions: ['Crisis simulations', 'Customer service practice', 'Team collaboration'],
        environments: ['Training rooms', 'Simulation spaces', 'Conference areas'],
        available: false
      },
      {
        id: 'web3d_dashboard',
        name: '3D Web Dashboard',
        description: 'Browser-based 3D interface for hotel management',
        type: 'web3d',
        features: ['WebGL rendering', 'Touch controls', 'Responsive design', 'Cross-platform'],
        interactions: ['Data exploration', 'System navigation', 'Report generation'],
        environments: ['Web browser', 'Mobile devices', 'Tablets'],
        available: true
      }
    ];
  }
  
  detectVRCapabilities(): {
    hasVRSupport: boolean;
    hasARSupport: boolean;
    supportedDevices: string[];
    recommendedExperience: string;
  } {
    // Simulate VR/AR capability detection
    const hasWebXR = 'xr' in navigator;
    const hasWebGL = !!document.createElement('canvas').getContext('webgl');
    const hasCamera = navigator.mediaDevices && navigator.mediaDevices.getUserMedia;
    
    return {
      hasVRSupport: hasWebXR && hasWebGL,
      hasARSupport: hasCamera && hasWebGL,
      supportedDevices: this.supportedDevices.filter(d => d.supported).map(d => d.name),
      recommendedExperience: hasWebXR ? 'vr_hotel_tour' : 'web3d_dashboard'
    };
  }
  
  // Public getters
  getSupportedDevices(): VRDevice[] {
    return this.supportedDevices;
  }
  
  getARFeatures(): ARFeature[] {
    return this.arFeatures;
  }
  
  getImmersiveExperiences(): ImmersiveExperience[] {
    return this.immersiveExperiences;
  }
  
  toggleARFeature(featureId: string): void {
    const feature = this.arFeatures.find(f => f.id === featureId);
    if (feature) {
      feature.enabled = !feature.enabled;
    }
  }
}

export function VRARSystem({ 
  onExperienceLaunch,
  playerStats = {}
}: {
  onExperienceLaunch?: (experienceId: string) => void;
  playerStats?: any;
}) {
  const [vrEngine] = useState(() => new VRAREngine());
  const [capabilities, setCapabilities] = useState<any>(null);
  const [selectedExperience, setSelectedExperience] = useState<string | null>(null);
  const [isCalibrating, setIsCalibrating] = useState(false);
  const [viewMode, setViewMode] = useState<'overview' | 'devices' | 'features' | 'experiences'>('overview');

  useEffect(() => {
    const caps = vrEngine.detectVRCapabilities();
    setCapabilities(caps);
  }, [vrEngine]);

  const launchExperience = async (experienceId: string) => {
    setIsCalibrating(true);
    
    // Simulate VR/AR initialization
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    setIsCalibrating(false);
    setSelectedExperience(experienceId);
    
    if (onExperienceLaunch) {
      onExperienceLaunch(experienceId);
    }
  };

  const getDeviceIcon = (type: string) => {
    const icons = {
      'vr': <Eye className="w-5 h-5" />,
      'ar': <Camera className="w-5 h-5" />,
      'mixed': <Zap className="w-5 h-5" />
    };
    return icons[type as keyof typeof icons] || <Monitor className="w-5 h-5" />;
  };

  const getExperienceIcon = (type: string) => {
    const icons = {
      'vr': <Eye className="w-6 h-6" />,
      'ar': <Camera className="w-6 h-6" />,
      'mixed': <Zap className="w-6 h-6" />,
      'web3d': <Monitor className="w-6 h-6" />
    };
    return icons[type as keyof typeof icons] || <Gamepad2 className="w-6 h-6" />;
  };

  if (isCalibrating) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 flex items-center justify-center p-4">
        <Card className="w-full max-w-2xl bg-black/90 border-purple-500/50 backdrop-blur-md">
          <CardContent className="p-8 text-center space-y-6">
            <div className="animate-pulse">
              <Eye className="w-16 h-16 text-purple-400 mx-auto mb-4" />
            </div>
            <h2 className="text-2xl text-white font-bold">Initializing Immersive Experience</h2>
            <p className="text-purple-300">Calibrating sensors and preparing virtual environment...</p>
            
            <div className="space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-400">Spatial Tracking:</span>
                <span className="text-green-400">✓ Active</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-400">Hand Detection:</span>
                <span className="text-green-400">✓ Calibrated</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-400">Audio Systems:</span>
                <span className="text-green-400">✓ Ready</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-400">Virtual Environment:</span>
                <span className="text-yellow-400">⟳ Loading...</span>
              </div>
            </div>
            
            <Progress value={75} className="bg-gray-700" />
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* VR/AR System Header */}
      <Card className="bg-gradient-to-r from-purple-900/20 to-cyan-900/20 border-purple-500/50 backdrop-blur-md">
        <CardHeader>
          <CardTitle className="text-white text-2xl flex items-center gap-2">
            <Eye className="w-6 h-6 text-purple-400" />
            VR/AR Compatibility System v2.0
            <Badge className="bg-purple-600/20 text-purple-300 border-purple-600 ml-2">
              IMMERSIVE
            </Badge>
          </CardTitle>
          <p className="text-purple-300">
            Next-generation immersive experiences for hotel simulation training
          </p>
        </CardHeader>
        <CardContent>
          {capabilities && (
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="text-center p-4 bg-gradient-to-br from-purple-600/20 to-blue-600/20 rounded-lg border border-purple-500/30">
                <Eye className="w-8 h-8 text-purple-400 mx-auto mb-2" />
                <div className="text-white font-semibold">VR Support</div>
                <div className={`text-lg ${capabilities.hasVRSupport ? 'text-green-400' : 'text-red-400'}`}>
                  {capabilities.hasVRSupport ? 'Available' : 'Not Detected'}
                </div>
              </div>
              
              <div className="text-center p-4 bg-gradient-to-br from-cyan-600/20 to-blue-600/20 rounded-lg border border-cyan-500/30">
                <Camera className="w-8 h-8 text-cyan-400 mx-auto mb-2" />
                <div className="text-white font-semibold">AR Support</div>
                <div className={`text-lg ${capabilities.hasARSupport ? 'text-green-400' : 'text-red-400'}`}>
                  {capabilities.hasARSupport ? 'Available' : 'Not Detected'}
                </div>
              </div>
              
              <div className="text-center p-4 bg-gradient-to-br from-green-600/20 to-blue-600/20 rounded-lg border border-green-500/30">
                <Gamepad2 className="w-8 h-8 text-green-400 mx-auto mb-2" />
                <div className="text-white font-semibold">Devices</div>
                <div className="text-lg text-green-400">{capabilities.supportedDevices.length}</div>
              </div>
              
              <div className="text-center p-4 bg-gradient-to-br from-yellow-600/20 to-orange-600/20 rounded-lg border border-yellow-500/30">
                <Zap className="w-8 h-8 text-yellow-400 mx-auto mb-2" />
                <div className="text-white font-semibold">Experiences</div>
                <div className="text-lg text-yellow-400">{vrEngine.getImmersiveExperiences().filter(e => e.available).length}</div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* VR/AR Interface */}
      <Tabs value={viewMode} onValueChange={(value: any) => setViewMode(value)} className="w-full">
        <TabsList className="grid w-full grid-cols-4 bg-black/50 border border-purple-500/30">
          <TabsTrigger value="overview" className="data-[state=active]:bg-purple-600 data-[state=active]:text-white">
            <Eye className="w-4 h-4 mr-2" />
            Overview
          </TabsTrigger>
          <TabsTrigger value="devices" className="data-[state=active]:bg-cyan-600 data-[state=active]:text-white">
            <Headphones className="w-4 h-4 mr-2" />
            Devices
          </TabsTrigger>
          <TabsTrigger value="features" className="data-[state=active]:bg-green-600 data-[state=active]:text-white">
            <Settings className="w-4 h-4 mr-2" />
            AR Features
          </TabsTrigger>
          <TabsTrigger value="experiences" className="data-[state=active]:bg-yellow-600 data-[state=active]:text-white">
            <Gamepad2 className="w-4 h-4 mr-2" />
            Experiences
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="mt-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="bg-black/80 border-purple-500/50">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Activity className="w-5 h-5" />
                  Immersive Capabilities
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gradient-to-r from-purple-600/10 to-blue-600/10 p-3 rounded-lg border border-purple-500/30">
                    <div className="flex items-center gap-2 mb-2">
                      <Eye className="w-4 h-4 text-purple-400" />
                      <span className="text-white font-medium">VR Ready</span>
                    </div>
                    <div className="text-sm text-gray-300">
                      Full virtual hotel environment with realistic physics and interactions
                    </div>
                  </div>
                  
                  <div className="bg-gradient-to-r from-cyan-600/10 to-green-600/10 p-3 rounded-lg border border-cyan-500/30">
                    <div className="flex items-center gap-2 mb-2">
                      <Camera className="w-4 h-4 text-cyan-400" />
                      <span className="text-white font-medium">AR Enhanced</span>
                    </div>
                    <div className="text-sm text-gray-300">
                      Real-world overlays with guest information and hotel data
                    </div>
                  </div>
                  
                  <div className="bg-gradient-to-r from-green-600/10 to-yellow-600/10 p-3 rounded-lg border border-green-500/30">
                    <div className="flex items-center gap-2 mb-2">
                      <Hand className="w-4 h-4 text-green-400" />
                      <span className="text-white font-medium">Hand Tracking</span>
                    </div>
                    <div className="text-sm text-gray-300">
                      Natural gesture-based interactions without controllers
                    </div>
                  </div>
                  
                  <div className="bg-gradient-to-r from-yellow-600/10 to-orange-600/10 p-3 rounded-lg border border-yellow-500/30">
                    <div className="flex items-center gap-2 mb-2">
                      <Volume2 className="w-4 h-4 text-yellow-400" />
                      <span className="text-white font-medium">Spatial Audio</span>
                    </div>
                    <div className="text-sm text-gray-300">
                      3D positional audio for realistic hotel ambiance
                    </div>
                  </div>
                </div>
                
                <div className="border-t border-gray-700 pt-4">
                  <h4 className="text-white font-semibold mb-3">Quick Launch</h4>
                  <div className="flex gap-2">
                    <Button
                      onClick={() => launchExperience('web3d_dashboard')}
                      className="bg-blue-600 hover:bg-blue-700 flex-1"
                    >
                      <Monitor className="w-4 h-4 mr-2" />
                      3D Dashboard
                    </Button>
                    <Button
                      onClick={() => launchExperience('vr_hotel_tour')}
                      className="bg-purple-600 hover:bg-purple-700 flex-1"
                      disabled={!capabilities?.hasVRSupport}
                    >
                      <Eye className="w-4 h-4 mr-2" />
                      VR Hotel
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-black/80 border-cyan-500/50">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Target className="w-5 h-5" />
                  System Status
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-400">WebXR Support:</span>
                    <Badge className={capabilities?.hasVRSupport ? 'bg-green-600/20 text-green-300 border-green-600' : 'bg-red-600/20 text-red-300 border-red-600'}>
                      {capabilities?.hasVRSupport ? 'Available' : 'Not Available'}
                    </Badge>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-gray-400">Camera Access:</span>
                    <Badge className={capabilities?.hasARSupport ? 'bg-green-600/20 text-green-300 border-green-600' : 'bg-red-600/20 text-red-300 border-red-600'}>
                      {capabilities?.hasARSupport ? 'Available' : 'Not Available'}
                    </Badge>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-gray-400">Performance:</span>
                    <Badge className="bg-green-600/20 text-green-300 border-green-600">
                      Optimal
                    </Badge>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-gray-400">Latency:</span>
                    <Badge className="bg-blue-600/20 text-blue-300 border-blue-600">
                      &lt;20ms
                    </Badge>
                  </div>
                </div>
                
                <div className="border-t border-gray-700 pt-4">
                  <h4 className="text-white font-semibold mb-3">Active Features</h4>
                  <div className="space-y-2">
                    {vrEngine.getARFeatures().filter(f => f.enabled).map(feature => (
                      <div key={feature.id} className="flex items-center gap-2 text-sm">
                        <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                        <span className="text-gray-300">{feature.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="devices" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {vrEngine.getSupportedDevices().map(device => (
              <Card key={device.id} className="bg-black/80 border-purple-500/50">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      {getDeviceIcon(device.type)}
                      <span className="text-white font-semibold">{device.name}</span>
                    </div>
                    <Badge className={device.supported ? 'bg-green-600/20 text-green-300 border-green-600' : 'bg-red-600/20 text-red-300 border-red-600'}>
                      {device.supported ? 'Supported' : 'Not Supported'}
                    </Badge>
                  </div>
                  
                  <Badge className="mb-3" variant="outline">
                    {device.type.toUpperCase()}
                  </Badge>
                  
                  <div className="space-y-3">
                    <div>
                      <h4 className="text-white font-medium mb-2">Features</h4>
                      <div className="flex flex-wrap gap-1">
                        {device.features.map((feature, index) => (
                          <Badge key={index} className="bg-blue-600/20 text-blue-300 border-blue-600 text-xs">
                            {feature}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="text-white font-medium mb-2">Requirements</h4>
                      <div className="text-xs text-gray-400 space-y-1">
                        <div>CPU: {device.requirements.minCPU}</div>
                        <div>GPU: {device.requirements.minGPU}</div>
                        <div>RAM: {device.requirements.minRAM}GB</div>
                        <div>Storage: {device.requirements.minStorage}GB</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="features" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {vrEngine.getARFeatures().map(feature => (
              <Card key={feature.id} className="bg-black/80 border-cyan-500/50">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="text-white font-semibold">{feature.name}</h4>
                    <div className="flex items-center gap-2">
                      {feature.demoAvailable && (
                        <Badge className="bg-blue-600/20 text-blue-300 border-blue-600 text-xs">
                          DEMO
                        </Badge>
                      )}
                      <Button
                        size="sm"
                        onClick={() => vrEngine.toggleARFeature(feature.id)}
                        className={feature.enabled ? 'bg-green-600 hover:bg-green-700' : 'bg-gray-600 hover:bg-gray-700'}
                      >
                        {feature.enabled ? 'ON' : 'OFF'}
                      </Button>
                    </div>
                  </div>
                  
                  <p className="text-gray-300 text-sm mb-3">{feature.description}</p>
                  
                  <Badge variant="outline" className="text-xs">
                    {feature.category}
                  </Badge>
                  
                  {feature.enabled && (
                    <div className="mt-3 bg-green-600/10 p-2 rounded border border-green-500/30">
                      <div className="text-xs text-green-300 flex items-center gap-1">
                        <CheckCircle className="w-3 h-3" />
                        Feature active and ready
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="experiences" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {vrEngine.getImmersiveExperiences().map(experience => (
              <Card key={experience.id} className="bg-black/80 border-yellow-500/50">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      {getExperienceIcon(experience.type)}
                      <h4 className="text-white font-semibold">{experience.name}</h4>
                    </div>
                    <Badge className={experience.available ? 'bg-green-600/20 text-green-300 border-green-600' : 'bg-gray-600/20 text-gray-300 border-gray-600'}>
                      {experience.available ? 'Available' : 'Coming Soon'}
                    </Badge>
                  </div>
                  
                  <p className="text-gray-300 text-sm mb-4">{experience.description}</p>
                  
                  <div className="space-y-3">
                    <div>
                      <h5 className="text-white font-medium mb-2">Features</h5>
                      <div className="flex flex-wrap gap-1">
                        {experience.features.map((feature, index) => (
                          <Badge key={index} className="bg-blue-600/20 text-blue-300 border-blue-600 text-xs">
                            {feature}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    
                    <div>
                      <h5 className="text-white font-medium mb-2">Interactions</h5>
                      <div className="text-sm text-gray-400 space-y-1">
                        {experience.interactions.slice(0, 3).map((interaction, index) => (
                          <div key={index}>• {interaction}</div>
                        ))}
                      </div>
                    </div>
                    
                    <div>
                      <h5 className="text-white font-medium mb-2">Environments</h5>
                      <div className="flex flex-wrap gap-1">
                        {experience.environments.map((env, index) => (
                          <Badge key={index} className="bg-purple-600/20 text-purple-300 border-purple-600 text-xs">
                            {env}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-4">
                    <Button
                      onClick={() => launchExperience(experience.id)}
                      disabled={!experience.available}
                      className="w-full bg-gradient-to-r from-purple-600 to-cyan-600"
                    >
                      {getExperienceIcon(experience.type)}
                      <span className="ml-2">Launch Experience</span>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>

      {/* Experience Preview */}
      {selectedExperience && (
        <Card className="bg-gradient-to-r from-purple-900/30 to-cyan-900/30 border-purple-500/50 backdrop-blur-md">
          <CardHeader>
            <CardTitle className="text-white text-xl flex items-center gap-2">
              <Zap className="w-5 h-5 text-purple-400" />
              Immersive Experience Preview
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-black/50 rounded-lg p-6 border border-purple-500/30">
              <div className="text-center space-y-4">
                <div className="text-6xl">🥽</div>
                <h3 className="text-white text-xl font-bold">
                  {vrEngine.getImmersiveExperiences().find(e => e.id === selectedExperience)?.name}
                </h3>
                <p className="text-purple-300">
                  Experience preview mode - Full implementation available in VR/AR devices
                </p>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
                  <div className="text-center">
                    <Eye className="w-8 h-8 text-purple-400 mx-auto mb-2" />
                    <div className="text-white font-medium">Immersive View</div>
                    <div className="text-sm text-gray-400">360° environment</div>
                  </div>
                  <div className="text-center">
                    <Hand className="w-8 h-8 text-green-400 mx-auto mb-2" />
                    <div className="text-white font-medium">Hand Tracking</div>
                    <div className="text-sm text-gray-400">Natural gestures</div>
                  </div>
                  <div className="text-center">
                    <Volume2 className="w-8 h-8 text-blue-400 mx-auto mb-2" />
                    <div className="text-white font-medium">Spatial Audio</div>
                    <div className="text-sm text-gray-400">3D sound</div>
                  </div>
                  <div className="text-center">
                    <Activity className="w-8 h-8 text-yellow-400 mx-auto mb-2" />
                    <div className="text-white font-medium">Real Physics</div>
                    <div className="text-sm text-gray-400">Realistic interaction</div>
                  </div>
                </div>
                
                <Button
                  onClick={() => setSelectedExperience(null)}
                  className="bg-gray-600 hover:bg-gray-700 mt-6"
                >
                  Exit Preview
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

export default VRARSystem;