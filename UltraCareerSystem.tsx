import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Button } from './ui/button';
import { 
  Trophy, Star, Target, TrendingUp, Users, Crown,
  Award, Briefcase, GraduationCap, Network, Zap,
  Building, Globe, Rocket, Diamond, Sparkles
} from 'lucide-react';

// ============================================================================
// 🏆 ULTRA CAREER PROGRESSION SYSTEM v3.0 - 50 LEVELS 🏆
// ============================================================================

interface CareerLevel {
  level: number;
  title: string;
  tier: 'entry' | 'professional' | 'senior' | 'executive' | 'legendary';
  department: string;
  salaryRange: { min: number; max: number };
  
  requirements: {
    experience: number;
    skills: { [key: string]: number };
    achievements: string[];
    relationships: { name: string; level: number }[];
    certifications: string[];
  };
  
  benefits: {
    salary: number;
    bonuses: string[];
    perks: string[];
    authority: string[];
    unlocks: string[];
  };
  
  responsibilities: string[];
  nextPromotion: {
    timeframe: string;
    requirements: string[];
  };
}

interface Specialization {
  id: string;
  name: string;
  description: string;
  icon: React.ReactNode;
  focusAreas: string[];
  careerPath: number[]; // levels where this specialization is relevant
  bonuses: {
    skills: { [key: string]: number };
    salary: number;
    unique: string[];
  };
}

interface Achievement {
  id: string;
  name: string;
  description: string;
  category: 'performance' | 'leadership' | 'innovation' | 'service' | 'milestone' | 'legendary';
  rarity: 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary' | 'mythic';
  requirements: string[];
  rewards: {
    experience: number;
    skillBonus: { [key: string]: number };
    unlocks: string[];
  };
  icon: React.ReactNode;
  unlocked: boolean;
  progress?: number;
}

interface PlayerTitle {
  id: string;
  name: string;
  description: string;
  rarity: 'common' | 'rare' | 'epic' | 'legendary' | 'mythic';
  effects: {
    skillBonus: { [key: string]: number };
    salaryBonus: number;
    specialAbilities: string[];
  };
  unlockConditions: string[];
}

class UltraCareerEngine {
  private careerLevels: CareerLevel[] = [];
  private specializations: Specialization[] = [];
  private achievements: Achievement[] = [];
  private playerTitles: PlayerTitle[] = [];
  
  constructor() {
    this.initializeCareerLevels();
    this.initializeSpecializations();
    this.initializeAchievements();
    this.initializePlayerTitles();
  }
  
