import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Button } from './ui/button';
import { 
  Users, Crown, Trophy, Target, Activity, Zap,
  MessageCircle, Award, Star, TrendingUp, Network,
  Globe, Shield, Clock, Eye, Heart, Gamepad2
} from 'lucide-react';

// ============================================================================
// 🌐 REAL-TIME MULTIPLAYER SYSTEM v3.0 - COLLABORATIVE GAMEPLAY 🌐
// ============================================================================

interface MultiplayerPlayer {
  id: string;
  name: string;
  avatar: string;
  level: number;
  position: string;
  department: string;
  hotel: string;
  
  stats: {
    performance: number;
    guestSatisfaction: number;
    teamwork: number;
    leadership: number;
  };
  
  status: 'online' | 'in_shift' | 'break' | 'offline';
  currentActivity: string;
  location: string;
  
  achievements: string[];
  specialization: string;
  experience: number;
  
  collaboration: {
    helpedOthers: number;
    receivedHelp: number;
    teamProjects: string[];
    mentorshipHours: number;
  };
}

interface TeamChallenge {
  id: string;
  name: string;
  description: string;
  type: 'cooperation' | 'competition' | 'training' | 'crisis';
  duration: number; // minutes
  maxParticipants: number;
  
  objectives: {
    primary: string;
    secondary: string[];
    bonus: string[];
  };
  
  rewards: {
    individual: { experience: number; money: number; skills: any };
    team: { bonus: number; recognition: string; unlocks: string[] };
  };
  
  participants: string[];
  status: 'open' | 'active' | 'completed';
  startTime?: Date;
  leaderboard: Array<{ playerId: string; score: number; contribution: string }>;
}

interface HotelNetwork {
  id: string;
  name: string;
  location: string;
  tier: 'budget' | 'mid-scale' | 'upscale' | 'luxury' | 'ultra-luxury';
  
  metrics: {
    occupancy: number;
    satisfaction: number;
    revenue: number;
    efficiency: number;
  };
  
  staff: {
    total: number;
    online: number;
    departments: { [dept: string]: number };
  };
  
  activeEvents: string[];
  needsAssistance: boolean;
}

class MultiplayerEngine {
  private connectedPlayers: Map<string, MultiplayerPlayer> = new Map();
  private activeTeamChallenges: TeamChallenge[] = [];
  private hotelNetwork: HotelNetwork[] = [];
  private playerRankings: Array<{ playerId: string; score: number; category: string }> = [];
  
  constructor() {
    this.initializeSimulatedPlayers();
    this.initializeTeamChallenges();
    this.initializeHotelNetwork();
    this.startMultiplayerSimulation();
  }
  
