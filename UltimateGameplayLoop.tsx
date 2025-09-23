import { useState, useEffect, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Button } from './ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  Clock, User, DollarSign, Star, Trophy, Heart, Zap,
  Activity, Target, Award, TrendingUp, AlertTriangle,
  Coffee, Phone, Key, Monitor, Users, Building,
  Calendar, Receipt, PiggyBank, CreditCard, Eye,
  Brain, BarChart3, Crown, Shield, Gamepad2, CheckCircle
} from 'lucide-react';

// ============================================================================
// 🎮 ULTIMATE REALISTIC GAMEPLAY LOOP v5.0 🎮
// ============================================================================

interface PlayerState {
  // Basic Info
  name: string;
  level: number;
  position: string;
  department: string;
  hireDate: Date;
  
  // Core Stats (0-100)
  energy: number;
  stress: number;
  health: number;
  happiness: number;
  motivation: number;
  
  // Performance Metrics (0-100)
  guestSatisfaction: number;
  efficiency: number;
  teamwork: number;
  leadership: number;
  problemSolving: number;
  
  // Skills (0-100)
  hospitality: number;
  communication: number;
  crisisManagement: number;
  techSkills: number;
  networking: number;
  salesSkills: number;
  
  // Financial Status
  bankAccounts: {
    checking: number;
    savings: number;
    investment: number;
    retirement: number;
  };
  weeklyPay: number;
  totalNetWorth: number;
  creditScore: number;
  monthlyExpenses: number;
  
  // Career Progress
  experience: number;
  weeklyHours: number;
  overtimeHours: number;
  performanceRating: number;
  promotionProgress: number;
  
  // Relationships (0-100)
  relationships: {
    manager: number;
    colleagues: number;
    guests: number;
    vendors: number;
  };
  
  // Achievements & Recognition
  achievements: string[];
  titles: string[];
  certifications: string[];
  weeklyGrade: 'A+' | 'A' | 'B+' | 'B' | 'C+' | 'C' | 'D' | 'F';
}

interface GameEvent {
  id: string;
  type: 'shift_start' | 'guest_interaction' | 'crisis' | 'training' | 'meeting' | 'payday' | 'review';
  title: string;
  description: string;
  urgency: 'low' | 'medium' | 'high' | 'critical';
  timeRequired: number; // minutes
  
  options: Array<{
    text: string;
    requirements?: { skill: string; level: number };
    outcomes: {
      stats?: Partial<PlayerState>;
      skills?: Partial<PlayerState>;
      money?: number;
      relationships?: Partial<PlayerState['relationships']>;
      consequences?: string[];
    };
  }>;
  
  context: {
    timeOfDay: 'morning' | 'afternoon' | 'evening' | 'night';
    dayOfWeek: string;
    weatherCondition: string;
    hotelOccupancy: number;
    staffLevel: number;
  };
}

interface ShiftSchedule {
  day: string;
  startTime: string;
  endTime: string;
  position: string;
  tasks: string[];
  expectedEvents: string[];
}

class UltimateGameplayEngine {
  private currentDay: number = 1;
  private currentWeek: number = 1;
  private gameTime: Date = new Date();
  private shiftInProgress: boolean = false;
  private eventQueue: GameEvent[] = [];
  
  initializePlayer(): PlayerState {
    return {
      // Basic Info
      name: 'Alex Rivera',
      level: 1,
      position: 'Front Desk Associate',
      department: 'Guest Services',
      hireDate: new Date(),
      
      // Core Stats - Start strong but room for growth
      energy: 85,
      stress: 25,
      health: 90,
      happiness: 75,
      motivation: 80,
      
      // Performance Metrics - Competent starting point
      guestSatisfaction: 78,
      efficiency: 72,
      teamwork: 85,
      leadership: 45,
      problemSolving: 68,
      
      // Skills - Basic proficiency
      hospitality: 65,
      communication: 70,
      crisisManagement: 35,
      techSkills: 55,
      networking: 40,
      salesSkills: 30,
      
      // Financial Status - Comfortable starting position
      bankAccounts: {
        checking: 8500.00,    // Strong emergency cushion
        savings: 25000.00,    // Solid savings foundation
        investment: 45000.00, // Good investment start
        retirement: 18500.00  // Early retirement planning
      },
      weeklyPay: 725.00,
      totalNetWorth: 97000.00,
      creditScore: 755,
      monthlyExpenses: 2850.00,
      
      // Career Progress
      experience: 0,
      weeklyHours: 0,
      overtimeHours: 0,
      performanceRating: 75,
      promotionProgress: 0,
      
      // Relationships - Starting neutral
      relationships: {
        manager: 50,
        colleagues: 60,
        guests: 55,
        vendors: 45
      },
      
      // Achievements & Recognition
      achievements: ['New Employee Orientation Complete'],
      titles: ['Rising Star'],
      certifications: ['Basic Hospitality'],
      weeklyGrade: 'B'
    };
  }
  
