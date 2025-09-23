import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Switch } from './ui/switch';
import { Slider } from './ui/slider';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { useSound } from './SoundEffects';
import { 
  Volume2, VolumeX, Monitor, Palette, Gamepad2, Brain, 
  Settings, Save, RotateCcw, HelpCircle, Info, 
  Accessibility, Globe, Shield, Zap
} from 'lucide-react';

export function GameSettings({ onClose }: { onClose: () => void }) {
  const sound = useSound();
  const [soundEnabled, setSoundEnabled] = useState(sound.isEnabled());
  const [volume, setVolume] = useState([50]);
  const [selectedTab, setSelectedTab] = useState('audio');
  
  // Graphics settings
  const [graphics, setGraphics] = useState({
    quality: 'high',
    effects: true,
    animations: true,
    ultraMode: false,
    frameRate: 60
  });
  
  // Gameplay settings
  const [gameplay, setGameplay] = useState({
    autoSave: true,
    pauseOnFocus: true,
    difficulty: 'normal',
    hints: true,
    fastMode: false
  });
  
  // Accessibility settings
  const [accessibility, setAccessibility] = useState({
    colorBlind: false,
    highContrast: false,
    largeText: false,
    reducedMotion: false,
    subtitles: true
  });

  const handleSoundToggle = () => {
    sound.toggle();
    setSoundEnabled(!soundEnabled);
    if (!soundEnabled) {
      sound.click();
    }
  };

  const handleVolumeChange = (newVolume: number[]) => {
    setVolume(newVolume);
    // Apply volume change to sound system
  };

  const resetToDefaults = () => {
    setSoundEnabled(true);
    setVolume([50]);
    setGraphics({
      quality: 'high',
      effects: true,
      animations: true,
      ultraMode: false,
      frameRate: 60
    });
    setGameplay({
      autoSave: true,
      pauseOnFocus: true,
      difficulty: 'normal',
      hints: true,
      fastMode: false
    });
    setAccessibility({
      colorBlind: false,
      highContrast: false,
      largeText: false,
      reducedMotion: false,
      subtitles: true
    });
    sound.success();
  };

  const saveSettings = () => {
    // Save to localStorage or backend
    localStorage.setItem('gameSettings', JSON.stringify({
      sound: soundEnabled,
      volume: volume[0],
      graphics,
      gameplay,
      accessibility
    }));
    sound.success();
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-4xl max-h-[90vh] overflow-hidden bg-black/95 border-gray-600/50 backdrop-blur-xl">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-white text-2xl flex items-center gap-2">
              <Settings className="w-6 h-6" />
              Game Settings
            </CardTitle>
            <div className="flex gap-2">
              <Button onClick={resetToDefaults} variant="outline" className="bg-gray-800 border-gray-600 text-gray-300">
                <RotateCcw className="w-4 h-4 mr-2" />
                Reset
              </Button>
              <Button onClick={saveSettings} className="bg-green-600 hover:bg-green-700 text-white">
                <Save className="w-4 h-4 mr-2" />
                Save
              </Button>
              <Button onClick={onClose} variant="outline" className="bg-red-800 border-red-600 text-red-300">
                Close
              </Button>
            </div>
          </div>
        </CardHeader>
        
        <CardContent className="overflow-y-auto max-h-[70vh]">
          <Tabs value={selectedTab} onValueChange={setSelectedTab} className="w-full">
            <TabsList className="grid w-full grid-cols-5 bg-gray-800 mb-6">
              <TabsTrigger value="audio" className="text-white data-[state=active]:bg-blue-600">
                <Volume2 className="w-4 h-4 mr-2" />
                Audio
              </TabsTrigger>
              <TabsTrigger value="graphics" className="text-white data-[state=active]:bg-blue-600">
                <Monitor className="w-4 h-4 mr-2" />
                Graphics
              </TabsTrigger>
              <TabsTrigger value="gameplay" className="text-white data-[state=active]:bg-blue-600">
                <Gamepad2 className="w-4 h-4 mr-2" />
                Gameplay
              </TabsTrigger>
              <TabsTrigger value="accessibility" className="text-white data-[state=active]:bg-blue-600">
                <Accessibility className="w-4 h-4 mr-2" />
                Accessibility
              </TabsTrigger>
              <TabsTrigger value="about" className="text-white data-[state=active]:bg-blue-600">
                <Info className="w-4 h-4 mr-2" />
                About
              </TabsTrigger>
            </TabsList>

            <TabsContent value="audio" className="space-y-6">
              <Card className="bg-gray-800/50 border-gray-600">
                <CardHeader>
                  <CardTitle className="text-white text-lg">Audio Settings</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      {soundEnabled ? <Volume2 className="w-5 h-5 text-blue-400" /> : <VolumeX className="w-5 h-5 text-red-400" />}
                      <div>
                        <h4 className="text-white">Sound Effects</h4>
                        <p className="text-gray-400 text-sm">Enable game sound effects and notifications</p>
                      </div>
                    </div>
                    <Switch checked={soundEnabled} onCheckedChange={handleSoundToggle} />
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h4 className="text-white">Master Volume</h4>
                      <Badge className="bg-gray-700 text-gray-300">{volume[0]}%</Badge>
                    </div>
                    <Slider
                      value={volume}
                      onValueChange={handleVolumeChange}
                      max={100}
                      step={1}
                      className="w-full"
                      disabled={!soundEnabled}
                    />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <Button 
                      onClick={() => sound.click()} 
                      disabled={!soundEnabled}
                      className="bg-blue-600 hover:bg-blue-700 text-white"
                    >
                      Test Click Sound
                    </Button>
                    <Button 
                      onClick={() => sound.achievement()} 
                      disabled={!soundEnabled}
                      className="bg-yellow-600 hover:bg-yellow-700 text-white"
                    >
                      Test Achievement
                    </Button>
                    <Button 
                      onClick={() => sound.success()} 
                      disabled={!soundEnabled}
                      className="bg-green-600 hover:bg-green-700 text-white"
                    >
                      Test Success
                    </Button>
                    <Button 
                      onClick={() => sound.error()} 
                      disabled={!soundEnabled}
                      className="bg-red-600 hover:bg-red-700 text-white"
                    >
                      Test Error
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="graphics" className="space-y-6">
              <Card className="bg-gray-800/50 border-gray-600">
                <CardHeader>
                  <CardTitle className="text-white text-lg">Graphics & Performance</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <div>
                      <h4 className="text-white mb-3">Graphics Quality</h4>
                      <div className="grid grid-cols-3 gap-2">
                        {['low', 'medium', 'high'].map((quality) => (
                          <Button
                            key={quality}
                            onClick={() => setGraphics({ ...graphics, quality })}
                            className={`${
                              graphics.quality === quality
                                ? 'bg-blue-600 text-white'
                                : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                            }`}
                          >
                            {quality.charAt(0).toUpperCase() + quality.slice(1)}
                          </Button>
                        ))}
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="text-white">Visual Effects</h4>
                          <p className="text-gray-400 text-sm">Particle effects, shadows</p>
                        </div>
                        <Switch 
                          checked={graphics.effects} 
                          onCheckedChange={(checked) => setGraphics({ ...graphics, effects: checked })} 
                        />
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="text-white">Animations</h4>
                          <p className="text-gray-400 text-sm">UI transitions, effects</p>
                        </div>
                        <Switch 
                          checked={graphics.animations} 
                          onCheckedChange={(checked) => setGraphics({ ...graphics, animations: checked })} 
                        />
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="text-white">Ultra Mode</h4>
                          <p className="text-gray-400 text-sm">Enhanced visuals</p>
                        </div>
                        <Switch 
                          checked={graphics.ultraMode} 
                          onCheckedChange={(checked) => setGraphics({ ...graphics, ultraMode: checked })} 
                        />
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="gameplay" className="space-y-6">
              <Card className="bg-gray-800/50 border-gray-600">
                <CardHeader>
                  <CardTitle className="text-white text-lg">Gameplay Options</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <div>
                      <h4 className="text-white mb-3">Difficulty Level</h4>
                      <div className="grid grid-cols-3 gap-2">
                        {['easy', 'normal', 'hard'].map((difficulty) => (
                          <Button
                            key={difficulty}
                            onClick={() => setGameplay({ ...gameplay, difficulty })}
                            className={`${
                              gameplay.difficulty === difficulty
                                ? 'bg-blue-600 text-white'
                                : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                            }`}
                          >
                            {difficulty.charAt(0).toUpperCase() + difficulty.slice(1)}
                          </Button>
                        ))}
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="text-white">Auto Save</h4>
                          <p className="text-gray-400 text-sm">Automatic progress saving</p>
                        </div>
                        <Switch 
                          checked={gameplay.autoSave} 
                          onCheckedChange={(checked) => setGameplay({ ...gameplay, autoSave: checked })} 
                        />
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="text-white">Pause on Focus Loss</h4>
                          <p className="text-gray-400 text-sm">Pause when tab is inactive</p>
                        </div>
                        <Switch 
                          checked={gameplay.pauseOnFocus} 
                          onCheckedChange={(checked) => setGameplay({ ...gameplay, pauseOnFocus: checked })} 
                        />
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="text-white">Show Hints</h4>
                          <p className="text-gray-400 text-sm">Display helpful tips</p>
                        </div>
                        <Switch 
                          checked={gameplay.hints} 
                          onCheckedChange={(checked) => setGameplay({ ...gameplay, hints: checked })} 
                        />
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="text-white">Fast Mode</h4>
                          <p className="text-gray-400 text-sm">Accelerated gameplay</p>
                        </div>
                        <Switch 
                          checked={gameplay.fastMode} 
                          onCheckedChange={(checked) => setGameplay({ ...gameplay, fastMode: checked })} 
                        />
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="accessibility" className="space-y-6">
              <Card className="bg-gray-800/50 border-gray-600">
                <CardHeader>
                  <CardTitle className="text-white text-lg">Accessibility Options</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="text-white">Colorblind Support</h4>
                        <p className="text-gray-400 text-sm">Enhanced color patterns</p>
                      </div>
                      <Switch 
                        checked={accessibility.colorBlind} 
                        onCheckedChange={(checked) => setAccessibility({ ...accessibility, colorBlind: checked })} 
                      />
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="text-white">High Contrast</h4>
                        <p className="text-gray-400 text-sm">Improved visibility</p>
                      </div>
                      <Switch 
                        checked={accessibility.highContrast} 
                        onCheckedChange={(checked) => setAccessibility({ ...accessibility, highContrast: checked })} 
                      />
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="text-white">Large Text</h4>
                        <p className="text-gray-400 text-sm">Increased font size</p>
                      </div>
                      <Switch 
                        checked={accessibility.largeText} 
                        onCheckedChange={(checked) => setAccessibility({ ...accessibility, largeText: checked })} 
                      />
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="text-white">Reduced Motion</h4>
                        <p className="text-gray-400 text-sm">Minimize animations</p>
                      </div>
                      <Switch 
                        checked={accessibility.reducedMotion} 
                        onCheckedChange={(checked) => setAccessibility({ ...accessibility, reducedMotion: checked })} 
                      />
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="text-white">Subtitles</h4>
                        <p className="text-gray-400 text-sm">Text for audio cues</p>
                      </div>
                      <Switch 
                        checked={accessibility.subtitles} 
                        onCheckedChange={(checked) => setAccessibility({ ...accessibility, subtitles: checked })} 
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="about" className="space-y-6">
              <Card className="bg-gradient-to-br from-purple-600/20 to-blue-600/20 border-purple-500/50">
                <CardHeader>
                  <CardTitle className="text-white text-xl flex items-center gap-2">
                    <Brain className="w-6 h-6 text-purple-400" />
                    Check-in Life: Ultra Edition
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <h4 className="text-purple-400 mb-2">Game Version</h4>
                      <p className="text-white">v10.0.0 - Ultra Edition</p>
                    </div>
                    <div>
                      <h4 className="text-purple-400 mb-2">AI Engine</h4>
                      <p className="text-white">Neural Network v3.0</p>
                    </div>
                    <div>
                      <h4 className="text-purple-400 mb-2">Features</h4>
                      <p className="text-white">122 Advanced Systems</p>
                    </div>
                    <div>
                      <h4 className="text-purple-400 mb-2">Platform</h4>
                      <p className="text-white">Web Progressive App</p>
                    </div>
                  </div>
                  
                  <div className="p-4 bg-blue-600/10 border border-blue-500/30 rounded">
                    <h4 className="text-blue-400 mb-2 flex items-center gap-2">
                      <Zap className="w-4 h-4" />
                      What's New in Ultra Edition
                    </h4>
                    <ul className="text-blue-300 text-sm space-y-1">
                      <li>• Revolutionary AI Learning Engine</li>
                      <li>• 122 Advanced Features System</li>
                      <li>• Ultra Mode with Enhanced Graphics</li>
                      <li>• Dynamic Weather & Economic Systems</li>
                      <li>• Advanced Relationship AI</li>
                      <li>• Real-time Sound Effects</li>
                      <li>• Comprehensive Analytics Dashboard</li>
                    </ul>
                  </div>
                  
                  <div className="text-center p-4 bg-gray-800/50 rounded">
                    <p className="text-gray-300 text-sm">
                      Created by Caleb Castillo • Enhanced by AI
                    </p>
                    <p className="text-gray-400 text-xs mt-1">
                      The most advanced career simulation ever created
                    </p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}