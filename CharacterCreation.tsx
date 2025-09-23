import React, { useState, Suspense } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Slider } from './ui/slider';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useGameState } from './GameState';
import { AvatarSystem, AvatarConfig, AvatarGenerator } from './AvatarSystem';
import { 
  ArrowLeft, User, Briefcase, Star, CheckCircle, Palette, 
  Sparkles, Zap, Crown, Eye, Shirt, Users, Heart, Target,
  Shuffle, RotateCcw, Save, Play
} from 'lucide-react';

export function CharacterCreation() {
  const { setPhase, playerInfo, setPlayerInfo, setPlayerStats, setPlayerSkills } = useGameState();
  const [selectedBackstory, setSelectedBackstory] = useState('');
  const [selectedTraits, setSelectedTraits] = useState<string[]>([]);
  const [currentTab, setCurrentTab] = useState('basic');
  const [avatarConfig, setAvatarConfig] = useState<AvatarConfig>(() => 
    AvatarGenerator.generateRandomAvatar('Preview Character', 'Applicant')
  );

  const backstoryOptions = [
    {
      name: 'College Dropout',
      desc: 'High student debt, some business knowledge, tech-savvy',
      effects: { debt: 3500, techSkills: +15, communication: +5, stress: +10 },
      startingMoney: 200,
      icon: '🎓',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      name: 'Recent Graduate',
      desc: 'Fresh perspective, limited real-world experience, optimistic',
      effects: { debt: 2800, communication: +10, efficiency: +5, energy: +10 },
      startingMoney: 600,
      icon: '🌟',
      color: 'from-green-500 to-emerald-500'
    },
    {
      name: 'Career Changer',
      desc: 'Life experience, starting over, determined',
      effects: { debt: 1500, composure: +15, networking: +10, age: +8 },
      startingMoney: 800,
      icon: '🔄',
      color: 'from-purple-500 to-violet-500'
    },
    {
      name: 'Hard Times',
      desc: 'Resilient, desperate for opportunity, street-smart',
      effects: { debt: 4000, crisisManagement: +20, composure: +10, stress: +15 },
      startingMoney: 150,
      icon: '💪',
      color: 'from-red-500 to-orange-500'
    }
  ];

  const traitOptions = [
    { name: 'Thick Skin', effect: 'Composure +10, Stress resistance +25%', icon: '🛡️', color: 'bg-gray-600' },
    { name: 'Frugal', effect: 'Money management +20%, Lower living costs', icon: '💰', color: 'bg-green-600' },
    { name: 'Fast Learner', effect: 'Skill gain +30%, Training effectiveness +50%', icon: '🧠', color: 'bg-blue-600' },
    { name: 'Natural Leader', effect: 'Leadership +15, Team performance bonus', icon: '👑', color: 'bg-purple-600' },
    { name: 'People Person', effect: 'Communication +10, Guest satisfaction +20%', icon: '❤️', color: 'bg-pink-600' },
    { name: 'Detail-Oriented', effect: 'Efficiency +15, Error reduction +40%', icon: '🔍', color: 'bg-indigo-600' },
    { name: 'Ambitious', effect: 'Promotion speed +25%, Performance pressure +10%', icon: '🚀', color: 'bg-orange-600' },
    { name: 'Resilient', effect: 'Health +15, Faster recovery from setbacks', icon: '🌱', color: 'bg-emerald-600' }
  ];

  // Avatar customization functions
  const updateAvatarProperty = (category: keyof AvatarConfig, property: string, value: any) => {
    setAvatarConfig(prev => ({
      ...prev,
      [category]: {
        ...prev[category],
        [property]: value
      }
    }));
  };

  const randomizeAvatar = () => {
    setAvatarConfig(AvatarGenerator.generateRandomAvatar(playerInfo.name || 'Preview Character', 'Applicant'));
  };

  const resetAvatar = () => {
    setAvatarConfig(AvatarGenerator.generateRandomAvatar('Preview Character', 'Applicant'));
  };

  const handleTraitToggle = (trait: string) => {
    if (selectedTraits.includes(trait)) {
      setSelectedTraits(selectedTraits.filter(t => t !== trait));
    } else if (selectedTraits.length < 2) {
      setSelectedTraits([...selectedTraits, trait]);
    }
  };

  const canProceed = () => {
    return playerInfo.name.trim().length > 0 && 
           selectedBackstory && 
           selectedTraits.length === 2;
  };

  const handleCreateCharacter = () => {
    const backstory = backstoryOptions.find(b => b.name === selectedBackstory);
    
    if (backstory) {
      setPlayerInfo(prev => ({
        ...prev,
        backgroundPath: selectedBackstory,
        traits: selectedTraits,
        bankAccount: backstory.startingMoney,
        debt: backstory.effects.debt,
        age: prev.age + (backstory.effects.age || 0)
      }));

      // Apply backstory effects to skills
      setPlayerSkills(prev => ({
        ...prev,
        communication: prev.communication + (backstory.effects.communication || 0),
        efficiency: prev.efficiency + (backstory.effects.efficiency || 0),
        composure: prev.composure + (backstory.effects.composure || 0),
        networking: prev.networking + (backstory.effects.networking || 0),
        crisisManagement: prev.crisisManagement + (backstory.effects.crisisManagement || 0),
        techSkills: prev.techSkills + (backstory.effects.techSkills || 0)
      }));

      // Apply backstory effects to stats
      setPlayerStats(prev => ({
        ...prev,
        stress: prev.stress + (backstory.effects.stress || 0),
        energy: prev.energy + (backstory.effects.energy || 0)
      }));
    }

    setPhase('interview');
  };

  return (
    <div className="min-h-screen relative">
      {/* Dynamic Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/30"></div>
        
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(15)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-white rounded-full opacity-20 animate-pulse"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${2 + Math.random() * 3}s`
              }}
            />
          ))}
        </div>
      </div>
      
      <div className="relative z-10 min-h-screen p-4">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <Button 
              onClick={() => setPhase('menu')} 
              className="bg-gray-700 hover:bg-gray-600 text-white"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Menu
            </Button>
            
            <div className="text-center">
              <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 via-purple-500 to-pink-400 bg-clip-text text-transparent">
                Character Creation
              </h1>
              <p className="text-gray-300 mt-2">Design your avatar and define your story</p>
            </div>
            
            <div className="w-24"></div> {/* Spacer for centering */}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            {/* Avatar Preview Panel */}
            <div className="lg:col-span-2 space-y-6">
              <Card className="bg-gradient-to-br from-gray-800/90 to-gray-900/90 border border-gray-600/50 backdrop-blur-xl">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <Eye className="w-5 h-5" />
                    Avatar Preview
                  </CardTitle>
                  <div className="flex gap-2">
                    <Button 
                      size="sm" 
                      onClick={randomizeAvatar}
                      className="bg-purple-600 hover:bg-purple-700"
                    >
                      <Shuffle className="w-4 h-4 mr-1" />
                      Randomize
                    </Button>
                    <Button 
                      size="sm" 
                      onClick={resetAvatar}
                      variant="outline"
                      className="border-gray-600 text-gray-300 hover:bg-gray-700"
                    >
                      <RotateCcw className="w-4 h-4 mr-1" />
                      Reset
                    </Button>
                  </div>
                </CardHeader>
                
                <CardContent className="p-0">
                  <div className="h-80 bg-gradient-to-b from-gray-800 to-gray-900">
                    <Suspense fallback={
                      <div className="h-full flex items-center justify-center">
                        <div className="text-white">Loading avatar...</div>
                      </div>
                    }>
                      <AvatarSystem 
                        config={avatarConfig}
                        showRelationship={false}
                        interactive={true}
                        size="large"
                        animation="idle"
                        environment="studio"
                      />
                    </Suspense>
                  </div>
                </CardContent>
              </Card>

              {/* Quick Avatar Customization */}
              <Card className="bg-gradient-to-br from-gray-800/90 to-gray-900/90 border border-gray-600/50 backdrop-blur-xl">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <Palette className="w-5 h-5" />
                    Quick Customize
                  </CardTitle>
                </CardHeader>
                
                <CardContent className="space-y-4">
                  {/* Gender Selection */}
                  <div>
                    <label className="text-gray-300 text-sm mb-2 block">Gender</label>
                    <div className="grid grid-cols-3 gap-2">
                      {['male', 'female', 'non-binary'].map((gender) => (
                        <Button
                          key={gender}
                          size="sm"
                          variant={avatarConfig.gender === gender ? 'default' : 'outline'}
                          className={avatarConfig.gender === gender 
                            ? 'bg-blue-600 text-white' 
                            : 'border-gray-600 text-gray-300 hover:bg-gray-700'
                          }
                          onClick={() => updateAvatarProperty('gender' as any, 'gender', gender)}
                        >
                          {gender.charAt(0).toUpperCase() + gender.slice(1)}
                        </Button>
                      ))}
                    </div>
                  </div>

                  {/* Hair Style */}
                  <div>
                    <label className="text-gray-300 text-sm mb-2 block">Hair Style</label>
                    <div className="grid grid-cols-3 gap-2">
                      {['short', 'medium', 'long'].map((style) => (
                        <Button
                          key={style}
                          size="sm"
                          variant={avatarConfig.hair.style === style ? 'default' : 'outline'}
                          className={avatarConfig.hair.style === style 
                            ? 'bg-purple-600 text-white' 
                            : 'border-gray-600 text-gray-300 hover:bg-gray-700'
                          }
                          onClick={() => updateAvatarProperty('hair', 'style', style)}
                        >
                          {style.charAt(0).toUpperCase() + style.slice(1)}
                        </Button>
                      ))}
                    </div>
                  </div>

                  {/* Outfit Style */}
                  <div>
                    <label className="text-gray-300 text-sm mb-2 block">Outfit</label>
                    <div className="grid grid-cols-2 gap-2">
                      {['casual', 'business', 'formal', 'creative'].map((style) => (
                        <Button
                          key={style}
                          size="sm"
                          variant={avatarConfig.outfit.style === style ? 'default' : 'outline'}
                          className={avatarConfig.outfit.style === style 
                            ? 'bg-green-600 text-white' 
                            : 'border-gray-600 text-gray-300 hover:bg-gray-700'
                          }
                          onClick={() => updateAvatarProperty('outfit', 'style', style)}
                        >
                          <Shirt className="w-3 h-3 mr-1" />
                          {style.charAt(0).toUpperCase() + style.slice(1)}
                        </Button>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Main Character Creation Panel */}
            <div className="lg:col-span-3">
              <Card className="bg-gradient-to-br from-gray-800/90 to-gray-900/90 border border-gray-600/50 backdrop-blur-xl">
                <CardContent className="p-6">
                  <Tabs value={currentTab} onValueChange={setCurrentTab} className="w-full">
                    <TabsList className="grid w-full grid-cols-4 bg-gray-800 mb-6">
                      <TabsTrigger value="basic" className="text-white data-[state=active]:bg-blue-600">
                        <User className="w-4 h-4 mr-1" />
                        Basic
                      </TabsTrigger>
                      <TabsTrigger value="appearance" className="text-white data-[state=active]:bg-purple-600">
                        <Palette className="w-4 h-4 mr-1" />
                        Appearance
                      </TabsTrigger>
                      <TabsTrigger value="backstory" className="text-white data-[state=active]:bg-green-600">
                        <Star className="w-4 h-4 mr-1" />
                        Background
                      </TabsTrigger>
                      <TabsTrigger value="traits" className="text-white data-[state=active]:bg-orange-600">
                        <Sparkles className="w-4 h-4 mr-1" />
                        Traits
                      </TabsTrigger>
                    </TabsList>
                    
                    {/* Basic Info Tab */}
                    <TabsContent value="basic" className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label className="text-white mb-3 block text-lg font-semibold">Full Name</label>
                          <input 
                            type="text" 
                            value={playerInfo.name}
                            onChange={(e) => {
                              setPlayerInfo({...playerInfo, name: e.target.value});
                              setAvatarConfig(prev => ({...prev, name: e.target.value || 'Preview Character'}));
                            }}
                            placeholder="Enter your character's name"
                            className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-blue-500 focus:outline-none transition-all duration-200"
                          />
                        </div>
                        
                        <div>
                          <label className="text-white mb-3 block text-lg font-semibold">Age</label>
                          <input 
                            type="number" 
                            value={playerInfo.age}
                            onChange={(e) => {
                              const age = parseInt(e.target.value) || 22;
                              setPlayerInfo({...playerInfo, age});
                              setAvatarConfig(prev => ({...prev, age}));
                            }}
                            min="18" max="35"
                            className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg text-white focus:border-blue-500 focus:outline-none transition-all duration-200"
                          />
                        </div>
                      </div>
                      
                      <div>
                        <label className="text-white mb-3 block text-lg font-semibold">Personality Preview</label>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <div className="flex justify-between mb-2">
                              <span className="text-gray-300">Confidence</span>
                              <span className="text-blue-400">{avatarConfig.personality.confidence}%</span>
                            </div>
                            <Progress value={avatarConfig.personality.confidence} className="h-2" />
                          </div>
                          
                          <div>
                            <div className="flex justify-between mb-2">
                              <span className="text-gray-300">Energy</span>
                              <span className="text-green-400">{avatarConfig.personality.energy}%</span>
                            </div>
                            <Progress value={avatarConfig.personality.energy} className="h-2" />
                          </div>
                          
                          <div>
                            <div className="flex justify-between mb-2">
                              <span className="text-gray-300">Friendliness</span>
                              <span className="text-pink-400">{avatarConfig.personality.friendliness}%</span>
                            </div>
                            <Progress value={avatarConfig.personality.friendliness} className="h-2" />
                          </div>
                          
                          <div>
                            <div className="flex justify-between mb-2">
                              <span className="text-gray-300">Professionalism</span>
                              <span className="text-purple-400">{avatarConfig.personality.professionalism}%</span>
                            </div>
                            <Progress value={avatarConfig.personality.professionalism} className="h-2" />
                          </div>
                        </div>
                      </div>

                      <div className="flex justify-end">
                        <Button 
                          onClick={() => setCurrentTab('appearance')}
                          className="bg-blue-600 hover:bg-blue-700 text-white"
                          disabled={!playerInfo.name.trim()}
                        >
                          Next: Appearance →
                        </Button>
                      </div>
                    </TabsContent>

                    {/* Appearance Tab */}
                    <TabsContent value="appearance" className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label className="text-white mb-3 block text-lg font-semibold">Ethnicity</label>
                          <div className="grid grid-cols-2 gap-2">
                            {['caucasian', 'african', 'asian', 'hispanic', 'mixed'].map((ethnicity) => (
                              <Button
                                key={ethnicity}
                                variant={avatarConfig.ethnicity === ethnicity ? 'default' : 'outline'}
                                className={avatarConfig.ethnicity === ethnicity 
                                  ? 'bg-purple-600 text-white' 
                                  : 'border-gray-600 text-gray-300 hover:bg-gray-700'
                                }
                                onClick={() => setAvatarConfig(prev => ({...prev, ethnicity: ethnicity as any}))}
                              >
                                {ethnicity.charAt(0).toUpperCase() + ethnicity.slice(1)}
                              </Button>
                            ))}
                          </div>
                        </div>

                        <div>
                          <label className="text-white mb-3 block text-lg font-semibold">Build</label>
                          <div className="grid grid-cols-2 gap-2">
                            {['slim', 'average', 'athletic', 'heavy'].map((build) => (
                              <Button
                                key={build}
                                variant={avatarConfig.body.build === build ? 'default' : 'outline'}
                                className={avatarConfig.body.build === build 
                                  ? 'bg-green-600 text-white' 
                                  : 'border-gray-600 text-gray-300 hover:bg-gray-700'
                                }
                                onClick={() => updateAvatarProperty('body', 'build', build)}
                              >
                                {build.charAt(0).toUpperCase() + build.slice(1)}
                              </Button>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="flex justify-between">
                        <Button 
                          onClick={() => setCurrentTab('basic')}
                          variant="outline"
                          className="bg-gray-800 border-gray-600 text-white hover:bg-gray-700"
                        >
                          ← Previous
                        </Button>
                        <Button 
                          onClick={() => setCurrentTab('backstory')}
                          className="bg-purple-600 hover:bg-purple-700 text-white"
                        >
                          Next: Background →
                        </Button>
                      </div>
                    </TabsContent>
                    
                    {/* Backstory Tab */}
                    <TabsContent value="backstory" className="space-y-6">
                      <div>
                        <label className="text-white mb-4 block text-lg font-semibold">Choose Your Background Path</label>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {backstoryOptions.map((path) => (
                            <div 
                              key={path.name} 
                              className={`p-6 rounded-xl cursor-pointer border-2 transition-all duration-200 ${
                                selectedBackstory === path.name 
                                  ? `bg-gradient-to-br ${path.color}/20 border-blue-500 shadow-lg` 
                                  : 'bg-gray-800/50 border-gray-600 hover:bg-gray-700/50 hover:border-gray-500'
                              }`}
                              onClick={() => setSelectedBackstory(path.name)}
                            >
                              <div className="flex items-start justify-between mb-3">
                                <div className="flex items-center gap-3">
                                  <div className="text-3xl">{path.icon}</div>
                                  <div>
                                    <h3 className="text-white text-lg font-bold">{path.name}</h3>
                                    {selectedBackstory === path.name && <CheckCircle className="w-5 h-5 text-blue-400 mt-1" />}
                                  </div>
                                </div>
                              </div>
                              
                              <p className="text-gray-300 mb-4 text-sm leading-relaxed">{path.desc}</p>
                              
                              <div className="flex flex-wrap gap-2">
                                <Badge className="bg-green-600/20 text-green-300 border-green-600/50">
                                  💰 ${path.startingMoney} starting
                                </Badge>
                                <Badge className="bg-red-600/20 text-red-300 border-red-600/50">
                                  💳 ${path.effects.debt} debt
                                </Badge>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="flex justify-between">
                        <Button 
                          onClick={() => setCurrentTab('appearance')}
                          variant="outline"
                          className="bg-gray-800 border-gray-600 text-white hover:bg-gray-700"
                        >
                          ← Previous
                        </Button>
                        <Button 
                          onClick={() => setCurrentTab('traits')}
                          className="bg-green-600 hover:bg-green-700 text-white"
                          disabled={!selectedBackstory}
                        >
                          Next: Traits →
                        </Button>
                      </div>
                    </TabsContent>
                    
                    {/* Traits Tab */}
                    <TabsContent value="traits" className="space-y-6">
                      <div>
                        <div className="flex items-center justify-between mb-4">
                          <label className="text-white text-lg font-semibold">
                            Choose 2 Defining Traits
                          </label>
                          <Badge className="bg-blue-600 text-white px-3 py-1">
                            {selectedTraits.length}/2 Selected
                          </Badge>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {traitOptions.map((trait) => (
                            <div 
                              key={trait.name}
                              className={`p-5 rounded-xl cursor-pointer border-2 transition-all duration-200 ${
                                selectedTraits.includes(trait.name)
                                  ? 'bg-orange-600/20 border-orange-500 shadow-lg' 
                                  : selectedTraits.length >= 2
                                  ? 'bg-gray-800/30 border-gray-700 opacity-50 cursor-not-allowed'
                                  : 'bg-gray-800/50 border-gray-600 hover:bg-gray-700/50 hover:border-gray-500'
                              }`}
                              onClick={() => handleTraitToggle(trait.name)}
                            >
                              <div className="flex items-start justify-between mb-3">
                                <div className="flex items-center gap-3">
                                  <div className={`w-10 h-10 rounded-lg ${trait.color} flex items-center justify-center text-lg`}>
                                    {trait.icon}
                                  </div>
                                  <div>
                                    <h4 className="text-white font-bold">{trait.name}</h4>
                                    {selectedTraits.includes(trait.name) && 
                                      <CheckCircle className="w-5 h-5 text-orange-400 mt-1" />
                                    }
                                  </div>
                                </div>
                              </div>
                              <p className="text-gray-300 text-sm leading-relaxed">{trait.effect}</p>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="flex justify-between">
                        <Button 
                          onClick={() => setCurrentTab('backstory')}
                          variant="outline"
                          className="bg-gray-800 border-gray-600 text-white hover:bg-gray-700"
                        >
                          ← Previous
                        </Button>
                        <Button 
                          onClick={handleCreateCharacter}
                          className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-bold px-8"
                          disabled={!canProceed()}
                        >
                          <Play className="w-5 h-5 mr-2" />
                          Begin Career Journey
                          <Sparkles className="w-4 h-4 ml-2" />
                        </Button>
                      </div>
                    </TabsContent>
                  </Tabs>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}