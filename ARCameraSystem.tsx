import { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { 
  Camera, Eye, Scan, Target, Zap, Activity,
  Users, Star, Award, Shield, Settings,
  Smartphone, Monitor, Wifi, Database
} from 'lucide-react';

// ============================================================================
// 📷 AR CAMERA INTEGRATION v2.0 - REAL-WORLD OVERLAYS 📷
// ============================================================================

interface AROverlay {
  id: string;
  type: 'guest_info' | 'room_status' | 'navigation' | 'performance' | 'training';
  position: { x: number; y: number };
  content: {
    title: string;
    subtitle?: string;
    data: any;
    icon: string;
  };
  priority: 'low' | 'medium' | 'high' | 'critical';
  duration: number; // seconds, 0 = permanent
}

interface GuestRecognition {
  guestId: string;
  name: string;
  preferences: string[];
  loyalty: 'new' | 'returning' | 'vip' | 'diamond';
  satisfaction: number;
  lastVisit?: Date;
  specialRequests: string[];
  mood: 'happy' | 'neutral' | 'frustrated' | 'angry';
  estimatedValue: number; // lifetime value
}

interface RoomAnalysis {
  roomNumber: string;
  status: 'clean' | 'dirty' | 'maintenance' | 'occupied' | 'out_of_order';
  cleanliness: number;
  amenities: string[];
  issues: string[];
  lastInspection: Date;
  guestSatisfactionHistory: number[];
}

interface ARTrainingScenario {
  id: string;
  name: string;
  description: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced' | 'expert';
  
  scenario: {
    context: string;
    challenges: string[];
    learningObjectives: string[];
  };
  
  arElements: {
    virtualGuests: number;
    overlayInformation: string[];
    interactiveElements: string[];
  };
  
  completion: {
    timeLimit: number;
    successCriteria: string[];
    skillsImproved: string[];
    rewards: { tokens: number; experience: number; certification?: string };
  };
}

class ARCameraEngine {
  private videoStream: MediaStream | null = null;
  private canvas: HTMLCanvasElement | null = null;
  private context: CanvasRenderingContext2D | null = null;
  private activeOverlays: AROverlay[] = [];
  private recognizedGuests: GuestRecognition[] = [];
  private roomAnalyses: RoomAnalysis[] = [];
  private trainingScenarios: ARTrainingScenario[] = [];
  
  constructor() {
    this.initializeGuestDatabase();
    this.initializeRoomDatabase();
    this.initializeTrainingScenarios();
  }
  
  private initializeGuestDatabase(): void {
    this.recognizedGuests = [
      {
        guestId: 'guest_001',
        name: 'Dr. Sarah Williams',
        preferences: ['Quiet rooms', 'Early check-in', 'Room service'],
        loyalty: 'vip',
        satisfaction: 94,
        lastVisit: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
        specialRequests: ['Hypoallergenic pillows', 'High floor', 'City view'],
        mood: 'happy',
        estimatedValue: 25000
      },
      {
        guestId: 'guest_002',
        name: 'Michael Chen',
        preferences: ['Business center access', 'Fast WiFi', 'Gym access'],
        loyalty: 'returning',
        satisfaction: 87,
        lastVisit: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000),
        specialRequests: ['Late checkout', 'Wake-up call'],
        mood: 'neutral',
        estimatedValue: 8500
      },
      {
        guestId: 'guest_003',
        name: 'Jennifer Rodriguez',
        preferences: ['Pool access', 'Restaurant reservations', 'Concierge service'],
        loyalty: 'diamond',
        satisfaction: 98,
        lastVisit: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
        specialRequests: ['Champagne welcome', 'Spa appointments', 'Private dining'],
        mood: 'happy',
        estimatedValue: 75000
      }
    ];
  }
  
  private initializeRoomDatabase(): void {
    this.roomAnalyses = [
      {
        roomNumber: '237',
        status: 'clean',
        cleanliness: 95,
        amenities: ['King bed', 'City view', 'Mini bar', 'Work desk'],
        issues: [],
        lastInspection: new Date(Date.now() - 2 * 60 * 60 * 1000),
        guestSatisfactionHistory: [92, 89, 95, 91, 88]
      },
      {
        roomNumber: '451',
        status: 'maintenance',
        cleanliness: 78,
        amenities: ['Queen bed', 'Garden view', 'Balcony'],
        issues: ['AC unit noise', 'Bathroom faucet drip'],
        lastInspection: new Date(Date.now() - 6 * 60 * 60 * 1000),
        guestSatisfactionHistory: [85, 82, 79, 84, 81]
      },
      {
        roomNumber: '102',
        status: 'occupied',
        cleanliness: 92,
        amenities: ['Twin beds', 'Pool view', 'Kitchenette'],
        issues: [],
        lastInspection: new Date(Date.now() - 1 * 60 * 60 * 1000),
        guestSatisfactionHistory: [94, 91, 93, 89, 92]
      }
    ];
  }
  
  private initializeTrainingScenarios(): void {
    this.trainingScenarios = [
      {
        id: 'vip_arrival_scenario',
        name: 'VIP Guest Arrival Protocol',
        description: 'Practice handling high-profile guest arrivals with media presence',
        difficulty: 'advanced',
        scenario: {
          context: 'Celebrity chef arriving for restaurant opening event',
          challenges: ['Media management', 'Security coordination', 'Discretion maintenance'],
          learningObjectives: ['VIP protocol mastery', 'Crisis communication', 'Team coordination']
        },
        arElements: {
          virtualGuests: 3,
          overlayInformation: ['Guest preferences', 'Security alerts', 'Media guidelines'],
          interactiveElements: ['Check-in system', 'Security phone', 'Manager communication']
        },
        completion: {
          timeLimit: 300, // 5 minutes
          successCriteria: ['Maintain guest privacy', 'Complete check-in efficiently', 'Coordinate security'],
          skillsImproved: ['Crisis management', 'VIP service', 'Communication'],
          rewards: { tokens: 100, experience: 250, certification: 'VIP Service Specialist' }
        }
      },
      {
        id: 'emergency_response_drill',
        name: 'Emergency Response Training',
        description: 'AR simulation of fire alarm response and guest evacuation',
        difficulty: 'expert',
        scenario: {
          context: 'Fire alarm activation during peak occupancy',
          challenges: ['Guest evacuation', 'Emergency communication', 'Safety protocols'],
          learningObjectives: ['Emergency leadership', 'Safety procedures', 'Crisis communication']
        },
        arElements: {
          virtualGuests: 15,
          overlayInformation: ['Evacuation routes', 'Emergency contacts', 'Safety procedures'],
          interactiveElements: ['Fire alarm panel', 'PA system', 'Emergency exits']
        },
        completion: {
          timeLimit: 600, // 10 minutes
          successCriteria: ['Evacuate all guests safely', 'Maintain calm', 'Follow protocols'],
          skillsImproved: ['Crisis management', 'Leadership', 'Safety protocols'],
          rewards: { tokens: 200, experience: 500, certification: 'Emergency Response Leader' }
        }
      }
    ];
  }
  
  async initializeCamera(): Promise<boolean> {
    try {
      this.videoStream = await navigator.mediaDevices.getUserMedia({
        video: { 
          facingMode: 'environment', // Back camera
          width: { ideal: 1920 },
          height: { ideal: 1080 }
        },
        audio: false
      });
      return true;
    } catch (error) {
      console.error('Camera access denied:', error);
      return false;
    }
  }
  
  startARSession(videoElement: HTMLVideoElement, canvasElement: HTMLCanvasElement): void {
    if (this.videoStream) {
      videoElement.srcObject = this.videoStream;
      this.canvas = canvasElement;
      this.context = canvasElement.getContext('2d');
      
      // Start AR processing
      this.processARFrame();
    }
  }
  
  private processARFrame(): void {
    if (!this.canvas || !this.context || !this.videoStream) return;
    
    // Simulate AR processing
    this.detectObjects();
    this.updateOverlays();
    this.renderOverlays();
    
    // Continue processing
    requestAnimationFrame(() => this.processARFrame());
  }
  
  private detectObjects(): void {
    // Simulate object detection (faces, QR codes, room numbers)
    if (Math.random() < 0.1) { // 10% chance per frame
      const detectionType = Math.random();
      
      if (detectionType < 0.4) {
        // Guest detection
        this.addGuestOverlay();
      } else if (detectionType < 0.7) {
        // Room detection
        this.addRoomOverlay();
      } else {
        // Performance overlay
        this.addPerformanceOverlay();
      }
    }
  }
  
  private addGuestOverlay(): void {
    const guest = this.recognizedGuests[Math.floor(Math.random() * this.recognizedGuests.length)];
    
    const overlay: AROverlay = {
      id: `guest_${Date.now()}`,
      type: 'guest_info',
      position: { x: Math.random() * 300 + 50, y: Math.random() * 200 + 50 },
      content: {
        title: guest.name,
        subtitle: `${guest.loyalty.toUpperCase()} Guest`,
        data: {
          satisfaction: guest.satisfaction,
          preferences: guest.preferences.slice(0, 2),
          mood: guest.mood,
          value: guest.estimatedValue
        },
        icon: guest.loyalty === 'vip' || guest.loyalty === 'diamond' ? '👑' : '👤'
      },
      priority: guest.loyalty === 'diamond' ? 'critical' : guest.loyalty === 'vip' ? 'high' : 'medium',
      duration: 10
    };
    
    this.activeOverlays.push(overlay);
  }
  
  private addRoomOverlay(): void {
    const room = this.roomAnalyses[Math.floor(Math.random() * this.roomAnalyses.length)];
    
    const overlay: AROverlay = {
      id: `room_${Date.now()}`,
      type: 'room_status',
      position: { x: Math.random() * 300 + 50, y: Math.random() * 200 + 50 },
      content: {
        title: `Room ${room.roomNumber}`,
        subtitle: room.status.replace('_', ' ').toUpperCase(),
        data: {
          cleanliness: room.cleanliness,
          status: room.status,
          issues: room.issues,
          satisfaction: room.guestSatisfactionHistory[room.guestSatisfactionHistory.length - 1]
        },
        icon: room.status === 'clean' ? '✅' : room.status === 'maintenance' ? '🔧' : '🏠'
      },
      priority: room.issues.length > 0 ? 'high' : 'low',
      duration: 8
    };
    
    this.activeOverlays.push(overlay);
  }
  
  private addPerformanceOverlay(): void {
    const overlay: AROverlay = {
      id: `performance_${Date.now()}`,
      type: 'performance',
      position: { x: 20, y: 20 },
      content: {
        title: 'Performance Metrics',
        data: {
          guestSatisfaction: 92,
          efficiency: 87,
          teamwork: 94,
          dailyEarnings: 156.50
        },
        icon: '📊'
      },
      priority: 'medium',
      duration: 5
    };
    
    this.activeOverlays.push(overlay);
  }
  
  private updateOverlays(): void {
    const now = Date.now();
    this.activeOverlays = this.activeOverlays.filter(overlay => {
      if (overlay.duration === 0) return true; // Permanent
      return (now - parseInt(overlay.id.split('_')[1])) < overlay.duration * 1000;
    });
  }
  
  private renderOverlays(): void {
    if (!this.context || !this.canvas) return;
    
    // Clear previous overlays
    this.context.clearRect(0, 0, this.canvas.width, this.canvas.height);
    
    // Render active overlays
    this.activeOverlays.forEach(overlay => {
      this.renderOverlay(overlay);
    });
  }
  
  private renderOverlay(overlay: AROverlay): void {
    if (!this.context) return;
    
    const { x, y } = overlay.position;
    const { title, subtitle, data, icon } = overlay.content;
    
    // Set overlay style based on priority
    const colors = {
      'low': '#3B82F6',      // Blue
      'medium': '#F59E0B',   // Yellow
      'high': '#EF4444',     // Red
      'critical': '#DC2626'  // Dark red
    };
    
    const color = colors[overlay.priority];
    
    // Draw overlay background
    this.context.fillStyle = 'rgba(0, 0, 0, 0.8)';
    this.context.fillRect(x, y, 200, 80);
    
    // Draw border
    this.context.strokeStyle = color;
    this.context.lineWidth = 2;
    this.context.strokeRect(x, y, 200, 80);
    
    // Draw content
    this.context.fillStyle = 'white';
    this.context.font = '14px Arial';
    this.context.fillText(icon + ' ' + title, x + 10, y + 20);
    
    if (subtitle) {
      this.context.fillStyle = '#9CA3AF';
      this.context.font = '12px Arial';
      this.context.fillText(subtitle, x + 10, y + 40);
    }
    
    // Draw data
    if (overlay.type === 'guest_info') {
      this.context.fillStyle = '#10B981';
      this.context.font = '11px Arial';
      this.context.fillText(`Satisfaction: ${data.satisfaction}%`, x + 10, y + 60);
    } else if (overlay.type === 'room_status') {
      this.context.fillStyle = data.issues.length > 0 ? '#EF4444' : '#10B981';
      this.context.font = '11px Arial';
      this.context.fillText(`Cleanliness: ${data.cleanliness}%`, x + 10, y + 60);
    }
  }
  
  startGuestRecognition(): void {
    // Simulate facial recognition and guest identification
    setInterval(() => {
      if (Math.random() < 0.3) { // 30% chance every 2 seconds
        this.addGuestOverlay();
      }
    }, 2000);
  }
  
  startRoomInspection(): void {
    // Simulate room analysis and status detection
    setInterval(() => {
      if (Math.random() < 0.2) { // 20% chance every 3 seconds
        this.addRoomOverlay();
      }
    }, 3000);
  }
  
  launchTrainingScenario(scenarioId: string): ARTrainingScenario | null {
    return this.trainingScenarios.find(s => s.id === scenarioId) || null;
  }
  
  // Public getters
  getActiveOverlays(): AROverlay[] {
    return this.activeOverlays;
  }
  
  getRecognizedGuests(): GuestRecognition[] {
    return this.recognizedGuests;
  }
  
  getRoomAnalyses(): RoomAnalysis[] {
    return this.roomAnalyses;
  }
  
  getTrainingScenarios(): ARTrainingScenario[] {
    return this.trainingScenarios;
  }
  
  isCameraSupported(): boolean {
    return !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia);
  }
}

