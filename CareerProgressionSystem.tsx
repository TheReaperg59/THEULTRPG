import React, { useState, useEffect, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  Trophy, Crown, Star, Award, Target, Zap, TrendingUp, 
  Users, Briefcase, GraduationCap, Building, Sparkles,
  Lock, CheckCircle, ArrowRight, ArrowUp, Plus, Gem,
  Medal, Shield, Flame, Diamond, Heart, Brain, Sword,
  Clock, DollarSign, Globe, Rocket, TreePine, MapPin,
  BookOpen, Wrench, Coffee, Key, Phone, Mail, Camera
} from 'lucide-react';

// ============================================================================
// 🏆 ADVANCED CAREER PROGRESSION & ACHIEVEMENT SYSTEM v3.0 🏆
// ============================================================================

export interface CareerPosition {
  id: string;
  title: string;
  department: 'front-desk' | 'housekeeping' | 'food-service' | 'management' | 'corporate';
  level: number; // 1-10
  description: string;
  requirements: {
    skills: Record<string, number>;
    experience: number; // days
    achievements: string[];
    relationships: Record<string, number>;
    performance: number;
  };
  benefits: {
    salary: number;
    hourlyWage: number;
    bonuses: string[];
    perks: string[];
    authority: string[];
  };
  unlocks: {
    positions: string[];
    features: string[];
    areas: string[];
    specializations: string[];
  };
  icon: React.ComponentType<any>;
  color: string;
  prestigeLevel: 'entry' | 'professional' | 'senior' | 'executive' | 'legendary';
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  category: 'performance' | 'social' | 'skill' | 'milestone' | 'secret' | 'legendary';
  difficulty: 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary' | 'mythic';
  icon: React.ComponentType<any>;
  color: string;
  points: number;
  requirements: {
    conditions: Array<{
      type: 'stat' | 'skill' | 'event' | 'time' | 'relationship' | 'money' | 'combo';
      target: string;
      value: number | string;
      operator: 'gte' | 'lte' | 'eq' | 'contains';
    }>;
    hidden?: boolean;
  };
  rewards: {
    skillBonus?: Record<string, number>;
    statBonus?: Record<string, number>;
    money?: number;
    unlocks?: string[];
    title?: string;
  };
  unlockDate?: Date;
  progress?: number; // 0-100
}

export interface CareerSpecialization {
  id: string;
  name: string;
  description: string;
  focusArea: 'customer-service' | 'operations' | 'sales' | 'leadership' | 'innovation';
  requirements: {
    position: string;
    skills: Record<string, number>;
    achievements: string[];
  };
  benefits: {
    skillMultipliers: Record<string, number>;
    uniqueAbilities: string[];
    exclusiveEvents: string[];
    careerBonus: number;
  };
  icon: React.ComponentType<any>;
  color: string;
}

export interface PlayerTitle {
  id: string;
  name: string;
  description: string;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  effects: {
    statBonus?: Record<string, number>;
    skillBonus?: Record<string, number>;
    specialAbilities?: string[];
  };
  displayColor: string;
  icon: React.ComponentType<any>;
}

