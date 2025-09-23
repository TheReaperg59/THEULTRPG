import React, { createContext, useContext, useState, useEffect, useRef } from 'react';

// ============================================================================
// 🎵 ULTRA ENHANCED AUDIO SYSTEM
// ============================================================================

interface AudioSettings {
  masterVolume: number;
  musicVolume: number;
  sfxVolume: number;
  ambientVolume: number;
  voiceVolume: number;
  isMuted: boolean;
  currentTrack?: string;
  audioQuality: 'low' | 'medium' | 'high';
}

interface AudioContextType {
  settings: AudioSettings;
  updateSettings: (settings: Partial<AudioSettings>) => void;
  playSound: (soundId: string, options?: { volume?: number; loop?: boolean }) => void;
  playMusic: (trackId: string, options?: { fadeIn?: boolean; loop?: boolean }) => void;
  stopMusic: (fadeOut?: boolean) => void;
  playAmbient: (ambientId: string) => void;
  stopAmbient: () => void;
  playVoice: (textOrAudioId: string) => void;
  isPlaying: (trackId: string) => boolean;
}

const AudioContext = createContext<AudioContextType | null>(null);

// Audio file mappings (in production, these would be actual audio files)
const AUDIO_LIBRARY = {
  music: {
    'main-menu': { url: '/audio/music/main-menu-ambient.mp3', duration: 180 },
    'gameplay': { url: '/audio/music/hotel-ambience.mp3', duration: 240 },
    'character-creation': { url: '/audio/music/contemplative.mp3', duration: 120 },
    'achievement': { url: '/audio/music/success-fanfare.mp3', duration: 15 },
    'crisis': { url: '/audio/music/tension-building.mp3', duration: 90 },
    'victory': { url: '/audio/music/triumphant.mp3', duration: 30 }
  },
  sfx: {
    'button-click': { url: '/audio/sfx/button-click.mp3' },
    'button-hover': { url: '/audio/sfx/button-hover.mp3' },
    'notification': { url: '/audio/sfx/notification.mp3' },
    'achievement-unlock': { url: '/audio/sfx/achievement.mp3' },
    'level-up': { url: '/audio/sfx/level-up.mp3' },
    'error': { url: '/audio/sfx/error.mp3' },
    'success': { url: '/audio/sfx/success.mp3' },
    'phone-ring': { url: '/audio/sfx/phone-ring.mp3' },
    'typing': { url: '/audio/sfx/typing.mp3' },
    'cash-register': { url: '/audio/sfx/cash-register.mp3' },
    'door-open': { url: '/audio/sfx/door-open.mp3' },
    'elevator-ding': { url: '/audio/sfx/elevator-ding.mp3' }
  },
  ambient: {
    'hotel-lobby': { url: '/audio/ambient/hotel-lobby.mp3' },
    'office-quiet': { url: '/audio/ambient/office-quiet.mp3' },
    'city-night': { url: '/audio/ambient/city-night.mp3' },
    'rain': { url: '/audio/ambient/rain.mp3' },
    'busy-hotel': { url: '/audio/ambient/busy-hotel.mp3' }
  },
  voice: {
    'welcome': { url: '/audio/voice/welcome.mp3' },
    'tutorial-intro': { url: '/audio/voice/tutorial-intro.mp3' },
    'achievement-congratulations': { url: '/audio/voice/achievement-congratulations.mp3' }
  }
};

// Web Audio API enhanced audio manager
class EnhancedAudioManager {
  private audioContext: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private musicGain: GainNode | null = null;
  private sfxGain: GainNode | null = null;
  private ambientGain: GainNode | null = null;
  private voiceGain: GainNode | null = null;
  
  private audioBuffers: Map<string, AudioBuffer> = new Map();
  private activeSources: Map<string, AudioBufferSourceNode> = new Map();
  private currentMusic: string | null = null;
  private currentAmbient: string | null = null;
  
  private settings: AudioSettings = {
    masterVolume: 0.7,
    musicVolume: 0.6,
    sfxVolume: 0.8,
    ambientVolume: 0.5,
    voiceVolume: 0.9,
    isMuted: false,
    audioQuality: 'high'
  };

  async initialize() {
    try {
      this.audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      
      // Create gain nodes for different audio categories
      this.masterGain = this.audioContext.createGain();
      this.musicGain = this.audioContext.createGain();
      this.sfxGain = this.audioContext.createGain();
      this.ambientGain = this.audioContext.createGain();
      this.voiceGain = this.audioContext.createGain();
      
      // Connect gain nodes
      this.musicGain.connect(this.masterGain);
      this.sfxGain.connect(this.masterGain);
      this.ambientGain.connect(this.masterGain);
      this.voiceGain.connect(this.masterGain);
      this.masterGain.connect(this.audioContext.destination);
      
      // Set initial volumes
      this.updateVolumes();
      
      // Preload critical audio files
      await this.preloadAudio();
      
      console.log('Enhanced Audio System initialized');
    } catch (error) {
      console.error('Failed to initialize audio system:', error);
    }
  }

