import React from 'react';
import { useGameState, GameEvent, EventOption } from './GameState';

// Guest personalities and behaviors
export const guestPersonalities = [
  {
    type: 'business',
    name: 'Business Traveler',
    traits: ['Impatient', 'Professional', 'Frequent'],
    preferredTreatment: 'efficiency',
    commonRequests: ['Early check-in', 'Late check-out', 'Quiet room', 'Wake-up call'],
    stressTriggers: ['Slow service', 'Loud noise', 'WiFi issues']
  },
  {
    type: 'tourist',
    name: 'Tourist Family',
    traits: ['Excited', 'Price-conscious', 'Demanding'],
    preferredTreatment: 'friendliness',
    commonRequests: ['Local recommendations', 'Extra towels', 'Pool hours', 'Parking'],
    stressTriggers: ['Hidden fees', 'Dirty rooms', 'Broken amenities']
  },
  {
    type: 'problem',
    name: 'Difficult Guest',
    traits: ['Aggressive', 'Unreasonable', 'Entitled'],
    preferredTreatment: 'authority',
    commonRequests: ['Refunds', 'Manager', 'Room upgrade', 'Compensation'],
    stressTriggers: ['Being ignored', 'Policy explanations', 'Waiting']
  },
  {
    type: 'regular',
    name: 'Regular Customer',
    traits: ['Familiar', 'Loyal', 'Predictable'],
    preferredTreatment: 'personal',
    commonRequests: ['Usual room', 'Same service', 'Small talk', 'Special requests'],
    stressTriggers: ['New staff', 'Changes', 'Being treated like stranger']
  }
];

// Dynamic event generation system
export class GameEngine {
  private static instance: GameEngine;
  
  static getInstance(): GameEngine {
    if (!GameEngine.instance) {
      GameEngine.instance = new GameEngine();
    }
    return GameEngine.instance;
  }

  generateRandomEvent(gameTime: any, playerStats: any, playerSkills: any): GameEvent | null {
    // Force generate events for testing - increase probability
    const forceEventChance = 0.8; // 80% chance to generate event
    
    if (Math.random() > forceEventChance) return null;
    
    const events = [
      this.generateGuestEvent(gameTime),
      this.generateSystemEvent(gameTime),
      this.generateEmergencyEvent(gameTime, playerStats),
      this.generateCoworkerEvent(gameTime),
      this.generatePersonalEvent(gameTime, playerStats)
    ];

    // Filter out null events and randomly select one
    const validEvents = events.filter(event => event !== null);
    if (validEvents.length === 0) {
      // Force generate a basic guest event if nothing else available
      return this.generateBasicGuestEvent();
    }

    const randomEvent = validEvents[Math.floor(Math.random() * validEvents.length)];
    return randomEvent;
  }

  private generateBasicGuestEvent(): GameEvent {
    const basicEvents = [
      {
        title: 'Guest Check-in Request',
        description: 'A guest approaches the front desk with a reservation confirmation in hand, looking tired from their journey.',
        urgency: 'medium' as const,
        options: [
          {
            text: 'Welcome them warmly and process check-in efficiently',
            consequences: {
              stats: { performance: +8, energy: -3 },
              skills: { hospitality: +1, efficiency: +1 }
            }
          },
          {
            text: 'Process check-in quickly without much interaction',
            consequences: {
              stats: { performance: +5, energy: -1 },
              skills: { efficiency: +1 }
            }
          }
        ]
      }
    ];
    
    return {
      id: `basic-guest-${Date.now()}`,
      type: 'guest',
      ...basicEvents[0],
      timestamp: new Date()
    };
  }

  private generateGuestEvent(gameTime: any): GameEvent | null {
    // Increase guest event frequency significantly
    if (Math.random() < 0.7) { // 70% chance during any shift
      const scenarios = [
      {
        type: 'guest' as const,
        title: 'Late Night Check-in',
        description: 'A tired business traveler arrives at 2 AM demanding a room. They look exhausted and frustrated.',
        urgency: 'medium' as const,
        options: [
          {
            text: 'Welcome them warmly and process check-in quickly',
            consequences: {
              stats: { energy: -5, performance: +10 },
              skills: { hospitality: +2, efficiency: +1 }
            }
          },
          {
            text: 'Explain hotel policies and take your time with paperwork',
            consequences: {
              stats: { stress: +5, performance: -5 },
              skills: { efficiency: -1 }
            }
          }
        ]
      },
      {
        type: 'guest' as const,
        title: 'Angry Guest Complaint',
        description: 'A guest storms to the front desk yelling about a dirty room and demanding a refund immediately.',
        urgency: 'high' as const,
        options: [
          {
            text: 'Listen calmly and offer to inspect the room personally',
            consequences: {
              stats: { stress: +3, performance: +15 },
              skills: { communication: +3, composure: +2 }
            },
            requiresSkill: { skill: 'composure', level: 25 }
          },
          {
            text: 'Apologize and immediately offer a room change',
            consequences: {
              stats: { stress: +5, performance: +5 },
              skills: { hospitality: +2 }
            }
          },
          {
            text: 'Explain that housekeeping has already left for the night',
            consequences: {
              stats: { stress: +10, performance: -10 },
              relationships: [{ name: 'Regional Manager', change: -5 }]
            }
          }
        ]
      },
      {
        type: 'guest' as const,
        title: 'Suspicious Activity',
        description: 'You notice a guest bringing multiple people to their room throughout the night. Something seems off.',
        urgency: 'high' as const,
        options: [
          {
            text: 'Document observations and call security discreetly',
            consequences: {
              stats: { stress: +5, performance: +10 },
              skills: { crisisManagement: +3 }
            }
          },
          {
            text: 'Confront the guest directly about the activity',
            consequences: {
              stats: { stress: +15, performance: -5 },
              skills: { composure: -2 }
            }
          },
          {
            text: 'Ignore it - not your business',
            consequences: {
              stats: { stress: -2, performance: -15 },
              relationships: [{ name: 'Marcus Chen', change: -10 }]
            }
          }
        ]
      }
    ];

      const scenario = scenarios[Math.floor(Math.random() * scenarios.length)];
      return {
        id: `guest-${Date.now()}`,
        ...scenario,
        timestamp: new Date()
      };
    }

    return null;
  }

