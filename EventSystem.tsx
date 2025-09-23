import React from 'react';
import { GameEvent } from './GameState';

// Advanced event templates with more sophisticated AI-like behavior
export class EventSystem {
  private static instance: EventSystem;
  private eventHistory: GameEvent[] = [];
  private guestMemory: Map<string, any> = new Map();

  static getInstance(): EventSystem {
    if (!EventSystem.instance) {
      EventSystem.instance = new EventSystem();
    }
    return EventSystem.instance;
  }

  // Generate contextual events based on previous actions and performance
  generateContextualEvent(
    gameTime: any, 
    playerStats: any, 
    playerSkills: any, 
    relationships: any[]
  ): GameEvent | null {
    
    // Analyze recent performance
    const recentPerformance = this.analyzeRecentPerformance();
    const stressLevel = playerStats.stress;
    const energyLevel = playerStats.energy;
    const skillLevel = this.calculateAverageSkills(playerSkills);

    // Generate events based on context
    if (stressLevel > 80 && Math.random() < 0.4) {
      return this.generateStressEvent(playerStats);
    }

    if (energyLevel < 20 && Math.random() < 0.5) {
      return this.generateFatigueEvent(playerStats);
    }

    if (recentPerformance < 30 && Math.random() < 0.3) {
      return this.generateManagementConcernEvent(relationships);
    }

    if (gameTime.shift === 'night' && gameTime.day % 7 === 0) {
      return this.generateWeekendEvent(gameTime);
    }

    // Regular random events with contextual tweaks
    return this.generateAdaptiveEvent(playerStats, playerSkills, relationships);
  }

  private generateStressEvent(playerStats: any): GameEvent {
    return {
      id: `stress-${Date.now()}`,
      type: 'personal',
      title: 'Stress Overload',
      description: 'You feel overwhelmed and are making small mistakes. Your hands are shaking slightly as you try to focus on your tasks.',
      urgency: 'medium',
      timestamp: new Date(),
      options: [
        {
          text: 'Take a 5-minute breathing exercise break',
          consequences: {
            stats: { stress: -10, energy: +5 },
            skills: { composure: +1 }
          }
        },
        {
          text: 'Push through and keep working',
          consequences: {
            stats: { stress: +5, performance: -5 },
            skills: { efficiency: -1 }
          }
        },
        {
          text: 'Call in sick and go home',
          consequences: {
            stats: { stress: -15, performance: -20 },
            money: -68 // Lost wages
          }
        }
      ]
    };
  }

  private generateFatigueEvent(playerStats: any): GameEvent {
    return {
      id: `fatigue-${Date.now()}`,
      type: 'personal',
      title: 'Extreme Fatigue',
      description: 'Your eyelids feel heavy and you nearly dozed off while standing. A guest notice you swaying slightly.',
      urgency: 'high',
      timestamp: new Date(),
      options: [
        {
          text: 'Splash cold water on your face and get coffee',
          consequences: {
            stats: { energy: +15, stress: +3 }
          }
        },
        {
          text: 'Try to power nap for 10 minutes in the back office',
          consequences: {
            stats: { energy: +20, performance: -5 },
            skills: { efficiency: -2 }
          }
        },
        {
          text: 'Stay alert through willpower alone',
          consequences: {
            stats: { energy: -5, stress: +10, performance: -10 }
          }
        }
      ]
    };
  }

  private generateManagementConcernEvent(relationships: any[]): GameEvent {
    const manager = relationships.find(r => r.role.includes('Manager'));
    return {
      id: `management-${Date.now()}`,
      type: 'coworker',
      title: 'Performance Review Concern',
      description: `${manager?.name || 'Your manager'} approaches with a concerned expression. "We need to talk about your recent performance. I've noticed some issues that need addressing."`,
      urgency: 'high',
      timestamp: new Date(),
      options: [
        {
          text: 'Ask for specific feedback and improvement plan',
          consequences: {
            stats: { stress: +5, performance: +10 },
            skills: { communication: +2, networking: +1 },
            relationships: [{ name: manager?.name || 'Marcus Chen', change: +5 }]
          }
        },
        {
          text: 'Explain the challenges you\'ve been facing',
          consequences: {
            stats: { stress: +3, performance: +5 },
            relationships: [{ name: manager?.name || 'Marcus Chen', change: +2 }]
          }
        },
        {
          text: 'Become defensive about your work',
          consequences: {
            stats: { stress: +10, performance: -5 },
            relationships: [{ name: manager?.name || 'Marcus Chen', change: -5 }]
          }
        }
      ]
    };
  }