export function ARCameraSystem({
  onGuestRecognized,
  onRoomAnalyzed,
  onTrainingComplete
}: {
  onGuestRecognized?: (guest: GuestRecognition) => void;
  onRoomAnalyzed?: (room: RoomAnalysis) => void;
  onTrainingComplete?: (scenario: ARTrainingScenario, score: number) => void;
}) {
  const [arEngine] = useState(() => new ARCameraEngine());
  const [cameraActive, setCameraActive] = useState(false);
  const [arMode, setArMode] = useState<'guest_recognition' | 'room_inspection' | 'training' | 'navigation'>('guest_recognition');
  const [activeOverlays, setActiveOverlays] = useState<AROverlay[]>([]);
  const [selectedTraining, setSelectedTraining] = useState<string | null>(null);
  
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  const isSupported = arEngine.isCameraSupported();
  const recognizedGuests = arEngine.getRecognizedGuests();
  const roomAnalyses = arEngine.getRoomAnalyses();
  const trainingScenarios = arEngine.getTrainingScenarios();

  const startARCamera = async () => {
    if (!isSupported) {
      alert('Camera not supported on this device');
      return;
    }
    
    const success = await arEngine.initializeCamera();
    if (success && videoRef.current && canvasRef.current) {
      arEngine.startARSession(videoRef.current, canvasRef.current);
      setCameraActive(true);
      
      // Start appropriate AR mode
      if (arMode === 'guest_recognition') {
        arEngine.startGuestRecognition();
      } else if (arMode === 'room_inspection') {
        arEngine.startRoomInspection();
      }
    }
  };

  const stopARCamera = () => {
    setCameraActive(false);
    // Stop camera stream
  };

  useEffect(() => {
    if (cameraActive) {
      const updateOverlays = setInterval(() => {
        setActiveOverlays(arEngine.getActiveOverlays());
      }, 500);
      
      return () => clearInterval(updateOverlays);
    }
  }, [cameraActive, arEngine]);

  const getModeIcon = (mode: string) => {
    const icons = {
      'guest_recognition': <Users className="w-4 h-4" />,
      'room_inspection': <Scan className="w-4 h-4" />,
      'training': <Award className="w-4 h-4" />,
      'navigation': <Target className="w-4 h-4" />
    };
    return icons[mode as keyof typeof icons] || <Camera className="w-4 h-4" />;
  };

  return (
    <div className="space-y-6">
      {/* AR Camera Header */}
      <Card className="bg-gradient-to-r from-cyan-900/20 to-blue-900/20 border-cyan-500/50 backdrop-blur-md">
        <CardHeader>
          <CardTitle className="text-white text-2xl flex items-center gap-2">
            <Camera className="w-6 h-6 text-cyan-400" />
            AR Camera Integration v2.0
            <Badge className="bg-cyan-600/20 text-cyan-300 border-cyan-600 ml-2">
              REAL-WORLD
            </Badge>
          </CardTitle>
          <p className="text-cyan-300">
            Revolutionary augmented reality overlays for real-world hotel management training
          </p>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-gradient-to-br from-cyan-600/20 to-blue-600/20 rounded-lg border border-cyan-500/30">
              <Camera className="w-8 h-8 text-cyan-400 mx-auto mb-2" />
              <div className="text-white font-semibold">Camera Support</div>
              <div className={`text-lg ${isSupported ? 'text-green-400' : 'text-red-400'}`}>
                {isSupported ? 'Available' : 'Not Supported'}
              </div>
            </div>
            
            <div className="text-center p-4 bg-gradient-to-br from-green-600/20 to-cyan-600/20 rounded-lg border border-green-500/30">
              <Eye className="w-8 h-8 text-green-400 mx-auto mb-2" />
              <div className="text-white font-semibold">Recognition</div>
              <div className="text-lg text-green-400">{recognizedGuests.length} Guests</div>
            </div>
            
            <div className="text-center p-4 bg-gradient-to-br from-purple-600/20 to-pink-600/20 rounded-lg border border-purple-500/30">
              <Scan className="w-8 h-8 text-purple-400 mx-auto mb-2" />
              <div className="text-white font-semibold">Room Analysis</div>
              <div className="text-lg text-purple-400">{roomAnalyses.length} Rooms</div>
            </div>
            
            <div className="text-center p-4 bg-gradient-to-br from-yellow-600/20 to-orange-600/20 rounded-lg border border-yellow-500/30">
              <Award className="w-8 h-8 text-yellow-400 mx-auto mb-2" />
              <div className="text-white font-semibold">AR Training</div>
              <div className="text-lg text-yellow-400">{trainingScenarios.length} Scenarios</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* AR Camera Interface */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Camera View */}
        <Card className="bg-black/80 border-cyan-500/50">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Eye className="w-5 h-5" />
              AR Camera View
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="relative bg-gray-900 rounded-lg overflow-hidden" style={{ aspectRatio: '16/9' }}>
              {cameraActive ? (
                <>
                  <video
                    ref={videoRef}
                    autoPlay
                    muted
                    playsInline
                    className="w-full h-full object-cover"
                  />
                  <canvas
                    ref={canvasRef}
                    className="absolute inset-0 w-full h-full"
                    width={400}
                    height={300}
                  />
                  
                  {/* AR Overlays */}
                  {activeOverlays.map(overlay => (
                    <div
                      key={overlay.id}
                      className="absolute bg-black/80 border border-cyan-400 rounded p-2 text-white text-sm"
                      style={{
                        left: overlay.position.x,
                        top: overlay.position.y,
                        minWidth: '150px'
                      }}
                    >
                      <div className="font-semibold flex items-center gap-1">
                        <span>{overlay.content.icon}</span>
                        {overlay.content.title}
                      </div>
                      {overlay.content.subtitle && (
                        <div className="text-cyan-300 text-xs">{overlay.content.subtitle}</div>
                      )}
                      {overlay.type === 'guest_info' && (
                        <div className="text-xs mt-1">
                          <div className="text-green-400">Satisfaction: {overlay.content.data.satisfaction}%</div>
                          <div className="text-yellow-400">Mood: {overlay.content.data.mood}</div>
                        </div>
                      )}
                      {overlay.type === 'room_status' && (
                        <div className="text-xs mt-1">
                          <div className="text-blue-400">Cleanliness: {overlay.content.data.cleanliness}%</div>
                          {overlay.content.data.issues.length > 0 && (
                            <div className="text-red-400">Issues: {overlay.content.data.issues.length}</div>
                          )}
                        </div>
                      )}
                    </div>
                  ))}
                </>
              ) : (
                <div className="flex items-center justify-center h-full">
                  <div className="text-center">
                    <Camera className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                    <div className="text-white text-lg font-semibold mb-2">AR Camera Ready</div>
                    <div className="text-gray-400 mb-4">
                      {isSupported ? 'Tap "Start AR" to begin real-world overlays' : 'Camera not supported on this device'}
                    </div>
                  </div>
                </div>
              )}
            </div>
            
            <div className="flex gap-2">
              <Button
                onClick={cameraActive ? stopARCamera : startARCamera}
                disabled={!isSupported}
                className={`flex-1 ${cameraActive ? 'bg-red-600 hover:bg-red-700' : 'bg-cyan-600 hover:bg-cyan-700'}`}
              >
                {cameraActive ? (
                  <>
                    <Eye className="w-4 h-4 mr-2" />
                    Stop AR
                  </>
                ) : (
                  <>
                    <Camera className="w-4 h-4 mr-2" />
                    Start AR
                  </>
                )}
              </Button>
              
              <Button
                onClick={() => console.log('Taking AR screenshot')}
                disabled={!cameraActive}
                className="bg-purple-600 hover:bg-purple-700"
              >
                <Scan className="w-4 h-4" />
              </Button>
            </div>
            
            {/* AR Mode Selection */}
            <div className="border-t border-gray-700 pt-4">
              <h4 className="text-white font-semibold mb-3">AR Mode</h4>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { id: 'guest_recognition', name: 'Guest Recognition', icon: <Users className="w-4 h-4" /> },
                  { id: 'room_inspection', name: 'Room Inspection', icon: <Scan className="w-4 h-4" /> },
                  { id: 'training', name: 'AR Training', icon: <Award className="w-4 h-4" /> },
                  { id: 'navigation', name: 'Navigation', icon: <Target className="w-4 h-4" /> }
                ].map(mode => (
                  <Button
                    key={mode.id}
                    onClick={() => setArMode(mode.id as any)}
                    className={`${
                      arMode === mode.id ? 'bg-cyan-600' : 'bg-gray-800'
                    } text-xs`}
                    size="sm"
                  >
                    {mode.icon}
                    <span className="ml-1">{mode.name}</span>
                  </Button>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* AR Information Panel */}
        <Card className="bg-black/80 border-purple-500/50">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Database className="w-5 h-5" />
              AR Information Database
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {arMode === 'guest_recognition' && (
              <div>
                <h4 className="text-white font-semibold mb-3">Recognized Guests</h4>
                <div className="space-y-3 max-h-64 overflow-y-auto">
                  {recognizedGuests.map(guest => (
                    <div key={guest.guestId} className="bg-gray-800/50 p-3 rounded-lg border border-gray-600">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <span className="text-2xl">
                            {guest.loyalty === 'diamond' ? '💎' : guest.loyalty === 'vip' ? '👑' : '👤'}
                          </span>
                          <div>
                            <div className="text-white font-medium">{guest.name}</div>
                            <div className="text-gray-400 text-sm">{guest.loyalty.toUpperCase()} Guest</div>
                          </div>
                        </div>
                        <Badge className={`${
                          guest.mood === 'happy' ? 'bg-green-600/20 text-green-300 border-green-600' :
                          guest.mood === 'neutral' ? 'bg-blue-600/20 text-blue-300 border-blue-600' :
                          guest.mood === 'frustrated' ? 'bg-yellow-600/20 text-yellow-300 border-yellow-600' :
                          'bg-red-600/20 text-red-300 border-red-600'
                        }`}>
                          {guest.mood}
                        </Badge>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-2 text-xs">
                        <div>
                          <span className="text-gray-400">Satisfaction:</span>
                          <span className="text-green-400 ml-1">{guest.satisfaction}%</span>
                        </div>
                        <div>
                          <span className="text-gray-400">Value:</span>
                          <span className="text-yellow-400 ml-1">${guest.estimatedValue.toLocaleString()}</span>
                        </div>
                      </div>
                      
                      <div className="mt-2">
                        <div className="text-gray-400 text-xs">Preferences:</div>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {guest.preferences.slice(0, 2).map((pref, index) => (
                            <Badge key={index} className="bg-blue-600/20 text-blue-300 border-blue-600 text-xs">
                              {pref}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
            
            {arMode === 'room_inspection' && (
              <div>
                <h4 className="text-white font-semibold mb-3">Room Analysis</h4>
                <div className="space-y-3 max-h-64 overflow-y-auto">
                  {roomAnalyses.map(room => (
                    <div key={room.roomNumber} className="bg-gray-800/50 p-3 rounded-lg border border-gray-600">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <span className="text-2xl">
                            {room.status === 'clean' ? '✅' : room.status === 'maintenance' ? '🔧' : '🏠'}
                          </span>
                          <div>
                            <div className="text-white font-medium">Room {room.roomNumber}</div>
                            <div className="text-gray-400 text-sm">{room.status.replace('_', ' ').toUpperCase()}</div>
                          </div>
                        </div>
                        <Badge className={`${
                          room.status === 'clean' ? 'bg-green-600/20 text-green-300 border-green-600' :
                          room.status === 'maintenance' ? 'bg-yellow-600/20 text-yellow-300 border-yellow-600' :
                          'bg-blue-600/20 text-blue-300 border-blue-600'
                        }`}>
                          {room.cleanliness}% Clean
                        </Badge>
                      </div>
                      
                      {room.issues.length > 0 && (
                        <div className="mt-2">
                          <div className="text-red-400 text-xs">Issues:</div>
                          <ul className="text-red-300 text-xs mt-1 space-y-0.5">
                            {room.issues.map((issue, index) => (
                              <li key={index}>• {issue}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                      
                      <div className="mt-2 text-xs text-gray-400">
                        Last inspection: {room.lastInspection.toLocaleTimeString()}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
            
            {arMode === 'training' && (
              <div>
                <h4 className="text-white font-semibold mb-3">AR Training Scenarios</h4>
                <div className="space-y-3">
                  {trainingScenarios.map(scenario => (
                    <div key={scenario.id} className="bg-gray-800/50 p-3 rounded-lg border border-gray-600">
                      <div className="flex items-center justify-between mb-2">
                        <div>
                          <div className="text-white font-medium">{scenario.name}</div>
                          <div className="text-gray-400 text-sm">{scenario.description}</div>
                        </div>
                        <Badge className={`${
                          scenario.difficulty === 'beginner' ? 'bg-green-600/20 text-green-300 border-green-600' :
                          scenario.difficulty === 'intermediate' ? 'bg-blue-600/20 text-blue-300 border-blue-600' :
                          scenario.difficulty === 'advanced' ? 'bg-purple-600/20 text-purple-300 border-purple-600' :
                          'bg-red-600/20 text-red-300 border-red-600'
                        }`}>
                          {scenario.difficulty.toUpperCase()}
                        </Badge>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-2 text-xs mb-3">
                        <div>
                          <span className="text-gray-400">Time Limit:</span>
                          <span className="text-blue-400 ml-1">{scenario.completion.timeLimit / 60} min</span>
                        </div>
                        <div>
                          <span className="text-gray-400">Rewards:</span>
                          <span className="text-green-400 ml-1">{scenario.completion.rewards.tokens} tokens</span>
                        </div>
                      </div>
                      
                      <Button
                        onClick={() => setSelectedTraining(scenario.id)}
                        disabled={!cameraActive}
                        className="w-full bg-purple-600 hover:bg-purple-700"
                        size="sm"
                      >
                        <Award className="w-3 h-3 mr-1" />
                        Start Training
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Active Overlays Info */}
      {activeOverlays.length > 0 && (
        <Card className="bg-gradient-to-r from-cyan-900/30 to-purple-900/30 border-cyan-500/50 backdrop-blur-md">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Activity className="w-5 h-5" />
              Active AR Overlays ({activeOverlays.length})
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {activeOverlays.map(overlay => (
                <div key={overlay.id} className="bg-black/50 p-3 rounded-lg border border-cyan-500/30">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-white font-medium">{overlay.content.title}</span>
                    <Badge className={`${
                      overlay.priority === 'critical' ? 'bg-red-600/20 text-red-300 border-red-600' :
                      overlay.priority === 'high' ? 'bg-orange-600/20 text-orange-300 border-orange-600' :
                      overlay.priority === 'medium' ? 'bg-yellow-600/20 text-yellow-300 border-yellow-600' :
                      'bg-green-600/20 text-green-300 border-green-600'
                    }`}>
                      {overlay.priority}
                    </Badge>
                  </div>
                  <div className="text-sm text-gray-400">
                    Type: {overlay.type.replace('_', ' ')}
                  </div>
                  <div className="text-sm text-cyan-400">
                    Position: ({overlay.position.x}, {overlay.position.y})
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

export default ARCameraSystem;