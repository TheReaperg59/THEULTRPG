import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useGameState } from './GameState';
import { ArrowLeft, Clock, User, TrendingUp, TrendingDown, Star } from 'lucide-react';

interface InterviewQuestion {
  id: number;
  question: string;
  context: string;
  options: {
    text: string;
    mood: 'eager' | 'professional' | 'desperate' | 'confident' | 'humble';
    effects: {
      managerInterest: number;
      stats?: any;
      skills?: any;
    };
    requiresSkill?: { skill: string; level: number };
  }[];
}

const interviewQuestions: InterviewQuestion[] = [
  {
    id: 1,
    question: "So, you're here about the night clerk position?",
    context: "The manager looks tired, surrounded by stacks of papers and empty coffee cups. The office has seen better days, with a flickering fluorescent light and a window overlooking the parking lot where half the streetlights are out.",
    options: [
      {
        text: "Yes, I'm very interested in the position and ready to start immediately.",
        mood: 'eager',
        effects: { managerInterest: 15, skills: { communication: 2 } }
      },
      {
        text: "I have customer service experience and I'm looking for stable employment.",
        mood: 'professional',
        effects: { managerInterest: 20, skills: { communication: 1 } }
      },
      {
        text: "I really need this job. I can work any hours you need.",
        mood: 'desperate',
        effects: { managerInterest: 5, stats: { stress: 5 } }
      }
    ]
  },
  {
    id: 2,
    question: "This is a night shift position, 11 PM to 7 AM. We get all kinds of... interesting guests. How do you handle difficult people?",
    context: "The manager's expression grows serious as he leans back in his creaky chair. Through the window, you can see a guest arguing loudly with someone on the phone in the parking lot.",
    options: [
      {
        text: "I stay calm under pressure and try to find solutions that work for everyone.",
        mood: 'professional',
        effects: { managerInterest: 25, skills: { composure: 3, communication: 2 } }
      },
      {
        text: "I've dealt with difficult customers before. I can handle myself.",
        mood: 'confident',
        effects: { managerInterest: 15, skills: { composure: 2 } }
      },
      {
        text: "I'm good at de-escalating situations and keeping things peaceful.",
        mood: 'humble',
        effects: { managerInterest: 20, skills: { crisisManagement: 3 } },
        requiresSkill: { skill: 'communication', level: 15 }
      },
      {
        text: "I'll do whatever it takes to keep the guests happy.",
        mood: 'eager',
        effects: { managerInterest: 10, stats: { stress: 3 } }
      }
    ]
  },
  {
    id: 3,
    question: "The pay is $8.50 an hour to start. We're not exactly a luxury establishment here. Are you okay with that?",
    context: "The manager's tone is almost apologetic. You notice the calculator on his desk shows some concerning numbers, and there's a stack of unpaid bills visible under a coffee mug ring stain.",
    options: [
      {
        text: "I understand. Everyone has to start somewhere, and I'm willing to prove myself.",
        mood: 'professional',
        effects: { managerInterest: 25, skills: { networking: 2 } }
      },
      {
        text: "That's fine. I'm more interested in gaining experience right now.",
        mood: 'humble',
        effects: { managerInterest: 20, skills: { hospitality: 2 } }
      },
      {
        text: "It's not ideal, but I need the work. Is there room for advancement?",
        mood: 'desperate',
        effects: { managerInterest: 15, stats: { stress: 2 } }
      },
      {
        text: "I'm confident I can add value that justifies better compensation over time.",
        mood: 'confident',
        effects: { managerInterest: 18, skills: { leadership: 1 } },
        requiresSkill: { skill: 'communication', level: 25 }
      }
    ]
  }
];