  private initializeSimulatedPlayers(): void {
    const simulatedPlayers = [
      {
        id: 'player_sarah',
        name: 'Sarah Chen',
        avatar: '👩‍💼',
        level: 15,
        position: 'Assistant Manager',
        department: 'Front Office',
        hotel: 'Grand Plaza Downtown',
        stats: { performance: 92, guestSatisfaction: 89, teamwork: 95, leadership: 78 },
        status: 'in_shift' as const,
        currentActivity: 'Training new employee',
        location: 'Front Desk',
        achievements: ['Team Leader', 'Guest Satisfaction Expert', 'Training Specialist'],
        specialization: 'Leadership Visionary',
        experience: 2847,
        collaboration: { helpedOthers: 23, receivedHelp: 8, teamProjects: ['Q3 Efficiency Initiative'], mentorshipHours: 45 }
      },
      {
        id: 'player_marcus',
        name: 'Marcus Rodriguez',
        avatar: '👨‍💻',
        level: 22,
        position: 'Operations Manager',
        department: 'Operations',
        hotel: 'Luxury Suites Resort',
        stats: { performance: 88, guestSatisfaction: 85, teamwork: 82, leadership: 91 },
        status: 'online' as const,
        currentActivity: 'Reviewing daily reports',
        location: 'Management Office',
        achievements: ['Operations Excellence', 'Crisis Manager', 'Innovation Leader'],
        specialization: 'Operations Excellence',
        experience: 4521,
        collaboration: { helpedOthers: 31, receivedHelp: 12, teamProjects: ['Digital Transformation'], mentorshipHours: 67 }
      },
      {
        id: 'player_elena',
        name: 'Elena Kim',
        avatar: '👩‍🎓',
        level: 8,
        position: 'Guest Services Agent',
        department: 'Guest Services',
        hotel: 'Boutique Hotel Central',
        stats: { performance: 85, guestSatisfaction: 94, teamwork: 88, leadership: 52 },
        status: 'break' as const,
        currentActivity: 'Lunch break',
        location: 'Staff Lounge',
        achievements: ['Customer Service Star', 'Problem Solver', 'Team Player'],
        specialization: 'Customer Excellence',
        experience: 1234,
        collaboration: { helpedOthers: 15, receivedHelp: 18, teamProjects: ['Guest Experience Enhancement'], mentorshipHours: 12 }
      },
      {
        id: 'player_david',
        name: 'David Park',
        avatar: '👨‍🔧',
        level: 35,
        position: 'Regional Director',
        department: 'Executive',
        hotel: 'Corporate Headquarters',
        stats: { performance: 96, guestSatisfaction: 87, teamwork: 85, leadership: 98 },
        status: 'online' as const,
        currentActivity: 'Strategic planning meeting',
        location: 'Executive Suite',
        achievements: ['Industry Leader', 'Visionary', 'Transformation Champion', 'Global Recognition'],
        specialization: 'Global Ambassador',
        experience: 8934,
        collaboration: { helpedOthers: 89, receivedHelp: 5, teamProjects: ['Global Expansion', 'Sustainability Initiative'], mentorshipHours: 234 }
      }
    ];
    
    simulatedPlayers.forEach(player => {
      this.connectedPlayers.set(player.id, player as MultiplayerPlayer);
    });
  }
  
  private initializeTeamChallenges(): void {
    this.activeTeamChallenges = [
      {
        id: 'crisis_response_drill',
        name: 'Emergency Response Drill',
        description: 'Coordinate response to simulated hotel emergency across multiple properties',
        type: 'crisis',
        duration: 45,
        maxParticipants: 8,
        objectives: {
          primary: 'Evacuate all guests safely within 15 minutes',
          secondary: ['Maintain communication', 'Coordinate with emergency services', 'Document procedures'],
          bonus: ['Zero injuries', 'Media management', 'Guest satisfaction maintained']
        },
        rewards: {
          individual: { experience: 200, money: 150, skills: { crisisManagement: 8, leadership: 5 } },
          team: { bonus: 500, recognition: 'Crisis Response Team', unlocks: ['Advanced Emergency Training'] }
        },
        participants: ['player_sarah', 'player_marcus'],
        status: 'open',
        leaderboard: []
      },
      {
        id: 'guest_satisfaction_challenge',
        name: 'Guest Satisfaction Sprint',
        description: '48-hour challenge to achieve highest guest satisfaction scores across the network',
        type: 'competition',
        duration: 2880, // 48 hours
        maxParticipants: 20,
        objectives: {
          primary: 'Achieve 95%+ guest satisfaction rating',
          secondary: ['Handle 50+ guest interactions', 'Zero complaints', 'Exceed service standards'],
          bonus: ['Perfect reviews', 'Upsell achievements', 'Team collaboration']
        },
        rewards: {
          individual: { experience: 500, money: 300, skills: { hospitality: 10, communication: 8 } },
          team: { bonus: 1000, recognition: 'Service Excellence Champions', unlocks: ['VIP Guest Access'] }
        },
        participants: ['player_elena', 'player_sarah'],
        status: 'active',
        startTime: new Date(Date.now() - 6 * 60 * 60 * 1000), // Started 6 hours ago
        leaderboard: [
          { playerId: 'player_elena', score: 97, contribution: 'Outstanding guest interactions' },
          { playerId: 'player_sarah', score: 94, contribution: 'Excellent team leadership' }
        ]
      },
      {
        id: 'innovation_hackathon',
        name: 'Hospitality Innovation Hackathon',
        description: 'Collaborate to design revolutionary guest experience improvements',
        type: 'cooperation',
        duration: 180,
        maxParticipants: 12,
        objectives: {
          primary: 'Develop innovative guest service solution',
          secondary: ['Create implementation plan', 'Design user experience', 'Calculate ROI'],
          bonus: ['Prototype development', 'Industry presentation', 'Patent potential']
        },
        rewards: {
          individual: { experience: 400, money: 250, skills: { networking: 6, leadership: 7 } },
          team: { bonus: 800, recognition: 'Innovation Team', unlocks: ['R&D Department Access'] }
        },
        participants: ['player_david', 'player_marcus'],
        status: 'open',
        leaderboard: []
      }
    ];
  }
  