  private initializeCareerLevels(): void {
    // Entry Tier (Levels 1-10)
    for (let i = 1; i <= 10; i++) {
      this.careerLevels.push({
        level: i,
        title: this.getEntryTitle(i),
        tier: 'entry',
        department: 'Front Office',
        salaryRange: { min: 25000 + (i * 2000), max: 30000 + (i * 2500) },
        requirements: {
          experience: i * 100,
          skills: { hospitality: i * 8, communication: i * 6 },
          achievements: i > 5 ? [`entry_achievement_${i-5}`] : [],
          relationships: [],
          certifications: i > 7 ? ['Basic Hospitality'] : []
        },
        benefits: {
          salary: 25000 + (i * 2000),
          bonuses: i > 5 ? ['Performance Bonus'] : [],
          perks: ['Employee Discount'],
          authority: i > 8 ? ['Train New Employees'] : [],
          unlocks: []
        },
        responsibilities: [
          'Guest check-in/out',
          'Handle guest inquiries',
          'Process payments',
          i > 5 ? 'Mentor new staff' : '',
          i > 8 ? 'Handle complex situations' : ''
        ].filter(Boolean),
        nextPromotion: {
          timeframe: '2-3 months',
          requirements: ['Maintain 85%+ performance rating', 'Complete required training']
        }
      });
    }
    
    // Professional Tier (Levels 11-25)
    for (let i = 11; i <= 25; i++) {
      this.careerLevels.push({
        level: i,
        title: this.getProfessionalTitle(i),
        tier: 'professional',
        department: this.getProfessionalDepartment(i),
        salaryRange: { min: 40000 + ((i-10) * 3000), max: 50000 + ((i-10) * 3500) },
        requirements: {
          experience: i * 150,
          skills: { 
            hospitality: i * 6, 
            communication: i * 5, 
            leadership: (i-10) * 8,
            efficiency: i * 4
          },
          achievements: [`professional_achievement_${Math.floor((i-10)/3)}`],
          relationships: [{ name: 'Department Manager', level: 50 }],
          certifications: ['Professional Hospitality', 'Customer Service Excellence']
        },
        benefits: {
          salary: 40000 + ((i-10) * 3000),
          bonuses: ['Performance Bonus', 'Team Achievement Bonus'],
          perks: ['Health Insurance', 'Vacation Days', 'Professional Development Fund'],
          authority: ['Supervise Staff', 'Approve Refunds', 'Schedule Shifts'],
          unlocks: i > 20 ? ['Advanced Training Programs'] : []
        },
        responsibilities: [
          'Team leadership',
          'Department operations',
          'Staff training and development',
          'Quality assurance',
          'Budget management (departmental)'
        ],
        nextPromotion: {
          timeframe: '4-6 months',
          requirements: ['Exceptional performance', 'Leadership skills demonstration', 'Advanced certification']
        }
      });
    }
    
    // Senior Tier (Levels 26-35)
    for (let i = 26; i <= 35; i++) {
      this.careerLevels.push({
        level: i,
        title: this.getSeniorTitle(i),
        tier: 'senior',
        department: 'Management',
        salaryRange: { min: 70000 + ((i-25) * 5000), max: 85000 + ((i-25) * 6000) },
        requirements: {
          experience: i * 200,
          skills: { 
            leadership: i * 5, 
            crisisManagement: (i-25) * 10,
            networking: i * 4,
            efficiency: i * 3
          },
          achievements: [`senior_achievement_${Math.floor((i-25)/2)}`],
          relationships: [
            { name: 'Regional Manager', level: 70 },
            { name: 'Department Heads', level: 60 }
          ],
          certifications: ['Senior Management', 'Strategic Planning', 'Financial Management']
        },
        benefits: {
          salary: 70000 + ((i-25) * 5000),
          bonuses: ['Performance Bonus', 'Profit Sharing', 'Leadership Bonus'],
          perks: ['Executive Health Plan', 'Company Car', 'Stock Options'],
          authority: ['Hire/Fire Staff', 'Strategic Decisions', 'Budget Authority'],
          unlocks: ['Executive Training', 'Industry Conferences']
        },
        responsibilities: [
          'Strategic planning',
          'Multi-department coordination',
          'P&L responsibility',
          'Stakeholder management',
          'Industry representation'
        ],
        nextPromotion: {
          timeframe: '8-12 months',
          requirements: ['Outstanding results', 'Strategic impact', 'Industry recognition']
        }
      });
    }
    
    // Executive Tier (Levels 36-45)
    for (let i = 36; i <= 45; i++) {
      this.careerLevels.push({
        level: i,
        title: this.getExecutiveTitle(i),
        tier: 'executive',
        department: 'Executive Leadership',
        salaryRange: { min: 120000 + ((i-35) * 8000), max: 150000 + ((i-35) * 10000) },
        requirements: {
          experience: i * 300,
          skills: { 
            leadership: 90 + (i-35),
            crisisManagement: 85 + (i-35),
            networking: 80 + (i-35),
            efficiency: 85 + (i-35)
          },
          achievements: [`executive_achievement_${Math.floor((i-35)/2)}`],
          relationships: [
            { name: 'Board Members', level: 80 },
            { name: 'Industry Leaders', level: 70 }
          ],
          certifications: ['Executive Leadership', 'MBA', 'Industry Specialization']
        },
        benefits: {
          salary: 120000 + ((i-35) * 8000),
          bonuses: ['Executive Bonus', 'Equity Participation', 'Performance Incentives'],
          perks: ['Full Executive Package', 'Private Office', 'Executive Assistant'],
          authority: ['Corporate Strategy', 'M&A Decisions', 'Board Representation'],
          unlocks: ['Global Opportunities', 'Industry Boards']
        },
        responsibilities: [
          'Corporate strategy',
          'Organizational transformation',
          'Investor relations',
          'Industry leadership',
          'Global expansion'
        ],
        nextPromotion: {
          timeframe: '12-18 months',
          requirements: ['Exceptional leadership', 'Transformational impact', 'Industry influence']
        }
      });
    }
    
    // Legendary Tier (Levels 46-50)
    for (let i = 46; i <= 50; i++) {
      this.careerLevels.push({
        level: i,
        title: this.getLegendaryTitle(i),
        tier: 'legendary',
        department: 'Visionary Leadership',
        salaryRange: { min: 200000 + ((i-45) * 15000), max: 300000 + ((i-45) * 20000) },
        requirements: {
          experience: i * 500,
          skills: { 
            leadership: 95 + (i-45),
            crisisManagement: 95 + (i-45),
            networking: 90 + (i-45),
            efficiency: 90 + (i-45)
          },
          achievements: [`legendary_achievement_${i-45}`],
          relationships: [
            { name: 'Global Leaders', level: 90 },
            { name: 'Industry Icons', level: 85 }
          ],
          certifications: ['Visionary Leadership', 'Global Strategy', 'Innovation Management']
        },
        benefits: {
          salary: 200000 + ((i-45) * 15000),
          bonuses: ['Legendary Bonus', 'Global Equity', 'Innovation Rewards'],
          perks: ['Ultimate Executive Package', 'Global Recognition', 'Legacy Building'],
          authority: ['Industry Transformation', 'Global Standards', 'Future Vision'],
          unlocks: ['Legendary Status', 'Industry Hall of Fame']
        },
        responsibilities: [
          'Industry transformation',
          'Global standard setting',
          'Innovation leadership',
          'Legacy building',
          'Future visioning'
        ],
        nextPromotion: {
          timeframe: 'Legendary Status',
          requirements: ['Industry Legend', 'Transformational Legacy', 'Global Recognition']
        }
      });
    }
  }
  
