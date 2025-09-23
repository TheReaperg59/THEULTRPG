// Simple sound effects using Web Audio API
class SoundSystem {
  private static instance: SoundSystem;
  private audioContext: AudioContext | null = null;
  private enabled: boolean = true;

  static getInstance(): SoundSystem {
    if (!SoundSystem.instance) {
      SoundSystem.instance = new SoundSystem();
    }
    return SoundSystem.instance;
  }

  private initAudioContext() {
    if (!this.audioContext) {
      this.audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
  }

  private playTone(frequency: number, duration: number, type: OscillatorType = 'sine', volume: number = 0.1) {
    if (!this.enabled) return;
    
    try {
      this.initAudioContext();
      if (!this.audioContext) return;

      const oscillator = this.audioContext.createOscillator();
      const gainNode = this.audioContext.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(this.audioContext.destination);

      oscillator.frequency.setValueAtTime(frequency, this.audioContext.currentTime);
      oscillator.type = type;

      gainNode.gain.setValueAtTime(0, this.audioContext.currentTime);
      gainNode.gain.linearRampToValueAtTime(volume, this.audioContext.currentTime + 0.01);
      gainNode.gain.exponentialRampToValueAtTime(0.001, this.audioContext.currentTime + duration);

      oscillator.start(this.audioContext.currentTime);
      oscillator.stop(this.audioContext.currentTime + duration);
    } catch (error) {
      console.log('Sound system not available');
    }
  }

  // Achievement unlock sound
  achievement() {
    this.playTone(523, 0.1); // C5
    setTimeout(() => this.playTone(659, 0.1), 100); // E5
    setTimeout(() => this.playTone(784, 0.2), 200); // G5
  }

  // Button click sound
  click() {
    this.playTone(800, 0.05, 'square', 0.05);
  }

  // Success sound
  success() {
    this.playTone(659, 0.1); // E5
    setTimeout(() => this.playTone(784, 0.1), 100); // G5
    setTimeout(() => this.playTone(1047, 0.2), 200); // C6
  }

  // Error/failure sound
  error() {
    this.playTone(200, 0.1, 'sawtooth', 0.08);
    setTimeout(() => this.playTone(150, 0.2, 'sawtooth', 0.08), 100);
  }

  // Notification sound
  notification() {
    this.playTone(1000, 0.1, 'sine', 0.06);
    setTimeout(() => this.playTone(1200, 0.1, 'sine', 0.06), 120);
  }

  // Level up sound
  levelUp() {
    this.playTone(440, 0.1); // A4
    setTimeout(() => this.playTone(554, 0.1), 100); // C#5
    setTimeout(() => this.playTone(659, 0.1), 200); // E5
    setTimeout(() => this.playTone(880, 0.3), 300); // A5
  }

  // Emergency alert sound
  emergency() {
    for (let i = 0; i < 3; i++) {
      setTimeout(() => {
        this.playTone(800, 0.1, 'square', 0.1);
        setTimeout(() => this.playTone(600, 0.1, 'square', 0.1), 100);
      }, i * 400);
    }
  }

  // Phone ring sound
  phoneRing() {
    this.playTone(480, 0.2, 'sine', 0.08);
    setTimeout(() => this.playTone(620, 0.2, 'sine', 0.08), 300);
  }

  // Typing sound for mini-games
  typing() {
    this.playTone(Math.random() * 200 + 400, 0.03, 'square', 0.02);
  }

  // Ambient hotel sounds (very subtle)
  ambientHum() {
    this.playTone(60, 2, 'sine', 0.005); // Very low volume background hum
  }

  toggle() {
    this.enabled = !this.enabled;
  }

  isEnabled() {
    return this.enabled;
  }
}

export const soundSystem = SoundSystem.getInstance();

// Hook for easy use in components
export function useSound() {
  return soundSystem;
}