// Career Positions Database
const CAREER_POSITIONS: CareerPosition[] = [
  {
    id: 'night-clerk',
    title: 'Night Desk Clerk',
    department: 'front-desk',
    level: 1,
    description: 'Entry-level position handling overnight front desk operations',
    requirements: {
      skills: {},
      experience: 0,
      achievements: [],
      relationships: {},
      performance: 0
    },
    benefits: {
      salary: 22000,
      hourlyWage: 11,
      bonuses: [],
      perks: ['Basic health insurance'],
      authority: ['Check-in guests', 'Handle basic complaints']
    },
    unlocks: {
      positions: ['front-desk-clerk', 'housekeeping-supervisor'],
      features: ['Basic training modules'],
      areas: ['Front desk', 'Lobby'],
      specializations: []
    },
    icon: Clock,
    color: 'bg-gray-600',
    prestigeLevel: 'entry'
  },
  {
    id: 'front-desk-clerk',
    title: 'Front Desk Clerk',
    department: 'front-desk',
    level: 2,
    description: 'Day shift front desk operations with increased responsibilities',
    requirements: {
      skills: { communication: 25, hospitality: 20, efficiency: 15 },
      experience: 30,
      achievements: ['first-week-survivor'],
      relationships: { 'Marcus Chen': 20 },
      performance: 60
    },
    benefits: {
      salary: 28000,
      hourlyWage: 14,
      bonuses: ['Performance bonus'],
      perks: ['Health insurance', 'Paid time off'],
      authority: ['Room assignments', 'Guest services', 'Minor complaints']
    },
    unlocks: {
      positions: ['senior-clerk', 'guest-relations'],
      features: ['Advanced customer service training'],
      areas: ['Business center', 'Concierge desk'],
      specializations: ['customer-service-specialist']
    },
    icon: Users,
    color: 'bg-blue-600',
    prestigeLevel: 'professional'
  },
  {
    id: 'guest-relations',
    title: 'Guest Relations Coordinator',
    department: 'front-desk',
    level: 3,
    description: 'Specialized role focusing on guest satisfaction and experience',
    requirements: {
      skills: { communication: 40, hospitality: 45, networking: 30, composure: 35 },
      experience: 60,
      achievements: ['customer-service-star', 'problem-solver'],
      relationships: { 'Sofia Rodriguez': 30, 'Marcus Chen': 25 },
      performance: 75
    },
    benefits: {
      salary: 35000,
      hourlyWage: 17,
      bonuses: ['Customer satisfaction bonus', 'Quarterly incentives'],
      perks: ['Premium health insurance', 'Professional development fund'],
      authority: ['VIP guest services', 'Complaint resolution', 'Staff coordination']
    },
    unlocks: {
      positions: ['assistant-manager', 'sales-coordinator'],
      features: ['VIP guest management', 'Complaint tracking system'],
      areas: ['VIP lounge', 'Executive floors'],
      specializations: ['hospitality-expert', 'relationship-manager']
    },
    icon: Heart,
    color: 'bg-pink-600',
    prestigeLevel: 'professional'
  },
  {
    id: 'assistant-manager',
    title: 'Assistant Front Office Manager',
    department: 'management',
    level: 5,
    description: 'Management role with staff supervision and operational oversight',
    requirements: {
      skills: { leadership: 40, communication: 45, efficiency: 40, crisisManagement: 35 },
      experience: 120,
      achievements: ['leadership-potential', 'crisis-handler', 'team-player'],
      relationships: { 'Marcus Chen': 50, 'Regional Manager': 30 },
      performance: 80
    },
    benefits: {
      salary: 45000,
      hourlyWage: 22,
      bonuses: ['Management bonus', 'Performance incentives', 'Profit sharing'],
      perks: ['Executive health plan', 'Company car allowance', 'Professional training'],
      authority: ['Staff scheduling', 'Department oversight', 'Budget management', 'Policy enforcement']
    },
    unlocks: {
      positions: ['front-office-manager', 'operations-manager'],
      features: ['Staff management tools', 'Financial reporting', 'Training programs'],
      areas: ['Back office', 'Staff areas', 'Management offices'],
      specializations: ['operations-specialist', 'people-manager']
    },
    icon: Briefcase,
    color: 'bg-purple-600',
    prestigeLevel: 'senior'
  },
  {
    id: 'front-office-manager',
    title: 'Front Office Manager',
    department: 'management',
    level: 6,
    description: 'Senior management position overseeing all front desk operations',
    requirements: {
      skills: { leadership: 60, communication: 55, efficiency: 50, crisisManagement: 50, networking: 45 },
      experience: 200,
      achievements: ['management-material', 'department-champion', 'efficiency-expert'],
      relationships: { 'Marcus Chen': 70, 'Regional Manager': 50, 'Sofia Rodriguez': 60 },
      performance: 85
    },
    benefits: {
      salary: 60000,
      hourlyWage: 29,
      bonuses: ['Department performance bonus', 'Annual bonus', 'Stock options'],
      perks: ['Executive benefits package', 'Company vehicle', 'Conference attendance'],
      authority: ['Department budget', 'Hiring decisions', 'Policy creation', 'Cross-department coordination']
    },
    unlocks: {
      positions: ['general-manager', 'regional-supervisor'],
      features: ['Executive dashboard', 'Advanced analytics', 'Strategic planning tools'],
      areas: ['Executive suite', 'Board rooms', 'All hotel areas'],
      specializations: ['strategic-leader', 'operational-excellence']
    },
    icon: Crown,
    color: 'bg-yellow-600',
    prestigeLevel: 'executive'
  },
  {
    id: 'general-manager',
    title: 'General Manager',
    department: 'management',
    level: 8,
    description: 'Executive position with full hotel operational responsibility',
    requirements: {
      skills: { leadership: 75, communication: 70, efficiency: 65, crisisManagement: 70, networking: 60, techSkills: 50 },
      experience: 365,
      achievements: ['executive-material', 'profit-driver', 'industry-recognition', 'team-builder'],
      relationships: { 'Regional Manager': 70, 'Marcus Chen': 80, 'Sofia Rodriguez': 70 },
      performance: 90
    },
    benefits: {
      salary: 85000,
      hourlyWage: 41,
      bonuses: ['Performance bonus', 'Profit sharing', 'Stock options', 'Achievement bonuses'],
      perks: ['Full executive package', 'Company car', 'Professional memberships', 'Education reimbursement'],
      authority: ['Full hotel operations', 'Strategic decisions', 'Major hiring', 'Budget control', 'Vendor relations']
    },
    unlocks: {
      positions: ['regional-director', 'hotel-owner'],
      features: ['Executive suite', 'Advanced reporting', 'Strategic planning', 'Investment tools'],
      areas: ['Entire property', 'Corporate offices', 'Investment opportunities'],
      specializations: ['hospitality-mogul', 'industry-leader']
    },
    icon: Building,
    color: 'bg-emerald-600',
    prestigeLevel: 'executive'
  },
  {
    id: 'hotel-owner',
    title: 'Hotel Owner & CEO',
    department: 'corporate',
    level: 10,
    description: 'Ultimate achievement - own and operate your hotel empire',
    requirements: {
      skills: { leadership: 90, communication: 85, efficiency: 80, crisisManagement: 85, networking: 90, techSkills: 70 },
      experience: 730,
      achievements: ['industry-legend', 'empire-builder', 'hospitality-master', 'wealth-creator'],
      relationships: { 'Regional Manager': 90 },
      performance: 95
    },
    benefits: {
      salary: 200000,
      hourlyWage: 96,
      bonuses: ['Ownership profits', 'Investment returns', 'Franchise fees', 'Consulting income'],
      perks: ['Complete ownership', 'Multiple properties', 'Industry influence', 'Legacy building'],
      authority: ['Complete control', 'Expansion decisions', 'Franchise opportunities', 'Industry leadership']
    },
    unlocks: {
      positions: [],
      features: ['Ownership dashboard', 'Investment portfolio', 'Franchise management', 'Legacy tracking'],
      areas: ['Multiple properties', 'Corporate headquarters', 'Investment opportunities'],
      specializations: ['hospitality-empire']
    },
    icon: Diamond,
    color: 'bg-gradient-to-r from-yellow-400 to-orange-500',
    prestigeLevel: 'legendary'
  }
];

