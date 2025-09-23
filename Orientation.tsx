import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useGameState } from './GameState';
import { PMSSpeedTest, GuestServiceChallenge, EmergencyDrill } from './OrientationMiniGames';
import { BookOpen, Clock, AlertTriangle, CheckCircle, Key, Monitor, Phone, Users, Gamepad2 } from 'lucide-react';

interface TrainingModule {
  id: string;
  title: string;
  description: string;
  duration: string;
  icon: React.ReactNode;
  content: {
    sections: {
      title: string;
      text: string;
      tips?: string[];
    }[];
    quiz: {
      question: string;
      options: string[];
      correct: number;
      explanation: string;
    }[];
  };
}

const trainingModules: TrainingModule[] = [
  {
    id: 'pms',
    title: 'Property Management System (PMS)',
    description: 'Learn the hotel computer system basics',
    duration: '15 minutes',
    icon: <Monitor className="w-5 h-5" />,
    content: {
      sections: [
        {
          title: 'System Basics',
          text: 'The PMS is your lifeline. It handles check-ins, check-outs, room assignments, and guest information. The system is old and slow - be patient.',
          tips: [
            'Always save your work frequently',
            'Use F5 to refresh if the system freezes',
            'Night audit runs at 3 AM - system will be slower'
          ]
        },
        {
          title: 'Common Tasks',
          text: 'You\'ll mainly use the front desk module. Guest check-in requires ID verification, payment method, and room key programming.',
          tips: [
            'Double-check room numbers before programming keys',
            'Verify payment before check-in',
            'Update guest preferences in the system'
          ]
        }
      ],
      quiz: [
        {
          question: 'When does the night audit process run?',
          options: ['2 AM', '3 AM', '4 AM', '5 AM'],
          correct: 1,
          explanation: 'Night audit runs at 3 AM and slows down the system significantly.'
        }
      ]
    }
  },
  {
    id: 'guest-service',
    title: 'Guest Relations & Service',
    description: 'Handle difficult guests professionally',
    duration: '20 minutes',
    icon: <Users className="w-5 h-5" />,
    content: {
      sections: [
        {
          title: 'Professional Communication',
          text: 'Maintain calm, professional demeanor even with aggressive guests. Listen actively and find solutions within policy.',
          tips: [
            'Never take guest anger personally',
            'Offer specific solutions, not just apologies',
            'Know when to involve the manager'
          ]
        },
        {
          title: 'Common Complaints',
          text: 'Most issues: room cleanliness, noise, AC problems, wifi issues. Have standard responses ready.',
          tips: [
            'Document all complaints in the PMS',
            'Offer room changes when possible',
            'Know maintenance contact numbers'
          ]
        }
      ],
      quiz: [
        {
          question: 'What should you do first when a guest complains about their room?',
          options: ['Argue with them', 'Listen and document', 'Ignore them', 'Call security'],
          correct: 1,
          explanation: 'Always listen first and document the complaint in the PMS system.'
        }
      ]
    }
  },
  {
    id: 'emergency',
    title: 'Emergency Procedures',
    description: 'Critical safety and security protocols',
    duration: '25 minutes',
    icon: <AlertTriangle className="w-5 h-5" />,
    content: {
      sections: [
        {
          title: 'Fire Emergency',
          text: 'If fire alarm sounds: Call 911, evacuate guests calmly, meet at designated area. Do NOT use elevators.',
          tips: [
            'Master keys open all rooms for evacuation',
            'Guest safety is priority #1',
            'Stay calm to keep guests calm'
          ]
        },
        {
          title: 'Security Issues',
          text: 'Suspicious activity, intoxicated guests, domestic disputes. You are not security - call for help.',
          tips: [
            'Never confront dangerous situations alone',
            'Security contact: Extension 911',
            'Document everything that happens'
          ]
        }
      ],
      quiz: [
        {
          question: 'During a fire emergency, what is your first action?',
          options: ['Use elevator', 'Call 911', 'Hide', 'Take photos'],
          correct: 1,
          explanation: 'Always call 911 first, then focus on guest evacuation.'
        }
      ]
    }
  }
];

