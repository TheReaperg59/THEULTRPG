import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { GameEvent } from './GameState';
import { Home, Car, Heart, GraduationCap, DollarSign, Phone, AlertTriangle } from 'lucide-react';

// Life events that happen outside of work but affect your career
export const lifeEventTemplates = [
  {
    id: 'apartment_issues',
    title: 'Apartment Problems',
    type: 'housing',
    icon: <Home className="w-5 h-5" />,
    triggers: {
      lowIncome: true,
      highStress: true,
      randomChance: 0.15
    },
    variants: [
      {
        title: 'Landlord Raises Rent',
        description: 'Your landlord just informed you that rent is going up by $200 next month. Your current budget is already tight.',
        urgency: 'high' as const,
        options: [
          {
            text: 'Negotiate with landlord using your communication skills',
            consequences: {
              stats: { stress: +5, finance: +10 },
              skills: { communication: +2, networking: +1 }
            },
            requiresSkill: { skill: 'communication', level: 35 },
            money: -100
          },
          {
            text: 'Accept the increase and cut other expenses',
            consequences: {
              stats: { stress: +15, happiness: -10 },
              money: -200
            }
          },
          {
            text: 'Start looking for a cheaper place immediately',
            consequences: {
              stats: { stress: +20, energy: -15 },
              money: -50 // Moving costs eventually
            }
          },
          {
            text: 'Ask family for financial help',
            consequences: {
              stats: { stress: +10, happiness: -5 },
              money: +200,
              relationships: [{ name: 'Family', change: -5 }]
            }
          }
        ]
      },
      {
        title: 'Apartment Flooding',
        description: 'A pipe burst in your apartment and water damaged your belongings. You need to find temporary housing while repairs are made.',
        urgency: 'critical' as const,
        options: [
          {
            text: 'Stay at a cheap motel and file insurance claim',
            consequences: {
              stats: { stress: +10, energy: -5 },
              money: -150
            }
          },
          {
            text: 'Ask coworkers if you can crash at their place',
            consequences: {
              stats: { stress: +5, happiness: -5 },
              relationships: [{ name: 'Sofia Rodriguez', change: +5 }]
            },
            requiresSkill: { skill: 'networking', level: 25 }
          },
          {
            text: 'Sleep in your car for a few nights',
            consequences: {
              stats: { stress: +15, health: -10, energy: -20 }
            }
          }
        ]
      }
    ]
  },
  {
    id: 'transportation',
    title: 'Transportation Crisis',
    type: 'mobility',
    icon: <Car className="w-5 h-5" />,
    triggers: {
      lowIncome: true,
      randomChance: 0.1
    },
    variants: [
      {
        title: 'Car Breaks Down',
        description: 'Your old car finally gave up and won\'t start. The mechanic says it needs $800 in repairs, but the car is only worth $500.',
        urgency: 'high' as const,
        options: [
          {
            text: 'Pay for expensive repairs to keep the car running',
            consequences: {
              stats: { stress: +10 },
              money: -800
            }
          },
          {
            text: 'Sell the car for scrap and use public transportation',
            consequences: {
              stats: { stress: +20, energy: -10 },
              money: +200 // Scrap value
            }
          },
          {
            text: 'Take out a loan for a used car',
            consequences: {
              stats: { stress: +5 },
              money: -3000 // Loan debt
            }
          },
          {
            text: 'Walk/bike to work and save money',
            consequences: {
              stats: { stress: +15, health: +5, energy: -15 }
            }
          }
        ]
      }
    ]
  },
  {
    id: 'relationships',
    title: 'Personal Relationships',
    type: 'social',
    icon: <Heart className="w-5 h-5" />,
    triggers: {
      lowHappiness: true,
      highStress: true,
      randomChance: 0.12
    },
    variants: [
      {
        title: 'Dating Someone New',
        description: 'You\'ve started dating someone, but your night shift schedule makes it difficult to spend time together. They\'re getting frustrated.',
        urgency: 'medium' as const,
        options: [
          {
            text: 'Prioritize the relationship and request day shifts',
            consequences: {
              stats: { happiness: +15, stress: +5 },
              relationships: [{ name: 'Marcus Chen', change: -5 }]
            }
          },
          {
            text: 'Explain your career goals and ask for patience',
            consequences: {
              stats: { happiness: +5, stress: +3 },
              skills: { communication: +1 }
            },
            requiresSkill: { skill: 'communication', level: 30 }
          },
          {
            text: 'Focus on work and let the relationship fade',
            consequences: {
              stats: { happiness: -10, performance: +5 }
            }
          }
        ]
      },
      {
        title: 'Family Emergency',
        description: 'A family member has been hospitalized and needs your support. They live in another state and you\'d need time off work.',
        urgency: 'high' as const,
        options: [
          {
            text: 'Request emergency leave and travel to be with family',
            consequences: {
              stats: { stress: +10, happiness: +5 },
              money: -400, // Travel + lost wages
              relationships: [{ name: 'Marcus Chen', change: +2 }] // Manager understands
            }
          },
          {
            text: 'Stay and work, but provide financial support',
            consequences: {
              stats: { stress: +15, happiness: -10 },
              money: -200
            }
          },
          {
            text: 'Explain the situation but can\'t afford to help',
            consequences: {
              stats: { stress: +20, happiness: -15 }
            }
          }
        ]
      }
    ]
  },
  {
    id: 'education',
    title: 'Education Opportunities',
    type: 'growth',
    icon: <GraduationCap className="w-5 h-5" />,
    triggers: {
      goodPerformance: true,
      randomChance: 0.08
    },
    variants: [
      {
        title: 'Online Hospitality Course Offer',
        description: 'A local community college is offering an online hospitality management course. It costs $600 but could boost your career prospects.',
        urgency: 'low' as const,
        options: [
          {
            text: 'Enroll immediately and invest in your future',
            consequences: {
              stats: { stress: +5, energy: -10 },
              skills: { hospitality: +15, leadership: +10, networking: +5 },
              money: -600
            }
          },
          {
            text: 'Save up for a few months first',
            consequences: {
              stats: { stress: +3 }
            }
          },
          {
            text: 'Decline - too expensive right now',
            consequences: {
              stats: { happiness: -5 }
            }
          },
          {
            text: 'Ask if your hotel offers tuition assistance',
            consequences: {
              stats: { performance: +5 },
              relationships: [{ name: 'Marcus Chen', change: +3 }]
            },
            requiresSkill: { skill: 'networking', level: 30 }
          }
        ]
      }
    ]
  },
  {
    id: 'financial',
    title: 'Financial Surprises',
    type: 'money',
    icon: <DollarSign className="w-5 h-5" />,
    triggers: {
      randomChance: 0.2
    },
    variants: [
      {
        title: 'Unexpected Medical Bill',
        description: 'You received a $400 medical bill for a routine check-up that insurance didn\'t fully cover. You need to pay it within 30 days.',
        urgency: 'medium' as const,
        options: [
          {
            text: 'Pay the full amount immediately',
            consequences: {
              stats: { stress: +5 },
              money: -400
            }
          },
          {
            text: 'Set up a payment plan',
            consequences: {
              stats: { stress: +8 },
              money: -50 // First payment
            }
          },
          {
            text: 'Ignore it and hope it goes away',
            consequences: {
              stats: { stress: +15 },
              // Consequences later...
            }
          },
          {
            text: 'Call and negotiate a reduced payment',
            consequences: {
              stats: { stress: +3 },
              money: -250,
              skills: { communication: +1 }
            },
            requiresSkill: { skill: 'communication', level: 25 }
          }
        ]
      },
      {
        title: 'Tax Refund Surprise',
        description: 'You received an unexpected tax refund of $800! This is a rare bit of good financial news.',
        urgency: 'low' as const,
        options: [
          {
            text: 'Put it all toward paying down debt',
            consequences: {
              stats: { stress: -10, happiness: +5 },
              money: +800 // Applied to debt
            }
          },
          {
            text: 'Save half, spend half on something nice for yourself',
            consequences: {
              stats: { happiness: +10, stress: -5 },
              money: +400
            }
          },
          {
            text: 'Invest in work clothes and professional development',
            consequences: {
              stats: { performance: +5 },
              skills: { efficiency: +2 },
              money: +200
            }
          },
          {
            text: 'Blow it all on a weekend getaway',
            consequences: {
              stats: { happiness: +20, stress: -15, energy: +10 }
            }
          }
        ]
      }
    ]
  },
  {
    id: 'health',
    title: 'Health Challenges',
    type: 'wellness',
    icon: <AlertTriangle className="w-5 h-5" />,
    triggers: {
      highStress: true,
      lowEnergy: true,
      randomChance: 0.1
    },
    variants: [
      {
        title: 'Sleep Schedule Issues',
        description: 'Your night shift schedule is wreaking havoc on your sleep. You\'re having trouble staying awake during shifts and sleeping during the day.',
        urgency: 'medium' as const,
        options: [
          {
            text: 'Invest in blackout curtains and sleep aids',
            consequences: {
              stats: { energy: +15, health: +10 },
              money: -150
            }
          },
          {
            text: 'Try to tough it out and adapt naturally',
            consequences: {
              stats: { stress: +10, health: -5 }
            }
          },
          {
            text: 'Ask a doctor about shift work sleep disorder',
            consequences: {
              stats: { energy: +5, stress: +5 },
              money: -200 // Doctor visit
            }
          },
          {
            text: 'Request to switch to day shifts',
            consequences: {
              stats: { energy: +20, happiness: +10 },
              relationships: [{ name: 'Marcus Chen', change: -10 }]
            }
          }
        ]
      }
    ]
  }
];