// Achievements Database
const ACHIEVEMENTS: Achievement[] = [
  // Performance Achievements
  {
    id: 'first-week-survivor',
    name: 'First Week Survivor',
    description: 'Complete your first week without any major incidents',
    category: 'milestone',
    difficulty: 'common',
    icon: CheckCircle,
    color: 'bg-green-600',
    points: 50,
    requirements: {
      conditions: [
        { type: 'time', target: 'days_worked', value: 7, operator: 'gte' },
        { type: 'stat', target: 'performance', value: 40, operator: 'gte' }
      ]
    },
    rewards: {
      skillBonus: { composure: 5, confidence: 5 },
      money: 100,
      title: 'Rookie'
    }
  },
  {
    id: 'customer-service-star',
    name: 'Customer Service Star',
    description: 'Achieve exceptional customer satisfaction ratings',
    category: 'performance',
    difficulty: 'uncommon',
    icon: Star,
    color: 'bg-blue-600',
    points: 100,
    requirements: {
      conditions: [
        { type: 'stat', target: 'guest_satisfaction', value: 85, operator: 'gte' },
        { type: 'skill', target: 'hospitality', value: 50, operator: 'gte' }
      ]
    },
    rewards: {
      skillBonus: { hospitality: 10, communication: 5 },
      money: 250,
      title: 'Service Star'
    }
  },
  {
    id: 'crisis-handler',
    name: 'Crisis Handler',
    description: 'Successfully manage 10 emergency situations',
    category: 'skill',
    difficulty: 'rare',
    icon: Shield,
    color: 'bg-red-600',
    points: 200,
    requirements: {
      conditions: [
        { type: 'event', target: 'emergencies_handled', value: 10, operator: 'gte' },
        { type: 'skill', target: 'crisisManagement', value: 60, operator: 'gte' }
      ]
    },
    rewards: {
      skillBonus: { crisisManagement: 15, composure: 10, leadership: 5 },
      money: 500,
      title: 'Crisis Expert',
      unlocks: ['emergency-response-training']
    }
  },
  {
    id: 'people-magnet',
    name: 'People Magnet',
    description: 'Build positive relationships with all major NPCs',
    category: 'social',
    difficulty: 'rare',
    icon: Users,
    color: 'bg-pink-600',
    points: 300,
    requirements: {
      conditions: [
        { type: 'relationship', target: 'all_major_npcs', value: 70, operator: 'gte' }
      ]
    },
    rewards: {
      skillBonus: { networking: 20, communication: 15 },
      money: 750,
      title: 'Social Butterfly',
      unlocks: ['advanced-networking']
    }
  },
  {
    id: 'efficiency-master',
    name: 'Efficiency Master',
    description: 'Complete 100 tasks with perfect efficiency ratings',
    category: 'skill',
    difficulty: 'epic',
    icon: Zap,
    color: 'bg-yellow-600',
    points: 500,
    requirements: {
      conditions: [
        { type: 'event', target: 'perfect_tasks', value: 100, operator: 'gte' },
        { type: 'skill', target: 'efficiency', value: 80, operator: 'gte' }
      ]
    },
    rewards: {
      skillBonus: { efficiency: 25, techSkills: 15, leadership: 10 },
      money: 1000,
      title: 'Efficiency Expert',
      unlocks: ['time-management-mastery']
    }
  },
  {
    id: 'hospitality-legend',
    name: 'Hospitality Legend',
    description: 'Achieve legendary status in the hospitality industry',
    category: 'legendary',
    difficulty: 'legendary',
    icon: Crown,
    color: 'bg-gradient-to-r from-purple-600 to-pink-600',
    points: 1000,
    requirements: {
      conditions: [
        { type: 'stat', target: 'industry_reputation', value: 95, operator: 'gte' },
        { type: 'stat', target: 'career_level', value: 8, operator: 'gte' },
        { type: 'event', target: 'industry_awards', value: 5, operator: 'gte' }
      ]
    },
    rewards: {
      skillBonus: { hospitality: 30, leadership: 25, networking: 20 },
      money: 5000,
      title: 'Industry Legend',
      unlocks: ['legendary-status', 'industry-influence']
    }
  },
  // Secret Achievements
  {
    id: 'night-owl',
    name: 'Night Owl',
    description: 'Work 50 consecutive night shifts without calling in sick',
    category: 'secret',
    difficulty: 'uncommon',
    icon: Clock,
    color: 'bg-indigo-600',
    points: 150,
    requirements: {
      conditions: [
        { type: 'event', target: 'consecutive_night_shifts', value: 50, operator: 'gte' },
        { type: 'event', target: 'sick_days_used', value: 0, operator: 'eq' }
      ],
      hidden: true
    },
    rewards: {
      skillBonus: { composure: 15, efficiency: 10 },
      money: 300,
      title: 'Night Warrior'
    }
  },
  {
    id: 'coffee-addict',
    name: 'Coffee Addict',
    description: 'Consume 1000 cups of coffee during work hours',
    category: 'secret',
    difficulty: 'rare',
    icon: Coffee,
    color: 'bg-amber-600',
    points: 100,
    requirements: {
      conditions: [
        { type: 'event', target: 'coffee_consumed', value: 1000, operator: 'gte' }
      ],
      hidden: true
    },
    rewards: {
      skillBonus: { energy: 20 },
      money: 200,
      title: 'Caffeine Master'
    }
  },
  // Combo Achievements
  {
    id: 'triple-threat',
    name: 'Triple Threat',
    description: 'Excel in customer service, efficiency, and crisis management',
    category: 'skill',
    difficulty: 'epic',
    icon: Trophy,
    color: 'bg-orange-600',
    points: 750,
    requirements: {
      conditions: [
        { type: 'skill', target: 'hospitality', value: 80, operator: 'gte' },
        { type: 'skill', target: 'efficiency', value: 80, operator: 'gte' },
        { type: 'skill', target: 'crisisManagement', value: 80, operator: 'gte' }
      ]
    },
    rewards: {
      skillBonus: { leadership: 20, networking: 15, composure: 15 },
      money: 2000,
      title: 'Master Professional',
      unlocks: ['executive-training']
    }
  }
];