  private generateWeekendEvent(gameTime: any): GameEvent {
    return {
      id: `weekend-${Date.now()}`,
      type: 'guest',
      title: 'Weekend Rush - Multiple Issues',
      description: 'It\'s Friday night and the hotel is packed. You have a line of guests waiting to check in, a noise complaint, and the elevator is broken. Everyone seems impatient.',
      urgency: 'high',
      timestamp: new Date(),
      options: [
        {
          text: 'Prioritize check-ins while calling maintenance for elevator',
          consequences: {
            stats: { stress: +8, performance: +15, energy: -10 },
            skills: { efficiency: +3, crisisManagement: +2 }
          },
          requiresSkill: { skill: 'efficiency', level: 35 }
        },
        {
          text: 'Handle the noise complaint first to avoid bigger problems',
          consequences: {
            stats: { stress: +10, performance: +8 },
            skills: { communication: +2, hospitality: +1 }
          }
        },
        {
          text: 'Call for backup help immediately',
          consequences: {
            stats: { stress: +5, performance: +5 },
            relationships: [{ name: 'Sofia Rodriguez', change: +3 }]
          }
        },
        {
          text: 'Try to handle everything yourself',
          consequences: {
            stats: { stress: +15, performance: -10, energy: -15 },
            skills: { efficiency: -2 }
          }
        }
      ]
    };
  }

  private generateAdaptiveEvent(playerStats: any, playerSkills: any, relationships: any[]): GameEvent | null {
    const adaptiveEvents = [
      {
        id: `adaptive-guest-${Date.now()}`,
        type: 'guest' as const,
        title: 'Returning Guest Recognition',
        description: 'A guest approaches the desk and you vaguely recognize them. They seem to expect you to remember their preferences, but you\'re not sure if you do.',
        urgency: 'medium' as const,
        options: [
          {
            text: 'Politely ask for their name and check their history',
            consequences: {
              stats: { performance: +8 },
              skills: { hospitality: +2, communication: +1 }
            }
          },
          {
            text: 'Pretend to remember and wing it',
            consequences: {
              stats: { stress: +5, performance: +3 },
              skills: { composure: +1 }
            }
          },
          {
            text: 'Admit you don\'t remember but will look up their preferences',
            consequences: {
              stats: { performance: +10 },
              skills: { honesty: +2, networking: +1 }
            }
          }
        ]
      },
      {
        id: `adaptive-coworker-${Date.now()}`,
        type: 'coworker' as const,
        title: 'Peer Support Opportunity',
        description: 'A newer employee is struggling with a difficult guest and looks to you for help. This is a chance to show leadership.',
        urgency: 'medium' as const,
        options: [
          {
            text: 'Step in and help resolve the situation professionally',
            consequences: {
              stats: { performance: +12, stress: +3 },
              skills: { leadership: +3, communication: +2 },
              relationships: [{ name: 'Sofia Rodriguez', change: +5 }]
            },
            requiresSkill: { skill: 'communication', level: 30 }
          },
          {
            text: 'Offer quiet guidance from the sidelines',
            consequences: {
              stats: { performance: +5 },
              skills: { leadership: +1, networking: +2 },
              relationships: [{ name: 'Sofia Rodriguez', change: +3 }]
            }
          },
          {
            text: 'Stay focused on your own tasks',
            consequences: {
              stats: { performance: +2 },
              relationships: [{ name: 'Sofia Rodriguez', change: -2 }]
            }
          }
        ]
      }
    ];

    // Select event based on context
    if (playerSkills.leadership > 40 && Math.random() < 0.4) {
      return {
        ...adaptiveEvents[1],
        timestamp: new Date()
      };
    }

    if (Math.random() < 0.6) {
      return {
        ...adaptiveEvents[0],
        timestamp: new Date()
      };
    }

    return null;
  }

  // Complex guest behavior simulation
  generateDynamicGuestEvent(
    guestPersonality: string,
    previousInteractions: number,
    playerReputation: number
  ): GameEvent | null {
    
    const guestBehaviors = {
      'business': {
        patient: false,
        expectations: 'high',
        commonIssues: ['wifi', 'noise', 'checkout_speed'],
        satisfactionThreshold: 70
      },
      'tourist': {
        patient: true,
        expectations: 'medium',
        commonIssues: ['directions', 'amenities', 'recommendations'],
        satisfactionThreshold: 60
      },
      'problem': {
        patient: false,
        expectations: 'unrealistic',
        commonIssues: ['everything', 'refunds', 'upgrades'],
        satisfactionThreshold: 90
      }
    };

    // Generate behavior based on personality and previous service
    if (Math.random() < 0.3) {
      return this.createPersonalizedGuestScenario(guestPersonality, playerReputation);
    }

    return null;
  }

