import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Building2, Star, DollarSign, Users, Briefcase, TrendingUp } from 'lucide-react';

interface PlayerStats {
  energy: number;
  stress: number;
  finance: number;
  reputation: number;
  performance: number;
}

interface PlayerSkills {
  hospitality: number;
  communication: number;
  efficiency: number;
  composure: number;
  finance: number;
  leadership: number;
  crisisManagement: number;
  networking: number;
}

export function GameInterface() {
  const [currentView, setCurrentView] = useState<'menu' | 'character' | 'dashboard' | 'interview'>('menu');
  const [playerStats, setPlayerStats] = useState<PlayerStats>({
    energy: 65,
    stress: 78,
    finance: 15,
    reputation: 25,
    performance: 42
  });
  
  const [playerSkills, setPlayerSkills] = useState<PlayerSkills>({
    hospitality: 25,
    communication: 30,
    efficiency: 20,
    composure: 15,
    finance: 10,
    leadership: 5,
    crisisManagement: 8,
    networking: 12
  });

  const [playerInfo, setPlayerInfo] = useState({
    name: 'Alex Morgan',
    position: 'Night Shift Clerk',
    hotel: 'Starlight Motel (2★)',
    salary: '$8.50/hour',
    experience: '2 weeks'
  });

  if (currentView === 'menu') {
    return (
      <div className="min-h-screen relative overflow-hidden">
        {/* Split Screen Background */}
        <div className="absolute inset-0 flex">
          {/* Left Side - Gritty Motel */}
          <div className="w-1/2 relative">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1649994159182-58e76b75d0df?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxydW5kb3duJTIwbW90ZWwlMjBmbGlja2VyaW5nJTIwbmVvbiUyMHNpZ258ZW58MXx8fHwxNzU4NTQxODc0fDA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Rundown motel"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/60" />
            <div className="absolute bottom-8 left-8">
              <h2 className="text-white text-4xl mb-2">Where You Start...</h2>
              <p className="text-gray-300 text-lg">Starlight Motel • 2★ Rating</p>
              <p className="text-gray-400">$8.50/hour • Night Shifts • Broken Dreams</p>
            </div>
          </div>
          
          {/* Right Side - Luxury Hotel */}
          <div className="w-1/2 relative">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1735045634800-957fd0dad45e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBob3RlbCUyMGxvYmJ5JTIwZ29sZGVuJTIwbGlnaHRpbmd8ZW58MXx8fHwxNzU4NTQxODc0fDA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Luxury hotel lobby"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            <div className="absolute bottom-8 right-8 text-right">
              <h2 className="text-white text-4xl mb-2">Where You'll Go...</h2>
              <p className="text-yellow-300 text-lg">Platinum Towers Resort • 5★ Rating</p>
              <p className="text-yellow-200">CEO & Owner • $500K+ Annual • Empire Builder</p>
            </div>
          </div>
        </div>

        {/* Central Menu */}
        <div className="relative z-10 flex items-center justify-center min-h-screen">
          <Card className="w-96 bg-black/80 border-gray-600 backdrop-blur-sm">
            <CardHeader className="text-center">
              <CardTitle className="text-3xl text-white mb-2">Check-in Life</CardTitle>
              <p className="text-gray-300">Definitive Master Blueprint v10.0</p>
            </CardHeader>
            <CardContent className="space-y-4">
              <Button 
                onClick={() => setCurrentView('character')}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white"
              >
                Create Character
              </Button>
              <Button 
                onClick={() => setCurrentView('dashboard')}
                className="w-full bg-green-600 hover:bg-green-700 text-white"
              >
                View Dashboard
              </Button>
              <Button 
                onClick={() => setCurrentView('interview')}
                className="w-full bg-yellow-600 hover:bg-yellow-700 text-white"
              >
                Start Interview
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  if (currentView === 'character') {
    return (
      <div className="min-h-screen relative">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1671464884932-842296b12314?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaW5neSUyMHN0dWRpbyUyMGFwYXJ0bWVudCUyMGxhcHRvcHxlbnwxfHx8fDE3NTg1NDE4NzV8MA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Dingy studio apartment"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/70" />
        
        <div className="relative z-10 container mx-auto px-4 py-8">
          <div className="max-w-4xl mx-auto">
            <Button 
              onClick={() => setCurrentView('menu')} 
              className="mb-6 bg-gray-600 hover:bg-gray-700"
            >
              ← Back to Menu
            </Button>
            
            <Card className="bg-black/80 border-gray-600 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-white text-2xl">Character Creation</CardTitle>
                <p className="text-gray-300">Create your avatar in your humble studio apartment</p>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="basic" className="w-full">
                  <TabsList className="grid w-full grid-cols-3 bg-gray-800">
                    <TabsTrigger value="basic" className="text-white">Basic Info</TabsTrigger>
                    <TabsTrigger value="backstory" className="text-white">Backstory</TabsTrigger>
                    <TabsTrigger value="traits" className="text-white">Traits</TabsTrigger>
                  </TabsList>
                  
                  <TabsContent value="basic" className="space-y-4 mt-6">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-white mb-2 block">Name</label>
                        <input 
                          type="text" 
                          value={playerInfo.name}
                          onChange={(e) => setPlayerInfo({...playerInfo, name: e.target.value})}
                          className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded text-white"
                        />
                      </div>
                      <div>
                        <label className="text-white mb-2 block">Age</label>
                        <input 
                          type="number" 
                          defaultValue={22}
                          className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded text-white"
                        />
                      </div>
                    </div>
                    
                    <div>
                      <label className="text-white mb-2 block">Appearance</label>
                      <div className="grid grid-cols-4 gap-2">
                        {['Casual', 'Professional', 'Streetwear', 'Vintage'].map((style) => (
                          <Button key={style} variant="outline" className="bg-gray-800 border-gray-600 text-white hover:bg-gray-700">
                            {style}
                          </Button>
                        ))}
                      </div>
                    </div>
                  </TabsContent>
                  
                  <TabsContent value="backstory" className="space-y-4 mt-6">
                    <div>
                      <label className="text-white mb-2 block">Background Path</label>
                      <div className="space-y-2">
                        {[
                          { name: 'College Dropout', desc: 'High student debt, some business knowledge' },
                          { name: 'Recent Graduate', desc: 'Fresh perspective, limited real-world experience' },
                          { name: 'Career Changer', desc: 'Life experience, starting over' },
                          { name: 'Hard Times', desc: 'Resilient, desperate for opportunity' }
                        ].map((path) => (
                          <div key={path.name} className="p-3 bg-gray-800 border border-gray-600 rounded cursor-pointer hover:bg-gray-700">
                            <div className="text-white">{path.name}</div>
                            <div className="text-gray-400 text-sm">{path.desc}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </TabsContent>
                  
                  <TabsContent value="traits" className="space-y-4 mt-6">
                    <div>
                      <label className="text-white mb-2 block">Defining Traits (Choose 2)</label>
                      <div className="grid grid-cols-2 gap-2">
                        {[
                          'Thick Skin', 'Frugal', 'Fast Learner', 'Natural Leader',
                          'People Person', 'Detail-Oriented', 'Ambitious', 'Resilient'
                        ].map((trait) => (
                          <Button key={trait} variant="outline" className="bg-gray-800 border-gray-600 text-white hover:bg-gray-700">
                            {trait}
                          </Button>
                        ))}
                      </div>
                    </div>
                  </TabsContent>
                </Tabs>
                
                <div className="mt-8 flex justify-between">
                  <Button 
                    onClick={() => setCurrentView('menu')}
                    variant="outline" 
                    className="bg-gray-800 border-gray-600 text-white hover:bg-gray-700"
                  >
                    Cancel
                  </Button>
                  <Button 
                    onClick={() => setCurrentView('dashboard')}
                    className="bg-blue-600 hover:bg-blue-700 text-white"
                  >
                    Create Character
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  if (currentView === 'dashboard') {
    return (
      <div className="min-h-screen bg-gray-900 text-white">
        <div className="container mx-auto px-4 py-8">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-3xl">{playerInfo.name}</h1>
              <p className="text-gray-400">{playerInfo.position} at {playerInfo.hotel}</p>
            </div>
            <Button 
              onClick={() => setCurrentView('menu')}
              variant="outline" 
              className="bg-gray-800 border-gray-600 text-white hover:bg-gray-700"
            >
              ← Main Menu
            </Button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            {/* Core Stats */}
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <TrendingUp className="h-5 w-5" />
                  Core Stats
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {Object.entries(playerStats).map(([stat, value]) => (
                  <div key={stat}>
                    <div className="flex justify-between mb-1">
                      <span className="text-white capitalize">{stat}</span>
                      <span className="text-gray-400">{value}%</span>
                    </div>
                    <Progress 
                      value={value} 
                      className={`h-2 ${
                        stat === 'stress' ? 'bg-red-900' : 
                        stat === 'finance' && value < 30 ? 'bg-red-900' : 
                        'bg-gray-700'
                      }`}
                    />
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Skills */}
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Star className="h-5 w-5" />
                  Skills
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {Object.entries(playerSkills).map(([skill, level]) => (
                  <div key={skill} className="flex justify-between items-center">
                    <span className="text-white text-sm capitalize">
                      {skill.replace(/([A-Z])/g, ' $1').trim()}
                    </span>
                    <Badge variant={level > 50 ? 'default' : level > 25 ? 'secondary' : 'outline'}>
                      {level}
                    </Badge>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Career Progress */}
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Briefcase className="h-5 w-5" />
                  Career
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Current</span>
                    <span className="text-white">{playerInfo.position}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Hotel</span>
                    <span className="text-white">{playerInfo.hotel}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Salary</span>
                    <span className="text-white">{playerInfo.salary}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Experience</span>
                    <span className="text-white">{playerInfo.experience}</span>
                  </div>
                </div>
                
                <div className="pt-4 border-t border-gray-700">
                  <h4 className="text-white mb-2">Next Goals</h4>
                  <div className="space-y-1 text-sm">
                    <div className="text-gray-400">• Survive probationary period</div>
                    <div className="text-gray-400">• Increase efficiency to 40+</div>
                    <div className="text-gray-400">• Complete first month</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Recent Activities */}
          <Card className="bg-gray-800 border-gray-700">
            <CardHeader>
              <CardTitle className="text-white">Recent Activities</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-gray-700 rounded">
                  <div>
                    <div className="text-white">Handled difficult guest complaint</div>
                    <div className="text-gray-400 text-sm">2 hours ago</div>
                  </div>
                  <Badge>+2 Composure</Badge>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-700 rounded">
                  <div>
                    <div className="text-white">Completed night shift without incidents</div>
                    <div className="text-gray-400 text-sm">Yesterday</div>
                  </div>
                  <Badge>+1 Performance</Badge>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-700 rounded">
                  <div>
                    <div className="text-white">Attended online hospitality course</div>
                    <div className="text-gray-400 text-sm">3 days ago</div>
                  </div>
                  <Badge>+3 Hospitality</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  if (currentView === 'interview') {
    return (
      <div className="min-h-screen relative">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1677129666186-d29eba893fe3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3RlbCUyMHJlY2VwdGlvbiUyMGRlc2slMjBwcm9mZXNzaW9uYWx8ZW58MXx8fHwxNzU4NTQxODc1fDA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Hotel reception desk"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60" />
        
        <div className="relative z-10 container mx-auto px-4 py-8">
          <Button 
            onClick={() => setCurrentView('menu')}
            className="mb-6 bg-gray-600 hover:bg-gray-700"
          >
            ← Back to Menu
          </Button>
          
          <div className="max-w-4xl mx-auto">
            <Card className="bg-black/80 border-gray-600 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-white text-2xl">Starlight Motel Interview</CardTitle>
                <p className="text-gray-300">Manager's Office - Night Shift Position</p>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="p-4 bg-gray-800/50 rounded border border-gray-600">
                  <h3 className="text-white mb-2">Manager: "So, you're here about the night clerk position?"</h3>
                  <p className="text-gray-300 text-sm mb-4">
                    The manager looks tired, surrounded by stacks of papers and empty coffee cups. 
                    The office has seen better days, with a flickering fluorescent light and a window 
                    overlooking the parking lot where half the streetlights are out.
                  </p>
                </div>
                
                <div className="space-y-3">
                  <h4 className="text-white">How do you respond?</h4>
                  
                  <Button 
                    className="w-full justify-start p-4 h-auto bg-blue-700 hover:bg-blue-600 text-left"
                    onClick={() => {
                      setPlayerSkills(prev => ({...prev, communication: prev.communication + 2}));
                      alert('Response: "Yes, I am very interested in the position and ready to start immediately."');
                    }}
                  >
                    <div>
                      <div className="text-white">
                        "Yes, I'm very interested in the position and ready to start immediately."
                      </div>
                      <div className="text-blue-200 text-sm mt-1">
                        [Eager] +2 Communication
                      </div>
                    </div>
                  </Button>
                  
                  <Button 
                    className="w-full justify-start p-4 h-auto bg-green-700 hover:bg-green-600 text-left"
                    onClick={() => {
                      setPlayerSkills(prev => ({...prev, communication: prev.communication + 1}));
                      alert('Response: "I have some experience in customer service and I am looking for stable work."');
                    }}
                  >
                    <div>
                      <div className="text-white">
                        "I have some experience in customer service and I'm looking for stable work."
                      </div>
                      <div className="text-green-200 text-sm mt-1">
                        [Professional] +1 Communication, Better First Impression
                      </div>
                    </div>
                  </Button>
                  
                  <Button 
                    className="w-full justify-start p-4 h-auto bg-yellow-700 hover:bg-yellow-600 text-left"
                    onClick={() => {
                      setPlayerStats(prev => ({...prev, stress: prev.stress + 5}));
                      alert('Response: "I really need this job. I can work any hours you need."');
                    }}
                  >
                    <div>
                      <div className="text-white">
                        "I really need this job. I can work any hours you need."
                      </div>
                      <div className="text-yellow-200 text-sm mt-1">
                        [Desperate] +5 Stress, Shows Availability
                      </div>
                    </div>
                  </Button>
                </div>
                
                <div className="pt-6 border-t border-gray-600">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <h5 className="text-white mb-2">Interview Progress</h5>
                      <Progress value={33} className="bg-gray-700" />
                      <p className="text-gray-400 mt-1">Question 1 of 3</p>
                    </div>
                    <div>
                      <h5 className="text-white mb-2">Manager's Interest</h5>
                      <div className="flex items-center space-x-2">
                        <Star className="h-4 w-4 text-yellow-500" />
                        <Star className="h-4 w-4 text-yellow-500" />
                        <Star className="h-4 w-4 text-gray-500" />
                        <Star className="h-4 w-4 text-gray-500" />
                        <span className="text-gray-400 ml-2">Cautious</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  return null;
}