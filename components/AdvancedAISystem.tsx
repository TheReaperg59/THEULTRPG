import React, { createContext, useContext, useState, useEffect } from 'react';

// ============================================================================
// 🤖 ADVANCED AI & MACHINE LEARNING SYSTEM
// ============================================================================

interface PlayerProfile {
  id: string;
  preferences: {
    playstyle: 'aggressive' | 'cautious' | 'balanced' | 'creative';
    decisionSpeed: 'fast' | 'medium' | 'slow';
    riskTolerance: number; // 0-100
    socialFocus: number; // 0-100
    careerAmbition: number; // 0-100
  };
  behaviorPatterns: {
    commonChoices: Map<string, number>;
    responseTimes: number[];
    stressReactions: string[];
    learningStyle: 'visual' | 'auditory' | 'kinesthetic' | 'mixed';
  };
  adaptationHistory: {
    timestamp: number;
    context: string;
    decision: string;
    outcome: number;
    satisfaction: number;
  }[];
}

interface AIPersonality {
  id: string;
  name: string;
  role: string;
  traits: {
    friendliness: number;
    professionalism: number;
    patience: number;
    helpfulness: number;
    strictness: number;
    creativity: number;
  };
  memorySystem: {
    shortTerm: Map<string, any>; // Recent interactions
    longTerm: Map<string, any>; // Persistent memories
    emotional: Map<string, number>; // Emotional associations
  };
  adaptiveBehavior: {
    basePersonality: any;
    currentModifiers: Map<string, number>;
    relationshipInfluence: number;
    contextualAdaptation: boolean;
  };
}

class AdvancedAIEngine {
  private static instance: AdvancedAIEngine;
  private playerProfile: PlayerProfile | null = null;
  private aiPersonalities: Map<string, AIPersonality> = new Map();
  private learningModel: NeuralNetworkSimulator;
  private contextualMemory: Map<string, any> = new Map();
  private emotionalState: Map<string, number> = new Map();

  static getInstance(): AdvancedAIEngine {
    if (!AdvancedAIEngine.instance) {
      AdvancedAIEngine.instance = new AdvancedAIEngine();
    }
    return AdvancedAIEngine.instance;
  }

  constructor() {
    this.learningModel = new NeuralNetworkSimulator();
    this.initializeAIPersonalities();
    this.loadPlayerProfile();
  }

  private initializeAIPersonalities() {
    const personalities = [
      {
        id: 'marcus_chen',
        name: 'Marcus Chen',
        role: 'Night Manager',
        traits: {
          friendliness: 70,
          professionalism: 95,
          patience: 60,
          helpfulness: 80,
          strictness: 75,
          creativity: 40
        }
      },
      {
        id: 'sofia_rodriguez',
        name: 'Sofia Rodriguez',
        role: 'Day Shift Supervisor',
        traits: {
          friendliness: 85,
          professionalism: 80,
          patience: 90,
          helpfulness: 95,
          strictness: 50,
          creativity: 70
        }
      },
      {
        id: 'dr_williams',
        name: 'Dr. Williams',
        role: 'VIP Guest',
        traits: {
          friendliness: 30,
          professionalism: 90,
          patience: 20,
          helpfulness: 10,
          strictness: 95,
          creativity: 60
        }
      }
    ];

    personalities.forEach(p => {
      const personality: AIPersonality = {
        ...p,
        memorySystem: {
          shortTerm: new Map(),
          longTerm: new Map(),
          emotional: new Map()
        },
        adaptiveBehavior: {
          basePersonality: { ...p.traits },
          currentModifiers: new Map(),
          relationshipInfluence: 0.3,
          contextualAdaptation: true
        }
      };
      
      this.aiPersonalities.set(p.id, personality);
    });
  }

  private loadPlayerProfile() {
    const saved = localStorage.getItem('playerProfile');
    if (saved) {
      const data = JSON.parse(saved);
      this.playerProfile = {
        ...data,
        behaviorPatterns: {
          ...data.behaviorPatterns,
          commonChoices: new Map(data.behaviorPatterns.commonChoices || [])
        }
      };
    } else {
      this.createNewPlayerProfile();
    }
  }

  private createNewPlayerProfile() {
    this.playerProfile = {
      id: `player_${Date.now()}`,
      preferences: {
        playstyle: 'balanced',
        decisionSpeed: 'medium',
        riskTolerance: 50,
        socialFocus: 50,
        careerAmbition: 50
      },
      behaviorPatterns: {
        commonChoices: new Map(),
        responseTimes: [],
        stressReactions: [],
        learningStyle: 'mixed'
      },
      adaptationHistory: []
    };
  }