  private initializeSpecializations(): void {
    this.specializations = [
      {
        id: 'customer_excellence',
        name: 'Customer Excellence Specialist',
        description: 'Master of guest satisfaction and service excellence',
        icon: <Star className="w-5 h-5" />,
        focusAreas: ['Guest Relations', 'Service Quality', 'Satisfaction Metrics'],
        careerPath: [5, 10, 15, 20, 25, 30, 35],
        bonuses: {
          skills: { hospitality: 15, communication: 10 },
          salary: 5000,
          unique: ['VIP Guest Access', 'Service Innovation Rights']
        }
      },
      {
        id: 'operations_master',
        name: 'Operations Excellence Master',
        description: 'Expert in operational efficiency and process optimization',
        icon: <Target className="w-5 h-5" />,
        focusAreas: ['Process Optimization', 'Efficiency Systems', 'Quality Control'],
        careerPath: [8, 15, 22, 28, 35, 42],
        bonuses: {
          skills: { efficiency: 20, crisisManagement: 10 },
          salary: 7000,
          unique: ['Process Design Authority', 'Efficiency Consulting']
        }
      },
      {
        id: 'leadership_visionary',
        name: 'Leadership Visionary',
        description: 'Inspirational leader driving organizational transformation',
        icon: <Crown className="w-5 h-5" />,
        focusAreas: ['Team Leadership', 'Strategic Vision', 'Culture Building'],
        careerPath: [12, 20, 28, 35, 42, 48],
        bonuses: {
          skills: { leadership: 25, networking: 15 },
          salary: 10000,
          unique: ['Strategic Planning Authority', 'Culture Transformation Rights']
        }
      },
      {
        id: 'innovation_pioneer',
        name: 'Innovation Pioneer',
        description: 'Revolutionary thinker pushing industry boundaries',
        icon: <Rocket className="w-5 h-5" />,
        focusAreas: ['Technology Integration', 'Service Innovation', 'Future Trends'],
        careerPath: [18, 25, 32, 38, 45, 50],
        bonuses: {
          skills: { techSkills: 25, efficiency: 15, leadership: 10 },
          salary: 12000,
          unique: ['Innovation Lab Access', 'R&D Budget Authority']
        }
      },
      {
        id: 'global_ambassador',
        name: 'Global Ambassador',
        description: 'International hospitality expert and cultural bridge-builder',
        icon: <Globe className="w-5 h-5" />,
        focusAreas: ['Cultural Intelligence', 'International Relations', 'Global Standards'],
        careerPath: [25, 30, 35, 40, 45, 50],
        bonuses: {
          skills: { networking: 20, communication: 15, leadership: 10 },
          salary: 15000,
          unique: ['Global Assignment Rights', 'International Board Access']
        }
      }
    ];
  }
  
