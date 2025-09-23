import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';
import { 
  Clock, Star, Zap, Target, Award, Timer, 
  Phone, Mail, Users, Wrench, Coffee, Key,
  MousePointer, Keyboard, Eye, Brain, Heart,
  TrendingUp, CheckCircle, X, ArrowLeft, Play,
  Pause, RotateCcw, Trophy, Sparkles
} from 'lucide-react';

// ============================================================================
// 🎮 COMPREHENSIVE MINI-GAMES COLLECTION v3.0 🎮
// ============================================================================

export interface MiniGameConfig {
  id: string;
  name: string;
  description: string;
  category: 'customer-service' | 'technical' | 'administrative' | 'crisis-management' | 'social';
  difficulty: 'easy' | 'medium' | 'hard' | 'expert';
  duration: number; // seconds
  skillsImproved: string[];
  icon: React.ComponentType<any>;
  color: string;
  unlockLevel: number;
}

export interface MiniGameResult {
  score: number;
  maxScore: number;
  accuracy: number;
  timeBonus: number;
  skillGains: Record<string, number>;
  achievements: string[];
  grade: 'F' | 'D' | 'C' | 'B' | 'A' | 'S';
}

interface MiniGameProps {
  config: MiniGameConfig;
  onComplete: (result: MiniGameResult) => void;
  onExit: () => void;
}

// =============================================================================
// 1. CUSTOMER SERVICE GAMES
// =============================================================================