  // Machine Learning and Adaptation
  recordPlayerDecision(context: string, decision: string, responseTime: number, outcome: number) {
    if (!this.playerProfile) return;

    // Update behavior patterns
    const choiceKey = `${context}_${decision}`;
    const currentCount = this.playerProfile.behaviorPatterns.commonChoices.get(choiceKey) || 0;
    this.playerProfile.behaviorPatterns.commonChoices.set(choiceKey, currentCount + 1);

    // Record response time
    this.playerProfile.behaviorPatterns.responseTimes.push(responseTime);
    if (this.playerProfile.behaviorPatterns.responseTimes.length > 50) {
      this.playerProfile.behaviorPatterns.responseTimes.shift();
    }

    // Update adaptation history
    this.playerProfile.adaptationHistory.push({
      timestamp: Date.now(),
      context,
      decision,
      outcome,
      satisfaction: outcome > 0 ? Math.min(100, outcome * 10) : Math.max(0, 50 + outcome * 5)
    });

    // Keep only recent history
    if (this.playerProfile.adaptationHistory.length > 100) {
      this.playerProfile.adaptationHistory.shift();
    }

    // Update learning model
    this.learningModel.trainOnDecision(context, decision, outcome);

    // Adapt AI personalities based on player behavior
    this.adaptAIPersonalities();

    // Save profile
    this.savePlayerProfile();
  }

  private adaptAIPersonalities() {
    if (!this.playerProfile) return;

    const recentHistory = this.playerProfile.adaptationHistory.slice(-20);
    const averageSatisfaction = recentHistory.reduce((sum, h) => sum + h.satisfaction, 0) / recentHistory.length;

    this.aiPersonalities.forEach((personality, id) => {
      // Adapt based on player satisfaction
      if (averageSatisfaction < 60) {
        // Player struggling - make AI more helpful
        personality.adaptiveBehavior.currentModifiers.set('helpfulness_boost', 20);
        personality.adaptiveBehavior.currentModifiers.set('patience_boost', 15);
        personality.adaptiveBehavior.currentModifiers.set('strictness_reduction', -10);
      } else if (averageSatisfaction > 80) {
        // Player doing well - increase challenge
        personality.adaptiveBehavior.currentModifiers.set('strictness_boost', 10);
        personality.adaptiveBehavior.currentModifiers.set('professionalism_boost', 15);
      }

      // Adapt based on player's social focus
      if (this.playerProfile!.preferences.socialFocus > 70) {
        personality.adaptiveBehavior.currentModifiers.set('friendliness_boost', 15);
      } else if (this.playerProfile!.preferences.socialFocus < 30) {
        personality.adaptiveBehavior.currentModifiers.set('professionalism_boost', 20);
        personality.adaptiveBehavior.currentModifiers.set('friendliness_reduction', -10);
      }
    });
  }

  // AI Personality System
  getAIResponse(personalityId: string, context: string, playerAction: string): {
    response: string;
    tone: 'positive' | 'neutral' | 'negative';
    relationship_change: number;
    memory_update: any;
  } {
    const personality = this.aiPersonalities.get(personalityId);
    if (!personality) {
      return {
        response: "I'm not sure how to respond to that.",
        tone: 'neutral',
        relationship_change: 0,
        memory_update: null
      };
    }

    // Calculate current traits with modifiers
    const currentTraits = this.calculateCurrentTraits(personality);
    
    // Generate contextual response
    const response = this.generateContextualResponse(personality, context, playerAction, currentTraits);
    
    // Update AI memory
    this.updateAIMemory(personality, context, playerAction, response);
    
    return response;
  }

  private calculateCurrentTraits(personality: AIPersonality) {
    const traits = { ...personality.traits };
    
    personality.adaptiveBehavior.currentModifiers.forEach((modifier, key) => {
      const traitName = key.split('_')[0];
      if (traits.hasOwnProperty(traitName)) {
        traits[traitName as keyof typeof traits] = Math.max(0, Math.min(100, 
          traits[traitName as keyof typeof traits] + modifier
        ));
      }
    });
    
    return traits;
  }

  private generateContextualResponse(
    personality: AIPersonality, 
    context: string, 
    playerAction: string, 
    traits: any
  ) {
    // Advanced response generation based on personality, context, and memory
    const memoryContext = personality.memorySystem.longTerm.get(context) || {};
    const emotionalContext = personality.memorySystem.emotional.get('player') || 0;
    
    // Response templates based on personality traits
    const responses = this.getResponseTemplates(personality.role, traits, emotionalContext);
    
    // Select appropriate response based on context and player action
    const selectedResponse = this.selectBestResponse(responses, context, playerAction, traits);
    
    // Calculate relationship impact
    const relationshipChange = this.calculateRelationshipImpact(
      personality, 
      playerAction, 
      traits, 
      emotionalContext
    );
    
    return {
      response: selectedResponse.text,
      tone: selectedResponse.tone,
      relationship_change: relationshipChange,
      memory_update: {
        context,
        playerAction,
        aiResponse: selectedResponse.text,
        timestamp: Date.now()
      }
    };
  }