// Specializations Database
const SPECIALIZATIONS: CareerSpecialization[] = [
  {
    id: 'customer-service-specialist',
    name: 'Customer Service Specialist',
    description: 'Focus on exceptional guest experiences and satisfaction',
    focusArea: 'customer-service',
    requirements: {
      position: 'front-desk-clerk',
      skills: { hospitality: 40, communication: 35 },
      achievements: ['customer-service-star']
    },
    benefits: {
      skillMultipliers: { hospitality: 1.5, communication: 1.3 },
      uniqueAbilities: ['Guest mood reading', 'Complaint resolution expert'],
      exclusiveEvents: ['VIP guest interactions', 'Service recovery scenarios'],
      careerBonus: 15
    },
    icon: Heart,
    color: 'bg-pink-600'
  },
  {
    id: 'operations-specialist',
    name: 'Operations Specialist',
    description: 'Master of hotel operations and efficiency optimization',
    focusArea: 'operations',
    requirements: {
      position: 'assistant-manager',
      skills: { efficiency: 50, leadership: 40, techSkills: 35 },
      achievements: ['efficiency-master']
    },
    benefits: {
      skillMultipliers: { efficiency: 1.6, techSkills: 1.4, leadership: 1.2 },
      uniqueAbilities: ['Process optimization', 'System integration expert'],
      exclusiveEvents: ['Efficiency challenges', 'Technology implementations'],
      careerBonus: 20
    },
    icon: Wrench,
    color: 'bg-blue-600'
  },
  {
    id: 'hospitality-mogul',
    name: 'Hospitality Mogul',
    description: 'Ultimate specialization for industry leadership and empire building',
    focusArea: 'leadership',
    requirements: {
      position: 'general-manager',
      skills: { leadership: 80, networking: 75, communication: 70 },
      achievements: ['hospitality-legend', 'industry-recognition']
    },
    benefits: {
      skillMultipliers: { leadership: 2.0, networking: 1.8, communication: 1.5 },
      uniqueAbilities: ['Industry influence', 'Empire expansion', 'Franchise development'],
      exclusiveEvents: ['Industry conferences', 'Acquisition opportunities', 'Legacy building'],
      careerBonus: 50
    },
    icon: Crown,
    color: 'bg-gradient-to-r from-yellow-400 to-orange-500'
  }
];