// Phone Call Handling Game
function PhoneCallGame({ config, onComplete, onExit }: MiniGameProps) {
  const [currentCall, setCurrentCall] = useState(0);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(config.duration);
  const [isActive, setIsActive] = useState(false);
  const [callType, setCallType] = useState<'complaint' | 'inquiry' | 'booking' | 'emergency'>('inquiry');
  const [customerMood, setCustomerMood] = useState(50); // 0-100
  const [responses, setResponses] = useState<string[]>([]);
  
  const calls = [
    {
      type: 'complaint' as const,
      customerName: 'Mrs. Johnson',
      issue: 'Room is dirty and smells bad',
      mood: 20,
      correctResponse: 'apologize-investigate',
      responses: [
        { text: 'I apologize profusely. Let me investigate immediately and get this resolved.', type: 'apologize-investigate', moodChange: +15, points: 10 },
        { text: 'That\'s not possible, our housekeeping is excellent.', type: 'defensive', moodChange: -20, points: 0 },
        { text: 'Let me transfer you to housekeeping.', type: 'transfer', moodChange: -5, points: 3 },
        { text: 'I\'ll upgrade you to a suite at no extra charge right now.', type: 'upgrade', moodChange: +25, points: 8 }
      ]
    },
    {
      type: 'booking' as const,
      customerName: 'Mr. Chen',
      issue: 'Need to book wedding reception for 150 people',
      mood: 70,
      correctResponse: 'detailed-inquiry',
      responses: [
        { text: 'Congratulations! Let me get all the details and find the perfect package for you.', type: 'detailed-inquiry', moodChange: +10, points: 10 },
        { text: 'We don\'t do weddings.', type: 'dismissive', moodChange: -30, points: 0 },
        { text: 'That\'s a lot of people. Are you sure?', type: 'questioning', moodChange: -10, points: 2 },
        { text: 'Let me check availability and call you back.', type: 'callback', moodChange: +5, points: 6 }
      ]
    },
    {
      type: 'emergency' as const,
      customerName: 'Sarah Miller',
      issue: 'Guest locked out at 2 AM with sick child',
      mood: 10,
      correctResponse: 'immediate-action',
      responses: [
        { text: 'I\'m coming to help you right now. Stay on the line.', type: 'immediate-action', moodChange: +30, points: 15 },
        { text: 'You\'ll need to wait until morning for a locksmith.', type: 'delay', moodChange: -40, points: 0 },
        { text: 'Do you have ID to verify you\'re the guest?', type: 'verification', moodChange: +5, points: 5 },
        { text: 'Let me see what I can do.', type: 'vague', moodChange: -5, points: 2 }
      ]
    }
  ];
  
  const currentCallData = calls[currentCall % calls.length];
  
  useEffect(() => {
    if (isActive && timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0) {
      endGame();
    }
  }, [timeLeft, isActive]);
  
  const handleResponse = (response: any) => {
    const newMood = Math.max(0, Math.min(100, customerMood + response.moodChange));
    setCustomerMood(newMood);
    setScore(score + response.points);
    setResponses([...responses, response.type]);
    
    if (currentCall < 4) {
      setTimeout(() => {
        setCurrentCall(currentCall + 1);
        setCustomerMood(calls[(currentCall + 1) % calls.length].mood);
      }, 1500);
    } else {
      endGame();
    }
  };
  
  const endGame = () => {
    setIsActive(false);
    const maxScore = 50; // 5 calls × 10 points each
    const accuracy = (score / maxScore) * 100;
    const timeBonus = Math.max(0, timeLeft * 2);
    const finalScore = score + timeBonus;
    
    const result: MiniGameResult = {
      score: finalScore,
      maxScore: maxScore + (config.duration * 2),
      accuracy,
      timeBonus,
      skillGains: {
        communication: Math.floor(accuracy / 10),
        composure: Math.floor(customerMood / 20),
        hospitality: Math.floor(finalScore / 10)
      },
      achievements: finalScore > maxScore * 0.8 ? ['Phone Master'] : [],
      grade: finalScore >= maxScore * 0.9 ? 'S' : 
             finalScore >= maxScore * 0.8 ? 'A' :
             finalScore >= maxScore * 0.7 ? 'B' :
             finalScore >= maxScore * 0.6 ? 'C' :
             finalScore >= maxScore * 0.5 ? 'D' : 'F'
    };
    
    onComplete(result);
  };
  
  if (!isActive && currentCall === 0) {
    return (
      <div className="text-center space-y-6">
        <div className="text-6xl mb-4">📞</div>
        <h3 className="text-2xl font-bold text-white">Phone Call Handling</h3>
        <p className="text-gray-300">Handle customer calls professionally and efficiently</p>
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="bg-blue-600/20 p-3 rounded">
            <strong className="text-blue-400">Objective:</strong> Resolve customer issues
          </div>
          <div className="bg-green-600/20 p-3 rounded">
            <strong className="text-green-400">Skills:</strong> Communication, Composure
          </div>
        </div>
        <Button onClick={() => setIsActive(true)} className="bg-blue-600 hover:bg-blue-700">
          <Play className="w-4 h-4 mr-2" />
          Start Game
        </Button>
      </div>
    );
  }
  
  return (
    <div className="space-y-6">
      {/* Game Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Phone className="w-6 h-6 text-blue-400" />
          <div>
            <h3 className="text-xl font-bold text-white">Call #{currentCall + 1}</h3>
            <p className="text-gray-400">{currentCallData.customerName}</p>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="text-center">
            <div className="text-lg font-bold text-white">{score}</div>
            <div className="text-xs text-gray-400">Score</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-bold text-white">{timeLeft}s</div>
            <div className="text-xs text-gray-400">Time</div>
          </div>
        </div>
      </div>
      
      {/* Customer Mood */}
      <div>
        <div className="flex justify-between mb-2">
          <span className="text-gray-300">Customer Mood</span>
          <span className={`font-bold ${
            customerMood > 70 ? 'text-green-400' :
            customerMood > 40 ? 'text-yellow-400' : 'text-red-400'
          }`}>
            {customerMood}%
          </span>
        </div>
        <Progress value={customerMood} className="h-3" />
      </div>
      
      {/* Call Content */}
      <Card className="bg-gray-800/50 border-gray-600">
        <CardContent className="p-4">
          <div className="mb-4">
            <Badge className={`mb-2 ${
              currentCallData.type === 'emergency' ? 'bg-red-600' :
              currentCallData.type === 'complaint' ? 'bg-orange-600' :
              currentCallData.type === 'booking' ? 'bg-green-600' : 'bg-blue-600'
            }`}>
              {currentCallData.type.toUpperCase()}
            </Badge>
            <p className="text-white font-semibold">"{currentCallData.issue}"</p>
          </div>
          
          <div className="space-y-2">
            {currentCallData.responses.map((response, index) => (
              <Button
                key={index}
                onClick={() => handleResponse(response)}
                variant="outline"
                className="w-full text-left justify-start bg-gray-700 border-gray-600 text-white hover:bg-gray-600"
              >
                {response.text}
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// Email Management Game
function EmailGame({ config, onComplete, onExit }: MiniGameProps) {
  const [emails, setEmails] = useState<any[]>([]);
  const [currentEmail, setCurrentEmail] = useState(0);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(config.duration);
  const [isActive, setIsActive] = useState(false);
  const [processed, setProcessed] = useState(0);
  
  const emailTypes = [
    {
      from: 'john.smith@email.com',
      subject: 'Complaint about noisy neighbors',
      priority: 'medium',
      category: 'complaint',
      correctAction: 'respond-investigate',
      content: 'The guests in the room next to mine were extremely loud until 3 AM...',
      actions: [
        { text: 'Send apology and offer room change', type: 'respond-investigate', points: 10 },
        { text: 'Forward to security', type: 'forward', points: 6 },
        { text: 'Mark as spam', type: 'spam', points: 0 },
        { text: 'Archive without response', type: 'ignore', points: 2 }
      ]
    },
    {
      from: 'events@corporategroup.com',
      subject: 'URGENT: Conference booking for 200 people',
      priority: 'high',
      category: 'booking',
      correctAction: 'priority-response',
      content: 'We need to book a conference room for next week. This is time-sensitive...',
      actions: [
        { text: 'Immediate response with availability', type: 'priority-response', points: 15 },
        { text: 'Add to follow-up list', type: 'followup', points: 5 },
        { text: 'Forward to events team', type: 'forward', points: 8 },
        { text: 'Auto-reply with general info', type: 'auto', points: 3 }
      ]
    }
  ];
  
  useEffect(() => {
    if (isActive && timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0) {
      endGame();
    }
  }, [timeLeft, isActive]);
  
  const handleEmailAction = (action: any) => {
    setScore(score + action.points);
    setProcessed(processed + 1);
    
    if (processed < 9) {
      setCurrentEmail((currentEmail + 1) % emailTypes.length);
    } else {
      endGame();
    }
  };
  
  const endGame = () => {
    setIsActive(false);
    const maxScore = 150; // 10 emails × 15 points max
    const accuracy = (score / maxScore) * 100;
    const timeBonus = Math.max(0, timeLeft * 1);
    
    const result: MiniGameResult = {
      score: score + timeBonus,
      maxScore: maxScore + config.duration,
      accuracy,
      timeBonus,
      skillGains: {
        efficiency: Math.floor(processed * 2),
        communication: Math.floor(accuracy / 10),
        networking: Math.floor(score / 15)
      },
      achievements: processed >= 8 ? ['Email Expert'] : [],
      grade: score >= maxScore * 0.9 ? 'S' : 
             score >= maxScore * 0.8 ? 'A' :
             score >= maxScore * 0.7 ? 'B' :
             score >= maxScore * 0.6 ? 'C' :
             score >= maxScore * 0.5 ? 'D' : 'F'
    };
    
    onComplete(result);
  };
  
  if (!isActive) {
    return (
      <div className="text-center space-y-6">
        <div className="text-6xl mb-4">📧</div>
        <h3 className="text-2xl font-bold text-white">Email Management</h3>
        <p className="text-gray-300">Process customer emails efficiently and professionally</p>
        <Button onClick={() => setIsActive(true)} className="bg-blue-600 hover:bg-blue-700">
          <Play className="w-4 h-4 mr-2" />
          Start Game
        </Button>
      </div>
    );
  }
  
  const currentEmailData = emailTypes[currentEmail % emailTypes.length];
  
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Mail className="w-6 h-6 text-blue-400" />
          <div>
            <h3 className="text-xl font-bold text-white">Email {processed + 1}/10</h3>
            <p className="text-gray-400">Inbox Management</p>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="text-center">
            <div className="text-lg font-bold text-white">{score}</div>
            <div className="text-xs text-gray-400">Score</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-bold text-white">{timeLeft}s</div>
            <div className="text-xs text-gray-400">Time</div>
          </div>
        </div>
      </div>
      
      <Card className="bg-gray-800/50 border-gray-600">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div>
              <Badge className={currentEmailData.priority === 'high' ? 'bg-red-600' : 'bg-yellow-600'}>
                {currentEmailData.priority.toUpperCase()} PRIORITY
              </Badge>
            </div>
          </div>
          <CardTitle className="text-white text-lg">{currentEmailData.subject}</CardTitle>
          <p className="text-gray-400 text-sm">From: {currentEmailData.from}</p>
        </CardHeader>
        
        <CardContent>
          <p className="text-gray-300 mb-4">{currentEmailData.content}</p>
          
          <div className="space-y-2">
            {currentEmailData.actions.map((action, index) => (
              <Button
                key={index}
                onClick={() => handleEmailAction(action)}
                variant="outline"
                className="w-full text-left justify-start bg-gray-700 border-gray-600 text-white hover:bg-gray-600"
              >
                {action.text}
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// =============================================================================
// 2. TECHNICAL GAMES
// =============================================================================

// Key Card Programming Game
function KeyCardGame({ config, onComplete, onExit }: MiniGameProps) {
  const [sequence, setSequence] = useState<number[]>([]);
  const [userSequence, setUserSequence] = useState<number[]>([]);
  const [isDisplaying, setIsDisplaying] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(config.duration);
  const [isActive, setIsActive] = useState(false);
  const [level, setLevel] = useState(1);
  
  const generateSequence = () => {
    const newSequence = Array.from({ length: level + 2 }, () => Math.floor(Math.random() * 4));
    setSequence(newSequence);
    setUserSequence([]);
    setCurrentStep(0);
  };
  
  useEffect(() => {
    if (isActive) {
      generateSequence();
    }
  }, [level, isActive]);
  
  useEffect(() => {
    if (isActive && timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0) {
      endGame();
    }
  }, [timeLeft, isActive]);
  
  const displaySequence = () => {
    setIsDisplaying(true);
    sequence.forEach((num, index) => {
      setTimeout(() => {
        setCurrentStep(index);
        if (index === sequence.length - 1) {
          setTimeout(() => {
            setIsDisplaying(false);
            setCurrentStep(-1);
          }, 600);
        }
      }, index * 800);
    });
  };
  
  const handleKeyPress = (key: number) => {
    if (isDisplaying) return;
    
    const newUserSequence = [...userSequence, key];
    setUserSequence(newUserSequence);
    
    if (newUserSequence[newUserSequence.length - 1] !== sequence[newUserSequence.length - 1]) {
      // Wrong key
      setScore(Math.max(0, score - 5));
      generateSequence();
      return;
    }
    
    if (newUserSequence.length === sequence.length) {
      // Correct sequence
      setScore(score + (level * 10));
      setLevel(level + 1);
      setTimeout(generateSequence, 1000);
    }
  };
  
  const endGame = () => {
    setIsActive(false);
    const maxScore = 200;
    const accuracy = Math.min(100, (score / maxScore) * 100);
    
    const result: MiniGameResult = {
      score,
      maxScore,
      accuracy,
      timeBonus: Math.max(0, timeLeft * 2),
      skillGains: {
        techSkills: Math.floor(level * 3),
        efficiency: Math.floor(score / 20),
        composure: Math.floor(level * 2)
      },
      achievements: level >= 8 ? ['Key Master'] : [],
      grade: score >= maxScore * 0.9 ? 'S' : 
             score >= maxScore * 0.8 ? 'A' :
             score >= maxScore * 0.7 ? 'B' :
             score >= maxScore * 0.6 ? 'C' :
             score >= maxScore * 0.5 ? 'D' : 'F'
    };
    
    onComplete(result);
  };
  
  if (!isActive) {
    return (
      <div className="text-center space-y-6">
        <div className="text-6xl mb-4">🔑</div>
        <h3 className="text-2xl font-bold text-white">Key Card Programming</h3>
        <p className="text-gray-300">Memorize and input key card programming sequences</p>
        <Button onClick={() => setIsActive(true)} className="bg-green-600 hover:bg-green-700">
          <Play className="w-4 h-4 mr-2" />
          Start Game
        </Button>
      </div>
    );
  }
  
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Key className="w-6 h-6 text-green-400" />
          <div>
            <h3 className="text-xl font-bold text-white">Level {level}</h3>
            <p className="text-gray-400">Key Programming</p>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="text-center">
            <div className="text-lg font-bold text-white">{score}</div>
            <div className="text-xs text-gray-400">Score</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-bold text-white">{timeLeft}s</div>
            <div className="text-xs text-gray-400">Time</div>
          </div>
        </div>
      </div>
      
      <div className="text-center">
        <Button 
          onClick={displaySequence} 
          disabled={isDisplaying}
          className="bg-blue-600 hover:bg-blue-700 mb-4"
        >
          {isDisplaying ? 'Watch Sequence...' : 'Show Sequence'}
        </Button>
      </div>
      
      <div className="grid grid-cols-2 gap-4 max-w-md mx-auto">
        {[0, 1, 2, 3].map((key) => (
          <Button
            key={key}
            onClick={() => handleKeyPress(key)}
            disabled={isDisplaying}
            className={`h-20 text-xl font-bold transition-all duration-200 ${
              currentStep === key && isDisplaying
                ? 'bg-yellow-500 scale-110'
                : 'bg-gray-700 hover:bg-gray-600'
            }`}
          >
            {key + 1}
          </Button>
        ))}
      </div>
      
      <div className="text-center">
        <p className="text-gray-400">
          Sequence Progress: {userSequence.length}/{sequence.length}
        </p>
        <div className="flex justify-center gap-1 mt-2">
          {sequence.map((_, index) => (
            <div
              key={index}
              className={`w-3 h-3 rounded-full ${
                index < userSequence.length ? 'bg-green-500' : 'bg-gray-600'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

// =============================================================================
// 3. CRISIS MANAGEMENT GAMES
// =============================================================================

// Emergency Response Game
function EmergencyGame({ config, onComplete, onExit }: MiniGameProps) {
  const [emergencies, setEmergencies] = useState<any[]>([]);
  const [currentEmergency, setCurrentEmergency] = useState(0);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(config.duration);
  const [isActive, setIsActive] = useState(false);
  const [responses, setResponses] = useState<string[]>([]);
  
  const emergencyScenarios = [
    {
      type: 'fire',
      title: 'Fire Alarm Activation',
      description: 'Fire alarm is sounding on the 3rd floor. Guests are panicking in the lobby.',
      severity: 'critical',
      timeLimit: 30,
      correctActions: ['call-911', 'evacuate', 'account-guests'],
      options: [
        { text: 'Call 911 immediately', action: 'call-911', points: 15, essential: true },
        { text: 'Begin guest evacuation', action: 'evacuate', points: 15, essential: true },
        { text: 'Account for all guests', action: 'account-guests', points: 10, essential: true },
        { text: 'Check if it\'s a false alarm first', action: 'check-first', points: -10, essential: false },
        { text: 'Call the manager', action: 'call-manager', points: 5, essential: false },
        { text: 'Turn off the alarm', action: 'silence-alarm', points: -15, essential: false }
      ]
    },
    {
      type: 'medical',
      title: 'Guest Medical Emergency',
      description: 'A guest has collapsed in the restaurant and is unconscious.',
      severity: 'critical',
      timeLimit: 25,
      correctActions: ['call-911', 'clear-area', 'first-aid'],
      options: [
        { text: 'Call 911 immediately', action: 'call-911', points: 15, essential: true },
        { text: 'Clear the area of onlookers', action: 'clear-area', points: 10, essential: true },
        { text: 'Check for pulse and breathing', action: 'first-aid', points: 12, essential: true },
        { text: 'Move the guest to a room', action: 'move-guest', points: -20, essential: false },
        { text: 'Give them water', action: 'give-water', points: -15, essential: false },
        { text: 'Wait for family to arrive', action: 'wait-family', points: -10, essential: false }
      ]
    }
  ];
  
  useEffect(() => {
    if (isActive && timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0) {
      endGame();
    }
  }, [timeLeft, isActive]);
  
  const handleAction = (option: any) => {
    setScore(score + option.points);
    setResponses([...responses, option.action]);
    
    const currentScenario = emergencyScenarios[currentEmergency];
    const essentialActionsCompleted = responses.filter(r => 
      currentScenario.correctActions.includes(r)
    ).length;
    
    if (essentialActionsCompleted >= currentScenario.correctActions.length - 1) {
      // Move to next emergency
      if (currentEmergency < emergencyScenarios.length - 1) {
        setCurrentEmergency(currentEmergency + 1);
        setResponses([]);
      } else {
        endGame();
      }
    }
  };
  
  const endGame = () => {
    setIsActive(false);
    const maxScore = 100;
    const accuracy = Math.min(100, (score / maxScore) * 100);
    
    const result: MiniGameResult = {
      score: Math.max(0, score),
      maxScore,
      accuracy: Math.max(0, accuracy),
      timeBonus: Math.max(0, timeLeft * 3),
      skillGains: {
        crisisManagement: Math.floor(Math.max(0, score) / 10),
        leadership: Math.floor(currentEmergency * 3),
        composure: Math.floor(Math.max(0, accuracy) / 15)
      },
      achievements: score >= 80 ? ['Crisis Hero'] : [],
      grade: score >= maxScore * 0.9 ? 'S' : 
             score >= maxScore * 0.8 ? 'A' :
             score >= maxScore * 0.7 ? 'B' :
             score >= maxScore * 0.6 ? 'C' :
             score >= maxScore * 0.5 ? 'D' : 'F'
    };
    
    onComplete(result);
  };
  
  if (!isActive) {
    return (
      <div className="text-center space-y-6">
        <div className="text-6xl mb-4">🚨</div>
        <h3 className="text-2xl font-bold text-white">Emergency Response</h3>
        <p className="text-gray-300">Handle critical situations with quick thinking and proper procedures</p>
        <div className="bg-red-600/20 p-4 rounded-lg border border-red-600/50">
          <p className="text-red-300 font-semibold">⚠️ High-pressure scenarios - think fast!</p>
        </div>
        <Button onClick={() => setIsActive(true)} className="bg-red-600 hover:bg-red-700">
          <Play className="w-4 h-4 mr-2" />
          Start Emergency Training
        </Button>
      </div>
    );
  }
  
  const currentScenario = emergencyScenarios[currentEmergency];
  
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="text-red-500 animate-pulse">🚨</div>
          <div>
            <h3 className="text-xl font-bold text-white">{currentScenario.title}</h3>
            <Badge className="bg-red-600 mt-1">{currentScenario.severity.toUpperCase()}</Badge>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="text-center">
            <div className="text-lg font-bold text-white">{score}</div>
            <div className="text-xs text-gray-400">Score</div>
          </div>
          <div className="text-center">
            <div className={`text-lg font-bold ${timeLeft <= 10 ? 'text-red-400' : 'text-white'}`}>
              {timeLeft}s
            </div>
            <div className="text-xs text-gray-400">Time</div>
          </div>
        </div>
      </div>
      
      <Card className="bg-red-900/20 border-red-600/50">
        <CardContent className="p-4">
          <p className="text-white font-semibold mb-4">{currentScenario.description}</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {currentScenario.options.map((option, index) => (
              <Button
                key={index}
                onClick={() => handleAction(option)}
                variant="outline"
                className={`text-left justify-start p-4 h-auto ${
                  option.essential 
                    ? 'border-green-600 bg-green-900/20 hover:bg-green-800/30' 
                    : 'border-gray-600 bg-gray-800/50 hover:bg-gray-700/50'
                } text-white`}
              >
                <div>
                  <div className="font-semibold">{option.text}</div>
                  {option.essential && (
                    <div className="text-xs text-green-400 mt-1">Essential Action</div>
                  )}
                </div>
              </Button>
            ))}
          </div>
          
          <div className="mt-4">
            <p className="text-sm text-gray-400">
              Essential actions completed: {responses.filter(r => currentScenario.correctActions.includes(r)).length}/{currentScenario.correctActions.length}
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// =============================================================================
// MAIN MINI-GAMES COLLECTION COMPONENT
// =============================================================================

const MINI_GAMES: MiniGameConfig[] = [
  {
    id: 'phone-calls',
    name: 'Phone Call Handling',
    description: 'Handle customer calls with professionalism and efficiency',
    category: 'customer-service',
    difficulty: 'medium',
    duration: 120,
    skillsImproved: ['communication', 'composure', 'hospitality'],
    icon: Phone,
    color: 'bg-blue-600',
    unlockLevel: 1
  },
  {
    id: 'email-management',
    name: 'Email Management',
    description: 'Process customer emails quickly and appropriately',
    category: 'administrative',
    difficulty: 'easy',
    duration: 90,
    skillsImproved: ['efficiency', 'communication', 'networking'],
    icon: Mail,
    color: 'bg-purple-600',
    unlockLevel: 1
  },
  {
    id: 'key-card-programming',
    name: 'Key Card Programming',
    description: 'Memorize and input key card sequences accurately',
    category: 'technical',
    difficulty: 'hard',
    duration: 180,
    skillsImproved: ['techSkills', 'efficiency', 'composure'],
    icon: Key,
    color: 'bg-green-600',
    unlockLevel: 3
  },
  {
    id: 'emergency-response',
    name: 'Emergency Response',
    description: 'Handle critical situations with proper procedures',
    category: 'crisis-management',
    difficulty: 'expert',
    duration: 150,
    skillsImproved: ['crisisManagement', 'leadership', 'composure'],
    icon: Target,
    color: 'bg-red-600',
    unlockLevel: 5
  }
];

interface MiniGamesCollectionProps {
  playerLevel: number;
  onGameComplete: (gameId: string, result: MiniGameResult) => void;
  onClose: () => void;
}

export function MiniGamesCollection({ playerLevel, onGameComplete, onClose }: MiniGamesCollectionProps) {
  const [selectedGame, setSelectedGame] = useState<MiniGameConfig | null>(null);
  const [showResult, setShowResult] = useState<MiniGameResult | null>(null);
  
  const availableGames = MINI_GAMES.filter(game => game.unlockLevel <= playerLevel);
  
  const handleGameComplete = (result: MiniGameResult) => {
    setShowResult(result);
    if (selectedGame) {
      onGameComplete(selectedGame.id, result);
    }
  };
  
  const renderGame = () => {
    if (!selectedGame) return null;
    
    const gameProps = {
      config: selectedGame,
      onComplete: handleGameComplete,
      onExit: () => setSelectedGame(null)
    };
    
    switch (selectedGame.id) {
      case 'phone-calls':
        return <PhoneCallGame {...gameProps} />;
      case 'email-management':
        return <EmailGame {...gameProps} />;
      case 'key-card-programming':
        return <KeyCardGame {...gameProps} />;
      case 'emergency-response':
        return <EmergencyGame {...gameProps} />;
      default:
        return null;
    }
  };
  
  if (showResult) {
    return (
      <Card className="max-w-2xl mx-auto bg-gradient-to-br from-gray-800/90 to-gray-900/90 border border-gray-600/50">
        <CardHeader className="text-center">
          <div className="text-6xl mb-4">
            {showResult.grade === 'S' ? '🏆' : 
             showResult.grade === 'A' ? '🥇' :
             showResult.grade === 'B' ? '🥈' :
             showResult.grade === 'C' ? '🥉' : '📊'}
          </div>
          <CardTitle className="text-3xl font-bold text-white">
            Grade: {showResult.grade}
          </CardTitle>
          <p className="text-gray-300">Game Complete!</p>
        </CardHeader>
        
        <CardContent className="space-y-6">
          <div className="grid grid-cols-2 gap-4 text-center">
            <div className="bg-blue-600/20 p-4 rounded-lg">
              <div className="text-2xl font-bold text-blue-400">{showResult.score}</div>
              <div className="text-sm text-gray-400">Final Score</div>
            </div>
            <div className="bg-green-600/20 p-4 rounded-lg">
              <div className="text-2xl font-bold text-green-400">{Math.round(showResult.accuracy)}%</div>
              <div className="text-sm text-gray-400">Accuracy</div>
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-3">Skill Improvements</h4>
            <div className="space-y-2">
              {Object.entries(showResult.skillGains).map(([skill, gain]) => (
                <div key={skill} className="flex justify-between items-center">
                  <span className="text-gray-300 capitalize">{skill.replace(/([A-Z])/g, ' $1').trim()}</span>
                  <Badge className="bg-yellow-600">+{gain}</Badge>
                </div>
              ))}
            </div>
          </div>
          
          {showResult.achievements.length > 0 && (
            <div>
              <h4 className="text-white font-semibold mb-3">Achievements Unlocked</h4>
              <div className="flex flex-wrap gap-2">
                {showResult.achievements.map((achievement, index) => (
                  <Badge key={index} className="bg-purple-600">
                    <Trophy className="w-3 h-3 mr-1" />
                    {achievement}
                  </Badge>
                ))}
              </div>
            </div>
          )}
          
          <div className="flex gap-3">
            <Button 
              onClick={() => {
                setShowResult(null);
                setSelectedGame(null);
              }}
              className="flex-1 bg-blue-600 hover:bg-blue-700"
            >
              Play Another Game
            </Button>
            <Button 
              onClick={onClose}
              variant="outline"
              className="flex-1 border-gray-600 text-gray-300 hover:bg-gray-700"
            >
              Return to Game
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }
  
  if (selectedGame) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <Button 
            onClick={() => setSelectedGame(null)}
            variant="outline"
            className="border-gray-600 text-gray-300 hover:bg-gray-700"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Games
          </Button>
          
          <div className="text-center">
            <h2 className="text-2xl font-bold text-white">{selectedGame.name}</h2>
            <p className="text-gray-400">{selectedGame.description}</p>
          </div>
          
          <Button 
            onClick={onClose}
            variant="outline"
            className="border-gray-600 text-gray-300 hover:bg-gray-700"
          >
            <X className="w-4 h-4" />
          </Button>
        </div>
        
        <Card className="bg-gradient-to-br from-gray-800/90 to-gray-900/90 border border-gray-600/50">
          <CardContent className="p-6">
            {renderGame()}
          </CardContent>
        </Card>
      </div>
    );
  }
  
  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl font-bold text-white mb-2">Training Mini-Games</h2>
          <p className="text-gray-400">Improve your skills through interactive challenges</p>
        </div>
        <Button 
          onClick={onClose}
          variant="outline"
          className="border-gray-600 text-gray-300 hover:bg-gray-700"
        >
          <X className="w-4 h-4 mr-2" />
          Close
        </Button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {availableGames.map((game) => (
          <Card key={game.id} className="bg-gradient-to-br from-gray-800/90 to-gray-900/90 border border-gray-600/50 hover:border-gray-500/50 transition-all duration-200 cursor-pointer group">
            <CardHeader>
              <div className="flex items-center justify-between mb-3">
                <div className={`w-12 h-12 rounded-lg ${game.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-200`}>
                  <game.icon className="w-6 h-6 text-white" />
                </div>
                <Badge className={`${
                  game.difficulty === 'easy' ? 'bg-green-600' :
                  game.difficulty === 'medium' ? 'bg-yellow-600' :
                  game.difficulty === 'hard' ? 'bg-orange-600' : 'bg-red-600'
                }`}>
                  {game.difficulty.toUpperCase()}
                </Badge>
              </div>
              <CardTitle className="text-white text-xl">{game.name}</CardTitle>
              <p className="text-gray-400 text-sm">{game.description}</p>
            </CardHeader>
            
            <CardContent>
              <div className="space-y-3">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Clock className="w-4 h-4 text-gray-400" />
                    <span className="text-gray-300 text-sm">{game.duration} seconds</span>
                  </div>
                  
                  <div className="flex items-center gap-2 mb-3">
                    <TrendingUp className="w-4 h-4 text-gray-400" />
                    <span className="text-gray-300 text-sm">
                      Improves: {game.skillsImproved.map(skill => 
                        skill.replace(/([A-Z])/g, ' $1').trim()
                      ).join(', ')}
                    </span>
                  </div>
                </div>
                
                <Button 
                  onClick={() => setSelectedGame(game)}
                  className={`w-full ${game.color} hover:opacity-90 text-white font-semibold`}
                >
                  <Play className="w-4 h-4 mr-2" />
                  Start Training
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
        
        {/* Locked Games */}
        {MINI_GAMES.filter(game => game.unlockLevel > playerLevel).map((game) => (
          <Card key={game.id} className="bg-gray-800/30 border border-gray-700/30 opacity-60">
            <CardHeader>
              <div className="flex items-center justify-between mb-3">
                <div className="w-12 h-12 rounded-lg bg-gray-700 flex items-center justify-center">
                  <game.icon className="w-6 h-6 text-gray-500" />
                </div>
                <Badge className="bg-gray-600">
                  LOCKED
                </Badge>
              </div>
              <CardTitle className="text-gray-500 text-xl">{game.name}</CardTitle>
              <p className="text-gray-600 text-sm">{game.description}</p>
            </CardHeader>
            
            <CardContent>
              <div className="text-center py-4">
                <p className="text-gray-500 text-sm">
                  Unlock at Level {game.unlockLevel}
                </p>
                <p className="text-gray-600 text-xs mt-1">
                  Current Level: {playerLevel}
                </p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

export type { MiniGameConfig, MiniGameResult };