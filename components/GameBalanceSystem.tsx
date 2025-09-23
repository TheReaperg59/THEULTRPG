import React, { createContext, useContext, useState, useEffect } from 'react';

// ============================================================================
// ⚖️ ADVANCED GAME BALANCE & DIFFICULTY SYSTEM
// ============================================================================

interface DifficultySettings {
  level: 'casual' | 'normal' | 'challenging' | 'expert' | 'legendary';
  adaptiveDifficulty: boolean;
  playerSkillMultiplier: number;
  eventFrequency: number;
  rewardMultiplier: number;
  stressMultiplier: number;
  learningCurve: number;
}

interface GameBalance {
  skillProgression: {
    baseGainRate: number;
    diminishingReturns: number;
    masteryThreshold: number;
    synergies: Record<string, string[]>;
  };
  economy: {
    baseWage: number;
    tipMultiplier: number;
    expenseRatio: number;
    inflationRate: number;
    bonusThresholds: number[];
  };
  relationships: {
    buildRate: number;
    decayRate: number;
    impactMultiplier: number;
    networkEffects: boolean;
  };
  events: {
    baseFrequency: number;
    complexityScaling: number;
    consequenceWeight: number;
    recoveryTime: number;
  };
}

interface PerformanceMetrics {
  averageScore: number;
  streakCount: number;
  failureRate: number;
  improvementRate: number;
  sessionLength: number;
  stressLevel: number;
}

class AdvancedBalanceEngine {
  private static instance: AdvancedBalanceEngine;
  private difficulty: DifficultySettings;
  private balance: GameBalance;
  private metrics: PerformanceMetrics;
  private adaptiveHistory: number[] = [];

  static getInstance(): AdvancedBalanceEngine {
    if (!AdvancedBalanceEngine.instance) {
      AdvancedBalanceEngine.instance = new AdvancedBalanceEngine();
    }
    return AdvancedBalanceEngine.instance;
  }

  constructor() {
    this.difficulty = this.getDefaultDifficulty();
    this.balance = this.getDefaultBalance();
    this.metrics = this.getDefaultMetrics();
  }

  private getDefaultDifficulty(): DifficultySettings {
    return {
      level: 'normal',
      adaptiveDifficulty: true,
      playerSkillMultiplier: 1.0,
      eventFrequency: 1.0,
      rewardMultiplier: 1.0,
      stressMultiplier: 1.0,
      learningCurve: 1.0
    };
  }

  private getDefaultBalance(): GameBalance {
    return {
      skillProgression: {
        baseGainRate: 1.0,
        diminishingReturns: 0.95,
        masteryThreshold: 80,
        synergies: {
          'hospitality': ['communication', 'composure'],
          'leadership': ['communication', 'networking'],
          'crisisManagement': ['composure', 'efficiency'],
          'techSkills': ['efficiency', 'crisisManagement']
        }
      },
      economy: {
        baseWage: 15,
        tipMultiplier: 0.1,
        expenseRatio: 0.6,
        inflationRate: 0.02,
        bonusThresholds: [70, 80, 90, 95]
      },
      relationships: {
        buildRate: 1.0,
        decayRate: 0.98,
        impactMultiplier: 1.2,
        networkEffects: true
      },
      events: {
        baseFrequency: 0.3,
        complexityScaling: 1.1,
        consequenceWeight: 1.0,
        recoveryTime: 2
      }
    };
  }

  private getDefaultMetrics(): PerformanceMetrics {
    return {
      averageScore: 0,
      streakCount: 0,
      failureRate: 0,
      improvementRate: 0,
      sessionLength: 0,
      stressLevel: 0
    };
  }

  // Dynamic Difficulty Adjustment
  updatePerformanceMetrics(score: number, success: boolean, stressLevel: number) {
    // Update metrics
    this.metrics.averageScore = (this.metrics.averageScore * 0.9) + (score * 0.1);
    this.metrics.stressLevel = stressLevel;
    
    if (success) {
      this.metrics.streakCount++;
      this.metrics.failureRate *= 0.95;
    } else {
      this.metrics.streakCount = 0;
      this.metrics.failureRate = Math.min(1.0, this.metrics.failureRate + 0.1);
    }

    // Add to adaptive history
    this.adaptiveHistory.push(score);
    if (this.adaptiveHistory.length > 10) {
      this.adaptiveHistory.shift();
    }

    // Adaptive difficulty adjustment
    if (this.difficulty.adaptiveDifficulty) {
      this.adjustDifficulty();
    }
  }