  private async preloadAudio() {
    const criticalSounds = [
      'sfx/button-click',
      'sfx/button-hover',
      'sfx/notification',
      'music/main-menu'
    ];

    for (const soundPath of criticalSounds) {
      try {
        await this.loadAudioBuffer(soundPath);
      } catch (error) {
        console.warn(`Failed to preload ${soundPath}:`, error);
      }
    }
  }

  private async loadAudioBuffer(audioPath: string): Promise<AudioBuffer | null> {
    if (!this.audioContext) return null;
    
    if (this.audioBuffers.has(audioPath)) {
      return this.audioBuffers.get(audioPath)!;
    }

    try {
      // In a real implementation, this would fetch the actual audio file
      // For now, we'll create a synthetic audio buffer
      const buffer = this.createSyntheticAudio(audioPath);
      this.audioBuffers.set(audioPath, buffer);
      return buffer;
    } catch (error) {
      console.error(`Failed to load audio: ${audioPath}`, error);
      return null;
    }
  }

  private createSyntheticAudio(audioPath: string): AudioBuffer {
    if (!this.audioContext) throw new Error('Audio context not initialized');
    
    // Create synthetic audio for demo purposes
    const duration = audioPath.includes('music') ? 2 : 0.5;
    const sampleRate = this.audioContext.sampleRate;
    const frameCount = sampleRate * duration;
    const buffer = this.audioContext.createBuffer(2, frameCount, sampleRate);
    
    // Generate different types of synthetic audio based on the path
    if (audioPath.includes('button-click')) {
      this.generateClickSound(buffer);
    } else if (audioPath.includes('notification')) {
      this.generateNotificationSound(buffer);
    } else if (audioPath.includes('music')) {
      this.generateAmbientMusic(buffer);
    } else {
      this.generateGenericTone(buffer, 440); // A4 note
    }
    
    return buffer;
  }

  private generateClickSound(buffer: AudioBuffer) {
    const channel1 = buffer.getChannelData(0);
    const channel2 = buffer.getChannelData(1);
    
    for (let i = 0; i < buffer.length; i++) {
      const t = i / buffer.sampleRate;
      const envelope = Math.exp(-t * 10);
      const frequency = 800 + 400 * Math.exp(-t * 20);
      const sample = Math.sin(2 * Math.PI * frequency * t) * envelope * 0.3;
      
      channel1[i] = sample;
      channel2[i] = sample;
    }
  }

  private generateNotificationSound(buffer: AudioBuffer) {
    const channel1 = buffer.getChannelData(0);
    const channel2 = buffer.getChannelData(1);
    
    for (let i = 0; i < buffer.length; i++) {
      const t = i / buffer.sampleRate;
      const envelope = Math.exp(-t * 5);
      const freq1 = 523.25; // C5
      const freq2 = 659.25; // E5
      const sample = (Math.sin(2 * Math.PI * freq1 * t) + Math.sin(2 * Math.PI * freq2 * t)) * envelope * 0.2;
      
      channel1[i] = sample;
      channel2[i] = sample;
    }
  }

  private generateAmbientMusic(buffer: AudioBuffer) {
    const channel1 = buffer.getChannelData(0);
    const channel2 = buffer.getChannelData(1);
    
    for (let i = 0; i < buffer.length; i++) {
      const t = i / buffer.sampleRate;
      
      // Create a simple ambient pad sound
      const freq1 = 220; // A3
      const freq2 = 277.18; // C#4
      const freq3 = 329.63; // E4
      
      const lfo = Math.sin(2 * Math.PI * 0.5 * t) * 0.1 + 1;
      const sample = (
        Math.sin(2 * Math.PI * freq1 * t) * 0.3 +
        Math.sin(2 * Math.PI * freq2 * t) * 0.2 +
        Math.sin(2 * Math.PI * freq3 * t) * 0.1
      ) * lfo * 0.1;
      
      channel1[i] = sample;
      channel2[i] = sample;
    }
  }

  private generateGenericTone(buffer: AudioBuffer, frequency: number) {
    const channel1 = buffer.getChannelData(0);
    const channel2 = buffer.getChannelData(1);
    
    for (let i = 0; i < buffer.length; i++) {
      const t = i / buffer.sampleRate;
      const envelope = Math.exp(-t * 3);
      const sample = Math.sin(2 * Math.PI * frequency * t) * envelope * 0.2;
      
      channel1[i] = sample;
      channel2[i] = sample;
    }
  }