// Player Titles Database
const PLAYER_TITLES: PlayerTitle[] = [
  {
    id: 'rookie',
    name: 'Rookie',
    description: 'New to the hospitality industry',
    rarity: 'common',
    effects: {
      statBonus: { confidence: 5 }
    },
    displayColor: 'text-gray-400',
    icon: Star
  },
  {
    id: 'service-star',
    name: 'Service Star',
    description: 'Exceptional customer service provider',
    rarity: 'rare',
    effects: {
      skillBonus: { hospitality: 10, communication: 5 },
      specialAbilities: ['Enhanced guest satisfaction']
    },
    displayColor: 'text-blue-400',
    icon: Star
  },
  {
    id: 'industry-legend',
    name: 'Industry Legend',
    description: 'Legendary figure in hospitality',
    rarity: 'legendary',
    effects: {
      skillBonus: { leadership: 25, networking: 20, hospitality: 20 },
      specialAbilities: ['Industry influence', 'Legendary reputation', 'Empire building']
    },
    displayColor: 'text-gradient-to-r from-purple-400 to-pink-400',
    icon: Crown
  }
];

class CareerProgressionEngine {
  private static instance: CareerProgressionEngine;
  private unlockedAchievements: Achievement[] = [];
  private currentPosition: string = 'night-clerk';
  private specializations: string[] = [];
  private currentTitle: string = 'rookie';
  private achievementProgress: Record<string, number> = {};
  
  static getInstance(): CareerProgressionEngine {
    if (!CareerProgressionEngine.instance) {
      CareerProgressionEngine.instance = new CareerProgressionEngine();
    }
    return CareerProgressionEngine.instance;
  }
  
  public checkAchievements(playerData: any): Achievement[] {
    const newAchievements: Achievement[] = [];
    
    ACHIEVEMENTS.forEach(achievement => {
      if (this.unlockedAchievements.find(a => a.id === achievement.id)) return;
      
      const meetsRequirements = achievement.requirements.conditions.every(condition => {
        return this.checkCondition(condition, playerData);
      });
      
      if (meetsRequirements) {
        achievement.unlockDate = new Date();
        this.unlockedAchievements.push(achievement);
        newAchievements.push(achievement);
        
        // Apply rewards
        if (achievement.rewards.title) {
          this.currentTitle = achievement.rewards.title.toLowerCase().replace(' ', '-');
        }
      } else {
        // Update progress for trackable achievements
        this.updateAchievementProgress(achievement, playerData);
      }
    });
    
    return newAchievements;
  }
  
  private checkCondition(condition: any, playerData: any): boolean {
    const { type, target, value, operator } = condition;
    let actualValue: any;
    
    switch (type) {
      case 'stat':
        actualValue = playerData.stats?.[target] || 0;
        break;
      case 'skill':
        actualValue = playerData.skills?.[target] || 0;
        break;
      case 'event':
        actualValue = playerData.events?.[target] || 0;
        break;
      case 'time':
        actualValue = playerData.time?.[target] || 0;
        break;
      case 'relationship':
        if (target === 'all_major_npcs') {
          const relationships = playerData.relationships || [];
          actualValue = Math.min(...relationships.map((r: any) => r.relationship));
        } else {
          const relationship = playerData.relationships?.find((r: any) => r.name === target);
          actualValue = relationship?.relationship || 0;
        }
        break;
      case 'money':
        actualValue = playerData.info?.bankAccount || 0;
        break;
      default:
        return false;
    }
    
    switch (operator) {
      case 'gte': return actualValue >= value;
      case 'lte': return actualValue <= value;
      case 'eq': return actualValue === value;
      case 'contains': return String(actualValue).includes(String(value));
      default: return false;
    }
  }
  
  private updateAchievementProgress(achievement: Achievement, playerData: any): void {
    // Calculate progress for trackable achievements
    const conditions = achievement.requirements.conditions;
    const progressValues = conditions.map(condition => {
      const { type, target, value } = condition;
      let actualValue: number = 0;
      
      switch (type) {
        case 'stat':
          actualValue = playerData.stats?.[target] || 0;
          break;
        case 'skill':
          actualValue = playerData.skills?.[target] || 0;
          break;
        case 'event':
          actualValue = playerData.events?.[target] || 0;
          break;
        default:
          return 100; // Non-trackable conditions default to complete
      }
      
      return Math.min(100, (actualValue / (value as number)) * 100);
    });
    
    this.achievementProgress[achievement.id] = Math.min(...progressValues);
  }
  