  private adjustDifficulty() {
    if (this.adaptiveHistory.length < 5) return;

    const recentAverage = this.adaptiveHistory.reduce((a, b) => a + b, 0) / this.adaptiveHistory.length;
    const trend = this.calculateTrend();

    // Player performing too well - increase difficulty
    if (recentAverage > 85 && trend > 0.1) {
      this.difficulty.eventFrequency = Math.min(2.0, this.difficulty.eventFrequency + 0.1);
      this.difficulty.stressMultiplier = Math.min(1.5, this.difficulty.stressMultiplier + 0.05);
      this.balance.events.complexityScaling = Math.min(1.5, this.balance.events.complexityScaling + 0.02);
    }
    // Player struggling - decrease difficulty
    else if (recentAverage < 60 && trend < -0.1) {
      this.difficulty.eventFrequency = Math.max(0.5, this.difficulty.eventFrequency - 0.1);
      this.difficulty.stressMultiplier = Math.max(0.7, this.difficulty.stressMultiplier - 0.05);
      this.difficulty.rewardMultiplier = Math.min(1.3, this.difficulty.rewardMultiplier + 0.05);
    }
    // Player in flow state - maintain current difficulty
    else if (recentAverage >= 70 && recentAverage <= 85) {
      // Slight adjustments to keep player engaged
      this.difficulty.learningCurve = Math.min(1.2, this.difficulty.learningCurve + 0.02);
    }
  }

  private calculateTrend(): number {
    if (this.adaptiveHistory.length < 3) return 0;
    
    const recent = this.adaptiveHistory.slice(-3);
    const older = this.adaptiveHistory.slice(-6, -3);
    
    if (older.length === 0) return 0;
    
    const recentAvg = recent.reduce((a, b) => a + b, 0) / recent.length;
    const olderAvg = older.reduce((a, b) => a + b, 0) / older.length;
    
    return (recentAvg - olderAvg) / olderAvg;
  }

  // Skill Progression Calculation
  calculateSkillGain(baseGain: number, currentLevel: number, synergies: string[] = []): number {
    let gain = baseGain * this.balance.skillProgression.baseGainRate;
    
    // Apply diminishing returns
    const diminishingFactor = Math.pow(this.balance.skillProgression.diminishingReturns, currentLevel / 10);
    gain *= diminishingFactor;
    
    // Apply difficulty modifier
    gain *= this.difficulty.learningCurve;
    
    // Apply synergy bonuses
    const synergyBonus = synergies.length * 0.1;
    gain *= (1 + synergyBonus);
    
    // Mastery threshold bonus
    if (currentLevel >= this.balance.skillProgression.masteryThreshold) {
      gain *= 1.5; // Mastery provides continued learning opportunities
    }
    
    return Math.max(0.1, gain);
  }

  // Economic Balance
  calculateEarnings(basePerformance: number, tips: number, bonuses: number): number {
    let earnings = this.balance.economy.baseWage;
    
    // Performance-based wage adjustment
    earnings *= (0.8 + (basePerformance / 100) * 0.4);
    
    // Tips calculation
    const tipAmount = tips * this.balance.economy.tipMultiplier * this.difficulty.rewardMultiplier;
    earnings += tipAmount;
    
    // Bonus thresholds
    for (let i = 0; i < this.balance.economy.bonusThresholds.length; i++) {
      if (basePerformance >= this.balance.economy.bonusThresholds[i]) {
        earnings += bonuses * (i + 1) * 0.1;
      }
    }
    
    return Math.round(earnings * 100) / 100;
  }

  // Event Generation Balance
  shouldGenerateEvent(): boolean {
    const baseChance = this.balance.events.baseFrequency;
    const difficultyModifier = this.difficulty.eventFrequency;
    const stressModifier = 1 + (this.metrics.stressLevel / 100) * 0.5;
    
    const finalChance = baseChance * difficultyModifier * stressModifier;
    
    return Math.random() < finalChance;
  }

