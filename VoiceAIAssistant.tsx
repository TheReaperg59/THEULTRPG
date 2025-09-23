import { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { 
  Mic, MicOff, Volume2, VolumeX, Brain, Zap,
  MessageCircle, Settings, Activity, Target,
  Award, Star, Users, Eye, Shield, Headphones
} from 'lucide-react';

// ============================================================================
// 🎤 VOICE AI ASSISTANT v3.0 - HANDS-FREE GAMEPLAY 🎤
// ============================================================================

interface VoiceCommand {
  command: string;
  variations: string[];
  action: string;
  parameters?: string[];
  response: string;
  category: 'navigation' | 'gameplay' | 'information' | 'control';
}

interface VoiceResponse {
  text: string;
  action?: () => void;
  data?: any;
}

class VoiceAIEngine {
  private recognition: any = null;
  private synthesis: SpeechSynthesis;
  private isListening: boolean = false;
  private commands: VoiceCommand[] = [];
  
  constructor() {
    this.synthesis = window.speechSynthesis;
    this.initializeVoiceRecognition();
    this.initializeCommands();
  }
  
  private initializeVoiceRecognition(): void {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition;
      this.recognition = new SpeechRecognition();
      
      this.recognition.continuous = true;
      this.recognition.interimResults = true;
      this.recognition.lang = 'en-US';
      
      this.recognition.onstart = () => {
        this.isListening = true;
        console.log('🎤 Voice AI listening...');
      };
      
      this.recognition.onend = () => {
        this.isListening = false;
        console.log('🎤 Voice AI stopped listening');
      };
      
      this.recognition.onerror = (event: any) => {
        console.error('Voice recognition error:', event.error);
        this.isListening = false;
      };
    }
  }
  
  private initializeCommands(): void {
    this.commands = [
      // Navigation Commands
      {
        command: 'go to advanced systems',
        variations: ['open advanced systems', 'show advanced features', 'advanced mode'],
        action: 'navigate',
        parameters: ['advanced'],
        response: 'Opening Advanced Systems Suite with Neural AI, Economics, and Career progression.',
        category: 'navigation'
      },
      {
        command: 'open master control',
        variations: ['show master control', 'command center', 'master dashboard'],
        action: 'navigate',
        parameters: ['master'],
        response: 'Accessing Master Control Center with real-time system monitoring.',
        category: 'navigation'
      },
      {
        command: 'start career mode',
        variations: ['begin career', 'ultimate career', 'start working'],
        action: 'navigate',
        parameters: ['ultimate'],
        response: 'Starting Ultimate Career Experience with realistic shift progression.',
        category: 'navigation'
      },
      
      // Gameplay Commands
      {
        command: 'check my bank account',
        variations: ['show my money', 'bank balance', 'financial status'],
        action: 'query',
        parameters: ['finances'],
        response: 'Your total net worth is $97,000 across checking, savings, investment, and retirement accounts.',
        category: 'information'
      },
      {
        command: 'what is my performance',
        variations: ['check performance', 'how am I doing', 'performance rating'],
        action: 'query',
        parameters: ['performance'],
        response: 'Your current performance rating is excellent with strong guest satisfaction scores.',
        category: 'information'
      },
      {
        command: 'interact with NPC',
        variations: ['talk to guest', 'help customer', 'assist guest'],
        action: 'interact',
        parameters: ['npc'],
        response: 'Initiating guest interaction. Choose your response carefully as it affects relationships.',
        category: 'gameplay'
      },
      {
        command: 'transfer money',
        variations: ['move funds', 'transfer funds', 'move money'],
        action: 'banking',
        parameters: ['transfer'],
        response: 'Opening fund transfer interface. Specify source and destination accounts.',
        category: 'control'
      },
      
      // Information Commands
      {
        command: 'what are my skills',
        variations: ['show skills', 'skill levels', 'my abilities'],
        action: 'query',
        parameters: ['skills'],
        response: 'Your hospitality skills are developing well. Focus on communication and leadership for advancement.',
        category: 'information'
      },
      {
        command: 'career advancement',
        variations: ['promotion status', 'next level', 'career progress'],
        action: 'query',
        parameters: ['career'],
        response: 'You\'re progressing well toward your next promotion. Continue excellent performance for advancement.',
        category: 'information'
      },
      {
        command: 'help me',
        variations: ['what can you do', 'voice commands', 'assistance'],
        action: 'help',
        parameters: [],
        response: 'I can help you navigate the game, check your status, manage finances, and provide career guidance. Try saying "check my bank account" or "what is my performance".',
        category: 'information'
      },
      
      // Control Commands
      {
        command: 'pause game',
        variations: ['pause', 'stop', 'hold on'],
        action: 'control',
        parameters: ['pause'],
        response: 'Game paused. Say "resume game" to continue.',
        category: 'control'
      },
      {
        command: 'resume game',
        variations: ['continue', 'unpause', 'keep going'],
        action: 'control',
        parameters: ['resume'],
        response: 'Resuming your hotel career journey.',
        category: 'control'
      }
    ];
  }
  
  startListening(onCommand: (command: string, response: VoiceResponse) => void): void {
    if (!this.recognition) {
      console.warn('Voice recognition not supported');
      return;
    }
    
    this.recognition.onresult = (event: any) => {
      const transcript = event.results[event.results.length - 1][0].transcript.toLowerCase().trim();
      
      if (event.results[event.results.length - 1].isFinal) {
        const response = this.processCommand(transcript);
        if (response) {
          onCommand(transcript, response);
        }
      }
    };
    
    this.recognition.start();
  }
  
  stopListening(): void {
    if (this.recognition) {
      this.recognition.stop();
    }
  }
  
  private processCommand(transcript: string): VoiceResponse | null {
    const matchedCommand = this.commands.find(cmd => 
      cmd.command.includes(transcript) || 
      cmd.variations.some(variation => transcript.includes(variation.toLowerCase()))
    );
    
    if (matchedCommand) {
      return {
        text: matchedCommand.response,
        action: () => {
          console.log(`Executing voice command: ${matchedCommand.action}`, matchedCommand.parameters);
        },
        data: { 
          action: matchedCommand.action, 
          parameters: matchedCommand.parameters,
          category: matchedCommand.category
        }
      };
    }
    
    // Fallback AI response
    return {
      text: "I didn't understand that command. Try saying 'help me' to see what I can do.",
      data: { action: 'unknown', category: 'help' }
    };
  }
  
  speak(text: string, options: { rate?: number; pitch?: number; volume?: number } = {}): void {
    if (!this.synthesis) return;
    
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = options.rate || 1.0;
    utterance.pitch = options.pitch || 1.0;
    utterance.volume = options.volume || 0.8;
    
    // Use a professional voice if available
    const voices = this.synthesis.getVoices();
    const preferredVoice = voices.find(voice => 
      voice.name.includes('Google') || 
      voice.name.includes('Microsoft') ||
      voice.lang === 'en-US'
    );
    
    if (preferredVoice) {
      utterance.voice = preferredVoice;
    }
    
    this.synthesis.speak(utterance);
  }
  
  getAvailableCommands(): VoiceCommand[] {
    return this.commands;
  }
  
  isVoiceSupported(): boolean {
    return !!(this.recognition && this.synthesis);
  }
}