  private getResponseTemplates(role: string, traits: any, emotionalContext: number) {
    // Dynamic response generation based on role and traits
    const baseTemplates = {
      positive: [
        "That's exactly the right approach!",
        "Excellent thinking - that shows real professionalism.",
        "I'm impressed with how you handled that situation."
      ],
      neutral: [
        "That's one way to handle it.",
        "I see your reasoning behind that choice.",
        "Let me know if you need any guidance."
      ],
      negative: [
        "That's not quite what I would have recommended.",
        "You might want to reconsider that approach.",
        "Let's discuss a better way to handle this."
      ]
    };

    // Modify templates based on traits and emotional context
    return this.personalizeTemplates(baseTemplates, traits, emotionalContext);
  }

  private personalizeTemplates(templates: any, traits: any, emotionalContext: number) {
    // Personalize response templates based on AI personality traits
    const personalizedTemplates = { ...templates };
    
    // Adjust tone based on friendliness
    if (traits.friendliness > 80) {
      personalizedTemplates.positive = personalizedTemplates.positive.map((t: string) => 
        t + " Keep up the great work!"
      );
    }
    
    // Adjust based on professionalism
    if (traits.professionalism > 90) {
      personalizedTemplates.neutral = personalizedTemplates.neutral.map((t: string) => 
        "From a professional standpoint, " + t.toLowerCase()
      );
    }
    
    // Adjust based on emotional context
    if (emotionalContext > 70) {
      personalizedTemplates.positive = personalizedTemplates.positive.map((t: string) => 
        t + " I really appreciate working with you."
      );
    }
    
    return personalizedTemplates;
  }

  private selectBestResponse(responses: any, context: string, playerAction: string, traits: any) {
    // Use learning model to select best response
    const prediction = this.learningModel.predictBestResponse(context, playerAction);
    
    let selectedTone: 'positive' | 'neutral' | 'negative' = 'neutral';
    
    // Determine tone based on prediction and traits
    if (prediction > 0.7) {
      selectedTone = 'positive';
    } else if (prediction < 0.3) {
      selectedTone = 'negative';
    }
    
    // Adjust based on personality traits
    if (traits.strictness > 80 && prediction < 0.8) {
      selectedTone = 'negative';
    } else if (traits.helpfulness > 90) {
      selectedTone = selectedTone === 'negative' ? 'neutral' : 'positive';
    }
    
    const responseList = responses[selectedTone];
    const selectedText = responseList[Math.floor(Math.random() * responseList.length)];
    
    return {
      text: selectedText,
      tone: selectedTone
    };
  }

  private calculateRelationshipImpact(
    personality: AIPersonality, 
    playerAction: string, 
    traits: any, 
    emotionalContext: number
  ): number {
    let impact = 0;
    
    // Base impact based on action compatibility with personality
    if (playerAction.includes('help') || playerAction.includes('assist')) {
      impact += traits.helpfulness * 0.1;
    }
    
    if (playerAction.includes('professional') || playerAction.includes('policy')) {
      impact += traits.professionalism * 0.1;
    }
    
    // Modify based on current emotional context
    impact *= (1 + emotionalContext * 0.01);
    
    // Apply personality-specific modifiers
    impact *= personality.adaptiveBehavior.relationshipInfluence;
    
    return Math.max(-10, Math.min(10, impact));
  }

  private updateAIMemory(personality: AIPersonality, context: string, playerAction: string, response: any) {
    // Update short-term memory
    personality.memorySystem.shortTerm.set(`recent_${Date.now()}`, {
      context,
      playerAction,
      response: response.response,
      timestamp: Date.now()
    });
    
    // Clean old short-term memories
    const cutoff = Date.now() - (24 * 60 * 60 * 1000); // 24 hours
    Array.from(personality.memorySystem.shortTerm.keys()).forEach(key => {
      const memory = personality.memorySystem.shortTerm.get(key);
      if (memory && memory.timestamp < cutoff) {
        personality.memorySystem.shortTerm.delete(key);
      }
    });
    
    // Update long-term memory patterns
    const patternKey = `${context}_pattern`;
    const currentPattern = personality.memorySystem.longTerm.get(patternKey) || { count: 0, outcomes: [] };
    currentPattern.count++;
    currentPattern.outcomes.push(response.relationship_change);
    personality.memorySystem.longTerm.set(patternKey, currentPattern);
    
    // Update emotional associations
    const currentEmotion = personality.memorySystem.emotional.get('player') || 0;
    const newEmotion = currentEmotion + (response.relationship_change * 0.1);
    personality.memorySystem.emotional.set('player', Math.max(-100, Math.min(100, newEmotion)));
  }