  getEventComplexity(): 'simple' | 'moderate' | 'complex' | 'expert' {
    const playerSkill = this.metrics.averageScore;
    const complexityFactor = this.balance.events.complexityScaling;
    
    const adjustedSkill = playerSkill * complexityFactor;
    
    if (adjustedSkill < 40) return 'simple';
    if (adjustedSkill < 60) return 'moderate';
    if (adjustedSkill < 80) return 'complex';
    return 'expert';
  }

  // Relationship Balance
  calculateRelationshipChange(baseChange: number, currentLevel: number): number {
    let change = baseChange * this.balance.relationships.buildRate;
    
    // Diminishing returns for high relationships
    if (currentLevel > 70) {
      change *= 0.8;
    }
    
    // Network effects - having good relationships makes building new ones easier
    if (this.balance.relationships.networkEffects) {
      const networkBonus = Math.min(0.3, currentLevel / 100 * 0.3);
      change *= (1 + networkBonus);
    }
    
    return change;
  }

  // Stress Management Balance
  calculateStressImpact(stressLevel: number): {
    performancePenalty: number;
    skillGainPenalty: number;
    relationshipPenalty: number;
  } {
    const stressMultiplier = this.difficulty.stressMultiplier;
    const adjustedStress = stressLevel * stressMultiplier;
    
    return {
      performancePenalty: Math.min(0.5, adjustedStress / 100 * 0.5),
      skillGainPenalty: Math.min(0.3, adjustedStress / 100 * 0.3),
      relationshipPenalty: Math.min(0.4, adjustedStress / 100 * 0.4)
    };
  }

  // Difficulty Presets
  setDifficultyPreset(level: DifficultySettings['level']) {
    const presets = {
      casual: {
        playerSkillMultiplier: 1.3,
        eventFrequency: 0.7,
        rewardMultiplier: 1.2,
        stressMultiplier: 0.8,
        learningCurve: 1.2
      },
      normal: {
        playerSkillMultiplier: 1.0,
        eventFrequency: 1.0,
        rewardMultiplier: 1.0,
        stressMultiplier: 1.0,
        learningCurve: 1.0
      },
      challenging: {
        playerSkillMultiplier: 0.9,
        eventFrequency: 1.3,
        rewardMultiplier: 0.9,
        stressMultiplier: 1.2,
        learningCurve: 0.9
      },
      expert: {
        playerSkillMultiplier: 0.8,
        eventFrequency: 1.5,
        rewardMultiplier: 0.8,
        stressMultiplier: 1.4,
        learningCurve: 0.8
      },
      legendary: {
        playerSkillMultiplier: 0.7,
        eventFrequency: 1.8,
        rewardMultiplier: 0.7,
        stressMultiplier: 1.6,
        learningCurve: 0.7
      }
    };

    this.difficulty = {
      ...this.difficulty,
      level,
      ...presets[level]
    };
  }

  // Public API
  getDifficulty(): DifficultySettings {
    return { ...this.difficulty };
  }

  getBalance(): GameBalance {
    return { ...this.balance };
  }

  getMetrics(): PerformanceMetrics {
    return { ...this.metrics };
  }

  updateDifficulty(settings: Partial<DifficultySettings>) {
    this.difficulty = { ...this.difficulty, ...settings };
  }

  updateBalance(balance: Partial<GameBalance>) {
    this.balance = { ...this.balance, ...balance };
  }
}

// Context and Provider
interface GameBalanceContextType {
  balanceEngine: AdvancedBalanceEngine;
  difficulty: DifficultySettings;
  balance: GameBalance;
  metrics: PerformanceMetrics;
  updateDifficulty: (settings: Partial<DifficultySettings>) => void;
  updateBalance: (balance: Partial<GameBalance>) => void;
  recordPerformance: (score: number, success: boolean, stress: number) => void;
}

const GameBalanceContext = createContext<GameBalanceContextType | null>(null);