  private generateSystemEvent(gameTime: any): GameEvent | null {
    const techEvents = [
      {
        type: 'system' as const,
        title: 'PMS System Crash',
        description: 'The hotel computer system suddenly freezes during a guest check-in. The guest is getting impatient.',
        urgency: 'high' as const,
        options: [
          {
            text: 'Try the manual restart procedure you learned in training',
            consequences: {
              stats: { stress: +5, performance: +10 },
              skills: { techSkills: +3, efficiency: +1 }
            },
            requiresSkill: { skill: 'techSkills', level: 30 }
          },
          {
            text: 'Use the backup paper system while apologizing to guest',
            consequences: {
              stats: { stress: +8, energy: -10 },
              skills: { communication: +2, efficiency: -1 }
            }
          },
          {
            text: 'Call the night manager immediately',
            consequences: {
              stats: { stress: +3, performance: -5 },
              relationships: [{ name: 'Marcus Chen', change: -3 }]
            }
          }
        ]
      },
      {
        type: 'system' as const,
        title: 'Key Card System Malfunction',
        description: 'The magnetic key card programmer is producing blank cards. You have guests waiting for room keys.',
        urgency: 'medium' as const,
        options: [
          {
            text: 'Try reprogramming the machine using the technical manual',
            consequences: {
              stats: { stress: +3, performance: +8 },
              skills: { techSkills: +2, efficiency: +1 }
            }
          },
          {
            text: 'Use master keys temporarily and document the issue',
            consequences: {
              stats: { stress: +5, performance: +3 },
              skills: { crisisManagement: +1 }
            }
          }
        ]
      }
    ];

    if (Math.random() < 0.3) {
      const event = techEvents[Math.floor(Math.random() * techEvents.length)];
      return {
        id: `system-${Date.now()}`,
        ...event,
        timestamp: new Date()
      };
    }

    return null;
  }

  private generateEmergencyEvent(gameTime: any, playerStats: any): GameEvent | null {
    // Lower chance but high impact events
    if (Math.random() < 0.15) {
      const emergencies = [
        {
          type: 'emergency' as const,
          title: 'Fire Alarm Activation',
          description: 'The fire alarm suddenly starts blaring throughout the hotel. Guests are coming to the lobby confused and panicked.',
          urgency: 'critical' as const,
          options: [
            {
              text: 'Follow emergency protocol: Call 911 and begin evacuation',
              consequences: {
                stats: { stress: +20, performance: +25 },
                skills: { crisisManagement: +5, leadership: +3 }
              },
              requiresSkill: { skill: 'crisisManagement', level: 15 }
            },
            {
              text: 'Check if it\'s a false alarm first',
              consequences: {
                stats: { stress: +25, performance: -10 },
                skills: { crisisManagement: -2 }
              }
            },
            {
              text: 'Panic and call the manager',
              consequences: {
                stats: { stress: +30, performance: -20 },
                relationships: [{ name: 'Marcus Chen', change: -15 }]
              }
            }
          ]
        },
        {
          type: 'emergency' as const,
          title: 'Medical Emergency',
          description: 'A guest has collapsed in the lobby and appears to be unconscious. Other guests are gathering around.',
          urgency: 'critical' as const,
          options: [
            {
              text: 'Call 911 immediately and clear the area',
              consequences: {
                stats: { stress: +15, performance: +20 },
                skills: { crisisManagement: +4, leadership: +2 }
              }
            },
            {
              text: 'Try to help the guest yourself',
              consequences: {
                stats: { stress: +25, performance: -5 },
                skills: { crisisManagement: +1 }
              }
            },
            {
              text: 'Ask if anyone else is a doctor',
              consequences: {
                stats: { stress: +20, performance: +5 },
                skills: { communication: +1 }
              }
            }
          ]
        }
      ];

      const emergency = emergencies[Math.floor(Math.random() * emergencies.length)];
      return {
        id: `emergency-${Date.now()}`,
        ...emergency,
        timestamp: new Date()
      };
    }

    return null;
  }