  updateSettings(newSettings: Partial<AudioSettings>) {
    this.settings = { ...this.settings, ...newSettings };
    this.updateVolumes();
    
    // Save settings to localStorage
    localStorage.setItem('audioSettings', JSON.stringify(this.settings));
  }

  private updateVolumes() {
    if (!this.masterGain) return;
    
    const masterVol = this.settings.isMuted ? 0 : this.settings.masterVolume;
    
    this.masterGain.gain.value = masterVol;
    if (this.musicGain) this.musicGain.gain.value = this.settings.musicVolume;
    if (this.sfxGain) this.sfxGain.gain.value = this.settings.sfxVolume;
    if (this.ambientGain) this.ambientGain.gain.value = this.settings.ambientVolume;
    if (this.voiceGain) this.voiceGain.gain.value = this.settings.voiceVolume;
  }

  async playSound(soundId: string, options: { volume?: number; loop?: boolean } = {}) {
    if (!this.audioContext || this.settings.isMuted) return;
    
    const buffer = await this.loadAudioBuffer(`sfx/${soundId}`);
    if (!buffer) return;
    
    const source = this.audioContext.createBufferSource();
    const gainNode = this.audioContext.createGain();
    
    source.buffer = buffer;
    source.connect(gainNode);
    gainNode.connect(this.sfxGain!);
    
    gainNode.gain.value = options.volume ?? 1;
    source.loop = options.loop ?? false;
    
    source.start();
    
    // Clean up after playback
    source.onended = () => {
      source.disconnect();
      gainNode.disconnect();
    };
  }

  async playMusic(trackId: string, options: { fadeIn?: boolean; loop?: boolean } = {}) {
    if (!this.audioContext || this.settings.isMuted) return;
    
    // Stop current music
    if (this.currentMusic) {
      this.stopMusic();
    }
    
    const buffer = await this.loadAudioBuffer(`music/${trackId}`);
    if (!buffer) return;
    
    const source = this.audioContext.createBufferSource();
    const gainNode = this.audioContext.createGain();
    
    source.buffer = buffer;
    source.connect(gainNode);
    gainNode.connect(this.musicGain!);
    
    source.loop = options.loop ?? true;
    
    // Fade in if requested
    if (options.fadeIn) {
      gainNode.gain.value = 0;
      gainNode.gain.linearRampToValueAtTime(1, this.audioContext.currentTime + 2);
    } else {
      gainNode.gain.value = 1;
    }
    
    source.start();
    this.activeSources.set(`music/${trackId}`, source);
    this.currentMusic = trackId;
    
    source.onended = () => {
      this.activeSources.delete(`music/${trackId}`);
      if (this.currentMusic === trackId) {
        this.currentMusic = null;
      }
    };
  }

  stopMusic(fadeOut: boolean = false) {
    if (!this.currentMusic || !this.audioContext) return;
    
    const source = this.activeSources.get(`music/${this.currentMusic}`);
    if (!source) return;
    
    if (fadeOut) {
      const gainNode = this.audioContext.createGain();
      source.connect(gainNode);
      gainNode.connect(this.musicGain!);
      gainNode.gain.value = 1;
      gainNode.gain.linearRampToValueAtTime(0, this.audioContext.currentTime + 1);
      
      setTimeout(() => {
        source.stop();
      }, 1000);
    } else {
      source.stop();
    }
    
    this.activeSources.delete(`music/${this.currentMusic}`);
    this.currentMusic = null;
  }

  async playAmbient(ambientId: string) {
    if (!this.audioContext || this.settings.isMuted) return;
    
    // Stop current ambient
    if (this.currentAmbient) {
      this.stopAmbient();
    }
    
    const buffer = await this.loadAudioBuffer(`ambient/${ambientId}`);
    if (!buffer) return;
    
    const source = this.audioContext.createBufferSource();
    source.buffer = buffer;
    source.connect(this.ambientGain!);
    source.loop = true;
    
    source.start();
    this.activeSources.set(`ambient/${ambientId}`, source);
    this.currentAmbient = ambientId;
  }

  stopAmbient() {
    if (!this.currentAmbient) return;
    
    const source = this.activeSources.get(`ambient/${this.currentAmbient}`);
    if (source) {
      source.stop();
      this.activeSources.delete(`ambient/${this.currentAmbient}`);
    }
    
    this.currentAmbient = null;
  }