export function GameBalanceProvider({ children }: { children: React.ReactNode }) {
  const [balanceEngine] = useState(() => AdvancedBalanceEngine.getInstance());
  const [difficulty, setDifficulty] = useState(balanceEngine.getDifficulty());
  const [balance, setBalance] = useState(balanceEngine.getBalance());
  const [metrics, setMetrics] = useState(balanceEngine.getMetrics());

  const updateDifficulty = (settings: Partial<DifficultySettings>) => {
    balanceEngine.updateDifficulty(settings);
    setDifficulty(balanceEngine.getDifficulty());
  };

  const updateBalance = (newBalance: Partial<GameBalance>) => {
    balanceEngine.updateBalance(newBalance);
    setBalance(balanceEngine.getBalance());
  };

  const recordPerformance = (score: number, success: boolean, stress: number) => {
    balanceEngine.updatePerformanceMetrics(score, success, stress);
    setMetrics(balanceEngine.getMetrics());
    
    // Update difficulty if adaptive
    if (difficulty.adaptiveDifficulty) {
      setDifficulty(balanceEngine.getDifficulty());
    }
  };

  return (
    <GameBalanceContext.Provider value={{
      balanceEngine,
      difficulty,
      balance,
      metrics,
      updateDifficulty,
      updateBalance,
      recordPerformance
    }}>
      {children}
    </GameBalanceContext.Provider>
  );
}

export function useGameBalance() {
  const context = useContext(GameBalanceContext);
  if (!context) {
    throw new Error('useGameBalance must be used within GameBalanceProvider');
  }
  return context;
}

// Balance Configuration Panel
export function BalanceConfigPanel() {
  const { difficulty, balance, metrics, updateDifficulty, updateBalance } = useGameBalance();

  return (
    <div className="bg-gray-800/90 backdrop-blur-md rounded-xl p-6 space-y-6">
      <h3 className="text-xl font-bold text-white mb-4">Game Balance Settings</h3>
      
      {/* Difficulty Settings */}
      <div className="space-y-4">
        <h4 className="text-lg font-semibold text-white">Difficulty</h4>
        
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Difficulty Level
          </label>
          <select
            value={difficulty.level}
            onChange={(e) => updateDifficulty({ level: e.target.value as any })}
            className="w-full bg-gray-700 text-white rounded px-3 py-2"
          >
            <option value="casual">Casual</option>
            <option value="normal">Normal</option>
            <option value="challenging">Challenging</option>
            <option value="expert">Expert</option>
            <option value="legendary">Legendary</option>
          </select>
        </div>
        
        <div className="flex items-center justify-between">
          <label className="text-sm font-medium text-gray-300">
            Adaptive Difficulty
          </label>
          <input
            type="checkbox"
            checked={difficulty.adaptiveDifficulty}
            onChange={(e) => updateDifficulty({ adaptiveDifficulty: e.target.checked })}
            className="accent-purple-500"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Event Frequency: {difficulty.eventFrequency.toFixed(1)}x
          </label>
          <input
            type="range"
            min="0.5"
            max="2.0"
            step="0.1"
            value={difficulty.eventFrequency}
            onChange={(e) => updateDifficulty({ eventFrequency: parseFloat(e.target.value) })}
            className="w-full accent-blue-500"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Reward Multiplier: {difficulty.rewardMultiplier.toFixed(1)}x
          </label>
          <input
            type="range"
            min="0.5"
            max="1.5"
            step="0.1"
            value={difficulty.rewardMultiplier}
            onChange={(e) => updateDifficulty({ rewardMultiplier: parseFloat(e.target.value) })}
            className="w-full accent-green-500"
          />
        </div>
      </div>

      {/* Performance Metrics */}
      <div className="space-y-4">
        <h4 className="text-lg font-semibold text-white">Performance Metrics</h4>
        
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-gray-700/50 rounded p-3">
            <div className="text-sm text-gray-400">Average Score</div>
            <div className="text-xl font-bold text-white">{metrics.averageScore.toFixed(1)}</div>
          </div>
          <div className="bg-gray-700/50 rounded p-3">
            <div className="text-sm text-gray-400">Success Streak</div>
            <div className="text-xl font-bold text-green-400">{metrics.streakCount}</div>
          </div>
          <div className="bg-gray-700/50 rounded p-3">
            <div className="text-sm text-gray-400">Failure Rate</div>
            <div className="text-xl font-bold text-red-400">{(metrics.failureRate * 100).toFixed(1)}%</div>
          </div>
          <div className="bg-gray-700/50 rounded p-3">
            <div className="text-sm text-gray-400">Stress Level</div>
            <div className="text-xl font-bold text-yellow-400">{metrics.stressLevel.toFixed(1)}</div>
          </div>
        </div>
      </div>
    </div>
  );
}