  private initializeAchievements(): void {
    this.achievements = [
      // Performance Achievements
      {
        id: 'perfect_week',
        name: 'Perfect Week',
        description: 'Maintain 100% performance rating for 7 consecutive days',
        category: 'performance',
        rarity: 'uncommon',
        requirements: ['100% performance for 7 days'],
        rewards: { experience: 200, skillBonus: { hospitality: 5 }, unlocks: [] },
        icon: <Star className="w-4 h-4" />,
        unlocked: false,
        progress: 0
      },
      {
        id: 'crisis_master',
        name: 'Crisis Master',
        description: 'Successfully handle 10 critical emergencies without escalation',
        category: 'performance',
        rarity: 'rare',
        requirements: ['Handle 10 critical emergencies'],
        rewards: { experience: 500, skillBonus: { crisisManagement: 10 }, unlocks: ['Emergency Response Training'] },
        icon: <Zap className="w-4 h-4" />,
        unlocked: false,
        progress: 0
      },
      
      // Leadership Achievements
      {
        id: 'team_builder',
        name: 'Team Builder',
        description: 'Successfully train and mentor 5 new employees to proficiency',
        category: 'leadership',
        rarity: 'rare',
        requirements: ['Train 5 employees to proficiency'],
        rewards: { experience: 400, skillBonus: { leadership: 8 }, unlocks: ['Advanced Training Certification'] },
        icon: <Users className="w-4 h-4" />,
        unlocked: false,
        progress: 0
      },
      {
        id: 'culture_champion',
        name: 'Culture Champion',
        description: 'Lead organizational culture transformation initiative',
        category: 'leadership',
        rarity: 'epic',
        requirements: ['Lead culture transformation', 'Achieve 90% employee satisfaction'],
        rewards: { experience: 1000, skillBonus: { leadership: 15, networking: 10 }, unlocks: ['Culture Consultant Role'] },
        icon: <Crown className="w-4 h-4" />,
        unlocked: false,
        progress: 0
      },
      
      // Innovation Achievements
      {
        id: 'innovation_catalyst',
        name: 'Innovation Catalyst',
        description: 'Implement game-changing innovation that improves efficiency by 25%',
        category: 'innovation',
        rarity: 'epic',
        requirements: ['Implement innovation with 25% efficiency improvement'],
        rewards: { experience: 800, skillBonus: { efficiency: 12, techSkills: 10 }, unlocks: ['Innovation Lab Access'] },
        icon: <Rocket className="w-4 h-4" />,
        unlocked: false,
        progress: 0
      },
      
      // Legendary Achievements
      {
        id: 'industry_legend',
        name: 'Industry Legend',
        description: 'Achieve recognition as one of the top 10 hospitality professionals globally',
        category: 'milestone',
        rarity: 'legendary',
        requirements: ['Reach level 45', 'Global industry recognition', 'Transformational impact'],
        rewards: { experience: 2000, skillBonus: { leadership: 20, networking: 20 }, unlocks: ['Hall of Fame Entry'] },
        icon: <Diamond className="w-4 h-4" />,
        unlocked: false,
        progress: 0
      },
      
      // Mythic Achievements
      {
        id: 'hospitality_deity',
        name: 'Hospitality Deity',
        description: 'Transcend mortal limitations and achieve hospitality godhood',
        category: 'legendary',
        rarity: 'mythic',
        requirements: ['Reach level 50', 'All legendary achievements', 'Industry transformation'],
        rewards: { 
          experience: 5000, 
          skillBonus: { leadership: 25, hospitality: 25, networking: 25, efficiency: 25 }, 
          unlocks: ['Immortal Legacy', 'Divine Recognition'] 
        },
        icon: <Sparkles className="w-4 h-4" />,
        unlocked: false,
        progress: 0
      }
    ];
  }
  
