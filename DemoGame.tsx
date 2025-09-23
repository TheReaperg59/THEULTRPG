import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';
import { 
  Play, User, Trophy, Star, Zap, Heart, DollarSign, 
  Clock, Activity, Target, Award, TrendingUp
} from 'lucide-react';

interface GameStats {
  energy: number;
  stress: number;
  performance: number;
  money: number;
  experience: number;
}

interface GameSkills {
  hospitality: number;
  communication: number;
  leadership: number;
  efficiency: number;
}

export function DemoGame() {
  const [gamePhase, setGamePhase] = useState<'menu' | 'playing' | 'event'>('menu');
  const [playerName, setPlayerName] = useState('Hotel Professional');
  const [stats, setStats] = useState<GameStats>({
    energy: 100,
    stress: 20,
    performance: 75,
    money: 1200,
    experience: 0
  });
  
  const [skills, setSkills] = useState<GameSkills>({
    hospitality: 45,
    communication: 38,
    leadership: 25,
    efficiency: 52
  });

  const [currentEvent, setCurrentEvent] = useState<any>(null);
  const [achievements, setAchievements] = useState<string[]>([
    'First Day Complete',
    'Customer Service Star',
    'Problem Solver'
  ]);

  const sampleEvents = [
    {
      title: 'VIP Guest Arrival',
      description: 'A high-profile guest has arrived unexpectedly. How do you handle the situation?',
      options: [
        { text: 'Personally escort them to the best available suite', impact: { performance: +15, stress: +5 } },
        { text: 'Follow standard check-in procedures', impact: { performance: +5, stress: +2 } },
        { text: 'Call the manager immediately', impact: { performance: -5, stress: +10 } }
      ]
    },
    {
      title: 'System Malfunction',
      description: 'The hotel booking system has crashed during peak hours. Multiple guests are waiting.',
      options: [
        { text: 'Use backup paper system while troubleshooting', impact: { performance: +10, efficiency: +3 } },
        { text: 'Call IT support and ask guests to wait', impact: { performance: -5, stress: +8 } },
        { text: 'Offer complimentary services while resolving', impact: { money: -50, performance: +12 } }
      ]
    },
    {
      title: 'Difficult Customer',
      description: 'A guest is extremely upset about their room and demanding a full refund.',
      options: [
        { text: 'Listen carefully and offer alternative solutions', impact: { communication: +5, performance: +8 } },
        { text: 'Explain hotel policies firmly', impact: { stress: +5, performance: +2 } },
        { text: 'Offer immediate room upgrade', impact: { money: -25, performance: +10 } }
      ]
    }
  ];

  const handleEventChoice = (option: any) => {
    // Apply the impact
    if (option.impact.performance) {
      setStats(prev => ({ ...prev, performance: Math.max(0, Math.min(100, prev.performance + option.impact.performance)) }));
    }
    if (option.impact.stress) {
      setStats(prev => ({ ...prev, stress: Math.max(0, Math.min(100, prev.stress + option.impact.stress)) }));
    }
    if (option.impact.money) {
      setStats(prev => ({ ...prev, money: Math.max(0, prev.money + option.impact.money) }));
    }
    if (option.impact.efficiency) {
      setSkills(prev => ({ ...prev, efficiency: Math.max(0, Math.min(100, prev.efficiency + option.impact.efficiency)) }));
    }
    if (option.impact.communication) {
      setSkills(prev => ({ ...prev, communication: Math.max(0, Math.min(100, prev.communication + option.impact.communication)) }));
    }
    
    // Add experience
    setStats(prev => ({ ...prev, experience: prev.experience + 10 }));
    
    setCurrentEvent(null);
    setGamePhase('playing');
  };

  const triggerRandomEvent = () => {
    const randomEvent = sampleEvents[Math.floor(Math.random() * sampleEvents.length)];
    setCurrentEvent(randomEvent);
    setGamePhase('event');
  };

  const getStatColor = (value: number) => {
    if (value >= 80) return 'text-green-400';
    if (value >= 60) return 'text-blue-400';
    if (value >= 40) return 'text-yellow-400';
    return 'text-red-400';
  };

  if (gamePhase === 'menu') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 flex items-center justify-center p-4">
        <Card className="w-full max-w-4xl bg-black/80 border-purple-500/50 backdrop-blur-md">
          <CardHeader className="text-center">
            <CardTitle className="text-4xl text-white mb-4">
              🏨 Check-In Life: Ultimate Hotel Simulation RPG
            </CardTitle>
            <p className="text-purple-300 text-lg">
              Experience the ultimate hospitality career simulation with 10,000+ improvements!
            </p>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-3xl mb-2">🎭</div>
                <h3 className="text-white font-semibold">3D Avatar System</h3>
                <p className="text-gray-400 text-sm">Customize your character with advanced 3D avatars</p>
              </div>
              <div className="text-center">
                <div className="text-3xl mb-2">🧠</div>
                <h3 className="text-white font-semibold">AI-Powered NPCs</h3>
                <p className="text-gray-400 text-sm">Interact with intelligent NPCs with unique personalities</p>
              </div>
              <div className="text-center">
                <div className="text-3xl mb-2">📊</div>
                <h3 className="text-white font-semibold">Advanced Analytics</h3>
                <p className="text-gray-400 text-sm">Track your progress with comprehensive analytics</p>
              </div>
            </div>
            
            <div className="text-center space-y-4">
              <Button 
                onClick={() => setGamePhase('playing')}
                className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-8 py-3 text-lg"
                size="lg"
              >
                <Play className="w-5 h-5 mr-2" />
                Start Your Career Journey
              </Button>
              
              <div className="flex justify-center space-x-4 text-sm text-gray-400">
                <div className="flex items-center">
                  <Trophy className="w-4 h-4 mr-1" />
                  100+ Achievements
                </div>
                <div className="flex items-center">
                  <Star className="w-4 h-4 mr-1" />
                  10 Career Levels
                </div>
                <div className="flex items-center">
                  <Target className="w-4 h-4 mr-1" />
                  1000+ Events
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (gamePhase === 'event') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 p-4">
        <div className="max-w-4xl mx-auto">
          <Card className="bg-black/80 border-purple-500/50 backdrop-blur-md">
            <CardHeader>
              <CardTitle className="text-white text-2xl flex items-center gap-2">
                <Zap className="w-6 h-6 text-yellow-400" />
                {currentEvent?.title}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <p className="text-gray-300 text-lg leading-relaxed">
                {currentEvent?.description}
              </p>
              
              <div className="space-y-3">
                {currentEvent?.options.map((option: any, index: number) => (
                  <Button
                    key={index}
                    onClick={() => handleEventChoice(option)}
                    className="w-full text-left justify-start h-auto p-4 bg-gray-800 hover:bg-gray-700 border border-gray-600"
                    variant="outline"
                  >
                    <div>
                      <div className="text-white font-medium">{option.text}</div>
                      <div className="text-sm text-gray-400 mt-1">
                        Impact: {Object.entries(option.impact).map(([key, value]: [string, any]) => 
                          `${key} ${value > 0 ? '+' : ''}${value}`
                        ).join(', ')}
                      </div>
                    </div>
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 p-4">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <Card className="bg-black/80 border-purple-500/50 backdrop-blur-md">
          <CardContent className="p-4">
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-2xl text-white font-bold">Welcome back, {playerName}!</h1>
                <p className="text-purple-300">Front Desk Associate • Luxury Grand Hotel</p>
              </div>
              <div className="flex space-x-4">
                <Button 
                  onClick={triggerRandomEvent}
                  className="bg-gradient-to-r from-green-600 to-blue-600"
                >
                  <Activity className="w-4 h-4 mr-2" />
                  New Event
                </Button>
                <Button 
                  onClick={() => setGamePhase('menu')}
                  variant="outline"
                  className="border-gray-600"
                >
                  Main Menu
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Stats Panel */}
          <Card className="bg-black/80 border-purple-500/50 backdrop-blur-md">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <User className="w-5 h-5" />
                Player Stats
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-300">Energy</span>
                  <span className={getStatColor(stats.energy)}>{stats.energy}%</span>
                </div>
                <Progress value={stats.energy} className="bg-gray-700" />
              </div>
              
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-300">Stress</span>
                  <span className={getStatColor(100 - stats.stress)}>{stats.stress}%</span>
                </div>
                <Progress value={stats.stress} className="bg-gray-700" />
              </div>
              
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-300">Performance</span>
                  <span className={getStatColor(stats.performance)}>{stats.performance}%</span>
                </div>
                <Progress value={stats.performance} className="bg-gray-700" />
              </div>
              
              <div className="pt-4 border-t border-gray-700">
                <div className="flex items-center justify-between">
                  <div className="flex items-center text-green-400">
                    <DollarSign className="w-4 h-4 mr-1" />
                    <span>${stats.money}</span>
                  </div>
                  <div className="flex items-center text-blue-400">
                    <Star className="w-4 h-4 mr-1" />
                    <span>{stats.experience} XP</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Skills Panel */}
          <Card className="bg-black/80 border-purple-500/50 backdrop-blur-md">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <TrendingUp className="w-5 h-5" />
                Skills
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {Object.entries(skills).map(([skill, value]) => (
                <div key={skill}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-300 capitalize">{skill}</span>
                    <span className={getStatColor(value)}>{value}/100</span>
                  </div>
                  <Progress value={value} className="bg-gray-700" />
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Achievements Panel */}
          <Card className="bg-black/80 border-purple-500/50 backdrop-blur-md">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Award className="w-5 h-5" />
                Recent Achievements
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {achievements.map((achievement, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <Trophy className="w-5 h-5 text-yellow-400 flex-shrink-0" />
                  <div>
                    <div className="text-white text-sm font-medium">{achievement}</div>
                    <div className="text-xs text-gray-400">Just earned</div>
                  </div>
                </div>
              ))}
              
              <div className="pt-4 border-t border-gray-700">
                <div className="text-center">
                  <Badge className="bg-purple-600/20 text-purple-300 border-purple-600">
                    {achievements.length}/100+ Achievements
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Game Features Showcase */}
        <Card className="bg-black/80 border-purple-500/50 backdrop-blur-md">
          <CardHeader>
            <CardTitle className="text-white text-xl">🚀 Game Features Showcase</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="text-center p-4 bg-gradient-to-br from-purple-600/20 to-blue-600/20 rounded-lg border border-purple-500/30">
                <Heart className="w-8 h-8 text-red-400 mx-auto mb-2" />
                <h3 className="text-white font-semibold mb-1">Relationship Network</h3>
                <p className="text-xs text-gray-400">Build relationships with 50+ unique NPCs</p>
              </div>
              
              <div className="text-center p-4 bg-gradient-to-br from-green-600/20 to-blue-600/20 rounded-lg border border-green-500/30">
                <Clock className="w-8 h-8 text-green-400 mx-auto mb-2" />
                <h3 className="text-white font-semibold mb-1">Dynamic Events</h3>
                <p className="text-xs text-gray-400">1000+ unique events and scenarios</p>
              </div>
              
              <div className="text-center p-4 bg-gradient-to-br from-yellow-600/20 to-red-600/20 rounded-lg border border-yellow-500/30">
                <Target className="w-8 h-8 text-yellow-400 mx-auto mb-2" />
                <h3 className="text-white font-semibold mb-1">Career Progression</h3>
                <p className="text-xs text-gray-400">10 career levels from clerk to CEO</p>
              </div>
              
              <div className="text-center p-4 bg-gradient-to-br from-blue-600/20 to-purple-600/20 rounded-lg border border-blue-500/30">
                <Activity className="w-8 h-8 text-blue-400 mx-auto mb-2" />
                <h3 className="text-white font-semibold mb-1">Mini-Games</h3>
                <p className="text-xs text-gray-400">15+ skill-building mini-games</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default DemoGame;