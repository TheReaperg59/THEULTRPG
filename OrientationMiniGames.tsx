import React, { useState, useEffect, useCallback } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';
import { Zap, Clock, Target, Star, AlertTriangle, CheckCircle, X } from 'lucide-react';

interface MiniGameProps {
  onComplete: (score: number) => void;
  onSkip: () => void;
}

// PMS System Speed Test Mini-Game
export function PMSSpeedTest({ onComplete, onSkip }: MiniGameProps) {
  const [currentTask, setCurrentTask] = useState(0);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [isActive, setIsActive] = useState(false);
  const [selectedRoom, setSelectedRoom] = useState('');
  
  const tasks = [
    { type: 'checkin', guest: 'John Smith', room: '205', action: 'Check In Guest' },
    { type: 'checkout', guest: 'Mary Johnson', room: '112', action: 'Process Checkout' },
    { type: 'maintenance', room: '308', issue: 'AC Repair', action: 'Log Maintenance Request' },
    { type: 'checkin', guest: 'Bob Wilson', room: '150', action: 'Check In Guest' },
    { type: 'keycard', guest: 'Alice Brown', room: '207', action: 'Program Key Card' },
  ];

  const availableRooms = [
    '101', '102', '105', '112', '150', '205', '207', '223', '308', '315'
  ];

  useEffect(() => {
    if (isActive && timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0) {
      handleComplete();
    }
  }, [timeLeft, isActive]);

  const startGame = () => {
    setIsActive(true);
    setCurrentTask(0);
    setScore(0);
    setTimeLeft(30);
  };

  const handleRoomSelect = (room: string) => {
    const task = tasks[currentTask];
    if (room === task.room) {
      setScore(score + 10);
      // Success animation or sound could go here
      if (currentTask < tasks.length - 1) {
        setCurrentTask(currentTask + 1);
      } else {
        handleComplete();
      }
    } else {
      setScore(Math.max(0, score - 5));
    }
    setSelectedRoom('');
  };

  const handleComplete = () => {
    setIsActive(false);
    const finalScore = Math.round((score / (tasks.length * 10)) * 100);
    onComplete(finalScore);
  };

  if (!isActive && currentTask === 0) {
    return (
      <Card className="bg-gray-800 border-gray-700">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Zap className="w-5 h-5 text-blue-400" />
            PMS System Speed Test
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-gray-300">
            Test your speed with the Property Management System. Complete guest check-ins, checkouts, 
            and maintenance requests as quickly and accurately as possible!
          </p>
          <div className="flex gap-3">
            <Button onClick={startGame} className="bg-blue-600 hover:bg-blue-700">
              Start Speed Test
            </Button>
            <Button onClick={onSkip} variant="outline" className="bg-gray-700 border-gray-600 text-gray-300">
              Skip Mini-Game
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  const task = tasks[currentTask];

  return (
    <Card className="bg-gray-800 border-gray-700">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-white">PMS Speed Test</CardTitle>
          <div className="flex items-center gap-4">
            <Badge className="bg-blue-600/20 text-blue-300">
              <Target className="w-4 h-4 mr-1" />
              Score: {score}
            </Badge>
            <Badge className="bg-red-600/20 text-red-300">
              <Clock className="w-4 h-4 mr-1" />
              {timeLeft}s
            </Badge>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="text-center">
          <div className="text-4xl mb-2">⚡</div>
          <h3 className="text-white text-xl mb-2">{task.action}</h3>
          <p className="text-gray-300">
            {task.type === 'maintenance' 
              ? `Log ${task.issue} for Room ${task.room}`
              : `${task.guest} - Room ${task.room}`
            }
          </p>
        </div>

        <div>
          <p className="text-white mb-3">Select the correct room:</p>
          <div className="grid grid-cols-5 gap-2">
            {availableRooms.map(room => (
              <Button
                key={room}
                onClick={() => handleRoomSelect(room)}
                className={`h-12 text-lg font-semibold transition-all ${
                  room === task.room 
                    ? 'bg-green-600 hover:bg-green-700 animate-pulse' 
                    : 'bg-gray-700 hover:bg-gray-600 text-white'
                }`}
              >
                {room}
              </Button>
            ))}
          </div>
        </div>

        <Progress value={(currentTask / tasks.length) * 100} className="bg-gray-700" />
        <p className="text-center text-gray-400">
          Task {currentTask + 1} of {tasks.length}
        </p>
      </CardContent>
    </Card>
  );
}

// Guest Service Challenge Mini-Game
export function GuestServiceChallenge({ onComplete, onSkip }: MiniGameProps) {
  const [currentScenario, setCurrentScenario] = useState(0);
  const [score, setScore] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [showFeedback, setShowFeedback] = useState(false);

  const scenarios = [
    {
      situation: "A guest approaches the desk looking frustrated. They're holding a keycard.",
      options: [
        { text: "What seems to be the problem?", score: 8, feedback: "Good - direct and helpful approach" },
        { text: "Let me guess, keycard issues?", score: 4, feedback: "Okay - but sounds dismissive" },
        { text: "Good evening! How can I assist you?", score: 10, feedback: "Excellent - professional and welcoming" },
      ]
    },
    {
      situation: "A guest complains that their room is too noisy due to construction next door.",
      options: [
        { text: "I'm sorry, there's nothing we can do about that.", score: 2, feedback: "Poor - unhelpful response" },
        { text: "I understand your concern. Let me see what room changes we have available.", score: 10, feedback: "Perfect - shows empathy and offers solutions" },
        { text: "The construction should stop soon.", score: 5, feedback: "Average - doesn't address immediate concern" },
      ]
    },
    {
      situation: "A business traveler needs to print documents urgently for a morning meeting.",
      options: [
        { text: "Our business center closes at 10 PM.", score: 3, feedback: "Technically correct but not helpful" },
        { text: "I can help you print them right here at the front desk.", score: 10, feedback: "Excellent - goes above and beyond" },
        { text: "Try the business center down the hall.", score: 6, feedback: "Adequate but could be more proactive" },
      ]
    },
  ];

  const startGame = () => {
    setIsActive(true);
    setCurrentScenario(0);
    setScore(0);
    setFeedback('');
    setShowFeedback(false);
  };

  const handleResponse = (option: any) => {
    setScore(score + option.score);
    setFeedback(option.feedback);
    setShowFeedback(true);
    
    setTimeout(() => {
      if (currentScenario < scenarios.length - 1) {
        setCurrentScenario(currentScenario + 1);
        setShowFeedback(false);
      } else {
        const finalScore = Math.round((score + option.score) / (scenarios.length * 10) * 100);
        onComplete(finalScore);
      }
    }, 2000);
  };

  if (!isActive) {
    return (
      <Card className="bg-gray-800 border-gray-700">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Star className="w-5 h-5 text-yellow-400" />
            Guest Service Challenge
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-gray-300">
            Test your customer service skills! Respond to different guest scenarios and see how well 
            you handle challenging situations.
          </p>
          <div className="flex gap-3">
            <Button onClick={startGame} className="bg-yellow-600 hover:bg-yellow-700">
              Start Challenge
            </Button>
            <Button onClick={onSkip} variant="outline" className="bg-gray-700 border-gray-600 text-gray-300">
              Skip Mini-Game
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  const scenario = scenarios[currentScenario];

  return (
    <Card className="bg-gray-800 border-gray-700">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-white">Guest Service Challenge</CardTitle>
          <Badge className="bg-yellow-600/20 text-yellow-300">
            Score: {score}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {!showFeedback ? (
          <>
            <div className="p-4 bg-blue-600/10 border border-blue-500/30 rounded-lg">
              <h3 className="text-white text-lg mb-3">Scenario {currentScenario + 1}</h3>
              <p className="text-gray-300">{scenario.situation}</p>
            </div>

            <div className="space-y-3">
              <p className="text-white">How do you respond?</p>
              {scenario.options.map((option, index) => (
                <Button
                  key={index}
                  onClick={() => handleResponse(option)}
                  className="w-full justify-start p-4 h-auto text-left bg-gray-700 hover:bg-gray-600 text-white"
                  variant="outline"
                >
                  {option.text}
                </Button>
              ))}
            </div>
          </>
        ) : (
          <div className="text-center space-y-4">
            <div className="text-6xl mb-4">
              {score >= 8 ? '🌟' : score >= 6 ? '👍' : '📚'}
            </div>
            <h3 className="text-white text-xl">Feedback</h3>
            <p className="text-gray-300 text-lg">{feedback}</p>
            <div className="animate-pulse text-blue-400">
              Moving to next scenario...
            </div>
          </div>
        )}

        <Progress value={((currentScenario + (showFeedback ? 1 : 0)) / scenarios.length) * 100} className="bg-gray-700" />
      </CardContent>
    </Card>
  );
}

// Emergency Response Drill Mini-Game
export function EmergencyDrill({ onComplete, onSkip }: MiniGameProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [score, setScore] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [timeLeft, setTimeLeft] = useState(45);
  const [selectedActions, setSelectedActions] = useState<string[]>([]);

  const emergencyScenario = {
    title: "Fire Alarm Activation",
    description: "The fire alarm is sounding throughout the hotel. Guests are gathering in the lobby looking confused and worried.",
    correctSequence: [
      "Call 911",
      "Announce evacuation procedures",
      "Guide guests to exits",
      "Account for all guests",
      "Meet emergency responders"
    ],
    availableActions: [
      "Call 911",
      "Check if it's a false alarm",
      "Announce evacuation procedures",
      "Use elevators to evacuate",
      "Guide guests to exits",
      "Return to desk to save files",
      "Account for all guests",
      "Meet emergency responders",
      "Wait for manager",
      "Lock all doors"
    ]
  };

  useEffect(() => {
    if (isActive && timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0) {
      handleComplete();
    }
  }, [timeLeft, isActive]);

  const startDrill = () => {
    setIsActive(true);
    setSelectedActions([]);
    setScore(0);
    setTimeLeft(45);
  };

  const handleActionSelect = (action: string) => {
    if (selectedActions.includes(action)) return;
    
    const newSelected = [...selectedActions, action];
    setSelectedActions(newSelected);
    
    const correctIndex = emergencyScenario.correctSequence.indexOf(action);
    const selectedIndex = newSelected.length - 1;
    
    if (correctIndex !== -1 && correctIndex === selectedIndex) {
      setScore(score + 20); // Correct action in correct order
    } else if (correctIndex !== -1) {
      setScore(score + 10); // Correct action, wrong order
    } else {
      setScore(Math.max(0, score - 10)); // Wrong action
    }

    if (newSelected.length === emergencyScenario.correctSequence.length) {
      setTimeout(handleComplete, 1000);
    }
  };

  const handleComplete = () => {
    setIsActive(false);
    const finalScore = Math.min(100, Math.max(0, score));
    onComplete(finalScore);
  };

  if (!isActive) {
    return (
      <Card className="bg-gray-800 border-gray-700">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-red-400" />
            Emergency Response Drill
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-gray-300">
            Practice your emergency response skills! In this drill, you'll need to handle a fire alarm 
            situation by taking the correct actions in the proper sequence.
          </p>
          <div className="p-3 bg-red-600/10 border border-red-500/30 rounded">
            <p className="text-red-300 text-sm">
              Remember: Guest safety is the #1 priority in any emergency situation!
            </p>
          </div>
          <div className="flex gap-3">
            <Button onClick={startDrill} className="bg-red-600 hover:bg-red-700">
              Start Emergency Drill
            </Button>
            <Button onClick={onSkip} variant="outline" className="bg-gray-700 border-gray-600 text-gray-300">
              Skip Mini-Game
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="bg-gray-800 border-gray-700">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-white">Emergency Response Drill</CardTitle>
          <div className="flex items-center gap-4">
            <Badge className="bg-green-600/20 text-green-300">
              Score: {score}
            </Badge>
            <Badge className="bg-red-600/20 text-red-300 animate-pulse">
              <Clock className="w-4 h-4 mr-1" />
              {timeLeft}s
            </Badge>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="p-4 bg-red-600/10 border border-red-500/30 rounded-lg">
          <h3 className="text-red-400 text-lg mb-2 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5" />
            {emergencyScenario.title}
          </h3>
          <p className="text-gray-300">{emergencyScenario.description}</p>
        </div>

        <div>
          <p className="text-white mb-3">Select actions in the correct order:</p>
          <div className="grid grid-cols-2 gap-2">
            {emergencyScenario.availableActions.map(action => {
              const isSelected = selectedActions.includes(action);
              const isCorrect = emergencyScenario.correctSequence.includes(action);
              
              return (
                <Button
                  key={action}
                  onClick={() => handleActionSelect(action)}
                  disabled={isSelected}
                  className={`h-12 text-sm transition-all ${
                    isSelected 
                      ? isCorrect 
                        ? 'bg-green-600 text-white' 
                        : 'bg-red-600 text-white'
                      : isCorrect
                        ? 'bg-blue-600 hover:bg-blue-700 text-white'
                        : 'bg-gray-700 hover:bg-gray-600 text-white'
                  }`}
                  variant="outline"
                >
                  {isSelected && (
                    <span className="mr-2">
                      {isCorrect ? <CheckCircle className="w-4 h-4" /> : <X className="w-4 h-4" />}
                    </span>
                  )}
                  {action}
                </Button>
              );
            })}
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between">
            <span className="text-gray-400">Selected Actions:</span>
            <span className="text-gray-400">{selectedActions.length}/5</span>
          </div>
          <Progress value={(selectedActions.length / emergencyScenario.correctSequence.length) * 100} className="bg-gray-700" />
        </div>

        {selectedActions.length > 0 && (
          <div className="p-3 bg-gray-700/50 rounded">
            <p className="text-gray-300 text-sm">Your sequence:</p>
            <div className="flex flex-wrap gap-1 mt-2">
              {selectedActions.map((action, index) => (
                <Badge 
                  key={index}
                  className={`${
                    emergencyScenario.correctSequence[index] === action
                      ? 'bg-green-600/20 text-green-300'
                      : 'bg-red-600/20 text-red-300'
                  }`}
                >
                  {index + 1}. {action}
                </Badge>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}