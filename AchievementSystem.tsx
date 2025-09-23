import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Trophy, Star, Target, Calendar, DollarSign, Users, Book, Zap } from 'lucide-react';

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  category: 'performance' | 'financial' | 'social' | 'personal' | 'career';
  rarity: 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary';
  requirements: {
    type: string;
    target: number;
    current?: number;
  }[];
  rewards: {
    experience?: number;
    money?: number;
    reputation?: number;
    unlock?: string;
  };
  unlocked: boolean;
  dateUnlocked?: Date;
  hidden?: boolean; // Some achievements are hidden until unlocked
}

export const achievementDefinitions: Omit<Achievement, 'unlocked' | 'dateUnlocked'>[] = [
  // Performance Achievements
  {
    id: 'first_shift',
    title: 'First Night on the Job',
    description: 'Complete your very first night shift',
    icon: <Calendar className="w-5 h-5" />,
    category: 'performance',
    rarity: 'common',
    requirements: [{ type: 'shifts_completed', target: 1 }],
    rewards: { experience: 100, money: 25 }
  },
  {
    id: 'week_warrior',
    title: 'Week Warrior',
    description: 'Work 7 consecutive shifts without calling in sick',
    icon: <Target className="w-5 h-5" />,
    category: 'performance',
    rarity: 'uncommon',
    requirements: [{ type: 'consecutive_shifts', target: 7 }],
    rewards: { experience: 300, money: 100, reputation: 5 }
  },
  {
    id: 'month_master',
    title: 'Month Master',
    description: 'Complete 30 shifts with average performance above 80%',
    icon: <Star className="w-5 h-5" />,
    category: 'performance',
    rarity: 'rare',
    requirements: [
      { type: 'shifts_completed', target: 30 },
      { type: 'average_performance', target: 80 }
    ],
    rewards: { experience: 1000, money: 500, reputation: 15 }
  },
  {
    id: 'perfect_shift',
    title: 'Perfect Shift',
    description: 'Complete a shift with 100% performance rating',
    icon: <Trophy className="w-5 h-5" />,
    category: 'performance',
    rarity: 'epic',
    requirements: [{ type: 'perfect_performance', target: 1 }],
    rewards: { experience: 500, money: 200, reputation: 10 }
  },

  // Financial Achievements
  {
    id: 'first_paycheck',
    title: 'First Paycheck',
    description: 'Earn your first $100 in wages',
    icon: <DollarSign className="w-5 h-5" />,
    category: 'financial',
    rarity: 'common',
    requirements: [{ type: 'total_earned', target: 100 }],
    rewards: { experience: 50 }
  },
  {
    id: 'debt_free',
    title: 'Debt Free',
    description: 'Pay off all your initial debt',
    icon: <Target className="w-5 h-5" />,
    category: 'financial',
    rarity: 'rare',
    requirements: [{ type: 'debt_amount', target: 0 }],
    rewards: { experience: 2000, money: 1000, reputation: 20 }
  },
  {
    id: 'emergency_fund',
    title: 'Emergency Fund',
    description: 'Save $2,000 in your bank account',
    icon: <DollarSign className="w-5 h-5" />,
    category: 'financial',
    rarity: 'uncommon',
    requirements: [{ type: 'bank_balance', target: 2000 }],
    rewards: { experience: 750, reputation: 10 }
  },
  {
    id: 'big_spender',
    title: 'Big Spender',
    description: 'Earn $10,000 total in your career',
    icon: <DollarSign className="w-5 h-5" />,
    category: 'financial',
    rarity: 'epic',
    requirements: [{ type: 'total_earned', target: 10000 }],
    rewards: { experience: 1500, money: 500 }
  },

  // Social Achievements
  {
    id: 'team_player',
    title: 'Team Player',
    description: 'Have positive relationships with all coworkers',
    icon: <Users className="w-5 h-5" />,
    category: 'social',
    rarity: 'uncommon',
    requirements: [{ type: 'all_relationships_positive', target: 1 }],
    rewards: { experience: 400, reputation: 15 }
  },
  {
    id: 'guest_favorite',
    title: 'Guest Favorite',
    description: 'Receive 10 positive guest reviews',
    icon: <Star className="w-5 h-5" />,
    category: 'social',
    rarity: 'rare',
    requirements: [{ type: 'positive_reviews', target: 10 }],
    rewards: { experience: 800, money: 300, reputation: 20 }
  },
  {
    id: 'mentor',
    title: 'Mentor',
    description: 'Help train 3 new employees successfully',
    icon: <Book className="w-5 h-5" />,
    category: 'social',
    rarity: 'epic',
    requirements: [{ type: 'employees_trained', target: 3 }],
    rewards: { experience: 1200, reputation: 25, unlock: 'training_opportunities' }
  },

  // Personal Achievements
  {
    id: 'skill_master',
    title: 'Skill Master',
    description: 'Reach level 80+ in any skill',
    icon: <Zap className="w-5 h-5" />,
    category: 'personal',
    rarity: 'rare',
    requirements: [{ type: 'max_skill_level', target: 80 }],
    rewards: { experience: 1000, reputation: 15 }
  },
  {
    id: 'renaissance_worker',
    title: 'Renaissance Worker',
    description: 'Reach level 60+ in all skills',
    icon: <Book className="w-5 h-5" />,
    category: 'personal',
    rarity: 'legendary',
    requirements: [{ type: 'all_skills_level', target: 60 }],
    rewards: { experience: 3000, money: 1000, reputation: 50, unlock: 'management_track' }
  },
  {
    id: 'stress_manager',
    title: 'Stress Manager',
    description: 'Keep stress below 30% for 10 consecutive shifts',
    icon: <Target className="w-5 h-5" />,
    category: 'personal',
    rarity: 'uncommon',
    requirements: [{ type: 'low_stress_streak', target: 10 }],
    rewards: { experience: 600, reputation: 10 }
  },

  // Career Achievements
  {
    id: 'promoted',
    title: 'Moving Up',
    description: 'Receive your first promotion',
    icon: <Trophy className="w-5 h-5" />,
    category: 'career',
    rarity: 'rare',
    requirements: [{ type: 'promotions_received', target: 1 }],
    rewards: { experience: 1500, money: 1000, reputation: 30 }
  },
  {
    id: 'crisis_expert',
    title: 'Crisis Expert',
    description: 'Successfully handle 5 critical emergency situations',
    icon: <Zap className="w-5 h-5" />,
    category: 'career',
    rarity: 'epic',
    requirements: [{ type: 'critical_events_handled', target: 5 }],
    rewards: { experience: 1200, reputation: 25, unlock: 'emergency_training' }
  },

  // Hidden Achievements
  {
    id: 'night_owl',
    title: 'Night Owl',
    description: 'Work 100 night shifts',
    icon: <Calendar className="w-5 h-5" />,
    category: 'performance',
    rarity: 'legendary',
    requirements: [{ type: 'night_shifts_completed', target: 100 }],
    rewards: { experience: 5000, money: 2000, reputation: 100 },
    hidden: true
  },
  {
    id: 'workaholic',
    title: 'Workaholic',
    description: 'Work 30 consecutive shifts without taking a day off',
    icon: <Target className="w-5 h-5" />,
    category: 'performance',
    rarity: 'legendary',
    requirements: [{ type: 'consecutive_shifts', target: 30 }],
    rewards: { experience: 3000, money: 1500, reputation: 50 },
    hidden: true
  }
];