  generateRealisticEvents(player: PlayerState, context: any): GameEvent[] {
    const events: GameEvent[] = [];
    const timeOfDay = this.getTimeOfDay();
    const dayOfWeek = this.getDayOfWeek();
    
    // Morning shift start
    if (timeOfDay === 'morning' && !this.shiftInProgress) {
      events.push({
        id: `shift_start_${Date.now()}`,
        type: 'shift_start',
        title: 'Shift Beginning',
        description: `Good morning! Your ${player.position} shift is starting. Review the night report and prepare for the day ahead.`,
        urgency: 'medium',
        timeRequired: 15,
        options: [
          {
            text: 'Arrive early, review reports thoroughly, and check in with night staff',
            requirements: { skill: 'communication', level: 60 },
            outcomes: {
              stats: { energy: -5, motivation: +10 },
              skills: { hospitality: +2, efficiency: +1 },
              relationships: { colleagues: +3 }
            }
          },
          {
            text: 'Arrive on time and start with standard opening procedures',
            outcomes: {
              stats: { energy: -3 },
              skills: { efficiency: +1 }
            }
          },
          {
            text: 'Grab coffee first, then ease into the shift',
            outcomes: {
              stats: { energy: +5, efficiency: -2 },
              consequences: ['Manager notices delayed start']
            }
          }
        ],
        context: {
          timeOfDay,
          dayOfWeek,
          weatherCondition: 'clear',
          hotelOccupancy: 78,
          staffLevel: 85
        }
      });
    }
    
    // Guest interactions based on time and occupancy
    if (Math.random() < 0.4) {
      events.push(this.generateGuestInteraction(player, context));
    }
    
    // Crisis events (lower probability but high impact)
    if (Math.random() < 0.15) {
      events.push(this.generateCrisisEvent(player, context));
    }
    
    // Training opportunities
    if (dayOfWeek === 'Wednesday' && Math.random() < 0.3) {
      events.push(this.generateTrainingEvent(player, context));
    }
    
    // Weekly review and payday
    if (dayOfWeek === 'Friday' && timeOfDay === 'evening') {
      events.push(this.generateWeeklyReview(player, context));
    }
    
    return events;
  }
  
  private generateGuestInteraction(player: PlayerState, context: any): GameEvent {
    const guestTypes = [
      {
        type: 'business_traveler',
        name: 'Sarah Chen - Business Executive',
        personality: 'efficient, impatient, professional',
        issue: 'needs early check-in for important meeting'
      },
      {
        type: 'family_vacation',
        name: 'The Johnson Family',
        personality: 'excited, budget-conscious, detail-oriented',
        issue: 'questions about amenities and local attractions'
      },
      {
        type: 'vip_guest',
        name: 'Dr. Michael Rodriguez - Industry Leader',
        personality: 'discerning, influential, expects excellence',
        issue: 'special accommodation requests for extended stay'
      },
      {
        type: 'problem_guest',
        name: 'Karen Mitchell',
        personality: 'demanding, critical, confrontational',
        issue: 'complaint about room cleanliness and noise'
      }
    ];
    
    const guest = guestTypes[Math.floor(Math.random() * guestTypes.length)];
    
    return {
      id: `guest_${Date.now()}`,
      type: 'guest_interaction',
      title: `Guest Interaction: ${guest.name}`,
      description: `${guest.name} approaches the front desk. They appear ${guest.personality.split(',')[0]} and need assistance with ${guest.issue}.`,
      urgency: guest.type === 'vip_guest' ? 'high' : guest.type === 'problem_guest' ? 'critical' : 'medium',
      timeRequired: guest.type === 'problem_guest' ? 20 : 10,
      
      options: [
        {
          text: 'Greet warmly, listen actively, and provide personalized solution',
          requirements: { skill: 'hospitality', level: 70 },
          outcomes: {
            stats: { energy: -8, happiness: +5 },
            skills: { hospitality: +3, communication: +2 },
            relationships: { guests: +8 },
            money: guest.type === 'vip_guest' ? 50 : 15, // Tips
            consequences: ['Guest leaves very satisfied', 'Positive online review likely']
          }
        },
        {
          text: 'Follow standard procedures and provide efficient service',
          outcomes: {
            stats: { energy: -5 },
            skills: { efficiency: +2, hospitality: +1 },
            relationships: { guests: +3 },
            money: 10
          }
        },
        {
          text: 'Handle quickly to move on to other tasks',
          outcomes: {
            stats: { stress: +5, energy: -3 },
            skills: { efficiency: +1, hospitality: -1 },
            relationships: { guests: -2 },
            consequences: guest.type === 'problem_guest' ? ['Guest escalates to manager'] : ['Guest seems unsatisfied']
          }
        }
      ],
      
      context: {
        timeOfDay: this.getTimeOfDay(),
        dayOfWeek: this.getDayOfWeek(),
        weatherCondition: 'clear',
        hotelOccupancy: 78,
        staffLevel: 85
      }
    };
  }
  
  private generateCrisisEvent(player: PlayerState, context: any): GameEvent {
    const crises = [
      {
        title: 'System Outage Crisis',
        description: 'The hotel\'s computer system has crashed during peak check-in time. 15 guests are waiting, and the backup system is slow.',
        solutions: [
          {
            text: 'Implement manual backup procedures while troubleshooting the system',
            requirements: { skill: 'techSkills', level: 60 },
            outcomes: {
              stats: { stress: +15, energy: -20 },
              skills: { crisisManagement: +5, techSkills: +3, leadership: +2 },
              money: 100, // Crisis management bonus
              consequences: ['Minimal guest disruption', 'Manager commends quick thinking']
            }
          },
          {
            text: 'Focus on guest communication while IT handles the technical issues',
            requirements: { skill: 'communication', level: 65 },
            outcomes: {
              stats: { stress: +10, energy: -15 },
              skills: { communication: +4, crisisManagement: +2 },
              relationships: { guests: +5, manager: +3 },
              consequences: ['Guests appreciate transparency', 'Situation resolved smoothly']
            }
          },
          {
            text: 'Call manager immediately and follow their instructions',
            outcomes: {
              stats: { stress: +20, motivation: -5 },
              relationships: { manager: -2 },
              consequences: ['Manager handles crisis', 'Missed learning opportunity']
            }
          }
        ]
      },
      {
        title: 'VIP Guest Emergency',
        description: 'A high-profile celebrity guest has arrived unexpectedly with security concerns. Media is gathering outside.',
        solutions: [
          {
            text: 'Coordinate discreet VIP check-in through service entrance',
            requirements: { skill: 'networking', level: 50 },
            outcomes: {
              stats: { stress: +25, energy: -25 },
              skills: { crisisManagement: +6, networking: +4, leadership: +3 },
              money: 500, // VIP service bonus
              relationships: { manager: +10 },
              consequences: ['VIP guest extremely satisfied', 'Media situation handled', 'Potential career advancement']
            }
          },
          {
            text: 'Follow standard VIP protocols and maintain professionalism',
            outcomes: {
              stats: { stress: +15, energy: -15 },
              skills: { crisisManagement: +3, hospitality: +2 },
              money: 200,
              consequences: ['Situation handled adequately', 'VIP guest satisfied']
            }
          }
        ]
      }
    ];
    
    const crisis = crises[Math.floor(Math.random() * crises.length)];
    
    return {
      id: `crisis_${Date.now()}`,
      type: 'crisis',
      title: crisis.title,
      description: crisis.description,
      urgency: 'critical',
      timeRequired: 30,
      options: crisis.solutions,
      context: {
        timeOfDay: this.getTimeOfDay(),
        dayOfWeek: this.getDayOfWeek(),
        weatherCondition: 'stormy',
        hotelOccupancy: 95,
        staffLevel: 70
      }
    };
  }
  
