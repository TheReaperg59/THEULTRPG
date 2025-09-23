import React, { useState, useEffect, useCallback } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useGameState, GameEvent } from './GameState';
import { gameEngine } from './GameEngine';
import { ultraAIEngine } from './UltraGameEngine';
import { LifeEventGenerator, LifeEventModal } from './LifeEvents';
import { achievementTracker, AchievementNotification } from './AchievementSystem';
import { AdvancedGameplayHUD } from './AdvancedGameplayHUD';
import { UltraAdvancedFeatures } from './UltraAdvancedFeatures';
import { useSound } from './SoundEffects';
import { 
  Clock, User, TrendingUp, TrendingDown, Star, AlertTriangle, 
  DollarSign, Coffee, Moon, Sun, Phone, Monitor, Key, 
  Users, Settings, BarChart3, Home, Pause, Brain, Zap
} from 'lucide-react';

export function Gameplay() {
  const { 
    setPhase, 
    playerStats, 
    setPlayerStats, 
    playerSkills, 
    setPlayerSkills,
    playerInfo,
    setPlayerInfo,
    gameTime, 
    setGameTime,
    currentEvents,
    setCurrentEvents,
    relationships,
    setRelationships
  } = useGameState();

  const [currentEvent, setCurrentEvent] = useState<GameEvent | null>(null);
  const [shiftEvents, setShiftEvents] = useState<GameEvent[]>([]);
  const [shiftResponses, setShiftResponses] = useState<any[]>([]);
  const [isShiftActive, setIsShiftActive] = useState(true);
  const [shiftProgress, setShiftProgress] = useState(0);
  const [lastEventTime, setLastEventTime] = useState(Date.now());
  const [showShiftEnd, setShowShiftEnd] = useState(false);
  const [shiftResults, setShiftResults] = useState<any>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [lifeEvent, setLifeEvent] = useState<GameEvent | null>(null);
  const [achievements, setAchievements] = useState<any[]>([]);
  const [showAchievement, setShowAchievement] = useState<any>(null);
  const [showAdvancedFeatures, setShowAdvancedFeatures] = useState(false);
  const [ultraMode, setUltraMode] = useState(false);
  const sound = useSound();

  // Auto-generate events during shift
  useEffect(() => {
    if (!isShiftActive || isPaused || currentEvent || lifeEvent) return;

    const eventInterval = setInterval(() => {
      // Check for life events (lower frequency)
      if (Math.random() < 0.08) {
        const newLifeEvent = LifeEventGenerator.generateLifeEvent(playerStats, playerInfo, gameTime);
        if (newLifeEvent) {
          setLifeEvent(newLifeEvent);
          return;
        }
      }

      // Enhanced event generation with Ultra AI Engine
      let eventChance = ultraMode ? 0.4 : 0.3; // Higher chance in ultra mode
      if (shiftProgress < 25) eventChance *= 0.8; // Slower start
      else if (shiftProgress > 75) eventChance *= 1.4; // Busier near end of shift
      
      if (Math.random() < eventChance) {
        // Try ultra AI engine first, fallback to regular engine
        let newEvent = ultraAIEngine.generateDynamicEvent(
          playerStats, 
          playerSkills, 
          gameTime, 
          Math.floor(Math.random() * 80) + 40 // Hotel occupancy
        );
        
        if (!newEvent) {
          newEvent = gameEngine.generateRandomEvent(gameTime, playerStats, playerSkills);
        }
        
        if (newEvent) {
          setCurrentEvent(newEvent);
          setShiftEvents(prev => [...prev, newEvent]);
          sound.notification(); // Play notification sound
        }
      }
    }, 12000); // Check for events every 12 seconds (more frequent)

    return () => clearInterval(eventInterval);
  }, [isShiftActive, isPaused, currentEvent, lifeEvent, gameTime, playerStats, playerSkills, playerInfo, shiftProgress]);

  // Shift progress timer
  useEffect(() => {
    if (!isShiftActive || isPaused) return;

    const progressInterval = setInterval(() => {
      setShiftProgress(prev => {
        const newProgress = prev + 0.5; // 0.5% every interval
        if (newProgress >= 100) {
          setIsShiftActive(false);
          handleShiftEnd();
          return 100;
        }
        return newProgress;
      });

      // Gradually reduce energy and increase stress over shift
      setPlayerStats(prev => ({
        ...prev,
        energy: Math.max(prev.energy - 0.2, 0),
        stress: Math.min(prev.stress + 0.1, 100)
      }));
    }, 2000); // Update every 2 seconds

    return () => clearInterval(progressInterval);
  }, [isShiftActive, isPaused]);

  // Check for achievements
  useEffect(() => {
    const gameState = {
      playerStats,
      playerSkills,
      playerInfo,
      gameTime,
      relationships
    };
    
    const newAchievements = achievementTracker.checkAchievements(gameState);
    if (newAchievements.length > 0 && !showAchievement) {
      setAchievements(prev => [...prev, ...newAchievements]);
      setShowAchievement(newAchievements[0]); // Show first achievement
    }
  }, [playerStats, playerSkills, playerInfo, gameTime, relationships, showAchievement]);

  const handleEventResponse = (option: any) => {
    if (!currentEvent) return;

    // Play appropriate sound effect
    if (option.consequences.stats?.performance > 10) {
      sound.success();
    } else if (option.consequences.stats?.performance < -5) {
      sound.error();
    } else {
      sound.click();
    }

    // Apply consequences with enhanced calculations
    if (option.consequences.stats) {
      setPlayerStats(prev => {
        const newStats = { ...prev };
        Object.entries(option.consequences.stats).forEach(([stat, value]) => {
          let adjustedValue = value as number;
          
          // Ultra mode provides bonuses
          if (ultraMode && adjustedValue > 0) {
            adjustedValue *= 1.25;
          }
          
          newStats[stat as keyof typeof newStats] = Math.max(0, Math.min(100, 
            newStats[stat as keyof typeof newStats] + adjustedValue
          ));
        });
        return newStats;
      });
    }

    if (option.consequences.skills) {
      setPlayerSkills(prev => {
        const newSkills = { ...prev };
        Object.entries(option.consequences.skills).forEach(([skill, value]) => {
          let adjustedValue = value as number;
          
          // Ultra mode learning bonus
          if (ultraMode && adjustedValue > 0) {
            adjustedValue *= 1.5;
          }
          
          newSkills[skill as keyof typeof newSkills] = Math.max(0, Math.min(100, 
            newSkills[skill as keyof typeof newSkills] + adjustedValue
          ));
        });
        return newSkills;
      });
    }

    if (option.consequences.relationships) {
      setRelationships(prev => 
        prev.map(rel => {
          const change = option.consequences.relationships?.find((r: any) => r.name === rel.name);
          if (change) {
            return {
              ...rel,
              relationship: Math.max(-100, Math.min(100, rel.relationship + change.change)),
              lastInteraction: 'Just now'
            };
          }
          return rel;
        })
      );
    }

    if (option.consequences.money) {
      const moneyChange = option.consequences.money * (ultraMode ? 1.3 : 1);
      setPlayerInfo(prev => ({
        ...prev,
        bankAccount: prev.bankAccount + moneyChange
      }));
    }

    // Record response
    setShiftResponses(prev => [...prev, option]);
    setCurrentEvent(null);
  };

  const handleLifeEventResponse = (option: any) => {
    if (!lifeEvent) return;

    // Apply consequences similar to work events
    if (option.consequences.stats) {
      setPlayerStats(prev => {
        const newStats = { ...prev };
        Object.entries(option.consequences.stats).forEach(([stat, value]) => {
          newStats[stat as keyof typeof newStats] = Math.max(0, Math.min(100, 
            newStats[stat as keyof typeof newStats] + (value as number)
          ));
        });
        return newStats;
      });
    }

    if (option.consequences.skills) {
      setPlayerSkills(prev => {
        const newSkills = { ...prev };
        Object.entries(option.consequences.skills).forEach(([skill, value]) => {
          newSkills[skill as keyof typeof newSkills] = Math.max(0, Math.min(100, 
            newSkills[skill as keyof typeof newSkills] + (value as number)
          ));
        });
        return newSkills;
      });
    }

    if (option.consequences.relationships) {
      setRelationships(prev => 
        prev.map(rel => {
          const change = option.consequences.relationships?.find((r: any) => r.name === rel.name);
          if (change) {
            return {
              ...rel,
              relationship: Math.max(-100, Math.min(100, rel.relationship + change.change)),
              lastInteraction: 'Recently'
            };
          }
          return rel;
        })
      );
    }

    if (option.money) {
      setPlayerInfo(prev => ({
        ...prev,
        bankAccount: prev.bankAccount + option.money
      }));
    }

    setLifeEvent(null);
  };

  const handleShiftEnd = () => {
    const results = gameEngine.calculateShiftScore(shiftEvents, shiftResponses);
    setShiftResults(results);
    setShowShiftEnd(true);

    // Apply shift completion bonuses
    const baseWage = playerInfo.hourlyWage * 8; // 8-hour shift
    const totalEarnings = baseWage + (results.bonuses.money || 0);

    setPlayerInfo(prev => ({
      ...prev,
      bankAccount: prev.bankAccount + totalEarnings
    }));

    if (results.bonuses.stats) {
      setPlayerStats(prev => ({ ...prev, ...results.bonuses.stats }));
    }

    if (results.bonuses.skills) {
      setPlayerSkills(prev => ({ ...prev, ...results.bonuses.skills }));
    }

    // Advance game time
    setGameTime(prev => ({
      ...prev,
      day: prev.day + 1,
      week: prev.day % 7 === 0 ? prev.week + 1 : prev.week,
      month: prev.day % 30 === 0 ? prev.month + 1 : prev.month
    }));
  };

  const getShiftTimeDisplay = () => {
    const startHour = 23; // 11 PM
    const shiftDuration = 8; // 8 hours
    const currentHour = startHour + (shiftProgress / 100) * shiftDuration;
    const displayHour = currentHour >= 24 ? currentHour - 24 : currentHour;
    const hour12 = displayHour === 0 ? 12 : displayHour > 12 ? displayHour - 12 : displayHour;
    const ampm = displayHour < 12 ? 'AM' : 'PM';
    
    return `${Math.floor(hour12)}:${((displayHour % 1) * 60).toFixed(0).padStart(2, '0')} ${ampm}`;
  };

  const getCurrentShiftPhase = () => {
    if (shiftProgress < 25) return { phase: 'Early Night', color: 'text-blue-400', icon: <Moon className="w-4 h-4" /> };
    if (shiftProgress < 50) return { phase: 'Deep Night', color: 'text-purple-400', icon: <Moon className="w-4 h-4" /> };
    if (shiftProgress < 75) return { phase: 'Pre-Dawn', color: 'text-indigo-400', icon: <Moon className="w-4 h-4" /> };
    return { phase: 'Morning', color: 'text-orange-400', icon: <Sun className="w-4 h-4" /> };
  };

  if (showShiftEnd) {
    return (
      <div className="min-h-screen relative">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1609070220425-2d5b49f710b3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0aXJlZCUyMG5pZ2h0JTIwc2hpZnQlMjB3b3JrZXIlMjBob3RlbCUyMGRlc2t8ZW58MXx8fHwxNzU4NTQyNjMyfDA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Hotel night shift"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/80" />
        
        <div className="relative z-10 flex items-center justify-center min-h-screen p-4">
          <Card className="w-full max-w-2xl bg-black/90 border-gray-600/50 backdrop-blur-md">
            <CardHeader className="text-center">
              <CardTitle className="text-white text-2xl">Shift Complete!</CardTitle>
              <p className="text-gray-300">Night Shift • Day {gameTime.day}</p>
            </CardHeader>
            
            <CardContent className="space-y-6">
              {/* Performance Grade */}
              <div className="text-center">
                <div className={`text-6xl mb-4 ${
                  shiftResults.grade === 'A+' || shiftResults.grade === 'A' ? 'text-green-400' :
                  shiftResults.grade === 'B' ? 'text-blue-400' :
                  shiftResults.grade === 'C' ? 'text-yellow-400' :
                  shiftResults.grade === 'D' ? 'text-orange-400' : 'text-red-400'
                }`}>
                  {shiftResults.grade}
                </div>
                <h3 className="text-white text-xl mb-2">Performance Grade</h3>
                <p className="text-gray-300">Score: {shiftResults.score}/100</p>
              </div>

              {/* Feedback */}
              <div className="space-y-3">
                <h4 className="text-white">Manager Feedback:</h4>
                {shiftResults.feedback.map((feedback: string, index: number) => (
                  <div key={index} className="p-3 bg-gray-800/50 rounded border border-gray-600">
                    <p className="text-gray-300 italic">"{feedback}"</p>
                  </div>
                ))}
              </div>

              {/* Earnings */}
              <div className="grid grid-cols-2 gap-4">
                <Card className="bg-gray-800/50 border-gray-600">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <DollarSign className="w-5 h-5 text-green-400" />
                      <span className="text-white">Earnings</span>
                    </div>
                    <div className="space-y-1 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-400">Base Pay:</span>
                        <span className="text-white">${(playerInfo.hourlyWage * 8).toFixed(2)}</span>
                      </div>
                      {shiftResults.bonuses.money && (
                        <div className="flex justify-between">
                          <span className="text-gray-400">Performance Bonus:</span>
                          <span className="text-green-400">+${shiftResults.bonuses.money}</span>
                        </div>
                      )}
                      <div className="border-t border-gray-600 pt-1 flex justify-between font-medium">
                        <span className="text-white">Total:</span>
                        <span className="text-green-400">
                          ${((playerInfo.hourlyWage * 8) + (shiftResults.bonuses.money || 0)).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-gray-800/50 border-gray-600">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <BarChart3 className="w-5 h-5 text-blue-400" />
                      <span className="text-white">Events Handled</span>
                    </div>
                    <div className="text-2xl text-blue-400 mb-1">{shiftEvents.length}</div>
                    <div className="text-xs text-gray-400">
                      {shiftEvents.filter(e => e.urgency === 'critical').length} Critical, {' '}
                      {shiftEvents.filter(e => e.urgency === 'high').length} High Priority
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Continue Options */}
              <div className="flex justify-center space-x-4">
                <Button 
                  onClick={() => setPhase('dashboard')}
                  variant="outline"
                  className="bg-gray-800/50 border-gray-600 text-gray-300 hover:bg-gray-700/50"
                >
                  View Progress
                </Button>
                <Button 
                  onClick={() => {
                    setShowShiftEnd(false);
                    setShiftEvents([]);
                    setShiftResponses([]);
                    setShiftProgress(0);
                    setIsShiftActive(true);
                    setShiftResults(null);
                  }}
                  className="bg-blue-600 hover:bg-blue-700 text-white"
                >
                  Start Next Shift
                </Button>
              </div>

              <div className="text-center">
                <p className="text-gray-400 text-sm">
                  Bank Account: ${playerInfo.bankAccount.toFixed(2)} | Day {gameTime.day} Complete
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  const shiftPhase = getCurrentShiftPhase();

  return (
    <div className={`min-h-screen relative transition-all duration-1000 ${ultraMode ? 'saturate-125 contrast-110' : ''}`}>
      <ImageWithFallback
        src="https://images.unsplash.com/photo-1609070220425-2d5b49f710b3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0aXJlZCUyMG5pZ2h0JTIwc2hpZnQlMjB3b3JrZXIlMjBob3RlbCUyMGRlc2t8ZW58MXx8fHwxNzU4NTQyNjMyfDA&ixlib=rb-4.1.0&q=80&w=1080"
        alt="Hotel night shift desk"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className={`absolute inset-0 ${ultraMode ? 'bg-gradient-to-br from-purple-900/30 via-black/85 to-blue-900/30' : 'bg-black/85'}`} />
      
      {/* Advanced HUD Overlay */}
      <AdvancedGameplayHUD
        playerStats={playerStats}
        playerSkills={playerSkills}
        gameTime={gameTime}
        isPaused={isPaused}
        onTogglePause={() => setIsPaused(!isPaused)}
      />
      
      <div className="relative z-10 h-screen flex flex-col">
        {/* Top Status Bar */}
        <div className="flex-shrink-0 p-4">
          <Card className="bg-black/90 border-gray-600/50 backdrop-blur-md">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-6">
                  <div className="flex items-center gap-2">
                    <Clock className="w-5 h-5 text-blue-400" />
                    <div>
                      <div className="text-white font-medium">{getShiftTimeDisplay()}</div>
                      <div className={`text-xs ${shiftPhase.color} flex items-center gap-1`}>
                        {shiftPhase.icon}
                        {shiftPhase.phase}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <User className="w-5 h-5 text-green-400" />
                    <div>
                      <div className="text-white font-medium">{playerInfo.name}</div>
                      <div className="text-xs text-gray-400">{playerInfo.position}</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <DollarSign className="w-5 h-5 text-yellow-400" />
                    <div>
                      <div className="text-white font-medium">${playerInfo.bankAccount.toFixed(0)}</div>
                      <div className="text-xs text-gray-400">Bank Account</div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <Button
                    onClick={() => setUltraMode(!ultraMode)}
                    className={`${ultraMode ? 'bg-purple-600 hover:bg-purple-700' : 'bg-gray-800 hover:bg-gray-700'} border-gray-600 text-white transition-all duration-300`}
                    variant="outline"
                  >
                    <Brain className="w-4 h-4 mr-2" />
                    {ultraMode ? 'Ultra Mode: ON' : 'Ultra Mode: OFF'}
                  </Button>
                  
                  <Button
                    onClick={() => setShowAdvancedFeatures(!showAdvancedFeatures)}
                    variant="outline"
                    className="bg-purple-800/50 border-purple-600 text-purple-300 hover:bg-purple-700/50"
                  >
                    <Zap className="w-4 h-4 mr-2" />
                    122 Features
                  </Button>
                  
                  <Button
                    onClick={() => setPhase('dashboard')}
                    variant="outline"
                    className="bg-gray-800/50 border-gray-600 text-white hover:bg-gray-700/50"
                  >
                    <BarChart3 className="w-4 h-4 mr-2" />
                    Dashboard
                  </Button>
                </div>
              </div>

              {/* Shift Progress */}
              <div className="mt-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-white text-sm">Shift Progress</span>
                  <span className="text-gray-400 text-sm">{shiftProgress.toFixed(1)}%</span>
                </div>
                <Progress value={shiftProgress} className="bg-gray-700" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Game Area */}
        <div className="flex-1 p-4 overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 h-full">
            {/* Left Panel - Stats */}
            <div className="space-y-4">
              <Card className="bg-black/90 border-gray-600/50 backdrop-blur-md">
                <CardHeader>
                  <CardTitle className="text-white text-lg">Current Status</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {Object.entries(playerStats).map(([stat, value]) => (
                    <div key={stat}>
                      <div className="flex justify-between mb-1">
                        <span className="text-white capitalize text-sm">{stat}</span>
                        <span className="text-gray-400 text-sm">{Math.round(value)}</span>
                      </div>
                      <Progress 
                        value={value} 
                        className={`h-2 ${
                          stat === 'stress' && value > 70 ? 'bg-red-900' : 
                          stat === 'energy' && value < 30 ? 'bg-red-900' : 
                          'bg-gray-700'
                        }`}
                      />
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card className="bg-black/90 border-gray-600/50 backdrop-blur-md">
                <CardHeader>
                  <CardTitle className="text-white text-lg">Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <Button 
                    className="w-full justify-start bg-gray-800/50 border-gray-600 text-white hover:bg-gray-700/50"
                    variant="outline"
                    onClick={() => {
                      setPlayerStats(prev => ({ ...prev, energy: Math.min(prev.energy + 5, 100) }));
                    }}
                  >
                    <Coffee className="w-4 h-4 mr-2" />
                    Drink Coffee
                  </Button>
                  <Button 
                    className="w-full justify-start bg-gray-800/50 border-gray-600 text-white hover:bg-gray-700/50"
                    variant="outline"
                    onClick={() => {
                      setPlayerStats(prev => ({ ...prev, stress: Math.max(prev.stress - 3, 0) }));
                    }}
                  >
                    <Phone className="w-4 h-4 mr-2" />
                    Check Messages
                  </Button>
                  <Button 
                    className="w-full justify-start bg-gray-800/50 border-gray-600 text-white hover:bg-gray-700/50"
                    variant="outline"
                    onClick={() => {
                      setPlayerSkills(prev => ({ ...prev, efficiency: prev.efficiency + 0.5 }));
                    }}
                  >
                    <Monitor className="w-4 h-4 mr-2" />
                    Study PMS
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Center Panel - Main Event/Activity */}
            <div className="lg:col-span-2">
              {currentEvent ? (
                <Card className={`bg-black/90 backdrop-blur-md h-full transition-all duration-500 transform scale-100 animate-in slide-in-from-bottom-4 ${
                  currentEvent.urgency === 'critical' ? 'border-red-500/70 shadow-lg shadow-red-500/20' :
                  currentEvent.urgency === 'high' ? 'border-orange-500/70 shadow-lg shadow-orange-500/20' :
                  currentEvent.urgency === 'medium' ? 'border-yellow-500/70 shadow-lg shadow-yellow-500/20' :
                  'border-blue-500/70 shadow-lg shadow-blue-500/20'
                }`}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-white text-xl flex items-center gap-2">
                        <AlertTriangle className={`w-6 h-6 ${
                          currentEvent.urgency === 'critical' ? 'text-red-400 animate-pulse' :
                          currentEvent.urgency === 'high' ? 'text-orange-400' :
                          currentEvent.urgency === 'medium' ? 'text-yellow-400' :
                          'text-blue-400'
                        }`} />
                        {currentEvent.title}
                      </CardTitle>
                      <Badge className={`animate-pulse ${
                        currentEvent.urgency === 'critical' ? 'bg-red-600/30 text-red-200 border-red-600' :
                        currentEvent.urgency === 'high' ? 'bg-orange-600/30 text-orange-200 border-orange-600' :
                        currentEvent.urgency === 'medium' ? 'bg-yellow-600/30 text-yellow-200 border-yellow-600' :
                        'bg-blue-600/30 text-blue-200 border-blue-600'
                      }`}>
                        {currentEvent.urgency.toUpperCase()} PRIORITY
                      </Badge>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="space-y-6">
                    <div className={`p-5 rounded-lg border transition-all duration-300 ${
                      currentEvent.urgency === 'critical' ? 'bg-red-600/10 border-red-500/50' :
                      currentEvent.urgency === 'high' ? 'bg-orange-600/10 border-orange-500/50' :
                      currentEvent.urgency === 'medium' ? 'bg-yellow-600/10 border-yellow-500/50' :
                      'bg-blue-600/10 border-blue-500/50'
                    }`}>
                      <p className="text-gray-300 leading-relaxed">{currentEvent.description}</p>
                    </div>
                    
                    <div className="space-y-3">
                      <h4 className="text-white text-lg">How do you respond?</h4>
                      
                      {currentEvent.options.map((option, index) => {
                        const canSelect = !option.requiresSkill || 
                          playerSkills[option.requiresSkill.skill as keyof typeof playerSkills] >= option.requiresSkill.level;
                        
                        return (
                          <Button
                            key={index}
                            onClick={() => canSelect && handleEventResponse(option)}
                            className={`w-full justify-start p-4 h-auto text-left transition-all ${
                              canSelect
                                ? 'bg-gray-800 hover:bg-gray-700 border-gray-600 text-white'
                                : 'bg-gray-900/50 border-gray-700 text-gray-500 cursor-not-allowed'
                            }`}
                            variant="outline"
                            disabled={!canSelect}
                          >
                            <div className="w-full">
                              <div className="text-white mb-2">{option.text}</div>
                              <div className="flex items-center justify-between">
                                <div className="flex space-x-2">
                                  {option.consequences.stats && Object.entries(option.consequences.stats).map(([stat, value]) => (
                                    <Badge 
                                      key={stat}
                                      className={`text-xs ${
                                        (value as number) > 0 ? 'bg-green-600/20 text-green-300' : 'bg-red-600/20 text-red-300'
                                      }`}
                                    >
                                      {stat}: {(value as number) > 0 ? '+' : ''}{value}
                                    </Badge>
                                  ))}
                                </div>
                                {!canSelect && option.requiresSkill && (
                                  <div className="text-red-400 text-xs">
                                    Requires {option.requiresSkill.skill} {option.requiresSkill.level}+
                                  </div>
                                )}
                              </div>
                            </div>
                          </Button>
                        );
                      })}
                    </div>
                  </CardContent>
                </Card>
              ) : (
                <Card className="bg-black/90 border-gray-600/50 backdrop-blur-md h-full">
                  <CardContent className="flex items-center justify-center h-full">
                    <div className="text-center space-y-4">
                      <div className="text-6xl mb-4 animate-bounce">
                        {shiftPhase.phase === 'Morning' ? '🌅' : '🌙'}
                      </div>
                      <h3 className="text-white text-2xl mb-2">
                        {isPaused ? 'Game Paused' : 'Monitoring the Hotel...'}
                      </h3>
                      <p className="text-gray-400 mb-4">
                        {isPaused 
                          ? 'Click Resume to continue your shift' 
                          : shiftProgress < 25 
                            ? 'Early night - guests are settling in...'
                            : shiftProgress < 50
                              ? 'Deep night - quiet hours at the desk...'
                              : shiftProgress < 75
                                ? 'Pre-dawn - preparing for morning rush...'
                                : 'Morning approaches - shift almost complete...'
                        }
                      </p>
                      {!isPaused && (
                        <div className="flex justify-center space-x-2">
                          <div className="animate-pulse bg-blue-500 w-3 h-3 rounded-full"></div>
                          <div className="animate-pulse bg-blue-500 w-3 h-3 rounded-full" style={{animationDelay: '0.3s'}}></div>
                          <div className="animate-pulse bg-blue-500 w-3 h-3 rounded-full" style={{animationDelay: '0.6s'}}></div>
                        </div>
                      )}
                      
                      {/* Show tips during quiet periods */}
                      <div className="mt-6 p-4 bg-blue-600/10 border border-blue-500/30 rounded-lg max-w-md">
                        <h4 className="text-blue-400 text-sm font-semibold mb-2">💡 Night Shift Tip</h4>
                        <p className="text-gray-300 text-sm">
                          {shiftProgress < 25
                            ? "Use quiet periods to familiarize yourself with the PMS system and prepare for potential emergencies."
                            : shiftProgress < 50
                              ? "Deep night hours are perfect for organizing paperwork and ensuring security protocols are followed."
                              : shiftProgress < 75
                                ? "Pre-dawn is when most maintenance issues surface. Be ready to handle guest complaints professionally."
                                : "Morning rush starts soon. Prepare checkout procedures and greet early departing guests warmly."
                          }
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Status */}
        <div className="flex-shrink-0 p-4">
          <Card className="bg-black/90 border-gray-600/50 backdrop-blur-md">
            <CardContent className="p-3">
              <div className="flex items-center justify-between text-sm">
                <div className="text-gray-400">
                  Events Handled: {shiftEvents.length} | 
                  Day {gameTime.day} | Week {gameTime.week}
                </div>
                <div className="text-gray-400">
                  {playerInfo.hotel} • Night Shift
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Life Event Modal */}
      {lifeEvent && (
        <LifeEventModal
          event={lifeEvent}
          onResponse={handleLifeEventResponse}
          onClose={() => setLifeEvent(null)}
          playerSkills={playerSkills}
        />
      )}

      {/* Advanced Features Panel */}
      {showAdvancedFeatures && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="w-full max-w-6xl max-h-[90vh] overflow-y-auto">
            <div className="flex justify-end mb-4">
              <Button 
                onClick={() => setShowAdvancedFeatures(false)}
                className="bg-red-600 hover:bg-red-700 text-white"
              >
                Close
              </Button>
            </div>
            <UltraAdvancedFeatures />
          </div>
        </div>
      )}

      {/* Achievement Notification */}
      {showAchievement && (
        <AchievementNotification
          achievement={showAchievement}
          onClose={() => {
            setShowAchievement(null);
            sound.achievement();
          }}
        />
      )}

      {/* Ultra Mode Indicator */}
      {ultraMode && (
        <div className="fixed top-1/2 left-4 transform -translate-y-1/2 z-30">
          <div className="bg-gradient-to-r from-purple-600/80 to-blue-600/80 backdrop-blur-md p-3 rounded-lg border border-purple-500/50 shadow-lg shadow-purple-500/25">
            <div className="flex items-center gap-2">
              <Brain className="w-5 h-5 text-purple-300 animate-pulse" />
              <div>
                <div className="text-purple-200 text-sm font-semibold">ULTRA MODE</div>
                <div className="text-purple-300 text-xs">AI Enhanced Experience</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}