export class AchievementTracker {
  private static instance: AchievementTracker;
  private achievements: Achievement[] = [];
  private listeners: ((achievement: Achievement) => void)[] = [];

  static getInstance(): AchievementTracker {
    if (!AchievementTracker.instance) {
      AchievementTracker.instance = new AchievementTracker();
      AchievementTracker.instance.initializeAchievements();
    }
    return AchievementTracker.instance;
  }

  private initializeAchievements() {
    this.achievements = achievementDefinitions.map(def => ({
      ...def,
      unlocked: false,
      requirements: def.requirements.map(req => ({ ...req, current: 0 }))
    }));
  }

  public onAchievementUnlocked(listener: (achievement: Achievement) => void) {
    this.listeners.push(listener);
  }

  public checkAchievements(gameState: any): Achievement[] {
    const newlyUnlocked: Achievement[] = [];

    this.achievements.forEach(achievement => {
      if (achievement.unlocked) return;

      let requirementsMet = true;
      
      achievement.requirements.forEach(requirement => {
        const current = this.getCurrentValue(requirement.type, gameState);
        requirement.current = current;
        
        if (current < requirement.target) {
          requirementsMet = false;
        }
      });

      if (requirementsMet) {
        achievement.unlocked = true;
        achievement.dateUnlocked = new Date();
        newlyUnlocked.push(achievement);
        
        // Notify listeners
        this.listeners.forEach(listener => listener(achievement));
      }
    });

    return newlyUnlocked;
  }