  private generateTrainingEvent(player: PlayerState, context: any): GameEvent {
    const trainings = [
      {
        title: 'Advanced Customer Service Workshop',
        description: 'Mandatory training session on advanced customer service techniques and conflict resolution.',
        benefits: {
          skills: { hospitality: +8, communication: +6, crisisManagement: +4 },
          certifications: ['Advanced Customer Service'],
          money: 0, // Paid training time
          consequences: ['Improved guest interaction abilities', 'Promotion eligibility increased']
        }
      },
      {
        title: 'Leadership Development Program',
        description: 'Optional leadership training that could accelerate your career advancement.',
        benefits: {
          skills: { leadership: +10, networking: +5, communication: +3 },
          certifications: ['Leadership Fundamentals'],
          money: -150, // Personal investment
          consequences: ['Leadership skills recognized', 'Mentorship opportunities', 'Management track eligibility']
        }
      }
    ];
    
    const training = trainings[Math.floor(Math.random() * trainings.length)];
    
    return {
      id: `training_${Date.now()}`,
      type: 'training',
      title: training.title,
      description: training.description,
      urgency: 'medium',
      timeRequired: 120,
      options: [
        {
          text: 'Attend training and actively participate',
          outcomes: training.benefits
        },
        {
          text: 'Attend but focus on other work during session',
          outcomes: {
            skills: { hospitality: +2 },
            consequences: ['Minimal learning', 'Trainer notices distraction']
          }
        },
        {
          text: 'Skip training due to work priorities',
          outcomes: {
            stats: { motivation: -10 },
            relationships: { manager: -5 },
            consequences: ['Training requirement not met', 'Promotion eligibility affected']
          }
        }
      ],
      context: {
        timeOfDay: 'afternoon',
        dayOfWeek: 'Wednesday',
        weatherCondition: 'clear',
        hotelOccupancy: 65,
        staffLevel: 100
      }
    };
  }
  
  private generateWeeklyReview(player: PlayerState, context: any): GameEvent {
    return {
      id: `review_${Date.now()}`,
      type: 'review',
      title: 'Weekly Performance Review',
      description: `Time for your weekly one-on-one with Marcus Chen, your manager. This week you've worked ${player.weeklyHours} hours with a ${player.weeklyGrade} performance grade.`,
      urgency: 'medium',
      timeRequired: 30,
      options: [
        {
          text: 'Prepare thoroughly and discuss career goals proactively',
          requirements: { skill: 'communication', level: 60 },
          outcomes: {
            stats: { motivation: +15, happiness: +10 },
            skills: { networking: +3, leadership: +2 },
            relationships: { manager: +8 },
            money: player.weeklyGrade === 'A+' ? 100 : player.weeklyGrade === 'A' ? 50 : 0,
            consequences: ['Excellent review discussion', 'Manager notes leadership potential', 'Promotion consideration']
          }
        },
        {
          text: 'Listen to feedback and respond professionally',
          outcomes: {
            stats: { motivation: +5 },
            skills: { communication: +1 },
            relationships: { manager: +2 },
            consequences: ['Standard review completed', 'Feedback acknowledged']
          }
        },
        {
          text: 'Focus on defending any criticism and explaining challenges',
          outcomes: {
            stats: { stress: +10, motivation: -5 },
            relationships: { manager: -3 },
            consequences: ['Defensive attitude noted', 'Manager suggests attitude adjustment']
          }
        }
      ],
      context: {
        timeOfDay: 'evening',
        dayOfWeek: 'Friday',
        weatherCondition: 'clear',
        hotelOccupancy: 82,
        staffLevel: 90
      }
    };
  }
  
