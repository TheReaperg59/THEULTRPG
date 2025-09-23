import React, { useState, useEffect, Suspense } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useGameState } from './GameState';
import { useSound } from './SoundEffects';
import { GameSettings } from './GameSettings';
import { AvatarSystem, AvatarGenerator } from './AvatarSystem';
import { RelationshipNetwork } from './RelationshipNetwork';
import { 
  FloatingParticles, 
  AnimatedGradientBackground, 
  TypewriterText, 
  GlitchText, 
  HolographicCard,
  FloatingActionButton,
  GlowingProgressBar,
  LoadingSpinner
} from './VisualEffects';
import { 
  Play, User, BookOpen, Trophy, Settings, Star, Clock, DollarSign, 
  Sparkles, Zap, Crown, TrendingUp, Users, Network, Eye, Target,
  Award, Activity, BarChart3, Gamepad2, Music, Volume2, Brain, Rocket
} from 'lucide-react';

export function MainMenu() {
  const { setPhase, playerInfo, playerStats, gameTime, relationships } = useGameState();
  const [isLoaded, setIsLoaded] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showRelationships, setShowRelationships] = useState(false);
  const [currentView, setCurrentView] = useState<'main' | 'stats' | 'relationships'>('main');
  const [playerAvatar, setPlayerAvatar] = useState(() => 
    playerInfo.name ? AvatarGenerator.generateRandomAvatar(playerInfo.name, playerInfo.position) : null
  );
  const sound = useSound();

  useEffect(() => {
    setIsLoaded(true);
    if (playerInfo.name && !playerAvatar) {
      setPlayerAvatar(AvatarGenerator.generateRandomAvatar(playerInfo.name, playerInfo.position));
    }
  }, [playerInfo.name]);

  const getCareerLevel = () => {
    const avgSkill = Object.values(playerStats).reduce((a, b) => a + b, 0) / Object.keys(playerStats).length;
    if (avgSkill >= 80) return { title: 'Hospitality Master', color: 'from-purple-400 to-pink-400', icon: Crown };
    if (avgSkill >= 60) return { title: 'Senior Professional', color: 'from-blue-400 to-purple-400', icon: Award };
    if (avgSkill >= 40) return { title: 'Skilled Worker', color: 'from-green-400 to-blue-400', icon: TrendingUp };
    return { title: 'Rising Talent', color: 'from-yellow-400 to-green-400', icon: Zap };
  };

  const careerLevel = getCareerLevel();

  return (
    <div className={`min-h-screen relative overflow-hidden transition-all duration-1000 ${
      isLoaded ? 'opacity-100' : 'opacity-0'
    }`}>
      {/* Ultra-Enhanced Background System */}
      <AnimatedGradientBackground />
      <FloatingParticles count={75} colors={['#a855f7', '#3b82f6', '#06b6d4', '#10b981', '#f59e0b']} />
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900"></div>
        
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 bg-white rounded-full opacity-20 animate-pulse"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${2 + Math.random() * 3}s`
              }}
            />
          ))}
        </div>
        
        {/* Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/30"></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 min-h-screen">
        {currentView === 'main' && (
          <div className="flex items-center justify-center min-h-screen p-8">
            <div className={`max-w-7xl w-full transform transition-all duration-1000 delay-300 ${
              isLoaded ? 'scale-100 opacity-100' : 'scale-95 opacity-0'
            }`}>
              
              {/* Header */}
              <div className="text-center mb-12">
                <h1 className="text-8xl mb-6 font-bold bg-gradient-to-r from-blue-400 via-purple-500 to-pink-400 bg-clip-text text-transparent animate-pulse">
                  Check-in Life
                </h1>
                <div className="w-48 h-2 bg-gradient-to-r from-blue-400 to-purple-500 mx-auto rounded-full mb-4"></div>
                <p className="text-gray-300 text-2xl font-medium mb-2">Ultimate Career Simulation</p>
                <Badge className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-4 py-2 text-lg">
                  <Sparkles className="w-5 h-5 mr-2" />
                  Enhanced AI Experience v11.0
                </Badge>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Player Profile Card */}
                {playerInfo.name ? (
                  <Card className="lg:col-span-2 bg-gradient-to-br from-gray-800/90 to-gray-900/90 border border-gray-600/50 backdrop-blur-xl shadow-2xl">
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          {/* Avatar Display */}
                          <div className="w-20 h-20 rounded-full overflow-hidden bg-gradient-to-br from-blue-500 to-purple-600 p-1">
                            <div className="w-full h-full rounded-full bg-gray-800 flex items-center justify-center">
                              <User className="w-10 h-10 text-white" />
                            </div>
                          </div>
                          
                          <div>
                            <CardTitle className="text-white text-3xl">{playerInfo.name}</CardTitle>
                            <p className="text-gray-400 text-lg">{playerInfo.position}</p>
                            <Badge className={`bg-gradient-to-r ${careerLevel.color} text-black mt-2`}>
                              <careerLevel.icon className="w-4 h-4 mr-1" />
                              {careerLevel.title}
                            </Badge>
                          </div>
                        </div>
                        
                        <div className="text-right">
                          <div className="text-3xl font-bold text-white">Day {gameTime?.day || 1}</div>
                          <p className="text-gray-400">Week {gameTime?.week || 1}</p>
                        </div>
                      </div>
                    </CardHeader>
                    
                    <CardContent className="space-y-6">
                      {/* Quick Stats */}
                      <div className="grid grid-cols-4 gap-4">
                        <div className="text-center p-4 bg-green-600/20 rounded-lg border border-green-600/30">
                          <Activity className="w-8 h-8 text-green-400 mx-auto mb-2" />
                          <div className="text-2xl font-bold text-white">{Math.round(playerStats?.energy || 80)}%</div>
                          <p className="text-green-400 text-sm">Energy</p>
                        </div>
                        
                        <div className="text-center p-4 bg-blue-600/20 rounded-lg border border-blue-600/30">
                          <BarChart3 className="w-8 h-8 text-blue-400 mx-auto mb-2" />
                          <div className="text-2xl font-bold text-white">{Math.round(playerStats?.performance || 50)}</div>
                          <p className="text-blue-400 text-sm">Performance</p>
                        </div>
                        
                        <div className="text-center p-4 bg-yellow-600/20 rounded-lg border border-yellow-600/30">
                          <DollarSign className="w-8 h-8 text-yellow-400 mx-auto mb-2" />
                          <div className="text-2xl font-bold text-white">${(playerInfo.bankAccount || 450).toLocaleString()}</div>
                          <p className="text-yellow-400 text-sm">Bank Account</p>
                        </div>
                        
                        <div className="text-center p-4 bg-purple-600/20 rounded-lg border border-purple-600/30">
                          <Users className="w-8 h-8 text-purple-400 mx-auto mb-2" />
                          <div className="text-2xl font-bold text-white">{relationships?.length || 4}</div>
                          <p className="text-purple-400 text-sm">Contacts</p>
                        </div>
                      </div>
                      
                      {/* Action Buttons */}
                      <div className="space-y-3">
                        <Button 
                          onClick={() => {
                            sound.success();
                            setPhase('gameplay');
                          }}
                          className="w-full h-16 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white text-xl font-bold shadow-lg hover:shadow-green-500/25 transition-all duration-200"
                        >
                          <Play className="w-6 h-6 mr-3" />
                          Continue Career Journey
                          <Sparkles className="w-5 h-5 ml-3" />
                        </Button>
                        
                        <div className="grid grid-cols-2 gap-3">
                          <Button 
                            onClick={() => setCurrentView('stats')}
                            className="h-12 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold shadow-lg hover:shadow-blue-500/25 transition-all duration-200"
                          >
                            <Trophy className="w-5 h-5 mr-2" />
                            Analytics Hub
                          </Button>
                          
                          <Button 
                            onClick={() => setCurrentView('relationships')}
                            className="h-12 bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white font-semibold shadow-lg hover:shadow-purple-500/25 transition-all duration-200"
                          >
                            <Network className="w-5 h-5 mr-2" />
                            Network
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ) : (
                  <Card className="lg:col-span-2 bg-gradient-to-br from-gray-800/90 to-gray-900/90 border border-gray-600/50 backdrop-blur-xl shadow-2xl">
                    <CardHeader>
                      <CardTitle className="text-white text-3xl text-center">Begin Your Journey</CardTitle>
                      <p className="text-gray-300 text-center text-lg">From night clerk to hospitality mogul</p>
                    </CardHeader>
                    
                    <CardContent className="space-y-6">
                      <div className="text-center p-8 bg-gradient-to-br from-blue-600/20 to-purple-600/20 rounded-xl border border-blue-500/30">
                        <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full mx-auto mb-4 flex items-center justify-center">
                          <User className="w-12 h-12 text-white" />
                        </div>
                        <h3 className="text-white text-xl font-semibold mb-2">Create Your Character</h3>
                        <p className="text-gray-300 mb-6">Design your avatar and choose your background story</p>
                        
                        <Button 
                          onClick={() => {
                            sound.click();
                            setPhase('character');
                          }}
                          className="w-full h-14 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white text-lg font-bold shadow-lg hover:shadow-blue-500/25 transition-all duration-200"
                        >
                          <User className="w-6 h-6 mr-3" />
                          Start Character Creation
                          <Sparkles className="w-5 h-5 ml-3" />
                        </Button>
                      </div>
                      
                      <Button 
                        onClick={() => setPhase('interview')}
                        className="w-full h-12 bg-gray-700 text-gray-400 text-lg cursor-not-allowed"
                        disabled
                      >
                        <BookOpen className="w-5 h-5 mr-2" />
                        Job Interview (Create Character First)
                      </Button>
                    </CardContent>
                  </Card>
                )}

                {/* Side Panel */}
                <div className="space-y-6">
                  {/* Quick Actions */}
                  <Card className="bg-gradient-to-br from-gray-800/90 to-gray-900/90 border border-gray-600/50 backdrop-blur-xl">
                    <CardHeader>
                      <CardTitle className="text-white flex items-center gap-2">
                        <Gamepad2 className="w-5 h-5" />
                        Quick Actions
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <Button 
                        onClick={() => {
                          sound.click();
                          setShowSettings(true);
                        }}
                        variant="outline"
                        className="w-full bg-gray-800/50 border-gray-600 text-gray-300 hover:bg-gray-700 hover:text-white transition-all duration-200"
                      >
                        <Settings className="w-4 h-4 mr-2" />
                        Game Settings
                      </Button>
                      
                      <Button 
                        variant="outline"
                        className="w-full bg-gray-800/50 border-gray-600 text-gray-300 hover:bg-gray-700 hover:text-white transition-all duration-200"
                      >
                        <Volume2 className="w-4 h-4 mr-2" />
                        Audio Settings
                      </Button>
                      
                      <Button 
                        variant="outline"
                        className="w-full bg-gray-800/50 border-gray-600 text-gray-300 hover:bg-gray-700 hover:text-white transition-all duration-200"
                      >
                        <Eye className="w-4 h-4 mr-2" />
                        Accessibility
                      </Button>
                    </CardContent>
                  </Card>

                  {/* Career Progression Preview */}
                  <Card className="bg-gradient-to-br from-yellow-600/20 to-orange-600/20 border border-yellow-500/30">
                    <CardHeader>
                      <CardTitle className="text-yellow-400 flex items-center gap-2">
                        <Crown className="w-5 h-5" />
                        Career Path
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-gray-300">Night Clerk</span>
                          <Badge className="bg-green-600">Current</Badge>
                        </div>
                        <Progress value={25} className="h-2" />
                      </div>
                      
                      <div className="space-y-1 text-sm text-gray-400">
                        <div>→ Front Desk Supervisor</div>
                        <div>→ Assistant Manager</div>
                        <div>→ General Manager</div>
                        <div>→ Regional Director</div>
                        <div className="text-yellow-400">→ Hotel Empire Owner</div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Achievement Preview */}
                  <Card className="bg-gradient-to-br from-purple-600/20 to-pink-600/20 border border-purple-500/30">
                    <CardHeader>
                      <CardTitle className="text-purple-400 flex items-center gap-2">
                        <Award className="w-5 h-5" />
                        Latest Achievement
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                          <Star className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <h4 className="text-white font-semibold">First Day Survivor</h4>
                          <p className="text-gray-400 text-sm">Completed your first shift without major incidents</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        )}

        {currentView === 'stats' && (
          <div className="p-8">
            <div className="max-w-7xl mx-auto">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-4xl font-bold text-white">Analytics Hub</h2>
                <Button 
                  onClick={() => setCurrentView('main')}
                  className="bg-gray-700 hover:bg-gray-600 text-white"
                >
                  ← Back to Menu
                </Button>
              </div>
              
              {/* Analytics Dashboard would go here */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <Card className="bg-gray-800/50 border-gray-600">
                  <CardHeader>
                    <CardTitle className="text-white">Performance Trends</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="h-40 flex items-center justify-center text-gray-400">
                      <BarChart3 className="w-16 h-16" />
                    </div>
                  </CardContent>
                </Card>
                
                <Card className="bg-gray-800/50 border-gray-600">
                  <CardHeader>
                    <CardTitle className="text-white">Skill Development</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="h-40 flex items-center justify-center text-gray-400">
                      <Target className="w-16 h-16" />
                    </div>
                  </CardContent>
                </Card>
                
                <Card className="bg-gray-800/50 border-gray-600">
                  <CardHeader>
                    <CardTitle className="text-white">Career Predictions</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="h-40 flex items-center justify-center text-gray-400">
                      <TrendingUp className="w-16 h-16" />
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        )}

        {currentView === 'relationships' && (
          <div className="p-8">
            <div className="max-w-7xl mx-auto">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-4xl font-bold text-white">Relationship Network</h2>
                <Button 
                  onClick={() => setCurrentView('main')}
                  className="bg-gray-700 hover:bg-gray-600 text-white"
                >
                  ← Back to Menu
                </Button>
              </div>
              
              <div className="h-[600px]">
                <Suspense fallback={
                  <div className="h-full flex items-center justify-center">
                    <div className="text-white text-xl">Loading relationship network...</div>
                  </div>
                }>
                  <RelationshipNetwork relationships={relationships || []} />
                </Suspense>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Version Info */}
      <div className={`absolute bottom-4 left-4 text-gray-500 text-xs transition-all duration-1000 delay-500 ${
        isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
      }`}>
        <div className="bg-black/40 backdrop-blur-sm px-4 py-3 rounded-lg border border-gray-700/50">
          <div className="flex items-center gap-2 mb-1">
            <Sparkles className="w-4 h-4 text-purple-400" />
            <span className="font-semibold text-white">Check-in Life: Ultimate Edition v11.0</span>
          </div>
          <div className="text-gray-400">
            Enhanced AI • 3D Avatars • Advanced Analytics • Dynamic Relationships
          </div>
        </div>
      </div>

      {/* Settings Modal */}
      {showSettings && (
        <GameSettings onClose={() => setShowSettings(false)} />
      )}
    </div>
  );
}