  private getCurrentValue(type: string, gameState: any): number {
    const { playerStats, playerSkills, playerInfo, gameTime, relationships } = gameState;

    switch (type) {
      case 'shifts_completed':
        return gameTime.day - 1; // Day 1 = 0 shifts completed
      case 'consecutive_shifts':
        return Math.min(gameTime.day - 1, 30); // Max tracking
      case 'average_performance':
        return playerStats.performance;
      case 'perfect_performance':
        return playerStats.performance >= 100 ? 1 : 0;
      case 'total_earned':
        return playerInfo.totalEarned || 0;
      case 'debt_amount':
        return playerInfo.debt;
      case 'bank_balance':
        return playerInfo.bankAccount;
      case 'all_relationships_positive':
        return relationships.every((r: any) => r.relationship > 20) ? 1 : 0;
      case 'positive_reviews':
        return playerInfo.positiveReviews || 0;
      case 'employees_trained':
        return playerInfo.employeesTrained || 0;
      case 'max_skill_level':
        return Math.max(...Object.values(playerSkills) as number[]);
      case 'all_skills_level':
        return Math.min(...Object.values(playerSkills) as number[]);
      case 'low_stress_streak':
        return playerStats.stress < 30 ? (playerInfo.lowStressStreak || 0) + 1 : 0;
      case 'promotions_received':
        return playerInfo.promotionsReceived || 0;
      case 'critical_events_handled':
        return playerInfo.criticalEventsHandled || 0;
      case 'night_shifts_completed':
        return gameTime.day - 1;
      default:
        return 0;
    }
  }

  public getAchievements(): Achievement[] {
    return this.achievements;
  }

  public getUnlockedAchievements(): Achievement[] {
    return this.achievements.filter(a => a.unlocked);
  }

  public getProgress(): { total: number; unlocked: number; percentage: number } {
    const total = this.achievements.filter(a => !a.hidden).length;
    const unlocked = this.achievements.filter(a => a.unlocked && !a.hidden).length;
    return {
      total,
      unlocked,
      percentage: (unlocked / total) * 100
    };
  }
}

export const achievementTracker = AchievementTracker.getInstance();