  private initializeHotelNetwork(): void {
    this.hotelNetwork = [
      {
        id: 'grand_plaza',
        name: 'Grand Plaza Downtown',
        location: 'New York City',
        tier: 'upscale',
        metrics: { occupancy: 87, satisfaction: 91, revenue: 145000, efficiency: 83 },
        staff: { total: 45, online: 23, departments: { 'Front Office': 8, 'Housekeeping': 12, 'Food Service': 15, 'Management': 10 } },
        activeEvents: ['Business Conference', 'VIP Arrival'],
        needsAssistance: false
      },
      {
        id: 'luxury_suites',
        name: 'Luxury Suites Resort',
        location: 'Miami Beach',
        tier: 'luxury',
        metrics: { occupancy: 94, satisfaction: 96, revenue: 287000, efficiency: 91 },
        staff: { total: 78, online: 42, departments: { 'Front Office': 15, 'Concierge': 8, 'Spa': 12, 'Food Service': 25, 'Management': 18 } },
        activeEvents: ['Celebrity Guest', 'Fashion Week'],
        needsAssistance: false
      },
      {
        id: 'boutique_central',
        name: 'Boutique Hotel Central',
        location: 'San Francisco',
        tier: 'upscale',
        metrics: { occupancy: 76, satisfaction: 88, revenue: 98000, efficiency: 79 },
        staff: { total: 28, online: 18, departments: { 'Front Office': 6, 'Housekeeping': 8, 'Food Service': 10, 'Management': 4 } },
        activeEvents: ['Tech Conference Overflow'],
        needsAssistance: true
      }
    ];
  }
  
  private startMultiplayerSimulation(): void {
    // Simulate real-time multiplayer activity
    setInterval(() => {
      this.updatePlayerActivities();
      this.updateTeamChallengeProgress();
      this.updateHotelMetrics();
    }, 5000);
  }
  
  private updatePlayerActivities(): void {
    this.connectedPlayers.forEach(player => {
      // Simulate player activity changes
      if (Math.random() < 0.1) {
        const activities = [
          'Checking in guest',
          'Handling complaint',
          'Training session',
          'Team meeting',
          'System maintenance',
          'Guest assistance',
          'Report writing',
          'Quality inspection'
        ];
        player.currentActivity = activities[Math.floor(Math.random() * activities.length)];
      }
      
      // Simulate performance fluctuations
      if (Math.random() < 0.05) {
        player.stats.performance = Math.max(70, Math.min(100, player.stats.performance + (Math.random() - 0.5) * 10));
      }
    });
  }
  
  private updateTeamChallengeProgress(): void {
    this.activeTeamChallenges.forEach(challenge => {
      if (challenge.status === 'active') {
        // Update leaderboard scores
        challenge.leaderboard.forEach(entry => {
          if (Math.random() < 0.3) {
            entry.score = Math.max(0, Math.min(100, entry.score + (Math.random() - 0.3) * 5));
          }
        });
      }
    });
  }
  