  private initializePlayerTitles(): void {
    this.playerTitles = [
      {
        id: 'rising_star',
        name: 'Rising Star',
        description: 'A promising newcomer with exceptional potential',
        rarity: 'common',
        effects: {
          skillBonus: { hospitality: 5 },
          salaryBonus: 2000,
          specialAbilities: ['Fast Learner']
        },
        unlockConditions: ['Reach level 5', 'Maintain 85%+ performance']
      },
      {
        id: 'service_virtuoso',
        name: 'Service Virtuoso',
        description: 'Master of guest satisfaction and service excellence',
        rarity: 'rare',
        effects: {
          skillBonus: { hospitality: 15, communication: 10 },
          salaryBonus: 8000,
          specialAbilities: ['VIP Guest Magnet', 'Service Recovery Expert']
        },
        unlockConditions: ['Customer Excellence Specialization', '95%+ guest satisfaction']
      },
      {
        id: 'crisis_commander',
        name: 'Crisis Commander',
        description: 'Unflappable leader who thrives under pressure',
        rarity: 'epic',
        effects: {
          skillBonus: { crisisManagement: 20, leadership: 15 },
          salaryBonus: 15000,
          specialAbilities: ['Crisis Immunity', 'Emergency Response Authority']
        },
        unlockConditions: ['Handle 50 emergencies', 'Zero escalations record']
      },
      {
        id: 'hospitality_emperor',
        name: 'Hospitality Emperor',
        description: 'Legendary ruler of the hospitality realm',
        rarity: 'legendary',
        effects: {
          skillBonus: { leadership: 25, hospitality: 25, networking: 20 },
          salaryBonus: 50000,
          specialAbilities: ['Industry Authority', 'Global Influence', 'Legacy Builder']
        },
        unlockConditions: ['Reach level 45', 'Industry recognition', 'Transform organization']
      },
      {
        id: 'divine_host',
        name: 'Divine Host',
        description: 'Transcendent being who has achieved hospitality perfection',
        rarity: 'mythic',
        effects: {
          skillBonus: { leadership: 30, hospitality: 30, networking: 25, efficiency: 25 },
          salaryBonus: 100000,
          specialAbilities: ['Divine Presence', 'Reality Shaping', 'Immortal Legacy']
        },
        unlockConditions: ['Reach level 50', 'All legendary achievements', 'Mythic recognition']
      }
    ];
  }
  
  // Helper methods for generating titles
  private getEntryTitle(level: number): string {
    const titles = [
      'Trainee', 'Junior Associate', 'Associate', 'Front Desk Agent', 'Guest Services Agent',
      'Senior Agent', 'Lead Agent', 'Shift Leader', 'Team Leader', 'Supervisor'
    ];
    return titles[level - 1] || 'Entry Professional';
  }
  
  private getProfessionalTitle(level: number): string {
    const titles = [
      'Assistant Manager', 'Department Coordinator', 'Operations Specialist', 'Senior Specialist',
      'Team Manager', 'Department Manager', 'Senior Manager', 'Operations Manager',
      'Regional Coordinator', 'Senior Operations Manager', 'District Manager',
      'Regional Manager', 'Senior Regional Manager', 'Area Manager', 'Director'
    ];
    return titles[level - 11] || 'Professional Manager';
  }
  
  private getSeniorTitle(level: number): string {
    const titles = [
      'Senior Director', 'Executive Director', 'Vice President', 'Senior Vice President',
      'Executive Vice President', 'Regional Vice President', 'Chief Operating Officer',
      'Deputy CEO', 'President', 'Chief Executive Officer'
    ];
    return titles[level - 26] || 'Senior Executive';
  }
  
  private getExecutiveTitle(level: number): string {
    const titles = [
      'Global Director', 'Chief Strategy Officer', 'Chief Innovation Officer', 'Global President',
      'Chairman', 'Executive Chairman', 'Global CEO', 'Chief Visionary Officer',
      'Industry Leader', 'Global Authority'
    ];
    return titles[level - 36] || 'Executive Leader';
  }
  
  private getLegendaryTitle(level: number): string {
    const titles = [
      'Industry Pioneer', 'Hospitality Visionary', 'Global Icon', 'Industry Legend', 'Hospitality Deity'
    ];
    return titles[level - 46] || 'Legendary Figure';
  }
  
  private getProfessionalDepartment(level: number): string {
    const departments = [
      'Front Office', 'Guest Services', 'Operations', 'Quality Assurance', 'Training & Development'
    ];
    return departments[Math.floor((level - 11) / 3)] || 'Operations';
  }
  
  // Public methods
  getCareerLevel(level: number): CareerLevel | null {
    return this.careerLevels.find(cl => cl.level === level) || null;
  }
  
  getSpecializations(): Specialization[] {
    return this.specializations;
  }
  
  getAchievements(): Achievement[] {
    return this.achievements;
  }
  
  getPlayerTitles(): PlayerTitle[] {
    return this.playerTitles;
  }
  
