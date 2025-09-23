import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useGameState } from './GameState';
import { FileText, DollarSign, Clock, AlertTriangle, CheckCircle, User } from 'lucide-react';

export function OfferLetter() {
  const { setPhase, playerInfo, setPlayerInfo, interviewProgress } = useGameState();
  const [showDecision, setShowDecision] = useState(false);

  const offerDetails = {
    position: 'Night Shift Front Desk Clerk',
    hotel: 'Starlight Motel',
    hourlyWage: 8.50,
    weeklyHours: 40,
    monthlyGross: 8.50 * 40 * 4.33, // Average weeks per month
    startDate: 'Immediate',
    probationPeriod: '90 days',
    benefits: 'None during probation period',
    schedule: '11:00 PM - 7:00 AM, Sunday through Thursday'
  };

  const handleAcceptOffer = () => {
    setPlayerInfo(prev => ({
      ...prev,
      position: offerDetails.position,
      hotel: `${offerDetails.hotel} (2★)`,
      hourlyWage: offerDetails.hourlyWage,
      salary: Math.round(offerDetails.monthlyGross),
      experience: 'Starting position'
    }));
    
    setShowDecision(true);
    setTimeout(() => {
      setPhase('orientation');
    }, 3000);
  };

  const handleDeclineOffer = () => {
    // Go back to menu - player declined the job
    setPhase('menu');
  };

  if (showDecision) {
    return (
      <div className="min-h-screen relative flex items-center justify-center">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1692133226337-55e513450a32?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjBtYW5hZ2VyJTIwaW50ZXJ2aWV3JTIwcm9vbXxlbnwxfHx8fDE3NTg1NDIyMTV8MA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Office"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/80" />
        
        <Card className="relative z-10 w-full max-w-lg bg-black/90 border-green-500/50 backdrop-blur-md">
          <CardContent className="text-center py-12">
            <div className="text-6xl mb-4">🎉</div>
            <h2 className="text-2xl text-green-400 mb-4">Welcome to the Team!</h2>
            <p className="text-white text-lg mb-2">Congratulations {playerInfo.name}!</p>
            <p className="text-gray-300 mb-6">
              You're now officially a Night Shift Clerk at Starlight Motel.
            </p>
            <div className="animate-pulse text-blue-400">
              Preparing your orientation...
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen relative">
      <ImageWithFallback
        src="https://images.unsplash.com/photo-1692133226337-55e513450a32?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjBtYW5hZ2VyJTIwaW50ZXJ2aWV3JTIwcm9vbXxlbnwxfHx8fDE3NTg1NDIyMTV8MA&ixlib=rb-4.1.0&q=80&w=1080"
        alt="Office"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-black/80" />
      
      <div className="relative z-10 container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <Card className="bg-black/90 border-gray-600/50 backdrop-blur-md shadow-2xl">
            <CardHeader className="text-center">
              <CardTitle className="text-white text-2xl flex items-center justify-center gap-2">
                <FileText className="w-6 h-6" />
                Job Offer Letter
              </CardTitle>
              <p className="text-gray-300">Starlight Motel • Official Employment Offer</p>
              <Badge className="bg-green-600/20 text-green-300 border-green-600 mx-auto w-fit">
                Manager Interest: {interviewProgress.managerInterest}%
              </Badge>
            </CardHeader>
            
            <CardContent className="space-y-6">
              {/* Formal Letter */}
              <div className="p-6 bg-white/95 text-black rounded-lg border">
                <div className="text-center mb-6">
                  <h3 className="text-xl font-bold text-gray-800">STARLIGHT MOTEL</h3>
                  <p className="text-gray-600">"A Place to Rest Your Weary Head"</p>
                  <p className="text-sm text-gray-500 mt-2">1247 Highway 9 • Riverside, CA • (555) 0-MOTEL</p>
                </div>
                
                <div className="mb-6">
                  <p className="text-sm text-gray-600">{new Date().toLocaleDateString()}</p>
                  <p className="mt-4">Dear {playerInfo.name},</p>
                </div>
                
                <div className="space-y-4 text-sm leading-relaxed">
                  <p>
                    Following our interview today, we are pleased to offer you the position of 
                    <strong> {offerDetails.position}</strong> at Starlight Motel.
                  </p>
                  
                  <p>
                    This is a <strong>probationary position</strong> for the first {offerDetails.probationPeriod}. 
                    Your performance will be evaluated regularly during this period.
                  </p>
                  
                  <div className="bg-gray-100 p-4 rounded">
                    <h4 className="font-semibold mb-2">Position Details:</h4>
                    <ul className="space-y-1">
                      <li><strong>Start Date:</strong> {offerDetails.startDate}</li>
                      <li><strong>Schedule:</strong> {offerDetails.schedule}</li>
                      <li><strong>Hourly Rate:</strong> ${offerDetails.hourlyWage.toFixed(2)}/hour</li>
                      <li><strong>Expected Hours:</strong> {offerDetails.weeklyHours} hours/week</li>
                      <li><strong>Benefits:</strong> {offerDetails.benefits}</li>
                    </ul>
                  </div>
                  
                  <p>
                    Please note that this position requires handling difficult situations with minimal supervision. 
                    Night shifts can be challenging, and we expect professionalism at all times.
                  </p>
                  
                  <p>
                    If you accept this offer, please report to the front desk on your first scheduled shift 
                    for orientation and training.
                  </p>
                  
                  <p className="mt-6">
                    Sincerely,<br/>
                    <strong>Marcus Chen</strong><br/>
                    <em>Night Manager</em>
                  </p>
                </div>
              </div>

              {/* Financial Breakdown */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card className="bg-gray-800/50 border-gray-600">
                  <CardHeader>
                    <CardTitle className="text-white text-lg flex items-center gap-2">
                      <DollarSign className="w-5 h-5" />
                      Financial Impact
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-300">Gross Monthly:</span>
                      <span className="text-green-400">${offerDetails.monthlyGross.toFixed(0)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-300">After Taxes (~25%):</span>
                      <span className="text-white">${(offerDetails.monthlyGross * 0.75).toFixed(0)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-300">Current Debt:</span>
                      <span className="text-red-400">-${playerInfo.debt}</span>
                    </div>
                    <div className="flex justify-between border-t border-gray-600 pt-2">
                      <span className="text-gray-300">Net Impact:</span>
                      <span className="text-blue-400">Survival Mode</span>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-gray-800/50 border-gray-600">
                  <CardHeader>
                    <CardTitle className="text-white text-lg flex items-center gap-2">
                      <Clock className="w-5 h-5" />
                      Work Schedule
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-gray-300">Shift Hours:</span>
                        <span className="text-white">11 PM - 7 AM</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-300">Days:</span>
                        <span className="text-white">Sun-Thu</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-300">Weekend:</span>
                        <span className="text-green-400">Fri-Sat Off</span>
                      </div>
                    </div>
                    <div className="pt-2 border-t border-gray-600">
                      <Badge className="bg-yellow-600/20 text-yellow-300 border-yellow-600 w-full justify-center">
                        <AlertTriangle className="w-4 h-4 mr-1" />
                        Night Shift Challenges
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Reality Check */}
              <div className="p-4 bg-red-600/10 border border-red-500/50 rounded-lg">
                <h4 className="text-red-400 font-semibold mb-2 flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5" />
                  Reality Check
                </h4>
                <ul className="text-red-300 text-sm space-y-1">
                  <li>• This barely covers basic living expenses</li>
                  <li>• Night shifts will disrupt your sleep schedule and social life</li>
                  <li>• No benefits until after probation period (if you survive)</li>
                  <li>• Dealing with difficult guests is part of the job</li>
                  <li>• This is your stepping stone - not your destination</li>
                </ul>
              </div>

              {/* Decision Buttons */}
              <div className="flex justify-center space-x-6 pt-6">
                <Button 
                  onClick={handleDeclineOffer}
                  variant="outline"
                  className="bg-red-800/50 border-red-600 text-red-300 hover:bg-red-700/50 px-8 py-3"
                >
                  Decline Offer
                </Button>
                <Button 
                  onClick={handleAcceptOffer}
                  className="bg-green-600 hover:bg-green-700 text-white px-8 py-3"
                >
                  <CheckCircle className="w-5 h-5 mr-2" />
                  Accept & Start Career
                </Button>
              </div>

              <div className="text-center">
                <p className="text-gray-400 text-sm">
                  This is where your journey begins. Every empire starts with a single step.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}