  private generateCoworkerEvent(gameTime: any): GameEvent | null {
    const coworkerEvents = [
      {
        type: 'coworker' as const,
        title: 'Marcus Gives Feedback',
        description: 'Your manager Marcus approaches with some observations about your work performance tonight.',
        urgency: 'low' as const,
        options: [
          {
            text: 'Listen carefully and ask for specific improvement areas',
            consequences: {
              stats: { performance: +5 },
              skills: { communication: +2, networking: +1 },
              relationships: [{ name: 'Marcus Chen', change: +5 }]
            }
          },
          {
            text: 'Thank him briefly and get back to work',
            consequences: {
              stats: { performance: +2 },
              relationships: [{ name: 'Marcus Chen', change: +1 }]
            }
          },
          {
            text: 'Defend your performance and explain challenges',
            consequences: {
              stats: { stress: +5 },
              relationships: [{ name: 'Marcus Chen', change: -3 }]
            }
          }
        ]
      },
      {
        type: 'coworker' as const,
        title: 'Day Shift Handover',
        description: 'Sofia from the day shift left you a detailed note about problem guests and maintenance issues.',
        urgency: 'low' as const,
        options: [
          {
            text: 'Review the notes carefully and prepare accordingly',
            consequences: {
              stats: { performance: +8, energy: -5 },
              skills: { efficiency: +2 },
              relationships: [{ name: 'Sofia Rodriguez', change: +3 }]
            }
          },
          {
            text: 'Skim the notes quickly and deal with issues as they come',
            consequences: {
              stats: { stress: +3, performance: +2 },
              skills: { efficiency: -1 }
            }
          }
        ]
      }
    ];

    if (Math.random() < 0.4) {
      const event = coworkerEvents[Math.floor(Math.random() * coworkerEvents.length)];
      return {
        id: `coworker-${Date.now()}`,
        ...event,
        timestamp: new Date()
      };
    }

    return null;
  }

  private generatePersonalEvent(gameTime: any, playerStats: any): GameEvent | null {
    const personalEvents = [
      {
        type: 'personal' as const,
        title: 'Energy Crash',
        description: 'It\'s 4 AM and you\'re feeling the effects of the night shift. Your energy is dropping and you\'re struggling to stay alert.',
        urgency: 'medium' as const,
        options: [
          {
            text: 'Take a 10-minute break and get some fresh air',
            consequences: {
              stats: { energy: +10, stress: -5 },
              skills: { composure: +1 }
            }
          },
          {
            text: 'Drink another coffee and push through',
            consequences: {
              stats: { energy: +5, stress: +5 },
              skills: { efficiency: -1 }
            }
          },
          {
            text: 'Try to stay busy to keep yourself awake',
            consequences: {
              stats: { energy: -2, performance: +3 },
              skills: { efficiency: +1 }
            }
          }
        ]
      }
    ];

    // More likely when energy is low
    if (playerStats.energy < 30 && Math.random() < 0.5) {
      const event = personalEvents[Math.floor(Math.random() * personalEvents.length)];
      return {
        id: `personal-${Date.now()}`,
        ...event,
        timestamp: new Date()
      };
    }

    return null;
  }

  // Calculate shift performance score
  calculateShiftScore(events: GameEvent[], responses: any[]): {
    score: number;
    grade: string;
    feedback: string[];
    bonuses: {
      stats?: any;
      skills?: any;
      money?: number;
    };
  } {
    let score = 50; // Base score
    const feedback: string[] = [];
    const bonuses: any = {};

    // Analyze event responses
    events.forEach((event, index) => {
      const response = responses[index];
      if (response) {
        if (response.consequences.stats?.performance) {
          score += response.consequences.stats.performance;
        }
      }
    });

    // Determine grade and feedback
    let grade = 'F';
    if (score >= 90) {
      grade = 'A+';
      feedback.push('Outstanding performance! You handled every situation with professionalism.');
      bonuses.money = 25; // Bonus tip money
    } else if (score >= 80) {
      grade = 'A';
      feedback.push('Excellent work. You\'re showing real potential.');
      bonuses.money = 15;
    } else if (score >= 70) {
      grade = 'B';
      feedback.push('Good job tonight. Keep improving.');
      bonuses.money = 10;
    } else if (score >= 60) {
      grade = 'C';
      feedback.push('Acceptable performance. Work on your guest service skills.');
    } else if (score >= 50) {
      grade = 'D';
      feedback.push('Below expectations. You need to improve quickly.');
    } else {
      grade = 'F';
      feedback.push('Poor performance. This job may not be for you.');
      bonuses.stats = { stress: +10 };
    }

    return { score, grade, feedback, bonuses };
  }
}

export const gameEngine = GameEngine.getInstance();