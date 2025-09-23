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
  Award, Activity, BarChart3, Gamepad2, Music, Volume2, Brain, Rocket,
  Shield, Heart, Flame, Gem, Lightning, Globe, Cpu, Palette
} from 'lucide-react';

export function MainMenuEnhanced() {
  const { setPhase, playerInfo, playerStats, gameTime, relationships } = useGameState();
  const [isLoaded, setIsLoaded] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showRelationships, setShowRelationships] = useState(false);
  const [currentView, setCurrentView] = useState<'main' | 'stats' | 'relationships'>('main');
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);
  const [playerAvatar, setPlayerAvatar] = useState(() => 
    playerInfo.name ? AvatarGenerator.generateRandomAvatar(playerInfo.name, playerInfo.position) : null
  );
  const sound = useSound();

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 500);
    if (playerInfo.name && !playerAvatar) {
      setPlayerAvatar(AvatarGenerator.generateRandomAvatar(playerInfo.name, playerInfo.position));
    }
    return () => clearTimeout(timer);
  }, [playerInfo.name]);

  const getCareerLevel = () => {
    const avgSkill = Object.values(playerStats).reduce((a, b) => a + b, 0) / Object.keys(playerStats).length;
    if (avgSkill >= 90) return { title: 'Legendary Master', color: 'from-yellow-400 via-orange-500 to-red-500', icon: Crown, glow: 'shadow-yellow-500/50' };
    if (avgSkill >= 80) return { title: 'Hospitality Master', color: 'from-purple-400 to-pink-400', icon: Crown, glow: 'shadow-purple-500/50' };
    if (avgSkill >= 60) return { title: 'Senior Professional', color: 'from-blue-400 to-purple-400', icon: Award, glow: 'shadow-blue-500/50' };
    if (avgSkill >= 40) return { title: 'Skilled Worker', color: 'from-green-400 to-blue-400', icon: TrendingUp, glow: 'shadow-green-500/50' };
    return { title: 'Rising Talent', color: 'from-yellow-400 to-green-400', icon: Zap, glow: 'shadow-yellow-500/50' };
  };

  const careerLevel = getCareerLevel();
  const CareerIcon = careerLevel.icon;

  const menuActions = [
    {
      id: 'continue',
      title: 'Continue Journey',
      description: 'Resume your hospitality career',
      icon: Play,
      color: 'from-green-500 to-emerald-600',
      action: () => {
        sound.playButtonClick();
        setPhase('gameplay');
      },
      disabled: !playerInfo.name,
      pulse: true
    },
    {
      id: 'new-character',
      title: 'New Character',
      description: 'Create a fresh hospitality professional',
      icon: User,
      color: 'from-blue-500 to-cyan-600',
      action: () => {
        sound.playButtonClick();
        setPhase('character');
      }
    },
    {
      id: 'achievements',
      title: 'Achievements',
      description: 'View your career accomplishments',
      icon: Trophy,
      color: 'from-yellow-500 to-orange-600',
      action: () => setCurrentView('stats')
    },
    {
      id: 'relationships',
      title: 'Network',
      description: 'Manage professional relationships',
      icon: Network,
      color: 'from-purple-500 to-pink-600',
      action: () => setCurrentView('relationships')
    }
  ];

  const quickStats = [
    { label: 'Career Level', value: careerLevel.title, icon: CareerIcon, color: 'text-purple-400' },
    { label: 'Total Shifts', value: gameTime.totalShifts || 0, icon: Clock, color: 'text-blue-400' },
    { label: 'Earnings', value: `$${(playerInfo.money || 0).toLocaleString()}`, icon: DollarSign, color: 'text-green-400' },
    { label: 'Relationships', value: Object.keys(relationships || {}).length, icon: Users, color: 'text-pink-400' }
  ];

  if (!isLoaded) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-purple-900 to-blue-900">
        <LoadingSpinner size="large" text="Loading Ultimate Experience..." />
      </div>
    );
  }

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Ultra-Enhanced Background System */}
      <AnimatedGradientBackground />
      <FloatingParticles count={100} colors={['#a855f7', '#3b82f6', '#06b6d4', '#10b981', '#f59e0b', '#ec4899']} />
      
      {/* Glass Morphism Overlay */}
      <div className="absolute inset-0 glass-morphism-dark opacity-60" />
      
      {/* Holographic Accent Lines */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-purple-400/50 to-transparent animate-pulse" />
        <div className="absolute top-3/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-blue-400/50 to-transparent animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute left-1/4 top-0 w-px h-full bg-gradient-to-b from-transparent via-teal-400/30 to-transparent animate-pulse" style={{ animationDelay: '2s' }} />
        <div className="absolute right-1/4 top-0 w-px h-full bg-gradient-to-b from-transparent via-pink-400/30 to-transparent animate-pulse" style={{ animationDelay: '3s' }} />
      </div>

      {/* Main Content */}
      <div className="relative z-10 min-h-screen">
        {currentView === 'main' && (
          <div className="flex items-center justify-center min-h-screen p-8">
            <div className="max-w-7xl w-full animate-fade-in-scale">
              
              {/* Ultra-Enhanced Header */}
              <div className="text-center mb-16">
                <div className="relative inline-block mb-8">
                  <h1 className="text-9xl font-bold bg-gradient-to-r from-blue-400 via-purple-500 to-pink-400 bg-clip-text text-transparent animate-pulse-glow">
                    <GlitchText className="inline-block">Check-in Life</GlitchText>
                  </h1>
                  <div className="absolute -inset-4 bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-pink-500/20 blur-3xl animate-pulse" />
                </div>
                
                <div className="flex items-center justify-center mb-6">
                  <div className="w-32 h-1 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full animate-shimmer" />
                  <Sparkles className="mx-4 text-yellow-400 animate-spin" size={24} />
                  <div className="w-32 h-1 bg-gradient-to-r from-purple-500 to-pink-400 rounded-full animate-shimmer" />
                </div>
                
                <TypewriterText 
                  text="Ultimate Hospitality Career Simulation"
                  className="text-2xl text-gray-300 font-medium"
                  speed={75}
                />
                
                <div className="mt-4 flex items-center justify-center space-x-2">
                  <Badge className="bg-gradient-to-r from-purple-600 to-blue-600 text-white border-none animate-pulse">
                    <Rocket className="w-4 h-4 mr-2" />
                    Ultra Edition v11.0
                  </Badge>
                  <Badge className="bg-gradient-to-r from-green-600 to-teal-600 text-white border-none animate-pulse" style={{ animationDelay: '0.5s' }}>
                    <Brain className="w-4 h-4 mr-2" />
                    AI Powered
                  </Badge>
                </div>
              </div>

              {/* Player Profile Card */}
              {playerInfo.name && (
                <HolographicCard className="mb-12 animate-slide-in-bottom">
                  <div className="p-8 bg-gradient-to-r from-purple-900/20 to-blue-900/20 backdrop-blur-md rounded-xl border border-purple-500/30">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-6">
                        {playerAvatar && (
                          <div className="relative">
                            <div className={`w-20 h-20 rounded-full bg-gradient-to-br ${careerLevel.color} p-1 animate-pulse-glow`}>
                              <img 
                                src={playerAvatar.imageUrl} 
                                alt="Player Avatar"
                                className="w-full h-full rounded-full object-cover"
                              />
                            </div>
                            <div className={`absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-gradient-to-br ${careerLevel.color} flex items-center justify-center ${careerLevel.glow} shadow-lg`}>
                              <CareerIcon className="w-4 h-4 text-white" />
                            </div>
                          </div>
                        )}
                        
                        <div>
                          <h2 className="text-3xl font-bold text-white mb-2">
                            Welcome back, {playerInfo.name}!
                          </h2>
                          <div className="flex items-center space-x-4">
                            <Badge className={`bg-gradient-to-r ${careerLevel.color} text-white border-none px-3 py-1`}>
                              <CareerIcon className="w-4 h-4 mr-2" />
                              {careerLevel.title}
                            </Badge>
                            <Badge className="bg-gray-700/50 text-gray-300 border-gray-600">
                              {playerInfo.position || 'Hotel Staff'}
                            </Badge>
                          </div>
                        </div>
                      </div>
                      
                      <div className="text-right">
                        <div className="text-sm text-gray-400 mb-1">Overall Progress</div>
                        <GlowingProgressBar 
                          value={Object.values(playerStats).reduce((a, b) => a + b, 0) / Object.keys(playerStats).length}
                          className="w-48"
                          animated={true}
                          showValue={true}
                        />
                      </div>
                    </div>
                  </div>
                </HolographicCard>
              )}

              {/* Quick Stats Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12 stagger-children">
                {quickStats.map((stat, index) => {
                  const StatIcon = stat.icon;
                  return (
                    <HolographicCard key={stat.label}>
                      <div className="p-6 text-center bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-md rounded-xl border border-gray-600/30 hover-lift">
                        <StatIcon className={`w-8 h-8 mx-auto mb-3 ${stat.color} animate-float`} style={{ animationDelay: `${index * 0.2}s` }} />
                        <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
                        <div className="text-sm text-gray-400">{stat.label}</div>
                      </div>
                    </HolographicCard>
                  );
                })}
              </div>

              {/* Enhanced Action Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 stagger-children">
                {menuActions.map((action, index) => {
                  const ActionIcon = action.icon;
                  return (
                    <HolographicCard key={action.id}>
                      <button
                        onClick={action.action}
                        disabled={action.disabled}
                        onMouseEnter={() => setHoveredCard(action.id)}
                        onMouseLeave={() => setHoveredCard(null)}
                        className={`w-full p-8 rounded-xl transition-all duration-500 hover-lift ${
                          action.disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'
                        } ${action.pulse ? 'animate-pulse-glow' : ''}`}
                        style={{ animationDelay: `${index * 0.1}s` }}
                      >
                        <div className={`bg-gradient-to-br ${action.color} p-1 rounded-xl ${hoveredCard === action.id ? 'scale-105' : ''} transition-transform duration-300`}>
                          <div className="bg-gray-900/80 backdrop-blur-md rounded-lg p-6 h-full">
                            <div className="flex items-center justify-between mb-4">
                              <ActionIcon className="w-12 h-12 text-white" />
                              {action.pulse && (
                                <div className="flex space-x-1">
                                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }} />
                                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }} />
                                </div>
                              )}
                            </div>
                            <h3 className="text-2xl font-bold text-white mb-2">{action.title}</h3>
                            <p className="text-gray-300 text-lg">{action.description}</p>
                            
                            {hoveredCard === action.id && (
                              <div className="mt-4 flex items-center text-sm text-gray-400 animate-fade-in-scale">
                                <Zap className="w-4 h-4 mr-2 text-yellow-400" />
                                Click to continue
                              </div>
                            )}
                          </div>
                        </div>
                      </button>
                    </HolographicCard>
                  );
                })}
              </div>

              {/* Enhanced Settings & Audio Controls */}
              <div className="fixed bottom-8 right-8 flex flex-col space-y-4">
                <FloatingActionButton
                  onClick={() => setShowSettings(!showSettings)}
                  className="bg-gradient-to-r from-gray-600 to-gray-700 hover:from-gray-500 hover:to-gray-600"
                >
                  <Settings className="w-6 h-6" />
                </FloatingActionButton>
                
                <FloatingActionButton
                  onClick={() => sound.toggleMute()}
                  className="bg-gradient-to-r from-purple-600 to-blue-600"
                >
                  <Volume2 className="w-6 h-6" />
                </FloatingActionButton>
              </div>
            </div>
          </div>
        )}

        {/* Enhanced Stats View */}
        {currentView === 'stats' && (
          <div className="p-8 animate-slide-in-right">
            <div className="max-w-6xl mx-auto">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-4xl font-bold text-white">
                  <GlitchText>Career Analytics</GlitchText>
                </h2>
                <Button 
                  onClick={() => setCurrentView('main')}
                  className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500"
                >
                  Back to Menu
                </Button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 stagger-children">
                {Object.entries(playerStats).map(([skill, value], index) => (
                  <HolographicCard key={skill}>
                    <div className="p-6 bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-md rounded-xl border border-gray-600/30">
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-semibold text-white capitalize">
                          {skill.replace(/([A-Z])/g, ' $1').trim()}
                        </h3>
                        <Badge className={`${value >= 80 ? 'bg-green-600' : value >= 60 ? 'bg-blue-600' : value >= 40 ? 'bg-yellow-600' : 'bg-red-600'} text-white`}>
                          {value >= 80 ? 'Expert' : value >= 60 ? 'Advanced' : value >= 40 ? 'Intermediate' : 'Beginner'}
                        </Badge>
                      </div>
                      <GlowingProgressBar 
                        value={value}
                        color={value >= 80 ? 'green' : value >= 60 ? 'blue' : value >= 40 ? 'yellow' : 'red'}
                        animated={true}
                        showValue={true}
                      />
                    </div>
                  </HolographicCard>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Enhanced Relationships View */}
        {currentView === 'relationships' && (
          <div className="p-8 animate-slide-in-right">
            <div className="max-w-6xl mx-auto">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-4xl font-bold text-white">
                  <GlitchText>Professional Network</GlitchText>
                </h2>
                <Button 
                  onClick={() => setCurrentView('main')}
                  className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500"
                >
                  Back to Menu
                </Button>
              </div>
              <Suspense fallback={<LoadingSpinner text="Loading Network..." />}>
                <RelationshipNetwork />
              </Suspense>
            </div>
          </div>
        )}

        {/* Enhanced Settings Modal */}
        {showSettings && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm animate-fade-in-scale">
            <HolographicCard className="max-w-2xl w-full mx-8">
              <div className="bg-gray-900/90 backdrop-blur-md rounded-xl p-8">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-2xl font-bold text-white">Game Settings</h3>
                  <Button 
                    onClick={() => setShowSettings(false)}
                    variant="ghost"
                    className="text-gray-400 hover:text-white"
                  >
                    ×
                  </Button>
                </div>
                <GameSettings />
              </div>
            </HolographicCard>
          </div>
        )}
      </div>
    </div>
  );
}