// Achievement Notification Component
export function AchievementNotification({ 
  achievement, 
  onClose 
}: { 
  achievement: Achievement; 
  onClose: () => void;
}) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    const timer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(onClose, 300);
    }, 5000);

    return () => clearTimeout(timer);
  }, [onClose]);

  const handleClose = (e?: React.MouseEvent) => {
    e?.preventDefault();
    e?.stopPropagation();
    setIsVisible(false);
    setTimeout(onClose, 300);
  };

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'common': return 'border-gray-500 bg-gray-500/10';
      case 'uncommon': return 'border-green-500 bg-green-500/10';
      case 'rare': return 'border-blue-500 bg-blue-500/10';
      case 'epic': return 'border-purple-500 bg-purple-500/10';
      case 'legendary': return 'border-yellow-500 bg-yellow-500/10';
      default: return 'border-gray-500 bg-gray-500/10';
    }
  };

  return (
    <div className={`fixed top-4 right-4 z-50 transition-all duration-300 ${
      isVisible ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'
    }`}>
      <Card className={`w-80 ${getRarityColor(achievement.rarity)} border-2 backdrop-blur-md`}>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Trophy className="w-6 h-6 text-yellow-400 animate-bounce" />
              <span className="text-white font-bold">Achievement Unlocked!</span>
            </div>
            <div className="flex items-center gap-2">
              <Badge className={`${getRarityColor(achievement.rarity)} capitalize`}>
                {achievement.rarity}
              </Badge>
              <button
                onClick={handleClose}
                className="w-6 h-6 flex items-center justify-center rounded-full bg-gray-700 hover:bg-gray-600 text-gray-300 hover:text-white transition-colors text-sm"
                aria-label="Close notification"
              >
                ✕
              </button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="flex items-start gap-3">
            <div className="p-2 bg-white/10 rounded">
              {achievement.icon}
            </div>
            <div className="flex-1">
              <h4 className="text-white font-semibold">{achievement.title}</h4>
              <p className="text-gray-300 text-sm">{achievement.description}</p>
              <div className="mt-2 flex items-center gap-2 text-xs">
                {achievement.rewards.experience && (
                  <Badge className="bg-blue-600/20 text-blue-300">
                    +{achievement.rewards.experience} XP
                  </Badge>
                )}
                {achievement.rewards.money && (
                  <Badge className="bg-green-600/20 text-green-300">
                    +${achievement.rewards.money}
                  </Badge>
                )}
                {achievement.rewards.reputation && (
                  <Badge className="bg-purple-600/20 text-purple-300">
                    +{achievement.rewards.reputation} Rep
                  </Badge>
                )}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// Achievement Gallery Component  
export function AchievementGallery({ achievements }: { achievements: Achievement[] }) {
  const [filter, setFilter] = useState<string>('all');
  
  const categories = ['all', 'performance', 'financial', 'social', 'personal', 'career'];
  
  const filteredAchievements = achievements.filter(a => 
    (filter === 'all' || a.category === filter) && (!a.hidden || a.unlocked)
  );

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'common': return 'border-gray-500';
      case 'uncommon': return 'border-green-500';
      case 'rare': return 'border-blue-500';
      case 'epic': return 'border-purple-500';
      case 'legendary': return 'border-yellow-500';
      default: return 'border-gray-500';
    }
  };

  return (
    <div className="space-y-6">
      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2">
        {categories.map(category => (
          <button
            key={category}
            onClick={() => setFilter(category)}
            className={`px-3 py-1 rounded text-sm capitalize transition-colors ${
              filter === category 
                ? 'bg-blue-600 text-white' 
                : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Achievement Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredAchievements.map(achievement => (
          <Card 
            key={achievement.id} 
            className={`bg-gray-800 border-2 ${getRarityColor(achievement.rarity)} ${
              achievement.unlocked ? 'opacity-100' : 'opacity-50'
            }`}
          >
            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                <div className={`p-2 rounded ${
                  achievement.unlocked ? 'bg-yellow-500/20' : 'bg-gray-600/20'
                }`}>
                  {achievement.icon}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="text-white font-semibold text-sm">{achievement.title}</h4>
                    <Badge className={`text-xs ${getRarityColor(achievement.rarity)} bg-transparent`}>
                      {achievement.rarity}
                    </Badge>
                  </div>
                  <p className="text-gray-300 text-xs mb-2">{achievement.description}</p>
                  
                  {/* Progress bars for incomplete achievements */}
                  {!achievement.unlocked && achievement.requirements.map((req, index) => (
                    <div key={index} className="mb-1">
                      <div className="flex justify-between text-xs text-gray-400">
                        <span>{req.type.replace(/_/g, ' ')}</span>
                        <span>{req.current || 0}/{req.target}</span>
                      </div>
                      <Progress 
                        value={((req.current || 0) / req.target) * 100} 
                        className="h-1 bg-gray-700"
                      />
                    </div>
                  ))}

                  {achievement.unlocked && achievement.dateUnlocked && (
                    <p className="text-xs text-green-400 mt-1">
                      Unlocked: {achievement.dateUnlocked.toLocaleDateString()}
                    </p>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}