  private updateHotelMetrics(): void {
    this.hotelNetwork.forEach(hotel => {
      // Simulate real-time hotel metrics changes
      if (Math.random() < 0.2) {
        hotel.metrics.occupancy = Math.max(60, Math.min(100, hotel.metrics.occupancy + (Math.random() - 0.5) * 8));
        hotel.metrics.satisfaction = Math.max(70, Math.min(100, hotel.metrics.satisfaction + (Math.random() - 0.5) * 6));
      }
      
      // Update staff online status
      hotel.staff.online = Math.floor(hotel.staff.total * (0.6 + Math.random() * 0.4));
    });
  }
  
  joinTeamChallenge(challengeId: string, playerId: string): boolean {
    const challenge = this.activeTeamChallenges.find(c => c.id === challengeId);
    if (challenge && challenge.participants.length < challenge.maxParticipants) {
      challenge.participants.push(playerId);
      if (challenge.status === 'open' && challenge.participants.length >= 2) {
        challenge.status = 'active';
        challenge.startTime = new Date();
      }
      return true;
    }
    return false;
  }
  
  sendHelpRequest(fromPlayerId: string, toPlayerId: string, requestType: string): void {
    const fromPlayer = this.connectedPlayers.get(fromPlayerId);
    const toPlayer = this.connectedPlayers.get(toPlayerId);
    
    if (fromPlayer && toPlayer) {
      fromPlayer.collaboration.receivedHelp++;
      toPlayer.collaboration.helpedOthers++;
      
      // Update teamwork stats
      fromPlayer.stats.teamwork = Math.min(100, fromPlayer.stats.teamwork + 2);
      toPlayer.stats.teamwork = Math.min(100, toPlayer.stats.teamwork + 3);
    }
  }
  
  // Public getters
  getConnectedPlayers(): MultiplayerPlayer[] {
    return Array.from(this.connectedPlayers.values());
  }
  
  getActiveTeamChallenges(): TeamChallenge[] {
    return this.activeTeamChallenges;
  }
  
  getHotelNetwork(): HotelNetwork[] {
    return this.hotelNetwork;
  }
  
  getPlayerRankings(): Array<{ playerId: string; score: number; category: string }> {
    return this.playerRankings;
  }
}