  private savePlayerProfile() {
    if (!this.playerProfile) return;
    
    const saveData = {
      ...this.playerProfile,
      behaviorPatterns: {
        ...this.playerProfile.behaviorPatterns,
        commonChoices: Array.from(this.playerProfile.behaviorPatterns.commonChoices.entries())
      }
    };
    
    localStorage.setItem('playerProfile', JSON.stringify(saveData));
  }

  // Public API
  getPlayerProfile(): PlayerProfile | null {
    return this.playerProfile;
  }

  getAIPersonality(id: string): AIPersonality | undefined {
    return this.aiPersonalities.get(id);
  }

  getPredictedPlayerChoice(context: string, options: string[]): string {
    return this.learningModel.predictPlayerChoice(context, options);
  }

  getPersonalizedRecommendations(): string[] {
    if (!this.playerProfile) return [];
    
    const recommendations: string[] = [];
    
    // Analyze player patterns and suggest improvements
    const recentHistory = this.playerProfile.adaptationHistory.slice(-20);
    const averageOutcome = recentHistory.reduce((sum, h) => sum + h.outcome, 0) / recentHistory.length;
    
    if (averageOutcome < 0) {
      recommendations.push("Consider taking more time with difficult decisions");
      recommendations.push("Focus on building stronger relationships with colleagues");
    }
    
    // Analyze common choices for optimization
    const topChoices = Array.from(this.playerProfile.behaviorPatterns.commonChoices.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5);
    
    topChoices.forEach(([choice, count]) => {
      const [context, decision] = choice.split('_');
      recommendations.push(`You frequently choose "${decision}" in ${context} situations`);
    });
    
    return recommendations;
  }
}

// Simplified Neural Network Simulator
class NeuralNetworkSimulator {
  private weights: Map<string, number> = new Map();
  private trainingData: Array<{ input: string; output: number }> = [];

  trainOnDecision(context: string, decision: string, outcome: number) {
    const key = `${context}_${decision}`;
    this.trainingData.push({ input: key, output: outcome });
    
    // Simple weight update
    const currentWeight = this.weights.get(key) || 0;
    const learningRate = 0.1;
    const newWeight = currentWeight + (learningRate * outcome);
    this.weights.set(key, newWeight);
    
    // Keep only recent training data
    if (this.trainingData.length > 1000) {
      this.trainingData.shift();
    }
  }

  predictBestResponse(context: string, playerAction: string): number {
    const key = `${context}_${playerAction}`;
    const weight = this.weights.get(key) || 0;
    
    // Normalize to 0-1 range
    return Math.max(0, Math.min(1, (weight + 10) / 20));
  }

  predictPlayerChoice(context: string, options: string[]): string {
    const scores = options.map(option => {
      const key = `${context}_${option}`;
      return {
        option,
        score: this.weights.get(key) || 0
      };
    });
    
    scores.sort((a, b) => b.score - a.score);
    return scores[0]?.option || options[0];
  }
}

// Context and Provider
interface AdvancedAIContextType {
  aiEngine: AdvancedAIEngine;
  recordDecision: (context: string, decision: string, responseTime: number, outcome: number) => void;
  getAIResponse: (personalityId: string, context: string, playerAction: string) => any;
  getRecommendations: () => string[];
  playerProfile: PlayerProfile | null;
}

const AdvancedAIContext = createContext<AdvancedAIContextType | null>(null);

export function AdvancedAIProvider({ children }: { children: React.ReactNode }) {
  const [aiEngine] = useState(() => AdvancedAIEngine.getInstance());
  const [playerProfile, setPlayerProfile] = useState(aiEngine.getPlayerProfile());

  const recordDecision = (context: string, decision: string, responseTime: number, outcome: number) => {
    aiEngine.recordPlayerDecision(context, decision, responseTime, outcome);
    setPlayerProfile(aiEngine.getPlayerProfile());
  };

  const getAIResponse = (personalityId: string, context: string, playerAction: string) => {
    return aiEngine.getAIResponse(personalityId, context, playerAction);
  };

  const getRecommendations = () => {
    return aiEngine.getPersonalizedRecommendations();
  };

  return (
    <AdvancedAIContext.Provider value={{
      aiEngine,
      recordDecision,
      getAIResponse,
      getRecommendations,
      playerProfile
    }}>
      {children}
    </AdvancedAIContext.Provider>
  );
}

export function useAdvancedAI() {
  const context = useContext(AdvancedAIContext);
  if (!context) {
    throw new Error('useAdvancedAI must be used within AdvancedAIProvider');
  }
  return context;
}