  calculatePromotionProgress(currentLevel: number, playerStats: any): {
    canPromote: boolean;
    progress: number;
    missingRequirements: string[];
  } {
    const nextLevel = this.getCareerLevel(currentLevel + 1);
    if (!nextLevel) {
      return { canPromote: false, progress: 100, missingRequirements: [] };
    }
    
    const missing: string[] = [];
    let totalRequirements = 0;
    let metRequirements = 0;
    
    // Check experience
    totalRequirements++;
    if (playerStats.experience >= nextLevel.requirements.experience) {
      metRequirements++;
    } else {
      missing.push(`Need ${nextLevel.requirements.experience - playerStats.experience} more experience`);
    }
    
    // Check skills
    Object.entries(nextLevel.requirements.skills).forEach(([skill, required]) => {
      totalRequirements++;
      if ((playerStats.skills[skill] || 0) >= required) {
        metRequirements++;
      } else {
        missing.push(`${skill}: ${required - (playerStats.skills[skill] || 0)} points needed`);
      }
    });
    
    const progress = (metRequirements / totalRequirements) * 100;
    const canPromote = missing.length === 0;
    
    return { canPromote, progress, missingRequirements: missing };
  }
}

export function UltraCareerSystem({ currentLevel = 1, playerStats = {} }: {
  currentLevel?: number;
  playerStats?: any;
}) {
  const [careerEngine] = useState(() => new UltraCareerEngine());
  const [selectedLevel, setSelectedLevel] = useState(currentLevel);
  const [selectedSpecialization, setSelectedSpecialization] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'progression' | 'specializations' | 'achievements'>('progression');

  const currentCareerLevel = careerEngine.getCareerLevel(selectedLevel);
  const specializations = careerEngine.getSpecializations();
  const achievements = careerEngine.getAchievements();
  const promotionProgress = careerEngine.calculatePromotionProgress(currentLevel, playerStats);

  const getTierColor = (tier: string) => {
    const colors = {
      'entry': 'text-green-400 border-green-500',
      'professional': 'text-blue-400 border-blue-500',
      'senior': 'text-purple-400 border-purple-500',
      'executive': 'text-yellow-400 border-yellow-500',
      'legendary': 'text-pink-400 border-pink-500'
    };
    return colors[tier as keyof typeof colors] || 'text-gray-400 border-gray-500';
  };

  const getRarityColor = (rarity: string) => {
    const colors = {
      'common': 'text-gray-400',
      'uncommon': 'text-green-400',
      'rare': 'text-blue-400',
      'epic': 'text-purple-400',
      'legendary': 'text-yellow-400',
      'mythic': 'text-pink-400'
    };
    return colors[rarity as keyof typeof colors] || 'text-gray-400';
  };

  return (
    <div className="space-y-6">
      {/* Career System Header */}
      <Card className="bg-gradient-to-r from-yellow-900/20 to-purple-900/20 border-yellow-500/50 backdrop-blur-md">
        <CardHeader>
          <CardTitle className="text-white text-2xl flex items-center gap-2">
            <Trophy className="w-6 h-6 text-yellow-400" />
            Ultra Career Progression System v3.0
            <Badge className="bg-yellow-600/20 text-yellow-300 border-yellow-600 ml-2">
              50 LEVELS
            </Badge>
          </CardTitle>
          <p className="text-yellow-300">
            From trainee to industry legend - master the ultimate hospitality career journey
          </p>
        </CardHeader>
        <CardContent>
          <div className="flex gap-2 mb-4">
            <Button
              onClick={() => setViewMode('progression')}
              className={viewMode === 'progression' ? 'bg-yellow-600' : 'bg-gray-800'}
              size="sm"
            >
              Career Progression
            </Button>
            <Button
              onClick={() => setViewMode('specializations')}
              className={viewMode === 'specializations' ? 'bg-yellow-600' : 'bg-gray-800'}
              size="sm"
            >
              Specializations
            </Button>
            <Button
              onClick={() => setViewMode('achievements')}
              className={viewMode === 'achievements' ? 'bg-yellow-600' : 'bg-gray-800'}
              size="sm"
            >
              Achievements
            </Button>
          </div>
        </CardContent>
      </Card>

      {viewMode === 'progression' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Current Level Overview */}
          <Card className="lg:col-span-2 bg-black/80 border-yellow-500/50 backdrop-blur-md">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Star className="w-5 h-5" />
                Level {selectedLevel}: {currentCareerLevel?.title}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {currentCareerLevel && (
                <>
                  <div className="flex items-center gap-4">
                    <Badge className={`${getTierColor(currentCareerLevel.tier)} px-3 py-1`}>
                      {currentCareerLevel.tier.toUpperCase()} TIER
                    </Badge>
                    <Badge variant="outline" className="px-3 py-1">
                      {currentCareerLevel.department}
                    </Badge>
                    <div className="text-green-400 font-semibold">
                      ${currentCareerLevel.salaryRange.min.toLocaleString()} - ${currentCareerLevel.salaryRange.max.toLocaleString()}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="text-white font-semibold mb-3">Responsibilities</h4>
                      <ul className="space-y-1 text-gray-300 text-sm">
                        {currentCareerLevel.responsibilities.map((resp, index) => (
                          <li key={index} className="flex items-start gap-2">
                            <div className="w-1.5 h-1.5 bg-yellow-400 rounded-full mt-2 flex-shrink-0"></div>
                            {resp}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="text-white font-semibold mb-3">Benefits & Perks</h4>
                      <div className="space-y-2 text-sm">
                        <div>
                          <span className="text-gray-400">Salary:</span>
                          <span className="text-green-400 ml-2">${currentCareerLevel.benefits.salary.toLocaleString()}</span>
                        </div>
                        <div>
                          <span className="text-gray-400">Bonuses:</span>
                          <div className="ml-2 flex flex-wrap gap-1 mt-1">
                            {currentCareerLevel.benefits.bonuses.map((bonus, index) => (
                              <Badge key={index} variant="outline" className="text-xs">
                                {bonus}
                              </Badge>
                            ))}
                          </div>
                        </div>
                        <div>
                          <span className="text-gray-400">Authority:</span>
                          <div className="ml-2 flex flex-wrap gap-1 mt-1">
                            {currentCareerLevel.benefits.authority.map((auth, index) => (
                              <Badge key={index} className="bg-purple-600/20 text-purple-300 border-purple-600 text-xs">
                                {auth}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="border-t border-gray-700 pt-4">
                    <h4 className="text-white font-semibold mb-3">Next Promotion</h4>
                    <div className="bg-gradient-to-r from-yellow-600/10 to-orange-600/10 p-4 rounded-lg border border-yellow-500/30">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-gray-300">Progress to Level {selectedLevel + 1}:</span>
                        <span className="text-yellow-400 font-semibold">{promotionProgress.progress.toFixed(1)}%</span>
                      </div>
                      <Progress value={promotionProgress.progress} className="h-3 bg-gray-700 mb-3" />
                      
                      {promotionProgress.missingRequirements.length > 0 && (
                        <div>
                          <div className="text-sm text-gray-400 mb-2">Requirements needed:</div>
                          <ul className="space-y-1">
                            {promotionProgress.missingRequirements.map((req, index) => (
                              <li key={index} className="text-sm text-orange-400 flex items-center gap-2">
                                <div className="w-1 h-1 bg-orange-400 rounded-full"></div>
                                {req}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                      
                      {promotionProgress.canPromote && (
                        <div className="text-green-400 text-sm font-medium">
                          ✅ Ready for promotion!
                        </div>
                      )}
                    </div>
                  </div>
                </>
              )}
            </CardContent>
          </Card>

          {/* Career Path Navigator */}
          <Card className="bg-black/80 border-yellow-500/50 backdrop-blur-md">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <TrendingUp className="w-5 h-5" />
                Career Path
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {Array.from({ length: 50 }, (_, i) => i + 1).map(level => {
                  const levelData = careerEngine.getCareerLevel(level);
                  if (!levelData) return null;
                  
                  const isCurrentLevel = level === currentLevel;
                  const isSelectedLevel = level === selectedLevel;
                  const isUnlocked = level <= currentLevel;
                  
                  return (
                    <div
                      key={level}
                      onClick={() => setSelectedLevel(level)}
                      className={`p-3 rounded-lg border cursor-pointer transition-all ${
                        isSelectedLevel 
                          ? 'bg-yellow-600/20 border-yellow-400' 
                          : isCurrentLevel
                          ? 'bg-green-600/20 border-green-400'
                          : isUnlocked
                          ? 'bg-gray-800/50 border-gray-600 hover:border-gray-500'
                          : 'bg-gray-900/50 border-gray-700 opacity-50'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                            isCurrentLevel ? 'bg-green-500 text-white' : 
                            isUnlocked ? 'bg-yellow-500 text-black' : 'bg-gray-600 text-gray-400'
                          }`}>
                            {level}
                          </div>
                          <div>
                            <div className="text-white text-sm font-medium">{levelData.title}</div>
                            <div className={`text-xs ${getTierColor(levelData.tier).split(' ')[0]}`}>
                              {levelData.tier}
                            </div>
                          </div>
                        </div>
                        {isCurrentLevel && (
                          <Badge className="bg-green-600/20 text-green-300 border-green-600 text-xs">
                            CURRENT
                          </Badge>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {viewMode === 'specializations' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {specializations.map(spec => (
            <Card 
              key={spec.id} 
              className={`bg-black/80 border-purple-500/50 backdrop-blur-md cursor-pointer transition-all ${
                selectedSpecialization === spec.id ? 'ring-2 ring-purple-400' : 'hover:border-purple-400'
              }`}
              onClick={() => setSelectedSpecialization(spec.id)}
            >
              <CardHeader>
                <CardTitle className="text-white text-lg flex items-center gap-2">
                  {spec.icon}
                  {spec.name}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-gray-300 text-sm">{spec.description}</p>
                
                <div>
                  <h4 className="text-white font-medium mb-2">Focus Areas</h4>
                  <div className="flex flex-wrap gap-1">
                    {spec.focusAreas.map((area, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {area}
                      </Badge>
                    ))}
                  </div>
                </div>
                
                <div>
                  <h4 className="text-white font-medium mb-2">Bonuses</h4>
                  <div className="text-sm space-y-1">
                    <div className="text-green-400">
                      Salary Bonus: +${spec.bonuses.salary.toLocaleString()}
                    </div>
                    {Object.entries(spec.bonuses.skills).map(([skill, bonus]) => (
                      <div key={skill} className="text-blue-400">
                        {skill}: +{bonus} points
                      </div>
                    ))}
                  </div>
                </div>
                
                <div>
                  <h4 className="text-white font-medium mb-2">Career Path</h4>
                  <div className="flex flex-wrap gap-1">
                    {spec.careerPath.map((level, index) => (
                      <Badge key={index} className="bg-yellow-600/20 text-yellow-300 border-yellow-600 text-xs">
                        L{level}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {viewMode === 'achievements' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {achievements.map(achievement => (
            <Card 
              key={achievement.id} 
              className={`bg-black/80 backdrop-blur-md transition-all ${
                achievement.unlocked 
                  ? 'border-green-500/50 shadow-lg shadow-green-500/25' 
                  : 'border-gray-600/50 opacity-75'
              }`}
            >
              <CardContent className="p-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2">
                    {achievement.icon}
                    <h4 className="text-white font-semibold text-sm">{achievement.name}</h4>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    {achievement.unlocked && (
                      <Badge className="bg-green-600/20 text-green-300 border-green-600 text-xs">
                        UNLOCKED
                      </Badge>
                    )}
                    <Badge className={`${getRarityColor(achievement.rarity)} border-current text-xs`} variant="outline">
                      {achievement.rarity.toUpperCase()}
                    </Badge>
                  </div>
                </div>
                
                <p className="text-gray-300 text-xs mb-3 leading-relaxed">
                  {achievement.description}
                </p>
                
                <div className="space-y-2">
                  <div className="text-xs">
                    <span className="text-yellow-400">Requirements:</span>
                    <ul className="text-gray-300 ml-2 mt-1 space-y-0.5">
                      {achievement.requirements.map((req, index) => (
                        <li key={index} className="flex items-start gap-1">
                          <span className="text-yellow-400">•</span>
                          {req}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="text-xs">
                    <span className="text-green-400">Rewards:</span>
                    <div className="text-gray-300 ml-2 mt-1">
                      <div>+{achievement.rewards.experience} Experience</div>
                      {Object.entries(achievement.rewards.skillBonus).map(([skill, bonus]) => (
                        <div key={skill}>+{bonus} {skill}</div>
                      ))}
                    </div>
                  </div>
                </div>
                
                {achievement.progress !== undefined && (
                  <div className="mt-3">
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-gray-400">Progress</span>
                      <span className="text-blue-400">{achievement.progress}%</span>
                    </div>
                    <Progress value={achievement.progress} className="h-1 bg-gray-700" />
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

export default UltraCareerSystem;