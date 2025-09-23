import React, { useState, useEffect } from 'react';
import { GameEvent } from './GameState';

// ============================================================================
// 🚀 ULTRA GAME ENGINE v2.0 - THE REVOLUTIONARY UPDATE 🚀
// ============================================================================

interface AIGuestPersonality {
  id: string;
  name: string;
  personality: {
    patience: number; // 0-100
    aggression: number;
    wealth: number;
    intelligence: number;
    socialSkills: number;
    stress: number;
    satisfaction: number;
  };
  backstory: string;
  currentMood: 'happy' | 'neutral' | 'frustrated' | 'angry' | 'delighted';
  preferences: string[];
  dislikes: string[];
  memoryOfPlayer: {
    interactions: number;
    lastEncounter: Date | null;
    overallExperience: number; // -100 to +100
    specificMemories: string[];
  };
  demographics: {
    age: number;
    occupation: string;
    travelReason: 'business' | 'vacation' | 'emergency' | 'relocation';
    groupSize: number;
    budget: 'low' | 'medium' | 'high' | 'luxury';
  };
  currentSituation: {
    roomNumber?: string;
    checkInTime?: Date;
    plannedStayDuration: number;
    specialRequests: string[];
    complaints: string[];
    compliments: string[];
  };
}

interface WeatherSystem {
  temperature: number;
  condition: 'clear' | 'rainy' | 'stormy' | 'snowy' | 'foggy';
  windSpeed: number;
  humidity: number;
  pressure: number;
  forecast: {
    tomorrow: string;
    dayAfter: string;
  };
}

interface EconomicFactors {
  localEventImpact: number; // Convention, concert, etc.
  seasonalMultiplier: number;
  competitorPricing: number;
  marketDemand: number;
  economicHealth: number;
}

interface HotelSystemStatus {
  elevators: { working: boolean; maintenanceNeeded: boolean }[];
  airConditioning: { efficiency: number; zones: { floor: number; working: boolean }[] };
  internet: { speed: number; stability: number; outages: number };
  plumbing: { pressure: number; hotWaterTemp: number; issues: string[] };
  electrical: { powerStability: number; backupGenerator: boolean };
  security: { cameras: number; alarms: boolean; keyCardSystem: boolean };
  housekeeping: { staffLevel: number; efficiency: number; supplies: number };
}

interface EmergencyTypes {
  fire: { severity: number; location: string; spreading: boolean };
  medical: { guestId: string; severity: number; type: string };
  security: { type: string; location: string; threatLevel: number };
  naturalDisaster: { type: string; severity: number; evacuationNeeded: boolean };
  powerOutage: { duration: number; cause: string; backupActive: boolean };
  waterDamage: { source: string; rooms: string[]; severity: number };
}

class UltraAIEngine {
  private static instance: UltraAIEngine;
  private guests: Map<string, AIGuestPersonality> = new Map();
  private weather: WeatherSystem;
  private economy: EconomicFactors;
  private hotelSystems: HotelSystemStatus;
  private emergencyActive: EmergencyTypes | null = null;
  
  static getInstance(): UltraAIEngine {
    if (!UltraAIEngine.instance) {
      UltraAIEngine.instance = new UltraAIEngine();
    }
    return UltraAIEngine.instance;
  }

  constructor() {
    this.weather = this.generateWeather();
    this.economy = this.generateEconomicFactors();
    this.hotelSystems = this.initializeHotelSystems();
    this.generateInitialGuests();
  }