  async playVoice(textOrAudioId: string) {
    if (!this.audioContext || this.settings.isMuted) return;
    
    // If it's a text string, use speech synthesis
    if (!textOrAudioId.startsWith('voice/')) {
      this.speakText(textOrAudioId);
      return;
    }
    
    const buffer = await this.loadAudioBuffer(textOrAudioId);
    if (!buffer) return;
    
    const source = this.audioContext.createBufferSource();
    source.buffer = buffer;
    source.connect(this.voiceGain!);
    
    source.start();
  }

  private speakText(text: string) {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.volume = this.settings.voiceVolume * this.settings.masterVolume;
      utterance.rate = 0.9;
      utterance.pitch = 1;
      
      // Try to use a professional-sounding voice
      const voices = speechSynthesis.getVoices();
      const preferredVoice = voices.find(voice => 
        voice.name.includes('Professional') || 
        voice.name.includes('Premium') ||
        voice.lang.startsWith('en')
      );
      
      if (preferredVoice) {
        utterance.voice = preferredVoice;
      }
      
      speechSynthesis.speak(utterance);
    }
  }

  isPlaying(trackId: string): boolean {
    return this.activeSources.has(trackId) || 
           this.currentMusic === trackId.replace('music/', '') ||
           this.currentAmbient === trackId.replace('ambient/', '');
  }

  getSettings(): AudioSettings {
    return { ...this.settings };
  }
}

// Audio Provider Component
export function EnhancedAudioProvider({ children }: { children: React.ReactNode }) {
  const [audioManager] = useState(() => new EnhancedAudioManager());
  const [settings, setSettings] = useState<AudioSettings>(() => {
    const saved = localStorage.getItem('audioSettings');
    return saved ? JSON.parse(saved) : audioManager.getSettings();
  });

  useEffect(() => {
    audioManager.initialize();
    audioManager.updateSettings(settings);
  }, []);

  const updateSettings = (newSettings: Partial<AudioSettings>) => {
    const updated = { ...settings, ...newSettings };
    setSettings(updated);
    audioManager.updateSettings(updated);
  };

  const contextValue: AudioContextType = {
    settings,
    updateSettings,
    playSound: (soundId, options) => audioManager.playSound(soundId, options),
    playMusic: (trackId, options) => audioManager.playMusic(trackId, options),
    stopMusic: (fadeOut) => audioManager.stopMusic(fadeOut),
    playAmbient: (ambientId) => audioManager.playAmbient(ambientId),
    stopAmbient: () => audioManager.stopAmbient(),
    playVoice: (textOrAudioId) => audioManager.playVoice(textOrAudioId),
    isPlaying: (trackId) => audioManager.isPlaying(trackId)
  };

  return (
    <AudioContext.Provider value={contextValue}>
      {children}
    </AudioContext.Provider>
  );
}

// Hook to use the enhanced audio system
export function useEnhancedAudio() {
  const context = useContext(AudioContext);
  if (!context) {
    throw new Error('useEnhancedAudio must be used within EnhancedAudioProvider');
  }
  return context;
}

// Audio Control Panel Component
export function AudioControlPanel() {
  const { settings, updateSettings } = useEnhancedAudio();

  return (
    <div className="bg-gray-800/90 backdrop-blur-md rounded-xl p-6 space-y-6">
      <h3 className="text-xl font-bold text-white mb-4">Audio Settings</h3>
      
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Master Volume
          </label>
          <input
            type="range"
            min="0"
            max="1"
            step="0.1"
            value={settings.masterVolume}
            onChange={(e) => updateSettings({ masterVolume: parseFloat(e.target.value) })}
            className="w-full accent-purple-500"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Music Volume
          </label>
          <input
            type="range"
            min="0"
            max="1"
            step="0.1"
            value={settings.musicVolume}
            onChange={(e) => updateSettings({ musicVolume: parseFloat(e.target.value) })}
            className="w-full accent-blue-500"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Sound Effects
          </label>
          <input
            type="range"
            min="0"
            max="1"
            step="0.1"
            value={settings.sfxVolume}
            onChange={(e) => updateSettings({ sfxVolume: parseFloat(e.target.value) })}
            className="w-full accent-green-500"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Ambient Sounds
          </label>
          <input
            type="range"
            min="0"
            max="1"
            step="0.1"
            value={settings.ambientVolume}
            onChange={(e) => updateSettings({ ambientVolume: parseFloat(e.target.value) })}
            className="w-full accent-teal-500"
          />
        </div>
        
        <div className="flex items-center justify-between">
          <label className="text-sm font-medium text-gray-300">
            Mute All Audio
          </label>
          <input
            type="checkbox"
            checked={settings.isMuted}
            onChange={(e) => updateSettings({ isMuted: e.target.checked })}
            className="accent-red-500"
          />
        </div>
      </div>
    </div>
  );
}