// Life event generator based on player state
export class LifeEventGenerator {
  static generateLifeEvent(
    playerStats: any,
    playerInfo: any,
    gameTime: any
  ): GameEvent | null {
    
    const triggers = {
      lowIncome: playerInfo.bankAccount < 500,
      highStress: playerStats.stress > 70,
      lowHappiness: playerStats.happiness < 40,
      lowEnergy: playerStats.energy < 30,
      goodPerformance: playerStats.performance > 70
    };

    // Find applicable events
    const applicableEvents = lifeEventTemplates.filter(template => {
      return Object.entries(template.triggers).some(([trigger, required]) => {
        if (trigger === 'randomChance') {
          return Math.random() < (required as number);
        }
        return required && triggers[trigger as keyof typeof triggers];
      });
    });

    if (applicableEvents.length === 0) {
      return null;
    }

    // Select random event and variant
    const selectedTemplate = applicableEvents[Math.floor(Math.random() * applicableEvents.length)];
    const selectedVariant = selectedTemplate.variants[Math.floor(Math.random() * selectedTemplate.variants.length)];

    return {
      id: `life-${selectedTemplate.id}-${Date.now()}`,
      type: 'personal',
      title: selectedVariant.title,
      description: selectedVariant.description,
      urgency: selectedVariant.urgency,
      timestamp: new Date(),
      options: selectedVariant.options
    };
  }
}