  public getAvailablePositions(playerData: any): CareerPosition[] {
    const currentPos = CAREER_POSITIONS.find(p => p.id === this.currentPosition);
    if (!currentPos) return [];
    
    return CAREER_POSITIONS.filter(position => {
      // Check if position is unlocked by current position
      if (!currentPos.unlocks.positions.includes(position.id)) return false;
      
      // Check requirements
      const meetsSkillReqs = Object.entries(position.requirements.skills).every(
        ([skill, required]) => (playerData.skills?.[skill] || 0) >= required
      );
      
      const meetsExpReq = (playerData.time?.days_worked || 0) >= position.requirements.experience;
      const meetsPerformanceReq = (playerData.stats?.performance || 0) >= position.requirements.performance;
      
      const meetsAchievementReqs = position.requirements.achievements.every(
        achId => this.unlockedAchievements.find(a => a.id === achId)
      );
      
      const meetsRelationshipReqs = Object.entries(position.requirements.relationships).every(
        ([name, required]) => {
          const relationship = playerData.relationships?.find((r: any) => r.name === name);
          return (relationship?.relationship || 0) >= required;
        }
      );
      
      return meetsSkillReqs && meetsExpReq && meetsPerformanceReq && meetsAchievementReqs && meetsRelationshipReqs;
    });
  }
  
  public promoteToPosition(positionId: string): boolean {
    const position = CAREER_POSITIONS.find(p => p.id === positionId);
    if (!position) return false;
    
    this.currentPosition = positionId;
    return true;
  }
  
  public getAvailableSpecializations(playerData: any): CareerSpecialization[] {
    return SPECIALIZATIONS.filter(spec => {
      const meetsPositionReq = this.currentPosition === spec.requirements.position;
      const meetsSkillReqs = Object.entries(spec.requirements.skills).every(
        ([skill, required]) => (playerData.skills?.[skill] || 0) >= required
      );
      const meetsAchievementReqs = spec.requirements.achievements.every(
        achId => this.unlockedAchievements.find(a => a.id === achId)
      );
      
      return meetsPositionReq && meetsSkillReqs && meetsAchievementReqs && !this.specializations.includes(spec.id);
    });
  }
  
  public unlockSpecialization(specializationId: string): boolean {
    if (!this.specializations.includes(specializationId)) {
      this.specializations.push(specializationId);
      return true;
    }
    return false;
  }
  
  public getCurrentPosition(): CareerPosition | null {
    return CAREER_POSITIONS.find(p => p.id === this.currentPosition) || null;
  }
  
  public getCurrentTitle(): PlayerTitle | null {
    return PLAYER_TITLES.find(t => t.id === this.currentTitle) || null;
  }
  
  public getUnlockedAchievements(): Achievement[] {
    return this.unlockedAchievements;
  }
  
  public getAchievementProgress(achievementId: string): number {
    return this.achievementProgress[achievementId] || 0;
  }
  
  public getTotalAchievementPoints(): number {
    return this.unlockedAchievements.reduce((total, ach) => total + ach.points, 0);
  }
}