export function Orientation() {
  const { setPhase, setPlayerSkills, setPlayerStats, playerInfo } = useGameState();
  const [currentModule, setCurrentModule] = useState(0);
  const [currentSection, setCurrentSection] = useState(0);
  const [currentQuiz, setCurrentQuiz] = useState(0);
  const [showQuiz, setShowQuiz] = useState(false);
  const [quizScore, setQuizScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [completedModules, setCompletedModules] = useState<string[]>([]);
  const [orientationComplete, setOrientationComplete] = useState(false);
  const [showMiniGame, setShowMiniGame] = useState(false);
  const [miniGameScore, setMiniGameScore] = useState(0);
  const [miniGameType, setMiniGameType] = useState<'pms' | 'service' | 'emergency'>('pms');

  const module = trainingModules[currentModule];
  const section = module?.content.sections[currentSection];
  const quiz = showQuiz ? module?.content.quiz[currentQuiz] : null;

  const progress = (completedModules.length / trainingModules.length) * 100;

  const handleNextSection = () => {
    if (currentSection < module.content.sections.length - 1) {
      setCurrentSection(currentSection + 1);
    } else {
      setShowQuiz(true);
      setCurrentQuiz(0);
    }
  };

  const handleQuizAnswer = (answerIndex: number) => {
    setSelectedAnswer(answerIndex);
    setShowResult(true);
    
    if (answerIndex === quiz!.correct) {
      setQuizScore(quizScore + 1);
    }

    setTimeout(() => {
      if (currentQuiz < module.content.quiz.length - 1) {
        setCurrentQuiz(currentQuiz + 1);
        setSelectedAnswer(null);
        setShowResult(false);
      } else {
        // Show mini-game after quiz
        setShowMiniGame(true);
        if (module.id === 'pms') setMiniGameType('pms');
        else if (module.id === 'guest-service') setMiniGameType('service');
        else if (module.id === 'emergency') setMiniGameType('emergency');
      }
    }, 3000);
  };

  const handleMiniGameComplete = (score: number) => {
    setMiniGameScore(score);
    
    // Award skill points based on module and performance
    const module = trainingModules[currentModule];
    const bonusMultiplier = score > 80 ? 1.5 : score > 60 ? 1.2 : 1.0;
    
    if (module.id === 'pms') {
      setPlayerSkills(prev => ({ 
        ...prev, 
        techSkills: prev.techSkills + Math.round(10 * bonusMultiplier), 
        efficiency: prev.efficiency + Math.round(5 * bonusMultiplier) 
      }));
    } else if (module.id === 'guest-service') {
      setPlayerSkills(prev => ({ 
        ...prev, 
        communication: prev.communication + Math.round(8 * bonusMultiplier), 
        hospitality: prev.hospitality + Math.round(7 * bonusMultiplier) 
      }));
    } else if (module.id === 'emergency') {
      setPlayerSkills(prev => ({ 
        ...prev, 
        crisisManagement: prev.crisisManagement + Math.round(12 * bonusMultiplier), 
        composure: prev.composure + Math.round(5 * bonusMultiplier) 
      }));
    }

    // Module complete
    setCompletedModules([...completedModules, module.id]);
    setShowMiniGame(false);

    if (currentModule < trainingModules.length - 1) {
      setCurrentModule(currentModule + 1);
      setCurrentSection(0);
      setCurrentQuiz(0);
      setShowQuiz(false);
      setSelectedAnswer(null);
      setShowResult(false);
    } else {
      setOrientationComplete(true);
    }
  };

  const handleMiniGameSkip = () => {
    // Give reduced rewards for skipping
    const module = trainingModules[currentModule];
    
    if (module.id === 'pms') {
      setPlayerSkills(prev => ({ ...prev, techSkills: prev.techSkills + 5, efficiency: prev.efficiency + 3 }));
    } else if (module.id === 'guest-service') {
      setPlayerSkills(prev => ({ ...prev, communication: prev.communication + 4, hospitality: prev.hospitality + 4 }));
    } else if (module.id === 'emergency') {
      setPlayerSkills(prev => ({ ...prev, crisisManagement: prev.crisisManagement + 6, composure: prev.composure + 3 }));
    }

    setCompletedModules([...completedModules, module.id]);
    setShowMiniGame(false);

    if (currentModule < trainingModules.length - 1) {
      setCurrentModule(currentModule + 1);
      setCurrentSection(0);
      setCurrentQuiz(0);
      setShowQuiz(false);
      setSelectedAnswer(null);
      setShowResult(false);
    } else {
      setOrientationComplete(true);
    }
  };

  const handleCompleteOrientation = () => {
    // Award completion bonuses
    setPlayerStats(prev => ({ 
      ...prev, 
      energy: Math.max(prev.energy - 20, 10), // Training is tiring
      stress: prev.stress + 10 // First day nerves
    }));
    
    setPhase('gameplay');
  };

  if (orientationComplete) {
    return (
      <div className="min-h-screen relative">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1689236673934-66f8e9d9279b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3RlbCUyMHRyYWluaW5nJTIwcm9vbSUyMGNvbXB1dGVyc3xlbnwxfHx8fDE3NTg1NDI2MzF8MA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Training room"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/75" />
        
        <div className="relative z-10 flex items-center justify-center min-h-screen p-4">
          <Card className="w-full max-w-2xl bg-black/90 border-green-500/50 backdrop-blur-md">
            <CardContent className="text-center py-12">
              <div className="text-6xl mb-6">🎓</div>
              <h2 className="text-3xl text-green-400 mb-4">Orientation Complete!</h2>
              <p className="text-white text-lg mb-6">
                Congratulations {playerInfo.name}! You've completed your training and are ready to start your first shift.
              </p>
              
              <div className="grid grid-cols-3 gap-4 mb-8">
                <div className="p-4 bg-blue-600/10 border border-blue-500/30 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Monitor className="w-5 h-5 text-blue-400" />
                    <h4 className="text-blue-400">Tech Skills</h4>
                  </div>
                  <p className="text-white">+15 Points (with mini-games!)</p>
                </div>
                <div className="p-4 bg-green-600/10 border border-green-500/30 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Users className="w-5 h-5 text-green-400" />
                    <h4 className="text-green-400">Communication</h4>
                  </div>
                  <p className="text-white">+12 Points (interactive practice!)</p>
                </div>
                <div className="p-4 bg-red-600/10 border border-red-500/30 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <AlertTriangle className="w-5 h-5 text-red-400" />
                    <h4 className="text-red-400">Crisis Management</h4>
                  </div>
                  <p className="text-white">+18 Points (emergency drills!)</p>
                </div>
              </div>

              <div className="p-4 bg-blue-600/10 border border-blue-500/50 rounded-lg mb-6">
                <div className="flex items-center gap-2 mb-2">
                  <Gamepad2 className="w-5 h-5 text-blue-400" />
                  <span className="text-blue-400 font-semibold">Training Complete with Interactive Practice!</span>
                </div>
                <p className="text-blue-300 text-sm">
                  You've mastered the basics through hands-on mini-games and real scenarios. 
                  Your first night shift starts at 11:00 PM. Marcus will be there to guide you through your first few hours, 
                  but then you'll be on your own. You're ready!
                </p>
              </div>

              <Button 
                onClick={handleCompleteOrientation}
                className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 text-lg"
              >
                <Clock className="w-5 h-5 mr-2" />
                Start Your First Shift
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen relative">
      <ImageWithFallback
        src="https://images.unsplash.com/photo-1689236673934-66f8e9d9279b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3RlbCUyMHRyYWluaW5nJTIwcm9vbSUyMGNvbXB1dGVyc3xlbnwxfHx8fDE3NTg1NDI2MzF8MA&ixlib=rb-4.1.0&q=80&w=1080"
        alt="Training room"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-black/80" />
      
      <div className="relative z-10 container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <Card className="bg-black/90 border-gray-600/50 backdrop-blur-md shadow-2xl mb-6">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-white text-2xl flex items-center gap-2">
                    <BookOpen className="w-6 h-6" />
                    Employee Orientation
                  </CardTitle>
                  <p className="text-gray-300">Starlight Motel • New Employee Training</p>
                </div>
                <Badge className="bg-blue-600/20 text-blue-300 border-blue-600">
                  Day 1 • Training Mode
                </Badge>
              </div>
            </CardHeader>
            
            <CardContent>
              <div className="flex justify-between items-center mb-4">
                <span className="text-white">Overall Progress</span>
                <span className="text-gray-400">{Math.round(progress)}% Complete</span>
              </div>
              <Progress value={progress} className="bg-gray-700 mb-4" />
              
              <div className="grid grid-cols-3 gap-4">
                {trainingModules.map((mod, index) => (
                  <div 
                    key={mod.id}
                    className={`p-3 rounded-lg border-2 ${
                      completedModules.includes(mod.id) 
                        ? 'bg-green-600/20 border-green-500'
                        : index === currentModule
                        ? 'bg-blue-600/20 border-blue-500'
                        : 'bg-gray-800/50 border-gray-600'
                    }`}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      {mod.icon}
                      <span className="text-white text-sm font-medium">{mod.title}</span>
                    </div>
                    <p className="text-gray-400 text-xs">{mod.duration}</p>
                    {completedModules.includes(mod.id) && (
                      <CheckCircle className="w-4 h-4 text-green-400 mt-1" />
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Training Content */}
          <Card className="bg-black/90 border-gray-600/50 backdrop-blur-md shadow-2xl">
            <CardHeader>
              <CardTitle className="text-white text-xl flex items-center gap-2">
                {module.icon}
                {module.title}
                {showMiniGame && <Gamepad2 className="w-5 h-5 text-purple-400 animate-bounce" />}
              </CardTitle>
              <p className="text-gray-300">{module.description}</p>
            </CardHeader>
            
            <CardContent className="space-y-6">
              {showMiniGame ? (
                <div>
                  {miniGameType === 'pms' && (
                    <PMSSpeedTest onComplete={handleMiniGameComplete} onSkip={handleMiniGameSkip} />
                  )}
                  {miniGameType === 'service' && (
                    <GuestServiceChallenge onComplete={handleMiniGameComplete} onSkip={handleMiniGameSkip} />
                  )}
                  {miniGameType === 'emergency' && (
                    <EmergencyDrill onComplete={handleMiniGameComplete} onSkip={handleMiniGameSkip} />
                  )}
                </div>
              ) : !showQuiz ? (
                <>
                  <div className="p-6 bg-gray-800/30 rounded-lg border border-gray-600">
                    <h3 className="text-white text-lg mb-4">{section.title}</h3>
                    <p className="text-gray-300 leading-relaxed mb-4">{section.text}</p>
                    
                    {section.tips && (
                      <div className="bg-blue-600/10 border border-blue-500/50 rounded-lg p-4">
                        <h4 className="text-blue-400 font-medium mb-2">💡 Pro Tips:</h4>
                        <ul className="space-y-1">
                          {section.tips.map((tip, index) => (
                            <li key={index} className="text-blue-300 text-sm">• {tip}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  <div className="flex justify-between">
                    <div className="text-gray-400 text-sm">
                      Section {currentSection + 1} of {module.content.sections.length}
                    </div>
                    <Button 
                      onClick={handleNextSection}
                      className="bg-blue-600 hover:bg-blue-700 text-white"
                    >
                      {currentSection < module.content.sections.length - 1 ? 'Next Section' : 'Take Quiz'} →
                    </Button>
                  </div>
                </>
              ) : (
                <>
                  <div className="p-6 bg-yellow-600/10 border border-yellow-500/50 rounded-lg">
                    <h3 className="text-yellow-400 text-lg mb-4 flex items-center gap-2">
                      <AlertTriangle className="w-5 h-5" />
                      Knowledge Check
                    </h3>
                    <p className="text-white text-lg mb-6">{quiz!.question}</p>
                    
                    <div className="space-y-3">
                      {quiz!.options.map((option, index) => (
                        <Button
                          key={index}
                          onClick={() => !showResult && handleQuizAnswer(index)}
                          className={`w-full justify-start p-4 h-auto text-left ${
                            showResult
                              ? index === quiz!.correct
                                ? 'bg-green-600/20 border-green-500 text-green-300'
                                : index === selectedAnswer
                                ? 'bg-red-600/20 border-red-500 text-red-300'
                                : 'bg-gray-800/50 border-gray-600 text-gray-400'
                              : selectedAnswer === index
                              ? 'bg-blue-600/20 border-blue-500 text-blue-300'
                              : 'bg-gray-800/50 border-gray-600 text-white hover:bg-gray-700/50'
                          }`}
                          variant="outline"
                          disabled={showResult}
                        >
                          <span className="mr-3 font-bold">{String.fromCharCode(65 + index)}.</span>
                          {option}
                        </Button>
                      ))}
                    </div>

                    {showResult && (
                      <div className="mt-6 p-4 bg-gray-800/50 rounded-lg">
                        <p className="text-gray-300 text-sm">{quiz!.explanation}</p>
                      </div>
                    )}
                  </div>

                  <div className="text-center">
                    <p className="text-gray-400 text-sm">
                      Question {currentQuiz + 1} of {module.content.quiz.length} • Quiz Score: {quizScore}/{currentQuiz + (showResult ? 1 : 0)}
                    </p>
                  </div>
                </>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}