  processEventOutcome(player: PlayerState, event: GameEvent, chosenOption: any): PlayerState {
    const updatedPlayer = { ...player };
    
    // Apply stat changes
    if (chosenOption.outcomes.stats) {
      Object.entries(chosenOption.outcomes.stats).forEach(([stat, change]) => {
        if (typeof change === 'number') {
          (updatedPlayer as any)[stat] = Math.max(0, Math.min(100, (updatedPlayer as any)[stat] + change));
        }
      });
    }
    
    // Apply skill improvements
    if (chosenOption.outcomes.skills) {
      Object.entries(chosenOption.outcomes.skills).forEach(([skill, change]) => {
        if (typeof change === 'number') {
          (updatedPlayer as any)[skill] = Math.max(0, Math.min(100, (updatedPlayer as any)[skill] + change));
        }
      });
    }
    
    // Apply money changes
    if (chosenOption.outcomes.money) {
      updatedPlayer.bankAccounts.checking += chosenOption.outcomes.money;
      updatedPlayer.totalNetWorth += chosenOption.outcomes.money;
    }
    
    // Apply relationship changes
    if (chosenOption.outcomes.relationships) {
      Object.entries(chosenOption.outcomes.relationships).forEach(([rel, change]) => {
        if (typeof change === 'number') {
          (updatedPlayer.relationships as any)[rel] = Math.max(0, Math.min(100, (updatedPlayer.relationships as any)[rel] + change));
        }
      });
    }
    
    // Add experience based on event complexity
    const experienceGain = event.urgency === 'critical' ? 25 : event.urgency === 'high' ? 15 : 10;
    updatedPlayer.experience += experienceGain;
    
    // Check for level up
    const newLevel = Math.floor(updatedPlayer.experience / 500) + 1;
    if (newLevel > updatedPlayer.level) {
      updatedPlayer.level = newLevel;
      // Level up bonuses
      updatedPlayer.weeklyPay += 25; // $1.25/hour raise per level
      updatedPlayer.bankAccounts.checking += 200; // Level up bonus
    }
    
    // Update performance rating based on recent actions
    const performanceFactors = [
      updatedPlayer.guestSatisfaction,
      updatedPlayer.efficiency,
      updatedPlayer.teamwork,
      updatedPlayer.problemSolving
    ];
    updatedPlayer.performanceRating = performanceFactors.reduce((sum, factor) => sum + factor, 0) / performanceFactors.length;
    
    // Update weekly grade
    updatedPlayer.weeklyGrade = this.calculateWeeklyGrade(updatedPlayer);
    
    return updatedPlayer;
  }
  
  private calculateWeeklyGrade(player: PlayerState): PlayerState['weeklyGrade'] {
    const score = (
      player.guestSatisfaction * 0.3 +
      player.efficiency * 0.2 +
      player.teamwork * 0.2 +
      player.problemSolving * 0.15 +
      player.performanceRating * 0.15
    );
    
    if (score >= 95) return 'A+';
    if (score >= 90) return 'A';
    if (score >= 85) return 'B+';
    if (score >= 80) return 'B';
    if (score >= 75) return 'C+';
    if (score >= 70) return 'C';
    if (score >= 65) return 'D';
    return 'F';
  }
  
  processWeeklyPayroll(player: PlayerState): {
    grossPay: number;
    netPay: number;
    bonuses: Array<{ name: string; amount: number }>;
    deductions: { [key: string]: number };
    review: string;
  } {
    const baseHours = 40;
    const overtimeHours = player.overtimeHours;
    const hourlyRate = 16.50 + (player.level - 1) * 1.25; // Increases with level
    
    // Calculate pay
    const regularPay = baseHours * hourlyRate;
    const overtimePay = overtimeHours * (hourlyRate * 1.5);
    
    // Performance bonuses
    const bonuses = [];
    if (player.weeklyGrade === 'A+') {
      bonuses.push({ name: 'Excellence Bonus', amount: 100 });
    } else if (player.weeklyGrade === 'A') {
      bonuses.push({ name: 'Performance Bonus', amount: 50 });
    }
    
    if (player.guestSatisfaction > 90) {
      bonuses.push({ name: 'Guest Satisfaction Bonus', amount: 75 });
    }
    
    if (player.relationships.colleagues > 85) {
      bonuses.push({ name: 'Team Player Bonus', amount: 30 });
    }
    
    const totalBonuses = bonuses.reduce((sum, bonus) => sum + bonus.amount, 0);
    const grossPay = regularPay + overtimePay + totalBonuses;
    
    // Deductions
    const deductions = {
      federalTax: grossPay * 0.12,
      stateTax: grossPay * 0.05,
      socialSecurity: grossPay * 0.062,
      medicare: grossPay * 0.0145,
      healthInsurance: 45.50,
      retirement401k: grossPay * 0.06
    };
    
    const totalDeductions = Object.values(deductions).reduce((sum, ded) => sum + ded, 0);
    const netPay = grossPay - totalDeductions;
    
    // Generate review comments
    const review = this.generateReviewComments(player);
    
    return { grossPay, netPay, bonuses, deductions, review };
  }
  
  private generateReviewComments(player: PlayerState): string {
    if (player.weeklyGrade === 'A+') {
      return "Outstanding performance this week! Your dedication to excellence is evident in every guest interaction. You're showing real leadership potential and making a significant impact on our team's success. Keep up the exceptional work!";
    } else if (player.weeklyGrade === 'A') {
      return "Excellent work this week. You consistently deliver high-quality service and demonstrate strong professional skills. Your guest satisfaction scores are impressive, and your colleagues appreciate your teamwork.";
    } else if (player.weeklyGrade === 'B+' || player.weeklyGrade === 'B') {
      return "Good performance this week. You're meeting expectations and showing steady improvement. Focus on guest satisfaction and efficiency to reach the next level. Consider additional training opportunities.";
    } else {
      return "This week shows room for improvement. Let's work together on enhancing your guest service skills and efficiency. I'm confident you can reach your potential with focused effort and training.";
    }
  }
  
  // Utility methods
  getTimeOfDay(): 'morning' | 'afternoon' | 'evening' | 'night' {
    const hour = new Date().getHours();
    if (hour >= 6 && hour < 12) return 'morning';
    if (hour >= 12 && hour < 17) return 'afternoon';
    if (hour >= 17 && hour < 22) return 'evening';
    return 'night';
  }
  
  getDayOfWeek(): string {
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    return days[new Date().getDay()];
  }
  
  // Public methods
  getCurrentDay(): number { return this.currentDay; }
  getCurrentWeek(): number { return this.currentWeek; }
  getGameTime(): Date { return this.gameTime; }
  isShiftActive(): boolean { return this.shiftInProgress; }
  
  startShift(): void { this.shiftInProgress = true; }
  endShift(): void { 
    this.shiftInProgress = false; 
    this.currentDay++;
    if (this.currentDay % 7 === 0) {
      this.currentWeek++;
    }
  }
}