export function VoiceAIAssistant({ 
  onVoiceCommand,
  playerStats = {}
}: {
  onVoiceCommand?: (command: string, action: string, parameters?: string[]) => void;
  playerStats?: any;
}) {
  const [voiceEngine] = useState(() => new VoiceAIEngine());
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [lastCommand, setLastCommand] = useState<string>('');
  const [lastResponse, setLastResponse] = useState<string>('');
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const isSupported = voiceEngine.isVoiceSupported();
  const commands = voiceEngine.getAvailableCommands();
  const filteredCommands = selectedCategory === 'all' 
    ? commands 
    : commands.filter(cmd => cmd.category === selectedCategory);

  const startVoiceControl = () => {
    if (!isSupported) {
      alert('Voice control not supported on this device');
      return;
    }
    
    setIsListening(true);
    voiceEngine.startListening((command, response) => {
      setLastCommand(command);
      setLastResponse(response.text);
      
      if (voiceEnabled) {
        setIsSpeaking(true);
        voiceEngine.speak(response.text);
        setTimeout(() => setIsSpeaking(false), response.text.length * 50);
      }
      
      if (onVoiceCommand && response.data) {
        onVoiceCommand(command, response.data.action, response.data.parameters);
      }
    });
  };

  const stopVoiceControl = () => {
    setIsListening(false);
    voiceEngine.stopListening();
  };

  const testVoiceResponse = (text: string) => {
    if (voiceEnabled) {
      setIsSpeaking(true);
      voiceEngine.speak(text);
      setTimeout(() => setIsSpeaking(false), text.length * 50);
    }
  };

  return (
    <div className="space-y-6">
      {/* Voice AI Header */}
      <Card className="bg-gradient-to-r from-blue-900/20 to-purple-900/20 border-blue-500/50 backdrop-blur-md">
        <CardHeader>
          <CardTitle className="text-white text-2xl flex items-center gap-2">
            <Mic className="w-6 h-6 text-blue-400" />
            Voice AI Assistant v3.0
            <Badge className="bg-blue-600/20 text-blue-300 border-blue-600 ml-2">
              HANDS-FREE
            </Badge>
          </CardTitle>
          <p className="text-blue-300">
            Revolutionary voice control for complete hands-free hotel simulation gameplay
          </p>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-gradient-to-br from-blue-600/20 to-cyan-600/20 rounded-lg border border-blue-500/30">
              <Headphones className="w-8 h-8 text-blue-400 mx-auto mb-2" />
              <div className="text-white font-semibold">Voice Support</div>
              <div className={`text-lg ${isSupported ? 'text-green-400' : 'text-red-400'}`}>
                {isSupported ? 'Available' : 'Not Supported'}
              </div>
            </div>
            
            <div className="text-center p-4 bg-gradient-to-br from-purple-600/20 to-pink-600/20 rounded-lg border border-purple-500/30">
              <Brain className="w-8 h-8 text-purple-400 mx-auto mb-2" />
              <div className="text-white font-semibold">AI Status</div>
              <div className={`text-lg ${isListening ? 'text-green-400' : 'text-gray-400'}`}>
                {isListening ? 'Listening' : 'Standby'}
              </div>
            </div>
            
            <div className="text-center p-4 bg-gradient-to-br from-green-600/20 to-blue-600/20 rounded-lg border border-green-500/30">
              <MessageCircle className="w-8 h-8 text-green-400 mx-auto mb-2" />
              <div className="text-white font-semibold">Commands</div>
              <div className="text-lg text-green-400">{commands.length}</div>
            </div>
            
            <div className="text-center p-4 bg-gradient-to-br from-yellow-600/20 to-orange-600/20 rounded-lg border border-yellow-500/30">
              <Activity className="w-8 h-8 text-yellow-400 mx-auto mb-2" />
              <div className="text-white font-semibold">Response Time</div>
              <div className="text-lg text-yellow-400">&lt;100ms</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Voice Control Interface */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="bg-black/80 border-blue-500/50">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Mic className="w-5 h-5" />
              Voice Control Center
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Voice Controls */}
            <div className="flex justify-center">
              <div className="relative">
                <Button
                  onClick={isListening ? stopVoiceControl : startVoiceControl}
                  disabled={!isSupported}
                  className={`w-24 h-24 rounded-full text-white transition-all ${
                    isListening 
                      ? 'bg-red-600 hover:bg-red-700 animate-pulse' 
                      : 'bg-blue-600 hover:bg-blue-700'
                  }`}
                >
                  {isListening ? (
                    <MicOff className="w-8 h-8" />
                  ) : (
                    <Mic className="w-8 h-8" />
                  )}
                </Button>
                
                {isListening && (
                  <div className="absolute -inset-2 border-4 border-blue-400 rounded-full animate-ping"></div>
                )}
              </div>
            </div>
            
            <div className="text-center">
              <div className="text-white font-semibold mb-2">
                {isListening ? '🎤 Listening for commands...' : '🎤 Tap to activate voice control'}
              </div>
              <div className="text-gray-400 text-sm">
                {isSupported ? 'Say "help me" to see available commands' : 'Voice control not available on this device'}
              </div>
            </div>
            
            {/* Voice Settings */}
            <div className="border-t border-gray-700 pt-4">
              <h4 className="text-white font-semibold mb-3">Voice Settings</h4>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-gray-300">Voice Responses:</span>
                  <Button
                    onClick={() => setVoiceEnabled(!voiceEnabled)}
                    className={voiceEnabled ? 'bg-green-600 hover:bg-green-700' : 'bg-gray-600 hover:bg-gray-700'}
                    size="sm"
                  >
                    {voiceEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
                    {voiceEnabled ? 'ON' : 'OFF'}
                  </Button>
                </div>
                
                <div className="flex gap-2">
                  <Button
                    onClick={() => testVoiceResponse('Voice AI Assistant is ready to help you manage your hotel career.')}
                    disabled={!voiceEnabled || isSpeaking}
                    className="bg-purple-600 hover:bg-purple-700 flex-1"
                    size="sm"
                  >
                    Test Voice
                  </Button>
                  
                  <Button
                    onClick={() => testVoiceResponse('Welcome to the ultimate hotel simulation RPG with neural AI, realistic banking, and immersive VR AR experiences.')}
                    disabled={!voiceEnabled || isSpeaking}
                    className="bg-blue-600 hover:bg-blue-700 flex-1"
                    size="sm"
                  >
                    Demo Speech
                  </Button>
                </div>
              </div>
            </div>
            
            {/* Recent Activity */}
            {lastCommand && (
              <div className="border-t border-gray-700 pt-4">
                <h4 className="text-white font-semibold mb-3">Recent Activity</h4>
                <div className="space-y-2">
                  <div className="bg-blue-600/10 p-3 rounded-lg border border-blue-500/30">
                    <div className="text-blue-400 text-sm font-medium">You said:</div>
                    <div className="text-white">"{lastCommand}"</div>
                  </div>
                  <div className="bg-green-600/10 p-3 rounded-lg border border-green-500/30">
                    <div className="text-green-400 text-sm font-medium">AI responded:</div>
                    <div className="text-white text-sm">{lastResponse}</div>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Available Commands */}
        <Card className="bg-black/80 border-purple-500/50">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <MessageCircle className="w-5 h-5" />
              Available Voice Commands
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex gap-2 mb-4">
              {['all', 'navigation', 'gameplay', 'information', 'control'].map(category => (
                <Button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`${
                    selectedCategory === category
                      ? 'bg-purple-600 text-white'
                      : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                  }`}
                  size="sm"
                >
                  {category.charAt(0).toUpperCase() + category.slice(1)}
                </Button>
              ))}
            </div>
            
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {filteredCommands.map((cmd, index) => (
                <div key={index} className="bg-gray-800/50 p-3 rounded-lg border border-gray-600">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-white font-medium">"{cmd.command}"</span>
                    <Badge className={`${
                      cmd.category === 'navigation' ? 'bg-blue-600/20 text-blue-300 border-blue-600' :
                      cmd.category === 'gameplay' ? 'bg-green-600/20 text-green-300 border-green-600' :
                      cmd.category === 'information' ? 'bg-purple-600/20 text-purple-300 border-purple-600' :
                      'bg-yellow-600/20 text-yellow-300 border-yellow-600'
                    }`}>
                      {cmd.category}
                    </Badge>
                  </div>
                  
                  <div className="text-gray-400 text-sm mb-2">
                    Also try: {cmd.variations.slice(0, 2).map(v => `"${v}"`).join(', ')}
                  </div>
                  
                  <div className="text-gray-300 text-sm italic">
                    Response: "{cmd.response}"
                  </div>
                  
                  <Button
                    onClick={() => testVoiceResponse(cmd.response)}
                    disabled={!voiceEnabled || isSpeaking}
                    className="mt-2 bg-blue-600 hover:bg-blue-700"
                    size="sm"
                  >
                    <Volume2 className="w-3 h-3 mr-1" />
                    Test Response
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Voice AI Status */}
      {isListening && (
        <Card className="bg-gradient-to-r from-blue-900/30 to-purple-900/30 border-blue-500/50 backdrop-blur-md">
          <CardContent className="p-6">
            <div className="flex items-center justify-center space-x-4">
              <div className="relative">
                <Mic className="w-8 h-8 text-blue-400 animate-pulse" />
                <div className="absolute -inset-2 border-2 border-blue-400 rounded-full animate-ping"></div>
              </div>
              <div className="text-center">
                <div className="text-white text-xl font-bold">Voice AI Listening</div>
                <div className="text-blue-300">Say a command or "help me" for assistance</div>
              </div>
            </div>
            
            <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div className="text-center">
                <div className="text-gray-400">Try saying:</div>
                <div className="text-blue-400">"Check my bank account"</div>
              </div>
              <div className="text-center">
                <div className="text-gray-400">Or:</div>
                <div className="text-green-400">"What is my performance"</div>
              </div>
              <div className="text-center">
                <div className="text-gray-400">Or:</div>
                <div className="text-purple-400">"Go to advanced systems"</div>
              </div>
              <div className="text-center">
                <div className="text-gray-400">Or:</div>
                <div className="text-yellow-400">"Help me"</div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

export default VoiceAIAssistant;