// Life Event Modal Component
export function LifeEventModal({ 
  event, 
  onResponse, 
  onClose,
  playerSkills 
}: { 
  event: GameEvent; 
  onResponse: (option: any) => void;
  onClose: () => void;
  playerSkills: any;
}) {
  const [selectedOption, setSelectedOption] = useState<any>(null);

  const canSelectOption = (option: any) => {
    if (!option.requiresSkill) return true;
    const skillValue = playerSkills[option.requiresSkill.skill as keyof typeof playerSkills];
    return skillValue >= option.requiresSkill.level;
  };

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-2xl bg-black/95 border-yellow-500/50 backdrop-blur-md">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-white text-xl flex items-center gap-2">
              <AlertTriangle className="w-6 h-6 text-yellow-400" />
              Life Event
            </CardTitle>
            <Badge className="bg-yellow-600/20 text-yellow-300 border-yellow-600">
              PERSONAL
            </Badge>
          </div>
        </CardHeader>
        
        <CardContent className="space-y-6">
          <div className="p-5 bg-yellow-600/10 border border-yellow-500/50 rounded-lg">
            <h3 className="text-yellow-400 text-lg mb-3">{event.title}</h3>
            <p className="text-gray-300 leading-relaxed">{event.description}</p>
          </div>
          
          <div className="space-y-3">
            <h4 className="text-white text-lg">How do you handle this?</h4>
            
            {event.options.map((option, index) => {
              const canSelect = canSelectOption(option);
              return (
                <Button
                  key={index}
                  onClick={() => canSelect && onResponse(option)}
                  className={`w-full justify-start p-4 h-auto text-left transition-all ${
                    canSelect
                      ? 'bg-gray-800 hover:bg-gray-700 border-gray-600 text-white'
                      : 'bg-gray-900/50 border-gray-700 text-gray-500 cursor-not-allowed'
                  }`}
                  variant="outline"
                  disabled={!canSelect}
                >
                  <div className="w-full">
                    <div className="text-white mb-2">{option.text}</div>
                    <div className="flex items-center justify-between">
                      <div className="flex space-x-2">
                        {option.consequences.stats && Object.entries(option.consequences.stats).map(([stat, value]) => (
                          <Badge 
                            key={stat}
                            className={`text-xs ${
                              (value as number) > 0 ? 'bg-green-600/20 text-green-300' : 'bg-red-600/20 text-red-300'
                            }`}
                          >
                            {stat}: {(value as number) > 0 ? '+' : ''}{value}
                          </Badge>
                        ))}
                        {option.money && (
                          <Badge 
                            className={`text-xs ${
                              option.money > 0 ? 'bg-green-600/20 text-green-300' : 'bg-red-600/20 text-red-300'
                            }`}
                          >
                            ${option.money > 0 ? '+' : ''}{option.money}
                          </Badge>
                        )}
                      </div>
                      {!canSelect && option.requiresSkill && (
                        <div className="text-red-400 text-xs">
                          Requires {option.requiresSkill.skill} {option.requiresSkill.level}+
                        </div>
                      )}
                    </div>
                  </div>
                </Button>
              );
            })}
          </div>

          <div className="text-center">
            <p className="text-gray-400 text-sm">
              Life events happen outside of work but affect your career and wellbeing.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}