export function UltimateGameplayLoop() {
  const [gameEngine] = useState(() => new UltimateGameplayEngine());
  const [player, setPlayer] = useState<PlayerState>(() => gameEngine.initializePlayer());
  const [currentEvent, setCurrentEvent] = useState<GameEvent | null>(null);
  const [gamePhase, setGamePhase] = useState<'working' | 'event' | 'payday' | 'break'>('working');
  const [weeklyPayroll, setWeeklyPayroll] = useState<any>(null);
  const [timeProgress, setTimeProgress] = useState(0);

  // Game loop - generates events and manages time
  useEffect(() => {
    const gameLoop = setInterval(() => {
      // Update time progress (8-hour shift simulation)
      setTimeProgress(prev => {
        const newProgress = prev + 2; // 2% every second = 50 seconds for full shift
        
        // Generate events during shift
        if (newProgress < 100 && Math.random() < 0.3) {
          const events = gameEngine.generateRealisticEvents(player, {});
          if (events.length > 0 && !currentEvent) {
            setCurrentEvent(events[0]);
            setGamePhase('event');
          }
        }
        
        // End of shift - trigger payday if Friday
        if (newProgress >= 100) {
          gameEngine.endShift();
          
          if (gameEngine.getDayOfWeek() === 'Friday') {
            const payroll = gameEngine.processWeeklyPayroll(player);
            setWeeklyPayroll(payroll);
            setGamePhase('payday');
            
            // Update player's bank account
            setPlayer(prev => ({
              ...prev,
              bankAccounts: {
                ...prev.bankAccounts,
                checking: prev.bankAccounts.checking + payroll.netPay
              },
              totalNetWorth: prev.totalNetWorth + payroll.netPay,
              weeklyPay: payroll.netPay
            }));
          } else {
            setGamePhase('break');
          }
          
          return 0; // Reset for next day
        }
        
        return newProgress;
      });
    }, 1000);

    return () => clearInterval(gameLoop);
  }, [gameEngine, player, currentEvent]);

  const handleEventChoice = (option: any) => {
    if (currentEvent) {
      const updatedPlayer = gameEngine.processEventOutcome(player, currentEvent, option);
      setPlayer(updatedPlayer);
      setCurrentEvent(null);
      setGamePhase('working');
    }
  };

  const startNewShift = () => {
    gameEngine.startShift();
    setGamePhase('working');
    setTimeProgress(0);
  };

  const getStatColor = (value: number) => {
    if (value >= 80) return 'text-green-400';
    if (value >= 60) return 'text-blue-400';
    if (value >= 40) return 'text-yellow-400';
    return 'text-red-400';
  };

  const getGradeColor = (grade: string) => {
    const colors = {
      'A+': 'text-green-400',
      'A': 'text-green-300',
      'B+': 'text-blue-400',
      'B': 'text-blue-300',
      'C+': 'text-yellow-400',
      'C': 'text-yellow-300',
      'D': 'text-orange-400',
      'F': 'text-red-400'
    };
    return colors[grade as keyof typeof colors] || 'text-gray-400';
  };

  // Payday celebration screen
  if (gamePhase === 'payday' && weeklyPayroll) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-900 via-blue-900 to-purple-900 flex items-center justify-center p-4">
        <Card className="w-full max-w-4xl bg-black/90 border-green-500/50 backdrop-blur-md">
          <CardHeader className="text-center">
            <CardTitle className="text-white text-4xl flex items-center justify-center gap-2">
              <DollarSign className="w-10 h-10 text-green-400" />
              🎉 PAYDAY! 🎉
            </CardTitle>
            <p className="text-green-300 text-xl">
              Week {gameEngine.getCurrentWeek()} Complete • {new Date().toLocaleDateString()}
            </p>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="text-center">
              <div className="text-6xl text-green-400 font-bold mb-4">
                ${weeklyPayroll.netPay.toLocaleString()}
              </div>
              <Badge className="bg-green-600/20 text-green-300 border-green-600 text-xl px-6 py-3">
                Net Pay Deposited to Checking
              </Badge>
            </div>
            
            {/* Performance Summary */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-gradient-to-r from-blue-600/10 to-purple-600/10 p-6 rounded-lg border border-blue-500/30">
                <h3 className="text-white font-semibold text-lg mb-4 flex items-center gap-2">
                  <Award className="w-6 h-6" />
                  Weekly Performance
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-300">Overall Grade:</span>
                    <span className={`font-bold text-3xl ${getGradeColor(player.weeklyGrade)}`}>
                      {player.weeklyGrade}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-300">Performance Rating:</span>
                    <span className="text-blue-400 text-xl">{player.performanceRating.toFixed(1)}%</span>
                  </div>
                  <Progress value={player.performanceRating} className="h-3 bg-gray-700" />
                </div>
              </div>
              
              <div className="bg-gradient-to-r from-green-600/10 to-yellow-600/10 p-6 rounded-lg border border-green-500/30">
                <h3 className="text-white font-semibold text-lg mb-4 flex items-center gap-2">
                  <Receipt className="w-6 h-6" />
                  Earnings Breakdown
                </h3>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-300">Gross Pay:</span>
                    <span className="text-green-400 text-lg">${weeklyPayroll.grossPay.toFixed(2)}</span>
                  </div>
                  {weeklyPayroll.bonuses.map((bonus: any, index: number) => (
                    <div key={index} className="flex justify-between">
                      <span className="text-purple-300">{bonus.name}:</span>
                      <span className="text-purple-400">+${bonus.amount}</span>
                    </div>
                  ))}
                  <div className="border-t border-gray-600 pt-2 flex justify-between">
                    <span className="text-gray-300">Total Deductions:</span>
                    <span className="text-red-400">-${Object.values(weeklyPayroll.deductions).reduce((a: number, b: number) => a + b, 0).toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Manager Review */}
            <div className="bg-gradient-to-r from-purple-600/10 to-pink-600/10 p-6 rounded-lg border border-purple-500/30">
              <h3 className="text-white font-semibold text-lg mb-3 flex items-center gap-2">
                <Users className="w-6 h-6" />
                Manager Review - Marcus Chen
              </h3>
              <p className="text-gray-300 italic text-lg leading-relaxed">
                "{weeklyPayroll.review}"
              </p>
            </div>
            
            {/* Financial Update */}
            <div className="bg-gradient-to-r from-blue-600/10 to-green-600/10 p-6 rounded-lg border border-blue-500/30">
              <h3 className="text-white font-semibold text-lg mb-4 flex items-center gap-2">
                <PiggyBank className="w-6 h-6" />
                Updated Financial Position
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center">
                  <div className="text-2xl text-green-400 font-bold">${player.bankAccounts.checking.toLocaleString()}</div>
                  <div className="text-sm text-gray-400">Checking Account</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl text-blue-400 font-bold">${player.bankAccounts.savings.toLocaleString()}</div>
                  <div className="text-sm text-gray-400">Savings Account</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl text-purple-400 font-bold">${player.bankAccounts.investment.toLocaleString()}</div>
                  <div className="text-sm text-gray-400">Investments</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl text-yellow-400 font-bold">${player.totalNetWorth.toLocaleString()}</div>
                  <div className="text-sm text-gray-400">Total Net Worth</div>
                </div>
              </div>
            </div>
            
            <div className="text-center">
              <Button 
                onClick={() => {
                  setGamePhase('break');
                  setWeeklyPayroll(null);
                }}
                className="bg-gradient-to-r from-green-600 to-blue-600 text-white px-8 py-4 text-lg"
                size="lg"
              >
                <CheckCircle className="w-6 h-6 mr-2" />
                Continue Career Journey
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Event handling screen
  if (gamePhase === 'event' && currentEvent) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 p-4">
        <div className="max-w-4xl mx-auto">
          <Card className="bg-black/90 border-purple-500/50 backdrop-blur-md">
            <CardHeader>
              <CardTitle className="text-white text-2xl flex items-center gap-2">
                <Zap className="w-6 h-6 text-yellow-400" />
                {currentEvent.title}
                <Badge className={`ml-2 ${
                  currentEvent.urgency === 'critical' ? 'bg-red-600/20 text-red-300 border-red-600' :
                  currentEvent.urgency === 'high' ? 'bg-orange-600/20 text-orange-300 border-orange-600' :
                  currentEvent.urgency === 'medium' ? 'bg-yellow-600/20 text-yellow-300 border-yellow-600' :
                  'bg-green-600/20 text-green-300 border-green-600'
                }`}>
                  {currentEvent.urgency.toUpperCase()}
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="bg-gray-800/50 p-4 rounded-lg border border-gray-600">
                <p className="text-gray-300 text-lg leading-relaxed">
                  {currentEvent.description}
                </p>
                
                <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-blue-400" />
                    <span className="text-gray-400">Time: {currentEvent.timeRequired} min</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Building className="w-4 h-4 text-green-400" />
                    <span className="text-gray-400">Occupancy: {currentEvent.context.hotelOccupancy}%</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-purple-400" />
                    <span className="text-gray-400">Staff: {currentEvent.context.staffLevel}%</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-yellow-400" />
                    <span className="text-gray-400">{currentEvent.context.dayOfWeek}</span>
                  </div>
                </div>
              </div>
              
              <div className="space-y-3">
                <h3 className="text-white font-semibold text-lg">Choose Your Response:</h3>
                {currentEvent.options.map((option, index) => (
                  <Button
                    key={index}
                    onClick={() => handleEventChoice(option)}
                    className="w-full text-left justify-start h-auto p-6 bg-gray-800 hover:bg-gray-700 border border-gray-600 transition-all hover:border-purple-500"
                    variant="outline"
                  >
                    <div className="w-full">
                      <div className="text-white font-medium text-lg mb-2">{option.text}</div>
                      
                      {option.requirements && (
                        <div className="mb-3">
                          <Badge className={`${
                            (player as any)[option.requirements.skill] >= option.requirements.level
                              ? 'bg-green-600/20 text-green-300 border-green-600'
                              : 'bg-red-600/20 text-red-300 border-red-600'
                          }`}>
                            Requires {option.requirements.skill}: {option.requirements.level}
                            (You have: {(player as any)[option.requirements.skill]})
                          </Badge>
                        </div>
                      )}
                      
                      <div className="text-sm text-gray-400">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {option.outcomes.stats && (
                            <div>
                              <span className="text-blue-400">Stats:</span>
                              {Object.entries(option.outcomes.stats).map(([stat, change]) => (
                                <span key={stat} className={`ml-2 ${(change as number) > 0 ? 'text-green-400' : 'text-red-400'}`}>
                                  {stat} {(change as number) > 0 ? '+' : ''}{change}
                                </span>
                              ))}
                            </div>
                          )}
                          
                          {option.outcomes.skills && (
                            <div>
                              <span className="text-purple-400">Skills:</span>
                              {Object.entries(option.outcomes.skills).map(([skill, change]) => (
                                <span key={skill} className="ml-2 text-purple-300">
                                  {skill} +{change}
                                </span>
                              ))}
                            </div>
                          )}
                          
                          {option.outcomes.money && (
                            <div>
                              <span className="text-green-400">Money:</span>
                              <span className="ml-2 text-green-300">
                                +${option.outcomes.money} (tips/bonus)
                              </span>
                            </div>
                          )}
                          
                          {option.outcomes.relationships && (
                            <div>
                              <span className="text-yellow-400">Relationships:</span>
                              {Object.entries(option.outcomes.relationships).map(([rel, change]) => (
                                <span key={rel} className={`ml-2 ${(change as number) > 0 ? 'text-green-400' : 'text-red-400'}`}>
                                  {rel} {(change as number) > 0 ? '+' : ''}{change}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                        
                        {option.outcomes.consequences && (
                          <div className="mt-2 text-cyan-400">
                            Consequences: {option.outcomes.consequences.join(', ')}
                          </div>
                        )}
                      </div>
                    </div>
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  // Break/weekend screen
  if (gamePhase === 'break') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 p-4">
        <div className="max-w-4xl mx-auto">
          <Card className="bg-black/90 border-blue-500/50 backdrop-blur-md">
            <CardHeader className="text-center">
              <CardTitle className="text-white text-3xl flex items-center justify-center gap-2">
                <Coffee className="w-8 h-8 text-blue-400" />
                Off Duty - Rest & Recharge
              </CardTitle>
              <p className="text-blue-300 text-lg">
                Day {gameEngine.getCurrentDay()} • {gameEngine.getDayOfWeek()}
              </p>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="text-center">
                <p className="text-gray-300 text-lg mb-6">
                  Great work today! Take some time to rest and prepare for tomorrow's shift.
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                  <div className="bg-gradient-to-r from-green-600/10 to-blue-600/10 p-4 rounded-lg border border-green-500/30">
                    <Trophy className="w-8 h-8 text-green-400 mx-auto mb-2" />
                    <div className="text-white font-semibold">Today's Grade</div>
                    <div className={`text-2xl font-bold ${getGradeColor(player.weeklyGrade)}`}>
                      {player.weeklyGrade}
                    </div>
                  </div>
                  
                  <div className="bg-gradient-to-r from-blue-600/10 to-purple-600/10 p-4 rounded-lg border border-blue-500/30">
                    <DollarSign className="w-8 h-8 text-blue-400 mx-auto mb-2" />
                    <div className="text-white font-semibold">Account Balance</div>
                    <div className="text-2xl text-blue-400 font-bold">
                      ${player.bankAccounts.checking.toLocaleString()}
                    </div>
                  </div>
                  
                  <div className="bg-gradient-to-r from-purple-600/10 to-pink-600/10 p-4 rounded-lg border border-purple-500/30">
                    <Star className="w-8 h-8 text-purple-400 mx-auto mb-2" />
                    <div className="text-white font-semibold">Experience</div>
                    <div className="text-2xl text-purple-400 font-bold">
                      {player.experience} XP
                    </div>
                  </div>
                </div>
                
                <Button 
                  onClick={startNewShift}
                  className="bg-gradient-to-r from-green-600 to-blue-600 text-white px-8 py-4 text-lg"
                  size="lg"
                >
                  <Activity className="w-6 h-6 mr-2" />
                  Start Next Shift
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  // Main working interface
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 p-4">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Work Header */}
        <Card className="bg-black/90 border-purple-500/50 backdrop-blur-md">
          <CardContent className="p-4">
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-2xl text-white font-bold">
                  {player.name} - Level {player.level} {player.position}
                </h1>
                <p className="text-purple-300">{player.department} • Luxury Grand Hotel</p>
                <div className="flex items-center gap-4 mt-2">
                  <Badge className="bg-green-600/20 text-green-300 border-green-600">
                    Net Worth: ${player.totalNetWorth.toLocaleString()}
                  </Badge>
                  <Badge className="bg-blue-600/20 text-blue-300 border-blue-600">
                    Credit Score: {player.creditScore}
                  </Badge>
                  <Badge className={`${getGradeColor(player.weeklyGrade)} border-current`} variant="outline">
                    Grade: {player.weeklyGrade}
                  </Badge>
                </div>
              </div>
              
              <div className="text-right">
                <div className="text-sm text-gray-400">Shift Progress</div>
                <div className="text-2xl text-white font-bold">{timeProgress.toFixed(0)}%</div>
                <Progress value={timeProgress} className="w-32 h-3 bg-gray-700 mt-1" />
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Player Stats */}
          <Card className="bg-black/90 border-green-500/50 backdrop-blur-md">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <User className="w-5 h-5" />
                Player Status
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-300">Energy</span>
                  <span className={getStatColor(player.energy)}>{player.energy}%</span>
                </div>
                <Progress value={player.energy} className="bg-gray-700" />
              </div>
              
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-300">Stress</span>
                  <span className={getStatColor(100 - player.stress)}>{player.stress}%</span>
                </div>
                <Progress value={player.stress} className="bg-gray-700" />
              </div>
              
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-300">Health</span>
                  <span className={getStatColor(player.health)}>{player.health}%</span>
                </div>
                <Progress value={player.health} className="bg-gray-700" />
              </div>
              
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-300">Happiness</span>
                  <span className={getStatColor(player.happiness)}>{player.happiness}%</span>
                </div>
                <Progress value={player.happiness} className="bg-gray-700" />
              </div>
              
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-300">Motivation</span>
                  <span className={getStatColor(player.motivation)}>{player.motivation}%</span>
                </div>
                <Progress value={player.motivation} className="bg-gray-700" />
              </div>
            </CardContent>
          </Card>

          {/* Performance Metrics */}
          <Card className="bg-black/90 border-blue-500/50 backdrop-blur-md">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Target className="w-5 h-5" />
                Performance
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-300">Guest Satisfaction</span>
                  <span className={getStatColor(player.guestSatisfaction)}>{player.guestSatisfaction}%</span>
                </div>
                <Progress value={player.guestSatisfaction} className="bg-gray-700" />
              </div>
              
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-300">Efficiency</span>
                  <span className={getStatColor(player.efficiency)}>{player.efficiency}%</span>
                </div>
                <Progress value={player.efficiency} className="bg-gray-700" />
              </div>
              
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-300">Teamwork</span>
                  <span className={getStatColor(player.teamwork)}>{player.teamwork}%</span>
                </div>
                <Progress value={player.teamwork} className="bg-gray-700" />
              </div>
              
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-300">Leadership</span>
                  <span className={getStatColor(player.leadership)}>{player.leadership}%</span>
                </div>
                <Progress value={player.leadership} className="bg-gray-700" />
              </div>
              
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-300">Problem Solving</span>
                  <span className={getStatColor(player.problemSolving)}>{player.problemSolving}%</span>
                </div>
                <Progress value={player.problemSolving} className="bg-gray-700" />
              </div>
            </CardContent>
          </Card>

          {/* Skills Development */}
          <Card className="bg-black/90 border-purple-500/50 backdrop-blur-md">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <TrendingUp className="w-5 h-5" />
                Skills
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {Object.entries({
                hospitality: player.hospitality,
                communication: player.communication,
                crisisManagement: player.crisisManagement,
                techSkills: player.techSkills,
                networking: player.networking,
                salesSkills: player.salesSkills
              }).map(([skill, value]) => (
                <div key={skill}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-300 capitalize">{skill.replace(/([A-Z])/g, ' $1')}</span>
                    <span className={getStatColor(value)}>{value}/100</span>
                  </div>
                  <Progress value={value} className="bg-gray-700" />
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Financial Overview */}
          <Card className="bg-black/90 border-yellow-500/50 backdrop-blur-md">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <DollarSign className="w-5 h-5" />
                Financial Status
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-center mb-4">
                <div className="text-3xl text-green-400 font-bold">
                  ${player.totalNetWorth.toLocaleString()}
                </div>
                <div className="text-sm text-gray-400">Total Net Worth</div>
              </div>
              
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-400">Checking:</span>
                  <span className="text-green-400">${player.bankAccounts.checking.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Savings:</span>
                  <span className="text-blue-400">${player.bankAccounts.savings.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Investments:</span>
                  <span className="text-purple-400">${player.bankAccounts.investment.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Retirement:</span>
                  <span className="text-yellow-400">${player.bankAccounts.retirement.toLocaleString()}</span>
                </div>
              </div>
              
              <div className="border-t border-gray-700 pt-3">
                <div className="flex justify-between">
                  <span className="text-gray-400">Weekly Pay:</span>
                  <span className="text-green-400">${player.weeklyPay.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Credit Score:</span>
                  <span className="text-blue-400">{player.creditScore}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Current Activity */}
        <Card className="bg-black/90 border-green-500/50 backdrop-blur-md">
          <CardHeader>
            <CardTitle className="text-white text-xl flex items-center gap-2">
              <Activity className="w-6 h-6" />
              Current Shift Activity
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-gradient-to-r from-blue-600/10 to-purple-600/10 p-4 rounded-lg border border-blue-500/30">
                <h3 className="text-white font-semibold mb-3">Today's Schedule</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-blue-400" />
                    <span className="text-gray-300">8:00 AM - 4:00 PM</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Building className="w-4 h-4 text-green-400" />
                    <span className="text-gray-300">Front Desk Coverage</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-purple-400" />
                    <span className="text-gray-300">Guest Services Focus</span>
                  </div>
                </div>
              </div>
              
              <div className="bg-gradient-to-r from-green-600/10 to-yellow-600/10 p-4 rounded-lg border border-green-500/30">
                <h3 className="text-white font-semibold mb-3">Daily Objectives</h3>
                <ul className="space-y-1 text-sm text-gray-300">
                  <li>• Maintain 85%+ guest satisfaction</li>
                  <li>• Complete all scheduled check-ins</li>
                  <li>• Assist 3+ colleagues with tasks</li>
                  <li>• Handle any issues professionally</li>
                  <li>• Update guest preferences database</li>
                </ul>
              </div>
              
              <div className="bg-gradient-to-r from-purple-600/10 to-pink-600/10 p-4 rounded-lg border border-purple-500/30">
                <h3 className="text-white font-semibold mb-3">Career Progress</h3>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Level Progress:</span>
                    <span className="text-purple-400">{(player.experience % 500)}/500 XP</span>
                  </div>
                  <Progress value={(player.experience % 500) / 5} className="h-2 bg-gray-700" />
                  
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Promotion:</span>
                    <span className="text-yellow-400">{player.promotionProgress}%</span>
                  </div>
                  <Progress value={player.promotionProgress} className="h-2 bg-gray-700" />
                </div>
              </div>
            </div>
            
            {/* Shift Progress Bar */}
            <div className="mt-6 bg-gradient-to-r from-blue-600/10 to-green-600/10 p-4 rounded-lg border border-blue-500/30">
              <div className="flex justify-between items-center mb-2">
                <span className="text-white font-semibold">Shift Progress</span>
                <span className="text-blue-400">{timeProgress.toFixed(0)}% Complete</span>
              </div>
              <Progress value={timeProgress} className="h-4 bg-gray-700" />
              <div className="flex justify-between text-sm text-gray-400 mt-2">
                <span>8:00 AM</span>
                <span>12:00 PM</span>
                <span>4:00 PM</span>
              </div>
            </div>
            
            {!currentEvent && gamePhase === 'working' && (
              <div className="mt-6 text-center">
                <div className="text-gray-300 mb-4">
                  {timeProgress < 25 ? "Morning shift beginning - checking in early guests and handling overnight issues" :
                   timeProgress < 50 ? "Mid-morning busy period - processing check-outs and preparing for new arrivals" :
                   timeProgress < 75 ? "Afternoon operations - guest services and administrative tasks" :
                   "End of shift approaching - completing final tasks and preparing handover"}
                </div>
                
                <div className="flex justify-center">
                  <div className="animate-pulse flex items-center gap-2 text-blue-400">
                    <Activity className="w-5 h-5" />
                    <span>Working... next event incoming</span>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default UltimateGameplayLoop;