export function Interview() {
  const { 
    setPhase, 
    playerInfo, 
    playerSkills, 
    setPlayerSkills, 
    setPlayerStats,
    interviewProgress,
    setInterviewProgress
  } = useGameState();
  
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedResponse, setSelectedResponse] = useState<string>('');
  const [showResponse, setShowResponse] = useState(false);
  const [interviewComplete, setInterviewComplete] = useState(false);

  const question = interviewQuestions[currentQuestion];
  const progressPercentage = ((currentQuestion + 1) / interviewQuestions.length) * 100;

  const getInterestLevel = (interest: number) => {
    if (interest >= 80) return { text: 'Very Interested', color: 'text-green-400' };
    if (interest >= 60) return { text: 'Interested', color: 'text-blue-400' };
    if (interest >= 40) return { text: 'Neutral', color: 'text-yellow-400' };
    if (interest >= 20) return { text: 'Skeptical', color: 'text-orange-400' };
    return { text: 'Unimpressed', color: 'text-red-400' };
  };

  const handleResponse = (option: any) => {
    setSelectedResponse(option.text);
    setShowResponse(true);

    // Apply effects
    setInterviewProgress(prev => ({
      ...prev,
      managerInterest: Math.max(0, Math.min(100, prev.managerInterest + option.effects.managerInterest)),
      responses: [...prev.responses, option.text]
    }));

    if (option.effects.skills) {
      setPlayerSkills(prev => {
        const newSkills = { ...prev };
        Object.entries(option.effects.skills).forEach(([skill, value]) => {
          newSkills[skill as keyof typeof newSkills] = Math.min(100, newSkills[skill as keyof typeof newSkills] + (value as number));
        });
        return newSkills;
      });
    }

    if (option.effects.stats) {
      setPlayerStats(prev => {
        const newStats = { ...prev };
        Object.entries(option.effects.stats).forEach(([stat, value]) => {
          newStats[stat as keyof typeof newStats] = Math.max(0, Math.min(100, newStats[stat as keyof typeof newStats] + (value as number)));
        });
        return newStats;
      });
    }

    setTimeout(() => {
      if (currentQuestion < interviewQuestions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
        setSelectedResponse('');
        setShowResponse(false);
      } else {
        setInterviewComplete(true);
      }
    }, 3000);
  };

  const canSelectOption = (option: any) => {
    if (!option.requiresSkill) return true;
    const skillValue = playerSkills[option.requiresSkill.skill as keyof typeof playerSkills];
    return skillValue >= option.requiresSkill.level;
  };

  const handleInterviewEnd = () => {
    const finalInterest = interviewProgress.managerInterest;
    if (finalInterest >= 40) {
      setPhase('offer');
    } else {
      // Failed interview - back to menu
      setPhase('menu');
    }
  };

  if (interviewComplete) {
    const finalInterest = interviewProgress.managerInterest;
    const success = finalInterest >= 40;

    return (
      <div className="min-h-screen relative">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1692133226337-55e513450a32?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjBtYW5hZ2VyJTIwaW50ZXJ2aWV3JTIwcm9vbXxlbnwxfHx8fDE3NTg1NDIyMTV8MA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Interview office"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/70" />
        
        <div className="relative z-10 flex items-center justify-center min-h-screen p-4">
          <Card className="w-full max-w-2xl bg-black/90 border-gray-600/50 backdrop-blur-md">
            <CardHeader className="text-center">
              <CardTitle className={`text-2xl ${success ? 'text-green-400' : 'text-red-400'}`}>
                Interview {success ? 'Complete!' : 'Failed'}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="text-center">
                <div className="text-6xl mb-4">
                  {success ? '🎉' : '😞'}
                </div>
                <p className="text-white text-lg mb-2">
                  {success 
                    ? `Congratulations ${playerInfo.name}! The manager seems interested.`
                    : `Sorry ${playerInfo.name}, the manager wasn't convinced this time.`
                  }
                </p>
                <p className="text-gray-300">
                  Final Manager Interest: {finalInterest}%
                </p>
              </div>

              <div className="space-y-4">
                <h4 className="text-white">Interview Summary:</h4>
                {interviewProgress.responses.map((response, index) => (
                  <div key={index} className="p-3 bg-gray-800/50 rounded border border-gray-600">
                    <p className="text-gray-300 text-sm">Q{index + 1}: {response}</p>
                  </div>
                ))}
              </div>

              <div className="flex justify-center space-x-4">
                {success ? (
                  <Button 
                    onClick={handleInterviewEnd}
                    className="bg-green-600 hover:bg-green-700 text-white px-8 py-3"
                  >
                    Continue to Job Offer
                  </Button>
                ) : (
                  <Button 
                    onClick={() => setPhase('menu')}
                    className="bg-red-600 hover:bg-red-700 text-white px-8 py-3"
                  >
                    Try Again Later
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen relative">
      <ImageWithFallback
        src="https://images.unsplash.com/photo-1692133226337-55e513450a32?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjBtYW5hZ2VyJTIwaW50ZXJ2aWV3JTIwcm9vbXxlbnwxfHx8fDE3NTg1NDIyMTV8MA&ixlib=rb-4.1.0&q=80&w=1080"
        alt="Interview office"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-black/75" />
      
      <div className="relative z-10 container mx-auto px-4 py-8">
        <Button 
          onClick={() => setPhase('character')}
          className="mb-6 bg-gray-700 hover:bg-gray-600 text-white"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Character
        </Button>
        
        <div className="max-w-4xl mx-auto">
          <Card className="bg-black/90 border-gray-600/50 backdrop-blur-md shadow-2xl">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-white text-2xl flex items-center gap-2">
                    <User className="w-6 h-6" />
                    Starlight Motel Interview
                  </CardTitle>
                  <p className="text-gray-300">Manager's Office - Night Shift Position</p>
                </div>
                <div className="text-right">
                  <Badge className="bg-blue-600/20 text-blue-300 border-blue-600">
                    <Clock className="w-4 h-4 mr-1" />
                    Question {currentQuestion + 1} of {interviewQuestions.length}
                  </Badge>
                </div>
              </div>
            </CardHeader>
            
            <CardContent className="space-y-6">
              {/* Progress Bar */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-white text-sm">Interview Progress</span>
                  <span className="text-gray-400 text-sm">{Math.round(progressPercentage)}%</span>
                </div>
                <Progress value={progressPercentage} className="bg-gray-700" />
              </div>

              {/* Manager's Interest Gauge */}
              <div className="flex items-center justify-between p-4 bg-gray-800/50 rounded-lg border border-gray-600">
                <div>
                  <h4 className="text-white text-sm mb-1">Manager's Interest</h4>
                  <div className="flex items-center space-x-2">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        className={`w-4 h-4 ${
                          i < Math.floor(interviewProgress.managerInterest / 20) 
                            ? 'text-yellow-500 fill-current' 
                            : 'text-gray-500'
                        }`} 
                      />
                    ))}
                    <span className={`ml-2 text-sm ${getInterestLevel(interviewProgress.managerInterest).color}`}>
                      {getInterestLevel(interviewProgress.managerInterest).text}
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-white text-lg">{interviewProgress.managerInterest}%</div>
                </div>
              </div>

              {/* Question Context */}
              <div className="p-5 bg-gray-800/30 rounded-lg border border-gray-600">
                <p className="text-gray-300 text-sm mb-4 leading-relaxed italic">
                  {question.context}
                </p>
                <div className="border-l-4 border-blue-500 pl-4">
                  <h3 className="text-white text-lg mb-2">
                    Manager: "{question.question}"
                  </h3>
                </div>
              </div>
              
              {!showResponse ? (
                <div className="space-y-3">
                  <h4 className="text-white text-lg">How do you respond?</h4>
                  
                  {question.options.map((option, index) => {
                    const canSelect = canSelectOption(option);
                    return (
                      <Button 
                        key={index}
                        className={`w-full justify-start p-5 h-auto text-left transition-all ${
                          canSelect
                            ? 'bg-gray-800 hover:bg-gray-700 border-gray-600 text-white'
                            : 'bg-gray-900/50 border-gray-700 text-gray-500 cursor-not-allowed'
                        }`}
                        onClick={() => canSelect && handleResponse(option)}
                        disabled={!canSelect}
                        variant="outline"
                      >
                        <div className="w-full">
                          <div className="flex items-start justify-between">
                            <div className="text-white flex-1">
                              "{option.text}"
                            </div>
                            <div className="ml-4 flex flex-col items-end space-y-1">
                              <Badge 
                                className={`text-xs ${
                                  option.mood === 'professional' ? 'bg-blue-600/20 text-blue-300' :
                                  option.mood === 'eager' ? 'bg-green-600/20 text-green-300' :
                                  option.mood === 'confident' ? 'bg-purple-600/20 text-purple-300' :
                                  option.mood === 'humble' ? 'bg-gray-600/20 text-gray-300' :
                                  'bg-red-600/20 text-red-300'
                                }`}
                              >
                                {option.mood}
                              </Badge>
                              {option.effects.managerInterest > 0 ? (
                                <div className="flex items-center text-green-400 text-xs">
                                  <TrendingUp className="w-3 h-3 mr-1" />
                                  +{option.effects.managerInterest}
                                </div>
                              ) : option.effects.managerInterest < 0 ? (
                                <div className="flex items-center text-red-400 text-xs">
                                  <TrendingDown className="w-3 h-3 mr-1" />
                                  {option.effects.managerInterest}
                                </div>
                              ) : null}
                            </div>
                          </div>
                          {!canSelect && option.requiresSkill && (
                            <div className="text-red-400 text-xs mt-2">
                              Requires {option.requiresSkill.skill} level {option.requiresSkill.level}+
                            </div>
                          )}
                        </div>
                      </Button>
                    );
                  })}
                </div>
              ) : (
                <div className="p-5 bg-blue-600/10 border border-blue-500/50 rounded-lg">
                  <h4 className="text-white mb-2">Your Response:</h4>
                  <p className="text-gray-300 mb-4">"{selectedResponse}"</p>
                  <div className="flex items-center justify-center">
                    <div className="animate-pulse text-blue-400">
                      Processing response...
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}