  // 🧠 ADVANCED AI GUEST GENERATION
  generateAIGuest(): AIGuestPersonality {
    const names = [
      'Dr. Sarah Chen', 'Marcus Thompson', 'Elena Rodriguez', 'James Park',
      'Isabella Rossi', 'Ahmed Hassan', 'Victoria Schmidt', 'Raj Patel',
      'Maria Santos', 'David Kim', 'Anna Kowalski', 'Carlos Mendoza'
    ];
    
    const occupations = [
      'Software Engineer', 'Doctor', 'Lawyer', 'Teacher', 'Consultant',
      'Artist', 'Engineer', 'Nurse', 'Manager', 'Designer', 'Scientist'
    ];

    const age = Math.floor(Math.random() * 60) + 18;
    const wealth = Math.floor(Math.random() * 100);
    
    const guest: AIGuestPersonality = {
      id: `guest_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      name: names[Math.floor(Math.random() * names.length)],
      personality: {
        patience: Math.floor(Math.random() * 100),
        aggression: Math.floor(Math.random() * 100),
        wealth,
        intelligence: Math.floor(Math.random() * 100),
        socialSkills: Math.floor(Math.random() * 100),
        stress: Math.floor(Math.random() * 80) + 10,
        satisfaction: 50 // Neutral starting point
      },
      backstory: this.generateBackstory(age, wealth),
      currentMood: 'neutral',
      preferences: this.generatePreferences(),
      dislikes: this.generateDislikes(),
      memoryOfPlayer: {
        interactions: 0,
        lastEncounter: null,
        overallExperience: 0,
        specificMemories: []
      },
      demographics: {
        age,
        occupation: occupations[Math.floor(Math.random() * occupations.length)],
        travelReason: ['business', 'vacation', 'emergency', 'relocation'][Math.floor(Math.random() * 4)] as any,
        groupSize: Math.floor(Math.random() * 4) + 1,
        budget: wealth > 80 ? 'luxury' : wealth > 60 ? 'high' : wealth > 30 ? 'medium' : 'low'
      },
      currentSituation: {
        plannedStayDuration: Math.floor(Math.random() * 7) + 1,
        specialRequests: [],
        complaints: [],
        compliments: []
      }
    };

    return guest;
  }

  // 🌤️ DYNAMIC WEATHER SYSTEM
  generateWeather(): WeatherSystem {
    const conditions = ['clear', 'rainy', 'stormy', 'snowy', 'foggy'] as const;
    return {
      temperature: Math.floor(Math.random() * 60) + 20, // 20-80°F
      condition: conditions[Math.floor(Math.random() * conditions.length)],
      windSpeed: Math.floor(Math.random() * 30),
      humidity: Math.floor(Math.random() * 80) + 20,
      pressure: Math.floor(Math.random() * 100) + 950,
      forecast: {
        tomorrow: conditions[Math.floor(Math.random() * conditions.length)],
        dayAfter: conditions[Math.floor(Math.random() * conditions.length)]
      }
    };
  }

  // 💰 ECONOMIC IMPACT SYSTEM
  generateEconomicFactors(): EconomicFactors {
    return {
      localEventImpact: Math.random() * 2, // 0-2x multiplier
      seasonalMultiplier: Math.random() * 1.5 + 0.75, // 0.75-2.25x
      competitorPricing: Math.random() * 200 + 50, // $50-250
      marketDemand: Math.random() * 100,
      economicHealth: Math.random() * 100
    };
  }

  // 🏨 HOTEL SYSTEMS SIMULATION
  initializeHotelSystems(): HotelSystemStatus {
    return {
      elevators: [
        { working: Math.random() > 0.1, maintenanceNeeded: Math.random() > 0.7 },
        { working: Math.random() > 0.05, maintenanceNeeded: Math.random() > 0.8 }
      ],
      airConditioning: {
        efficiency: Math.floor(Math.random() * 40) + 60,
        zones: Array.from({ length: 5 }, (_, i) => ({
          floor: i + 1,
          working: Math.random() > 0.15
        }))
      },
      internet: {
        speed: Math.floor(Math.random() * 800) + 200,
        stability: Math.floor(Math.random() * 30) + 70,
        outages: Math.floor(Math.random() * 5)
      },
      plumbing: {
        pressure: Math.floor(Math.random() * 40) + 60,
        hotWaterTemp: Math.floor(Math.random() * 20) + 100,
        issues: []
      },
      electrical: {
        powerStability: Math.floor(Math.random() * 20) + 80,
        backupGenerator: Math.random() > 0.3
      },
      security: {
        cameras: Math.floor(Math.random() * 20) + 15,
        alarms: Math.random() > 0.1,
        keyCardSystem: Math.random() > 0.05
      },
      housekeeping: {
        staffLevel: Math.floor(Math.random() * 40) + 60,
        efficiency: Math.floor(Math.random() * 30) + 70,
        supplies: Math.floor(Math.random() * 50) + 50
      }
    };
  }

  // 🎭 ADVANCED EVENT GENERATION WITH AI
  generateDynamicEvent(
    playerStats: any,
    playerSkills: any,
    gameTime: any,
    hotelOccupancy: number
  ): GameEvent | null {
    
    // Environmental factors influence event type
    const weatherInfluence = this.weather.condition === 'stormy' ? 1.5 : 1.0;
    const economicInfluence = this.economy.localEventImpact;
    const systemInfluence = this.calculateSystemReliability();
    
    // AI determines event complexity based on player skill
    const playerCompetency = Object.values(playerSkills).reduce((a: number, b: number) => a + b, 0) / Object.keys(playerSkills).length;
    const eventComplexity = playerCompetency > 70 ? 'expert' : playerCompetency > 40 ? 'intermediate' : 'beginner';
    
    // Generate context-aware events
    const eventTypes = [
      this.generateAdvancedGuestEvent(eventComplexity),
      this.generateSystemFailureEvent(systemInfluence),
      this.generateWeatherEvent(weatherInfluence),
      this.generateStaffEvent(),
      this.generateBusinessEvent(economicInfluence),
      this.generateSocialMediaEvent(),
      this.generateVIPEvent(),
      this.generateGroupEvent(),
      this.generateMaintenanceEvent(),
      this.generateHealthSafetyEvent()
    ];

    const validEvents = eventTypes.filter(event => event !== null);
    if (validEvents.length === 0) return null;

    return validEvents[Math.floor(Math.random() * validEvents.length)];
  }

  private generateAdvancedGuestEvent(complexity: string): GameEvent | null {
    const guest = this.generateAIGuest();
    
    const events = {
      beginner: [
        {
          title: `${guest.name} - Room Service Request`,
          description: `${guest.name}, a ${guest.demographics.occupation}, has called requesting extra towels and pillows. They seem patient and understanding.`,
          urgency: 'low' as const,
          options: [
            {
              text: 'Personally deliver the items with a warm smile',
              consequences: {
                stats: { performance: +12, energy: -5 },
                skills: { hospitality: +3, communication: +1 }
              }
            },
            {
              text: 'Call housekeeping to handle the request',
              consequences: {
                stats: { performance: +8, energy: -2 },
                skills: { efficiency: +2 }
              }
            },
            {
              text: 'Let them know housekeeping will handle it in the morning',
              consequences: {
                stats: { performance: -5, stress: +3 },
                skills: { communication: -1 }
              }
            }
          ]
        }
      ],
      intermediate: [
        {
          title: `${guest.name} - Complex Billing Dispute`,
          description: `${guest.name} is disputing charges on their bill, claiming they never used the minibar. They have receipts and seem organized but frustrated. The PMS shows minibar access at 2:47 AM.`,
          urgency: 'medium' as const,
          options: [
            {
              text: 'Carefully review all charges with the guest and investigate',
              consequences: {
                stats: { performance: +15, stress: +8, energy: -10 },
                skills: { communication: +4, crisisManagement: +2, efficiency: +1 }
              },
              requiresSkill: { skill: 'communication', level: 30 }
            },
            {
              text: 'Remove the charges immediately to avoid conflict',
              consequences: {
                stats: { performance: +8, stress: +3 },
                skills: { hospitality: +2 },
                money: -25
              }
            },
            {
              text: 'Explain the system is automated and charges are accurate',
              consequences: {
                stats: { performance: -8, stress: +15 },
                relationships: [{ name: 'Guest Satisfaction', change: -10 }]
              }
            }
          ]
        }
      ],
      expert: [
        {
          title: `${guest.name} - VIP Crisis Management`,
          description: `${guest.name}, a high-profile ${guest.demographics.occupation}, has discovered their confidential meeting room was double-booked. Local media is outside, and they need immediate solutions. This could make or break the hotel's reputation.`,
          urgency: 'critical' as const,
          options: [
            {
              text: 'Evacuate the other party to a luxury suite and upgrade services',
              consequences: {
                stats: { performance: +25, stress: +20, energy: -15 },
                skills: { crisisManagement: +6, leadership: +4, networking: +3 },
                money: -200
              },
              requiresSkill: { skill: 'crisisManagement', level: 60 }
            },
            {
              text: 'Negotiate a time-sharing solution with both parties',
              consequences: {
                stats: { performance: +18, stress: +15, energy: -12 },
                skills: { communication: +5, leadership: +3 }
              },
              requiresSkill: { skill: 'communication', level: 50 }
            },
            {
              text: 'Call the manager immediately for assistance',
              consequences: {
                stats: { performance: +5, stress: +25 },
                relationships: [{ name: 'Marcus Chen', change: -5 }]
              }
            }
          ]
        }
      ]
    };

    const eventArray = events[complexity as keyof typeof events];
    const selectedEvent = eventArray[Math.floor(Math.random() * eventArray.length)];
    
    return {
      id: `ai-guest-${Date.now()}`,
      type: 'guest',
      ...selectedEvent,
      timestamp: new Date()
    };
  }

  private generateWeatherEvent(influence: number): GameEvent | null {
    if (this.weather.condition === 'stormy' && Math.random() < 0.4) {
      return {
        id: `weather-${Date.now()}`,
        type: 'emergency',
        title: 'Severe Storm Impact',
        description: `A severe thunderstorm has knocked out power to several city blocks. The hotel is running on backup generators, and anxious guests are gathering in the lobby seeking information and reassurance.`,
        urgency: 'high',
        timestamp: new Date(),
        options: [
          {
            text: 'Set up an information station and provide regular updates',
            consequences: {
              stats: { performance: +20, stress: +10, energy: -15 },
              skills: { leadership: +4, communication: +3, crisisManagement: +2 }
            }
          },
          {
            text: 'Distribute emergency candles and snacks to guests',
            consequences: {
              stats: { performance: +15, energy: -10 },
              skills: { hospitality: +3, crisisManagement: +2 },
              money: -50
            }
          },
          {
            text: 'Focus on maintaining essential services only',
            consequences: {
              stats: { performance: +8, stress: +5 },
              skills: { efficiency: +2 }
            }
          }
        ]
      };
    }
    return null;
  }

  private generateSystemFailureEvent(reliability: number): GameEvent | null {
    if (reliability < 0.7 && Math.random() < 0.3) {
      const systems = ['elevator', 'internet', 'AC', 'keycard'];
      const failedSystem = systems[Math.floor(Math.random() * systems.length)];
      
      return {
        id: `system-${Date.now()}`,
        type: 'system',
        title: `${failedSystem.toUpperCase()} System Failure`,
        description: `The hotel's ${failedSystem} system has malfunctioned. Multiple guests are affected and complaints are mounting. Maintenance is unavailable until morning.`,
        urgency: 'high',
        timestamp: new Date(),
        options: [
          {
            text: 'Implement emergency workarounds and assist guests personally',
            consequences: {
              stats: { performance: +18, stress: +12, energy: -20 },
              skills: { crisisManagement: +4, techSkills: +2, hospitality: +2 }
            }
          },
          {
            text: 'Offer compensation and upgrades to affected guests',
            consequences: {
              stats: { performance: +12, stress: +5 },
              skills: { hospitality: +3 },
              money: -100
            }
          },
          {
            text: 'Explain the situation and ask for patience',
            consequences: {
              stats: { performance: +5, stress: +15 },
              skills: { communication: +1 }
            }
          }
        ]
      };
    }
    return null;
  }

  private generateBusinessEvent(economicInfluence: number): GameEvent | null {
    if (economicInfluence > 1.5 && Math.random() < 0.25) {
      return {
        id: `business-${Date.now()}`,
        type: 'business',
        title: 'Corporate Group Booking Opportunity',
        description: `A major tech company is looking to book 40 rooms for a week-long conference. They're comparing your hotel with competitors and need an immediate response with pricing and amenities.`,
        urgency: 'medium',
        timestamp: new Date(),
        options: [
          {
            text: 'Prepare a comprehensive proposal with competitive pricing',
            consequences: {
              stats: { performance: +25, stress: +8, energy: -15 },
              skills: { networking: +5, communication: +3, efficiency: +2 },
              money: +1200
            },
            requiresSkill: { skill: 'networking', level: 40 }
          },
          {
            text: 'Offer standard corporate rates and basic amenities',
            consequences: {
              stats: { performance: +12, stress: +3 },
              skills: { efficiency: +2 },
              money: +600
            }
          },
          {
            text: 'Refer them to speak with management in the morning',
            consequences: {
              stats: { performance: -5, stress: +5 },
              money: -200 // Lost opportunity
            }
          }
        ]
      };
    }
    return null;
  }

  private generateSocialMediaEvent(): GameEvent | null {
    if (Math.random() < 0.15) {
      return {
        id: `social-${Date.now()}`,
        type: 'social',
        title: 'Viral Social Media Incident',
        description: `A guest has posted a negative review on social media claiming poor service, and it's gaining traction. Other guests are starting to mention it, and hotel reputation is at risk.`,
        urgency: 'high',
        timestamp: new Date(),
        options: [
          {
            text: 'Proactively address the guest\'s concerns and document resolution',
            consequences: {
              stats: { performance: +20, stress: +15, energy: -10 },
              skills: { communication: +4, crisisManagement: +3, networking: +2 }
            },
            requiresSkill: { skill: 'communication', level: 35 }
          },
          {
            text: 'Focus on providing exceptional service to other guests',
            consequences: {
              stats: { performance: +12, stress: +8 },
              skills: { hospitality: +3 }
            }
          },
          {
            text: 'Ignore the social media issue and continue normal operations',
            consequences: {
              stats: { performance: -15, stress: +20 },
              relationships: [{ name: 'Hotel Reputation', change: -20 }]
            }
          }
        ]
      };
    }
    return null;
  }

  private generateVIPEvent(): GameEvent | null {
    if (Math.random() < 0.1) {
      const vipNames = ['Celebrity Chef Gordon Ramsay', 'Tech CEO Sarah Park', 'Senator Williams', 'Ambassador Chen'];
      const vip = vipNames[Math.floor(Math.random() * vipNames.length)];
      
      return {
        id: `vip-${Date.now()}`,
        type: 'vip',
        title: `Surprise VIP Arrival - ${vip}`,
        description: `${vip} has arrived unexpectedly without a reservation. They need immediate accommodation and are willing to pay premium rates, but the hotel is nearly full.`,
        urgency: 'critical',
        timestamp: new Date(),
        options: [
          {
            text: 'Upgrade a current guest and offer them compensation',
            consequences: {
              stats: { performance: +30, stress: +20, energy: -15 },
              skills: { networking: +6, leadership: +4, crisisManagement: +3 },
              money: +500
            },
            requiresSkill: { skill: 'networking', level: 50 }
          },
          {
            text: 'Offer the manager\'s emergency suite',
            consequences: {
              stats: { performance: +20, stress: +15 },
              skills: { crisisManagement: +3, hospitality: +2 },
              money: +300,
              relationships: [{ name: 'Marcus Chen', change: -10 }]
            }
          },
          {
            text: 'Politely explain no rooms are available',
            consequences: {
              stats: { performance: -25, stress: +25 },
              relationships: [{ name: 'Hotel Reputation', change: -30 }]
            }
          }
        ]
      };
    }
    return null;
  }

  private generateGroupEvent(): GameEvent | null {
    if (Math.random() < 0.2) {
      return {
        id: `group-${Date.now()}`,
        type: 'group',
        title: 'Wedding Party Crisis',
        description: `A 50-person wedding party has arrived for their block reservation, but half the rooms aren't ready due to housekeeping delays. The bride is extremely upset and threatening to leave.`,
        urgency: 'critical',
        timestamp: new Date(),
        options: [
          {
            text: 'Personally coordinate with housekeeping for immediate room preparation',
            consequences: {
              stats: { performance: +25, stress: +25, energy: -20 },
              skills: { leadership: +5, crisisManagement: +4, communication: +3 }
            },
            requiresSkill: { skill: 'leadership', level: 40 }
          },
          {
            text: 'Offer the conference room as temporary accommodation with refreshments',
            consequences: {
              stats: { performance: +15, stress: +15, energy: -15 },
              skills: { crisisManagement: +3, hospitality: +2 },
              money: -150
            }
          },
          {
            text: 'Explain the delay and ask for patience',
            consequences: {
              stats: { performance: -20, stress: +30 },
              relationships: [{ name: 'Guest Satisfaction', change: -25 }]
            }
          }
        ]
      };
    }
    return null;
  }

  private generateMaintenanceEvent(): GameEvent | null {
    if (Math.random() < 0.25) {
      return {
        id: `maintenance-${Date.now()}`,
        type: 'maintenance',
        title: 'Critical Infrastructure Issue',
        description: `The main water pipe has burst in the basement, affecting water pressure throughout the hotel. Guests are calling about low water pressure and some rooms have no water at all.`,
        urgency: 'critical',
        timestamp: new Date(),
        options: [
          {
            text: 'Coordinate emergency repairs and guest relocation',
            consequences: {
              stats: { performance: +20, stress: +20, energy: -25 },
              skills: { crisisManagement: +5, leadership: +3, efficiency: +2 },
              money: -300
            },
            requiresSkill: { skill: 'crisisManagement', level: 45 }
          },
          {
            text: 'Provide bottled water and partial refunds to affected guests',
            consequences: {
              stats: { performance: +12, stress: +12, energy: -10 },
              skills: { hospitality: +3, crisisManagement: +2 },
              money: -200
            }
          },
          {
            text: 'Wait for morning maintenance crew to handle the issue',
            consequences: {
              stats: { performance: -25, stress: +35 },
              relationships: [{ name: 'Guest Satisfaction', change: -35 }]
            }
          }
        ]
      };
    }
    return null;
  }

  private generateHealthSafetyEvent(): GameEvent | null {
    if (Math.random() < 0.1) {
      return {
        id: `health-${Date.now()}`,
        type: 'health',
        title: 'Guest Medical Emergency',
        description: `A guest in room 237 is experiencing chest pain and difficulty breathing. Their family is panicked and other guests are gathering in the hallway. Emergency services need to be contacted immediately.`,
        urgency: 'critical',
        timestamp: new Date(),
        options: [
          {
            text: 'Call 911 immediately while coordinating guest assistance',
            consequences: {
              stats: { performance: +30, stress: +30, energy: -20 },
              skills: { crisisManagement: +6, leadership: +4, composure: +3 }
            },
            requiresSkill: { skill: 'crisisManagement', level: 30 }
          },
          {
            text: 'Clear the area and wait for emergency responders',
            consequences: {
              stats: { performance: +15, stress: +20, energy: -10 },
              skills: { crisisManagement: +3, composure: +2 }
            }
          },
          {
            text: 'Ask if anyone is a doctor while calling emergency services',
            consequences: {
              stats: { performance: +20, stress: +25, energy: -15 },
              skills: { crisisManagement: +4, communication: +2 }
            }
          }
        ]
      };
    }
    return null;
  }

  private generateStaffEvent(): GameEvent | null {
    if (Math.random() < 0.2) {
      return {
        id: `staff-${Date.now()}`,
        type: 'staff',
        title: 'Staff Shortage Crisis',
        description: `Two housekeeping staff members called in sick with flu symptoms, and the night security guard is running late due to a family emergency. You're severely understaffed during a busy night.`,
        urgency: 'high',
        timestamp: new Date(),
        options: [
          {
            text: 'Take on additional responsibilities and work extra hours',
            consequences: {
              stats: { performance: +25, stress: +20, energy: -30 },
              skills: { leadership: +4, efficiency: +3, composure: +2 }
            }
          },
          {
            text: 'Call day shift staff to see if anyone can come in early',
            consequences: {
              stats: { performance: +15, stress: +10, energy: -10 },
              skills: { networking: +3, leadership: +2 },
              relationships: [{ name: 'Day Shift Staff', change: -5 }]
            }
          },
          {
            text: 'Focus on essential services only',
            consequences: {
              stats: { performance: +8, stress: +15 },
              skills: { efficiency: +2 },
              relationships: [{ name: 'Guest Satisfaction', change: -10 }]
            }
          }
        ]
      };
    }
    return null;
  }

  // 🔧 UTILITY METHODS
  private generateBackstory(age: number, wealth: number): string {
    const backstories = [
      `A ${age}-year-old professional with ${wealth > 50 ? 'considerable' : 'modest'} means, traveling for business.`,
      `Recent ${age > 40 ? 'experienced' : 'young'} professional seeking ${wealth > 70 ? 'luxury' : 'comfort'} accommodations.`,
      `${age}-year-old individual on a ${wealth > 60 ? 'well-planned' : 'budget'} vacation.`
    ];
    return backstories[Math.floor(Math.random() * backstories.length)];
  }

  private generatePreferences(): string[] {
    const prefs = [
      'Quiet rooms', 'High floor', 'Extra pillows', 'Room service', 'Early check-in',
      'Late check-out', 'Non-smoking', 'City view', 'Fast WiFi', 'Gym access'
    ];
    return prefs.slice(0, Math.floor(Math.random() * 4) + 1);
  }

  private generateDislikes(): string[] {
    const dislikes = [
      'Noise', 'Slow service', 'Dirty rooms', 'Poor WiFi', 'Crowds',
      'Waiting', 'Confusion', 'Hidden fees', 'Broken amenities'
    ];
    return dislikes.slice(0, Math.floor(Math.random() * 3) + 1);
  }

  private generateInitialGuests(): void {
    // Generate 5-15 initial guests
    const guestCount = Math.floor(Math.random() * 10) + 5;
    for (let i = 0; i < guestCount; i++) {
      const guest = this.generateAIGuest();
      this.guests.set(guest.id, guest);
    }
  }

  private calculateSystemReliability(): number {
    const systems = [
      this.hotelSystems.elevators.every(e => e.working) ? 1 : 0.5,
      this.hotelSystems.airConditioning.efficiency / 100,
      this.hotelSystems.internet.stability / 100,
      this.hotelSystems.electrical.powerStability / 100,
      this.hotelSystems.security.alarms ? 1 : 0.7
    ];
    return systems.reduce((a, b) => a + b, 0) / systems.length;
  }

  // 📊 PUBLIC INTERFACE METHODS
  getWeatherData(): WeatherSystem {
    return this.weather;
  }

  getEconomicData(): EconomicFactors {
    return this.economy;
  }

  getHotelSystemsStatus(): HotelSystemStatus {
    return this.hotelSystems;
  }

  getAllGuests(): AIGuestPersonality[] {
    return Array.from(this.guests.values());
  }

  updateGuestExperience(guestId: string, experienceChange: number): void {
    const guest = this.guests.get(guestId);
    if (guest) {
      guest.memoryOfPlayer.overallExperience += experienceChange;
      guest.memoryOfPlayer.interactions += 1;
      guest.memoryOfPlayer.lastEncounter = new Date();
    }
  }

  simulateSystemDegradation(): void {
    // Systems degrade over time
    if (Math.random() < 0.1) {
      this.hotelSystems.airConditioning.efficiency -= Math.floor(Math.random() * 5) + 1;
    }
    if (Math.random() < 0.05) {
      this.hotelSystems.internet.stability -= Math.floor(Math.random() * 10) + 1;
    }
    // Add more degradation logic
  }

  updateWeather(): void {
    // Weather changes every few hours
    this.weather = this.generateWeather();
  }

  updateEconomy(): void {
    // Economic factors change daily
    this.economy = this.generateEconomicFactors();
  }
}

export const ultraAIEngine = UltraAIEngine.getInstance();
export type { AIGuestPersonality, WeatherSystem, EconomicFactors, HotelSystemStatus };