export function MultiplayerSystem({
  currentPlayerId = 'player_current',
  onTeamChallengeJoin,
  onHelpRequest
}: {
  currentPlayerId?: string;
  onTeamChallengeJoin?: (challengeId: string) => void;
  onHelpRequest?: (playerId: string, requestType: string) => void;
}) {
  const [multiplayerEngine] = useState(() => new MultiplayerEngine());
  const [connectedPlayers, setConnectedPlayers] = useState<MultiplayerPlayer[]>([]);
  const [teamChallenges, setTeamChallenges] = useState<TeamChallenge[]>([]);
  const [hotelNetwork, setHotelNetwork] = useState<HotelNetwork[]>([]);
  const [selectedView, setSelectedView] = useState<'players' | 'challenges' | 'network' | 'rankings'>('players');

  useEffect(() => {
    const updateMultiplayerData = () => {
      setConnectedPlayers(multiplayerEngine.getConnectedPlayers());
      setTeamChallenges(multiplayerEngine.getActiveTeamChallenges());
      setHotelNetwork(multiplayerEngine.getHotelNetwork());
    };

    updateMultiplayerData();
    const interval = setInterval(updateMultiplayerData, 3000);
    return () => clearInterval(interval);
  }, [multiplayerEngine]);

  const getStatusColor = (status: string) => {
    const colors = {
      'online': 'text-green-400',
      'in_shift': 'text-blue-400',
      'break': 'text-yellow-400',
      'offline': 'text-gray-400'
    };
    return colors[status as keyof typeof colors] || 'text-gray-400';
  };

  const getTierColor = (tier: string) => {
    const colors = {
      'budget': 'text-green-400',
      'mid-scale': 'text-blue-400',
      'upscale': 'text-purple-400',
      'luxury': 'text-yellow-400',
      'ultra-luxury': 'text-pink-400'
    };
    return colors[tier as keyof typeof colors] || 'text-gray-400';
  };

  const joinChallenge = (challengeId: string) => {
    const success = multiplayerEngine.joinTeamChallenge(challengeId, currentPlayerId);
    if (success && onTeamChallengeJoin) {
      onTeamChallengeJoin(challengeId);
    }
  };

  const requestHelp = (playerId: string, requestType: string) => {
    multiplayerEngine.sendHelpRequest(currentPlayerId, playerId, requestType);
    if (onHelpRequest) {
      onHelpRequest(playerId, requestType);
    }
  };

  return (
    <div className="space-y-6">
      {/* Multiplayer Header */}
      <Card className="bg-gradient-to-r from-blue-900/20 to-purple-900/20 border-blue-500/50 backdrop-blur-md">
        <CardHeader>
          <CardTitle className="text-white text-2xl flex items-center gap-2">
            <Users className="w-6 h-6 text-blue-400" />
            Real-Time Multiplayer System v3.0
            <Badge className="bg-blue-600/20 text-blue-300 border-blue-600 ml-2">
              COLLABORATIVE
            </Badge>
          </CardTitle>
          <p className="text-blue-300">
            Connect with hospitality professionals worldwide for collaborative challenges and career growth
          </p>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-gradient-to-br from-green-600/20 to-blue-600/20 rounded-lg border border-green-500/30">
              <Users className="w-8 h-8 text-green-400 mx-auto mb-2" />
              <div className="text-white font-semibold">Online Players</div>
              <div className="text-2xl text-green-400">{connectedPlayers.filter(p => p.status !== 'offline').length}</div>
            </div>
            
            <div className="text-center p-4 bg-gradient-to-br from-purple-600/20 to-pink-600/20 rounded-lg border border-purple-500/30">
              <Trophy className="w-8 h-8 text-purple-400 mx-auto mb-2" />
              <div className="text-white font-semibold">Active Challenges</div>
              <div className="text-2xl text-purple-400">{teamChallenges.filter(c => c.status === 'active').length}</div>
            </div>
            
            <div className="text-center p-4 bg-gradient-to-br from-yellow-600/20 to-orange-600/20 rounded-lg border border-yellow-500/30">
              <Globe className="w-8 h-8 text-yellow-400 mx-auto mb-2" />
              <div className="text-white font-semibold">Hotel Network</div>
              <div className="text-2xl text-yellow-400">{hotelNetwork.length}</div>
            </div>
            
            <div className="text-center p-4 bg-gradient-to-br from-cyan-600/20 to-blue-600/20 rounded-lg border border-cyan-500/30">
              <Network className="w-8 h-8 text-cyan-400 mx-auto mb-2" />
              <div className="text-white font-semibold">Collaboration Score</div>
              <div className="text-2xl text-cyan-400">94%</div>
            </div>
          </div>
          
          <div className="mt-6 flex gap-2">
            {['players', 'challenges', 'network', 'rankings'].map(view => (
              <Button
                key={view}
                onClick={() => setSelectedView(view as any)}
                className={selectedView === view ? 'bg-blue-600' : 'bg-gray-800'}
                size="sm"
              >
                {view.charAt(0).toUpperCase() + view.slice(1)}
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Connected Players View */}
      {selectedView === 'players' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {connectedPlayers.map(player => (
            <Card key={player.id} className="bg-black/80 border-blue-500/50">
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="text-3xl">{player.avatar}</div>
                    <div>
                      <div className="text-white font-semibold">{player.name}</div>
                      <div className="text-gray-400 text-sm">
                        Level {player.level} {player.position}
                      </div>
                      <div className="text-blue-400 text-sm">{player.hotel}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge className={`${
                      player.status === 'online' ? 'bg-green-600/20 text-green-300 border-green-600' :
                      player.status === 'in_shift' ? 'bg-blue-600/20 text-blue-300 border-blue-600' :
                      player.status === 'break' ? 'bg-yellow-600/20 text-yellow-300 border-yellow-600' :
                      'bg-gray-600/20 text-gray-300 border-gray-600'
                    }`}>
                      {player.status.replace('_', ' ').toUpperCase()}
                    </Badge>
                  </div>
                </div>
                
                <div className="text-sm text-gray-300 mb-3">
                  📍 {player.location} • {player.currentActivity}
                </div>
                
                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div>
                    <div className="text-xs text-gray-400">Performance</div>
                    <div className="text-green-400">{player.stats.performance}%</div>
                    <Progress value={player.stats.performance} className="h-1 bg-gray-700 mt-1" />
                  </div>
                  <div>
                    <div className="text-xs text-gray-400">Guest Satisfaction</div>
                    <div className="text-blue-400">{player.stats.guestSatisfaction}%</div>
                    <Progress value={player.stats.guestSatisfaction} className="h-1 bg-gray-700 mt-1" />
                  </div>
                  <div>
                    <div className="text-xs text-gray-400">Teamwork</div>
                    <div className="text-purple-400">{player.stats.teamwork}%</div>
                    <Progress value={player.stats.teamwork} className="h-1 bg-gray-700 mt-1" />
                  </div>
                  <div>
                    <div className="text-xs text-gray-400">Leadership</div>
                    <div className="text-yellow-400">{player.stats.leadership}%</div>
                    <Progress value={player.stats.leadership} className="h-1 bg-gray-700 mt-1" />
                  </div>
                </div>
                
                <div className="flex gap-2">
                  <Button
                    onClick={() => requestHelp(player.id, 'general_assistance')}
                    className="bg-green-600 hover:bg-green-700 flex-1"
                    size="sm"
                  >
                    <MessageCircle className="w-3 h-3 mr-1" />
                    Request Help
                  </Button>
                  <Button
                    onClick={() => requestHelp(player.id, 'mentorship')}
                    className="bg-purple-600 hover:bg-purple-700 flex-1"
                    size="sm"
                  >
                    <Award className="w-3 h-3 mr-1" />
                    Mentorship
                  </Button>
                </div>
                
                <div className="mt-3 text-xs text-gray-400">
                  Helped others: {player.collaboration.helpedOthers} • Experience: {player.experience.toLocaleString()} XP
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Team Challenges View */}
      {selectedView === 'challenges' && (
        <div className="space-y-6">
          {teamChallenges.map(challenge => (
            <Card key={challenge.id} className="bg-black/80 border-purple-500/50">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <Trophy className="w-6 h-6 text-purple-400" />
                    <div>
                      <h3 className="text-white text-xl font-bold">{challenge.name}</h3>
                      <p className="text-gray-400">{challenge.description}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge className={`${
                      challenge.status === 'active' ? 'bg-green-600/20 text-green-300 border-green-600' :
                      challenge.status === 'open' ? 'bg-blue-600/20 text-blue-300 border-blue-600' :
                      'bg-gray-600/20 text-gray-300 border-gray-600'
                    }`}>
                      {challenge.status.toUpperCase()}
                    </Badge>
                    <div className="text-gray-400 text-sm mt-1">
                      {challenge.participants.length}/{challenge.maxParticipants} players
                    </div>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="text-white font-semibold mb-3">Objectives</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2">
                        <Target className="w-4 h-4 text-green-400" />
                        <span className="text-green-400">Primary:</span>
                        <span className="text-gray-300">{challenge.objectives.primary}</span>
                      </div>
                      {challenge.objectives.secondary.map((obj, index) => (
                        <div key={index} className="flex items-center gap-2 ml-6">
                          <Star className="w-3 h-3 text-blue-400" />
                          <span className="text-gray-300">{obj}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="text-white font-semibold mb-3">Rewards</h4>
                    <div className="space-y-2 text-sm">
                      <div className="text-green-400">
                        💰 ${challenge.rewards.individual.money} + {challenge.rewards.individual.experience} XP
                      </div>
                      <div className="text-purple-400">
                        🏆 Team Bonus: ${challenge.rewards.team.bonus}
                      </div>
                      <div className="text-yellow-400">
                        🌟 Recognition: {challenge.rewards.team.recognition}
                      </div>
                    </div>
                  </div>
                </div>
                
                {challenge.status === 'active' && challenge.leaderboard.length > 0 && (
                  <div className="mt-4 border-t border-gray-700 pt-4">
                    <h4 className="text-white font-semibold mb-3">Live Leaderboard</h4>
                    <div className="space-y-2">
                      {challenge.leaderboard.map((entry, index) => {
                        const player = connectedPlayers.find(p => p.id === entry.playerId);
                        return (
                          <div key={entry.playerId} className="flex items-center justify-between bg-gray-800/50 p-3 rounded-lg">
                            <div className="flex items-center gap-3">
                              <div className={`w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold ${
                                index === 0 ? 'bg-yellow-500 text-black' :
                                index === 1 ? 'bg-gray-400 text-black' :
                                index === 2 ? 'bg-orange-600 text-white' :
                                'bg-gray-600 text-white'
                              }`}>
                                {index + 1}
                              </div>
                              <div>
                                <div className="text-white font-medium">{player?.name || 'Unknown'}</div>
                                <div className="text-gray-400 text-sm">{entry.contribution}</div>
                              </div>
                            </div>
                            <div className="text-right">
                              <div className="text-green-400 font-bold">{entry.score}%</div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
                
                <div className="mt-4 flex justify-center">
                  <Button
                    onClick={() => joinChallenge(challenge.id)}
                    disabled={challenge.status === 'completed' || challenge.participants.includes(currentPlayerId)}
                    className="bg-purple-600 hover:bg-purple-700"
                  >
                    {challenge.participants.includes(currentPlayerId) ? 'Participating' : 'Join Challenge'}
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Hotel Network View */}
      {selectedView === 'network' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {hotelNetwork.map(hotel => (
            <Card key={hotel.id} className="bg-black/80 border-yellow-500/50">
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h3 className="text-white font-semibold">{hotel.name}</h3>
                    <div className="text-gray-400 text-sm">{hotel.location}</div>
                  </div>
                  <div className="text-right">
                    <Badge className={`${getTierColor(hotel.tier)} border-current`} variant="outline">
                      {hotel.tier.replace('-', ' ').toUpperCase()}
                    </Badge>
                    {hotel.needsAssistance && (
                      <div className="mt-1">
                        <Badge className="bg-red-600/20 text-red-300 border-red-600 text-xs">
                          NEEDS HELP
                        </Badge>
                      </div>
                    )}
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div>
                    <div className="text-xs text-gray-400">Occupancy</div>
                    <div className="text-blue-400">{hotel.metrics.occupancy}%</div>
                    <Progress value={hotel.metrics.occupancy} className="h-1 bg-gray-700 mt-1" />
                  </div>
                  <div>
                    <div className="text-xs text-gray-400">Satisfaction</div>
                    <div className="text-green-400">{hotel.metrics.satisfaction}%</div>
                    <Progress value={hotel.metrics.satisfaction} className="h-1 bg-gray-700 mt-1" />
                  </div>
                  <div>
                    <div className="text-xs text-gray-400">Revenue</div>
                    <div className="text-yellow-400">${hotel.metrics.revenue.toLocaleString()}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-400">Staff Online</div>
                    <div className="text-purple-400">{hotel.staff.online}/{hotel.staff.total}</div>
                  </div>
                </div>
                
                {hotel.activeEvents.length > 0 && (
                  <div className="mb-3">
                    <div className="text-white font-medium text-sm mb-1">Active Events:</div>
                    <div className="flex flex-wrap gap-1">
                      {hotel.activeEvents.map((event, index) => (
                        <Badge key={index} className="bg-blue-600/20 text-blue-300 border-blue-600 text-xs">
                          {event}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
                
                <div className="flex gap-2">
                  <Button
                    onClick={() => console.log('Visiting hotel:', hotel.id)}
                    className="bg-blue-600 hover:bg-blue-700 flex-1"
                    size="sm"
                  >
                    <Eye className="w-3 h-3 mr-1" />
                    Visit
                  </Button>
                  {hotel.needsAssistance && (
                    <Button
                      onClick={() => console.log('Assisting hotel:', hotel.id)}
                      className="bg-red-600 hover:bg-red-700 flex-1"
                      size="sm"
                    >
                      <Shield className="w-3 h-3 mr-1" />
                      Assist
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

export default MultiplayerSystem;