// Achievement Card Component
function AchievementCard({ achievement, unlocked = false, progress = 0 }: { 
  achievement: Achievement; 
  unlocked?: boolean; 
  progress?: number; 
}) {
  const Icon = achievement.icon;
  
  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'common': return 'border-gray-500';
      case 'uncommon': return 'border-green-500';
      case 'rare': return 'border-blue-500';
      case 'epic': return 'border-purple-500';
      case 'legendary': return 'border-yellow-500';
      case 'mythic': return 'border-red-500';
      default: return 'border-gray-500';
    }
  };
  
  const getDifficultyBadge = (difficulty: string) => {
    switch (difficulty) {
      case 'common': return 'bg-gray-600';
      case 'uncommon': return 'bg-green-600';
      case 'rare': return 'bg-blue-600';
      case 'epic': return 'bg-purple-600';
      case 'legendary': return 'bg-yellow-600';
      case 'mythic': return 'bg-red-600';
      default: return 'bg-gray-600';
    }
  };
  
  return (
    <Card className={`${unlocked ? achievement.color + '/20' : 'bg-gray-800/30'} border-2 ${getDifficultyColor(achievement.difficulty)} ${
      unlocked ? 'shadow-lg' : 'opacity-60'
    } transition-all duration-300`}>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className={`w-12 h-12 rounded-lg ${unlocked ? achievement.color : 'bg-gray-700'} flex items-center justify-center`}>
              <Icon className={`w-6 h-6 ${unlocked ? 'text-white' : 'text-gray-500'}`} />
            </div>
            <div>
              <CardTitle className={`${unlocked ? 'text-white' : 'text-gray-500'} text-lg`}>
                {achievement.name}
              </CardTitle>
              <Badge className={getDifficultyBadge(achievement.difficulty)}>
                {achievement.difficulty.toUpperCase()}
              </Badge>
            </div>
          </div>
          
          <div className="text-right">
            <div className={`text-lg font-bold ${unlocked ? 'text-yellow-400' : 'text-gray-500'}`}>
              {achievement.points}
            </div>
            <div className="text-xs text-gray-400">Points</div>
          </div>
        </div>
      </CardHeader>
      
      <CardContent>
        <p className={`${unlocked ? 'text-gray-300' : 'text-gray-500'} text-sm mb-3 leading-relaxed`}>
          {achievement.description}
        </p>
        
        {!unlocked && progress > 0 && (
          <div className="mb-3">
            <div className="flex justify-between text-xs text-gray-400 mb-1">
              <span>Progress</span>
              <span>{Math.round(progress)}%</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>
        )}
        
        {unlocked && achievement.unlockDate && (
          <div className="flex items-center gap-2 text-xs text-gray-400">
            <Clock className="w-3 h-3" />
            <span>Unlocked: {achievement.unlockDate.toLocaleDateString()}</span>
          </div>
        )}
        
        {achievement.rewards.title && (
          <div className="mt-3 p-2 bg-blue-600/10 border border-blue-600/30 rounded">
            <div className="flex items-center gap-2">
              <Crown className="w-4 h-4 text-blue-400" />
              <span className="text-blue-300 text-sm">Unlocks title: "{achievement.rewards.title}"</span>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

// Career Position Card Component
function CareerPositionCard({ 
  position, 
  current = false, 
  available = false, 
  onPromote 
}: { 
  position: CareerPosition; 
  current?: boolean; 
  available?: boolean; 
  onPromote?: (positionId: string) => void; 
}) {
  const Icon = position.icon;
  
  const getPrestigeColor = (level: string) => {
    switch (level) {
      case 'entry': return 'border-gray-500';
      case 'professional': return 'border-blue-500';
      case 'senior': return 'border-purple-500';
      case 'executive': return 'border-yellow-500';
      case 'legendary': return 'border-gradient-to-r from-yellow-500 to-orange-500';
      default: return 'border-gray-500';
    }
  };
  
  return (
    <Card className={`${current ? 'border-green-500 bg-green-900/20' : available ? 'border-blue-500 bg-blue-900/10' : 'border-gray-600 bg-gray-800/30'} 
      ${!current && !available ? 'opacity-60' : ''} transition-all duration-300`}>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className={`w-14 h-14 rounded-lg ${position.color} flex items-center justify-center`}>
              <Icon className="w-7 h-7 text-white" />
            </div>
            <div>
              <CardTitle className="text-white text-xl">{position.title}</CardTitle>
              <p className="text-gray-400 text-sm capitalize">{position.department.replace('-', ' ')}</p>
              <Badge className={`mt-1 ${
                position.prestigeLevel === 'legendary' ? 'bg-gradient-to-r from-yellow-600 to-orange-600' :
                position.prestigeLevel === 'executive' ? 'bg-yellow-600' :
                position.prestigeLevel === 'senior' ? 'bg-purple-600' :
                position.prestigeLevel === 'professional' ? 'bg-blue-600' : 'bg-gray-600'
              }`}>
                Level {position.level} • {position.prestigeLevel}
              </Badge>
            </div>
          </div>
          
          {current && (
            <Badge className="bg-green-600">
              <CheckCircle className="w-3 h-3 mr-1" />
              CURRENT
            </Badge>
          )}
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <p className="text-gray-300 text-sm leading-relaxed">{position.description}</p>
        
        <div className="grid grid-cols-2 gap-4">
          <div>
            <h4 className="text-white font-semibold mb-2 text-sm">Compensation</h4>
            <div className="space-y-1 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-400">Salary:</span>
                <span className="text-green-400">${position.benefits.salary.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Hourly:</span>
                <span className="text-green-400">${position.benefits.hourlyWage}/hr</span>
              </div>
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-2 text-sm">Requirements</h4>
            <div className="space-y-1 text-xs text-gray-400">
              <div>Experience: {position.requirements.experience} days</div>
              <div>Performance: {position.requirements.performance}%</div>
              {Object.keys(position.requirements.skills).length > 0 && (
                <div>Skills: {Object.keys(position.requirements.skills).length} required</div>
              )}
            </div>
          </div>
        </div>
        
        <div>
          <h4 className="text-white font-semibold mb-2 text-sm">Benefits & Perks</h4>
          <div className="flex flex-wrap gap-1">
            {position.benefits.perks.slice(0, 3).map((perk, index) => (
              <Badge key={index} variant="outline" className="text-xs border-gray-500 text-gray-300">
                {perk}
              </Badge>
            ))}
            {position.benefits.perks.length > 3 && (
              <Badge variant="outline" className="text-xs border-gray-500 text-gray-400">
                +{position.benefits.perks.length - 3} more
              </Badge>
            )}
          </div>
        </div>
        
        {available && !current && onPromote && (
          <Button 
            onClick={() => onPromote(position.id)}
            className="w-full bg-blue-600 hover:bg-blue-700"
          >
            <ArrowUp className="w-4 h-4 mr-2" />
            Apply for Promotion
          </Button>
        )}
        
        {!available && !current && (
          <div className="text-center py-2">
            <Lock className="w-8 h-8 text-gray-600 mx-auto mb-2" />
            <p className="text-gray-500 text-sm">Requirements not met</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

// Main Career Progression System Component
interface CareerProgressionSystemProps {
  playerData: any;
  onClose: () => void;
}

export function CareerProgressionSystem({ playerData, onClose }: CareerProgressionSystemProps) {
  const [engine] = useState(() => CareerProgressionEngine.getInstance());
  const [activeTab, setActiveTab] = useState<'career' | 'achievements' | 'specializations'>('career');
  const [unlockedAchievements, setUnlockedAchievements] = useState(engine.getUnlockedAchievements());
  const [currentPosition, setCurrentPosition] = useState(engine.getCurrentPosition());
  const [availablePositions, setAvailablePositions] = useState(engine.getAvailablePositions(playerData));
  const [newAchievements, setNewAchievements] = useState<Achievement[]>([]);
  
  useEffect(() => {
    // Check for new achievements
    const newAchs = engine.checkAchievements(playerData);
    if (newAchs.length > 0) {
      setNewAchievements(newAchs);
      setUnlockedAchievements(engine.getUnlockedAchievements());
    }
    
    // Update available positions
    setAvailablePositions(engine.getAvailablePositions(playerData));
  }, [playerData, engine]);
  
  const handlePromotion = (positionId: string) => {
    if (engine.promoteToPosition(positionId)) {
      setCurrentPosition(engine.getCurrentPosition());
      setAvailablePositions(engine.getAvailablePositions(playerData));
    }
  };
  
  const totalPoints = engine.getTotalAchievementPoints();
  const currentTitle = engine.getCurrentTitle();
  
  return (
    <div className="max-w-7xl mx-auto p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-4xl font-bold text-white mb-2">Career Progression</h2>
          <div className="flex items-center gap-4">
            <p className="text-gray-400">Your journey from clerk to hospitality mogul</p>
            {currentTitle && (
              <Badge className="bg-gradient-to-r from-purple-600 to-pink-600">
                <Crown className="w-4 h-4 mr-1" />
                {currentTitle.name}
              </Badge>
            )}
            <Badge className="bg-yellow-600">
              <Trophy className="w-4 h-4 mr-1" />
              {totalPoints} Points
            </Badge>
          </div>
        </div>
        <Button onClick={onClose} variant="outline" className="border-gray-600 text-gray-300 hover:bg-gray-700">
          Close
        </Button>
      </div>
      
      {/* New Achievement Notifications */}
      {newAchievements.length > 0 && (
        <div className="mb-6">
          {newAchievements.map((achievement) => (
            <Card key={achievement.id} className="border-yellow-500 bg-yellow-900/20 mb-2 animate-pulse">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <Trophy className="w-8 h-8 text-yellow-400" />
                  <div>
                    <h4 className="text-yellow-400 font-bold">Achievement Unlocked!</h4>
                    <p className="text-white">{achievement.name} - {achievement.points} points</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
      
      {/* Tab Navigation */}
      <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as any)} className="w-full">
        <TabsList className="grid w-full grid-cols-3 bg-gray-800 mb-6">
          <TabsTrigger value="career" className="text-white data-[state=active]:bg-blue-600">
            <Briefcase className="w-4 h-4 mr-2" />
            Career Path
          </TabsTrigger>
          <TabsTrigger value="achievements" className="text-white data-[state=active]:bg-purple-600">
            <Trophy className="w-4 h-4 mr-2" />
            Achievements ({unlockedAchievements.length}/{ACHIEVEMENTS.length})
          </TabsTrigger>
          <TabsTrigger value="specializations" className="text-white data-[state=active]:bg-green-600">
            <Star className="w-4 h-4 mr-2" />
            Specializations
          </TabsTrigger>
        </TabsList>
        
        {/* Career Path Tab */}
        <TabsContent value="career" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CAREER_POSITIONS.map((position) => (
              <CareerPositionCard
                key={position.id}
                position={position}
                current={currentPosition?.id === position.id}
                available={availablePositions.find(p => p.id === position.id) !== undefined}
                onPromote={handlePromotion}
              />
            ))}
          </div>
        </TabsContent>
        
        {/* Achievements Tab */}
        <TabsContent value="achievements" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {ACHIEVEMENTS.map((achievement) => (
              <AchievementCard
                key={achievement.id}
                achievement={achievement}
                unlocked={unlockedAchievements.find(a => a.id === achievement.id) !== undefined}
                progress={engine.getAchievementProgress(achievement.id)}
              />
            ))}
          </div>
        </TabsContent>
        
        {/* Specializations Tab */}
        <TabsContent value="specializations" className="space-y-6">
          <div className="text-center py-12">
            <GraduationCap className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">Career Specializations</h3>
            <p className="text-gray-400 mb-6">Unlock specialized career paths as you advance</p>
            <Button className="bg-green-600 hover:bg-green-700">
              <Sparkles className="w-4 h-4 mr-2" />
              Coming Soon
            </Button>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

export { CareerProgressionEngine };
export type { CareerPosition, Achievement, CareerSpecialization, PlayerTitle };