  private createPersonalizedGuestScenario(personality: string, reputation: number): GameEvent {
    if (personality === 'business' && reputation > 70) {
      return {
        id: `business-vip-${Date.now()}`,
        type: 'guest',
        title: 'VIP Business Guest',
        description: 'A frequent business traveler approaches. They recognize you from previous stays and seem pleased to see a familiar face.',
        urgency: 'low',
        timestamp: new Date(),
        options: [
          {
            text: 'Welcome them personally and expedite their check-in',
            consequences: {
              stats: { performance: +15, reputation: +5 },
              skills: { hospitality: +3, networking: +2 },
              money: 20 // Tip
            }
          },
          {
            text: 'Provide standard professional service',
            consequences: {
              stats: { performance: +8 },
              skills: { hospitality: +1 }
            }
          }
        ]
      };
    }

    return this.getGenericGuestEvent();
  }

  private getGenericGuestEvent(): GameEvent {
    return {
      id: `generic-${Date.now()}`,
      type: 'guest',
      title: 'Standard Guest Check-in',
      description: 'A guest approaches for a routine check-in.',
      urgency: 'low',
      timestamp: new Date(),
      options: [
        {
          text: 'Process check-in efficiently',
          consequences: {
            stats: { performance: +5 },
            skills: { efficiency: +1 }
          }
        }
      ]
    };
  }

  private analyzeRecentPerformance(): number {
    // Analyze last few events for performance trends
    const recentEvents = this.eventHistory.slice(-5);
    if (recentEvents.length === 0) return 50;
    
    // Simple performance calculation based on recent decisions
    return recentEvents.reduce((sum, event) => sum + 60, 0) / recentEvents.length;
  }

  private calculateAverageSkills(skills: any): number {
    const values = Object.values(skills) as number[];
    return values.reduce((sum, skill) => sum + skill, 0) / values.length;
  }

  public addEventToHistory(event: GameEvent): void {
    this.eventHistory.push(event);
    if (this.eventHistory.length > 50) {
      this.eventHistory = this.eventHistory.slice(-50); // Keep only recent events
    }
  }

  // Generate end-of-shift summary with intelligent feedback
  generateShiftSummary(
    events: GameEvent[], 
    responses: any[], 
    playerStats: any,
    playerSkills: any
  ): {
    performance: number;
    feedback: string[];
    skillRecommendations: string[];
    nextShiftPredictions: string[];
  } {
    
    let performance = 50;
    const feedback: string[] = [];
    const skillRecommendations: string[] = [];
    const nextShiftPredictions: string[] = [];

    // Analyze event handling
    events.forEach((event, index) => {
      const response = responses[index];
      if (response?.consequences?.stats?.performance) {
        performance += response.consequences.stats.performance;
      }
    });

    // Generate intelligent feedback
    if (performance >= 80) {
      feedback.push("Exceptional work tonight. You handled every situation with professionalism and skill.");
      nextShiftPredictions.push("Tomorrow you might be given more complex responsibilities.");
    } else if (performance >= 60) {
      feedback.push("Solid performance. You're developing good instincts for this work.");
      nextShiftPredictions.push("Keep building relationships with regular guests.");
    } else if (performance >= 40) {
      feedback.push("Room for improvement. Focus on guest satisfaction and efficiency.");
      skillRecommendations.push("Practice common scenarios during quiet periods.");
    } else {
      feedback.push("Performance below expectations. Consider additional training.");
      skillRecommendations.push("Review hotel policies and emergency procedures.");
    }

    // Skill-specific recommendations
    if (playerSkills.communication < 40) {
      skillRecommendations.push("Work on active listening and clear communication.");
    }
    if (playerSkills.efficiency < 30) {
      skillRecommendations.push("Focus on learning system shortcuts and workflow optimization.");
    }
    if (playerStats.stress > 70) {
      nextShiftPredictions.push("Consider stress management techniques before your next shift.");
    }

    return {
      performance: Math.max(0, Math.min(100, performance)),
      feedback,
      skillRecommendations,
      nextShiftPredictions
    };
  }
}

export const eventSystem = EventSystem.getInstance();