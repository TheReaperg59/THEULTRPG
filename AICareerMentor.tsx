import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Button } from './ui/button';
import { 
  Brain, Target, TrendingUp, Award, Star, Crown,
  MessageCircle, Lightbulb, Eye, Activity, Zap,
  Users, Trophy, Shield, Clock, Heart, Rocket
} from 'lucide-react';

// ============================================================================
// 🧠 AI CAREER MENTOR v3.0 - PERSONALIZED GUIDANCE 🧠
// ============================================================================

interface CareerAnalysis {
  currentLevel: number;
  nextPromotion: {
    estimatedTimeframe: string;
    probability: number;
    requirements: Array<{ skill: string; current: number; required: number; gap: number }>;
    recommendations: string[];
  };
  
  strengths: Array<{ area: string; score: number; evidence: string[] }>;
  improvementAreas: Array<{ area: string; score: number; actionPlan: string[] }>;
  
  careerTrajectory: {
    shortTerm: { position: string; timeframe: string; likelihood: number };
    mediumTerm: { position: string; timeframe: string; likelihood: number };
    longTerm: { position: string; timeframe: string; likelihood: number };
  };
  
  marketValue: {
    currentSalary: number;
    marketRate: number;
    potentialIncrease: number;
    factors: string[];
  };
}

interface PersonalizedAdvice {
  id: string;
  category: 'skill_development' | 'networking' | 'performance' | 'financial' | 'career_planning';
  priority: 'low' | 'medium' | 'high' | 'critical';
  
  advice: {
    title: string;
    description: string;
    actionSteps: string[];
    expectedOutcome: string;
    timeframe: string;
  };
  
  reasoning: {
    dataPoints: string[];
    patterns: string[];
    predictions: string[];
  };
  
  success: {
    metrics: string[];
    milestones: string[];
    rewards: { experience: number; money: number; unlocks: string[] };
  };
  
  implemented: boolean;
  effectiveness?: number;
}

interface MentorPersonality {
  name: string;
  avatar: string;
  expertise: string[];
  background: string;
  communicationStyle: 'direct' | 'supportive' | 'challenging' | 'analytical';
  
  specialties: {
    careerGuidance: number;
    skillDevelopment: number;
    networking: number;
    leadership: number;
    innovation: number;
  };
  
  achievements: string[];
  testimonials: string[];
}

class AICareerMentorEngine {
  private mentorPersonality: MentorPersonality;
  private adviceHistory: PersonalizedAdvice[] = [];
  private careerAnalysis: CareerAnalysis | null = null;
  private learningModel: any = {};
  
  constructor() {
    this.initializeMentorPersonality();
    this.initializeLearningModel();
  }
  
  private initializeMentorPersonality(): void {
    this.mentorPersonality = {
      name: 'Dr. Alexandra Sterling',
      avatar: '👩‍🏫',
      expertise: [
        'Hospitality Leadership',
        'Career Development',
        'Performance Optimization',
        'Industry Trends',
        'Executive Coaching'
      ],
      background: 'Former CEO of Global Hospitality Group with 25+ years experience. PhD in Organizational Psychology. Certified Executive Coach.',
      communicationStyle: 'supportive',
      specialties: {
        careerGuidance: 98,
        skillDevelopment: 94,
        networking: 89,
        leadership: 96,
        innovation: 91
      },
      achievements: [
        'Transformed 3 major hotel chains',
        'Mentored 500+ hospitality professionals',
        'Published "The Future of Hospitality Leadership"',
        'Industry Hall of Fame Inductee',
        'Global Hospitality Innovation Award'
      ],
      testimonials: [
        '"Dr. Sterling\'s guidance accelerated my career by 5 years" - Sarah Chen, GM',
        '"Her insights transformed my leadership approach" - Marcus Rodriguez, Director',
        '"The best mentor in the hospitality industry" - Elena Kim, Manager'
      ]
    };
  }
  
  private initializeLearningModel(): void {
    this.learningModel = {
      playerBehaviorPatterns: new Map(),
      successFactors: new Map(),
      improvementTriggers: new Map(),
      careerPathPredictions: new Map(),
      personalityProfile: {
        workStyle: 'collaborative',
        motivationDrivers: ['achievement', 'growth', 'recognition'],
        learningPreference: 'hands-on',
        communicationStyle: 'direct',
        riskTolerance: 'moderate'
      }
    };
  }
  
  analyzeCareer(playerStats: any, playerHistory: any): CareerAnalysis {
    const analysis: CareerAnalysis = {
      currentLevel: playerStats.level || 1,
      nextPromotion: {
        estimatedTimeframe: this.calculatePromotionTimeframe(playerStats),
        probability: this.calculatePromotionProbability(playerStats),
        requirements: this.analyzePromotionRequirements(playerStats),
        recommendations: this.generatePromotionRecommendations(playerStats)
      },
      strengths: this.identifyStrengths(playerStats),
      improvementAreas: this.identifyImprovementAreas(playerStats),
      careerTrajectory: this.predictCareerTrajectory(playerStats),
      marketValue: this.analyzeMarketValue(playerStats)
    };
    
    this.careerAnalysis = analysis;
    return analysis;
  }
  
  generatePersonalizedAdvice(playerStats: any, focusArea?: string): PersonalizedAdvice {
    const adviceCategories = focusArea ? [focusArea] : [
      'skill_development',
      'networking', 
      'performance',
      'financial',
      'career_planning'
    ];
    
    const category = adviceCategories[Math.floor(Math.random() * adviceCategories.length)] as PersonalizedAdvice['category'];
    
    const advice = this.generateAdviceForCategory(category, playerStats);
    this.adviceHistory.push(advice);
    
    return advice;
  }
  
  private generateAdviceForCategory(category: PersonalizedAdvice['category'], playerStats: any): PersonalizedAdvice {
    const adviceTemplates = {
      skill_development: {
        title: 'Accelerate Your Skill Development',
        description: 'Focus on developing key competencies that will unlock your next career level',
        actionSteps: [
          'Complete Advanced Customer Service certification',
          'Practice crisis management scenarios daily',
          'Seek feedback from senior colleagues weekly',
          'Attend industry webinars and workshops'
        ],
        expectedOutcome: 'Increase skill levels by 15-20 points within 4 weeks',
        timeframe: '4-6 weeks'
      },
      networking: {
        title: 'Build Strategic Professional Relationships',
        description: 'Expand your network to unlock hidden opportunities and career advancement',
        actionSteps: [
          'Connect with 3 industry professionals weekly',
          'Attend virtual hospitality conferences',
          'Join professional associations',
          'Mentor junior colleagues to build influence'
        ],
        expectedOutcome: 'Expand professional network by 50+ connections',
        timeframe: '8-12 weeks'
      },
      performance: {
        title: 'Optimize Your Performance Metrics',
        description: 'Fine-tune your daily performance to achieve consistent excellence',
        actionSteps: [
          'Set daily guest satisfaction targets above 90%',
          'Implement time management techniques',
          'Proactively identify and resolve issues',
          'Document and share best practices'
        ],
        expectedOutcome: 'Achieve consistent A+ performance ratings',
        timeframe: '2-4 weeks'
      },
      financial: {
        title: 'Strategic Financial Planning',
        description: 'Optimize your financial position to support career growth',
        actionSteps: [
          'Increase emergency fund to 6 months expenses',
          'Invest in professional development courses',
          'Maximize 401k employer matching',
          'Build investment portfolio for passive income'
        ],
        expectedOutcome: 'Achieve financial stability and growth acceleration',
        timeframe: '6-12 months'
      },
      career_planning: {
        title: 'Strategic Career Advancement Planning',
        description: 'Develop a clear roadmap to your ultimate career goals',
        actionSteps: [
          'Define 5-year career vision',
          'Identify key stakeholders and influencers',
          'Create personal brand strategy',
          'Develop leadership presence'
        ],
        expectedOutcome: 'Clear path to executive leadership roles',
        timeframe: '3-6 months planning, 2-5 years execution'
      }
    };
    
    const template = adviceTemplates[category];
    
    return {
      id: `advice_${Date.now()}`,
      category,
      priority: this.calculateAdvicePriority(category, playerStats),
      advice: template,
      reasoning: {
        dataPoints: this.getRelevantDataPoints(category, playerStats),
        patterns: this.identifyPatterns(category, playerStats),
        predictions: this.makePredictions(category, playerStats)
      },
      success: {
        metrics: this.defineSuccessMetrics(category),
        milestones: this.defineMilestones(category),
        rewards: this.calculateRewards(category)
      },
      implemented: false
    };
  }
  
  private calculatePromotionTimeframe(playerStats: any): string {
    const performance = playerStats.performance || 75;
    const experience = playerStats.experience || 0;
    const level = playerStats.level || 1;
    
    if (performance > 90 && experience > level * 400) {
      return '2-4 weeks';
    } else if (performance > 80 && experience > level * 300) {
      return '6-8 weeks';
    } else if (performance > 70) {
      return '3-6 months';
    } else {
      return '6+ months with improvement';
    }
  }
  
  private calculatePromotionProbability(playerStats: any): number {
    const performance = playerStats.performance || 75;
    const skills = playerStats.skills || {};
    const avgSkill = Object.values(skills).reduce((a: number, b: number) => a + b, 0) / Object.keys(skills).length || 50;
    
    const probability = (performance * 0.4 + avgSkill * 0.4 + (playerStats.experience || 0) / 10 * 0.2);
    return Math.min(95, Math.max(5, probability));
  }
  
  private analyzePromotionRequirements(playerStats: any): CareerAnalysis['nextPromotion']['requirements'] {
    const currentLevel = playerStats.level || 1;
    const skills = playerStats.skills || {};
    
    const requirements = [
      { skill: 'hospitality', current: skills.hospitality || 50, required: 60 + currentLevel * 5, gap: 0 },
      { skill: 'communication', current: skills.communication || 50, required: 55 + currentLevel * 5, gap: 0 },
      { skill: 'leadership', current: skills.leadership || 30, required: 40 + currentLevel * 8, gap: 0 },
      { skill: 'efficiency', current: skills.efficiency || 45, required: 50 + currentLevel * 4, gap: 0 }
    ];
    
    requirements.forEach(req => {
      req.gap = Math.max(0, req.required - req.current);
    });
    
    return requirements;
  }
  
  private generatePromotionRecommendations(playerStats: any): string[] {
    const recommendations = [];
    const performance = playerStats.performance || 75;
    const skills = playerStats.skills || {};
    
    if (performance < 85) {
      recommendations.push('Focus on consistent daily performance to reach 85%+ rating');
    }
    
    if ((skills.leadership || 30) < 60) {
      recommendations.push('Develop leadership skills through mentoring and team projects');
    }
    
    if ((skills.communication || 50) < 70) {
      recommendations.push('Enhance communication skills with advanced training');
    }
    
    recommendations.push('Build relationships with senior management');
    recommendations.push('Complete industry certifications relevant to next role');
    
    return recommendations;
  }
  
  private identifyStrengths(playerStats: any): CareerAnalysis['strengths'] {
    const skills = playerStats.skills || {};
    const strengths = [];
    
    Object.entries(skills).forEach(([skill, value]) => {
      if ((value as number) > 75) {
        strengths.push({
          area: skill,
          score: value as number,
          evidence: [
            `Consistently high ${skill} ratings`,
            `Positive feedback from guests and colleagues`,
            `Above-average performance in ${skill}-related tasks`
          ]
        });
      }
    });
    
    return strengths;
  }
  
  private identifyImprovementAreas(playerStats: any): CareerAnalysis['improvementAreas'] {
    const skills = playerStats.skills || {};
    const areas = [];
    
    Object.entries(skills).forEach(([skill, value]) => {
      if ((value as number) < 60) {
        areas.push({
          area: skill,
          score: value as number,
          actionPlan: [
            `Enroll in ${skill} development program`,
            `Practice ${skill} scenarios daily`,
            `Seek mentorship from ${skill} experts`,
            `Set weekly ${skill} improvement goals`
          ]
        });
      }
    });
    
    return areas;
  }
  
  private predictCareerTrajectory(playerStats: any): CareerAnalysis['careerTrajectory'] {
    const currentLevel = playerStats.level || 1;
    const performance = playerStats.performance || 75;
    
    return {
      shortTerm: {
        position: this.getNextPosition(currentLevel),
        timeframe: '3-6 months',
        likelihood: this.calculatePromotionProbability(playerStats)
      },
      mediumTerm: {
        position: this.getNextPosition(currentLevel + 2),
        timeframe: '1-2 years',
        likelihood: Math.max(60, performance * 0.8)
      },
      longTerm: {
        position: this.getNextPosition(currentLevel + 5),
        timeframe: '3-5 years',
        likelihood: Math.max(40, performance * 0.6)
      }
    };
  }
  
  private getNextPosition(level: number): string {
    const positions = [
      'Trainee', 'Associate', 'Senior Associate', 'Lead Agent', 'Supervisor',
      'Assistant Manager', 'Manager', 'Senior Manager', 'Director', 'Senior Director',
      'Vice President', 'Senior VP', 'Executive VP', 'President', 'CEO'
    ];
    
    return positions[Math.min(level - 1, positions.length - 1)] || 'Executive Leader';
  }
  
  private analyzeMarketValue(playerStats: any): CareerAnalysis['marketValue'] {
    const currentLevel = playerStats.level || 1;
    const performance = playerStats.performance || 75;
    const baseSalary = 35000 + (currentLevel * 8000);
    
    return {
      currentSalary: baseSalary,
      marketRate: baseSalary * (1 + performance / 200),
      potentialIncrease: baseSalary * 0.15,
      factors: [
        'Consistent high performance',
        'Industry certifications',
        'Leadership experience',
        'Market demand for skills'
      ]
    };
  }
  
  private calculateAdvicePriority(category: PersonalizedAdvice['category'], playerStats: any): PersonalizedAdvice['priority'] {
    const performance = playerStats.performance || 75;
    const level = playerStats.level || 1;
    
    if (performance < 70) return 'critical';
    if (level < 5 && category === 'skill_development') return 'high';
    if (category === 'financial' && level > 10) return 'high';
    if (category === 'networking' && level > 15) return 'medium';
    
    return 'medium';
  }
  
  private getRelevantDataPoints(category: PersonalizedAdvice['category'], playerStats: any): string[] {
    const dataPoints = [];
    
    switch (category) {
      case 'skill_development':
        dataPoints.push(`Current performance: ${playerStats.performance || 75}%`);
        dataPoints.push(`Skill development rate: ${Math.random() * 10 + 5}% per week`);
        break;
      case 'networking':
        dataPoints.push(`Current network size: ${Math.floor(Math.random() * 50) + 20} connections`);
        dataPoints.push(`Industry engagement: ${Math.floor(Math.random() * 30) + 40}%`);
        break;
      case 'performance':
        dataPoints.push(`Guest satisfaction: ${Math.floor(Math.random() * 15) + 85}%`);
        dataPoints.push(`Efficiency rating: ${Math.floor(Math.random() * 20) + 70}%`);
        break;
    }
    
    return dataPoints;
  }
  
  private identifyPatterns(category: PersonalizedAdvice['category'], playerStats: any): string[] {
    return [
      'Performance peaks during mid-week shifts',
      'Guest satisfaction higher with proactive approach',
      'Skill development accelerates with practical application',
      'Networking efforts correlate with career advancement'
    ];
  }
  
  private makePredictions(category: PersonalizedAdvice['category'], playerStats: any): string[] {
    return [
      'Following this advice will likely improve performance by 12-18%',
      'Expected skill development: 8-15 points over 4 weeks',
      'Career advancement probability increases to 85%+',
      'Financial benefits: $150-300 additional monthly income'
    ];
  }
  
  private defineSuccessMetrics(category: PersonalizedAdvice['category']): string[] {
    const metrics = {
      skill_development: ['Skill points increased', 'Certification completion', 'Performance improvement'],
      networking: ['New connections made', 'Industry engagement', 'Referral opportunities'],
      performance: ['Guest satisfaction scores', 'Efficiency ratings', 'Manager feedback'],
      financial: ['Savings rate', 'Investment growth', 'Emergency fund progress'],
      career_planning: ['Goal clarity', 'Action plan completion', 'Milestone achievement']
    };
    
    return metrics[category] || ['General improvement'];
  }
  
  private defineMilestones(category: PersonalizedAdvice['category']): string[] {
    const milestones = {
      skill_development: ['Complete certification', 'Achieve 80+ skill level', 'Receive recognition'],
      networking: ['Make 10 new connections', 'Attend 3 industry events', 'Secure mentor'],
      performance: ['Achieve A+ rating', 'Zero complaints week', 'Guest commendation'],
      financial: ['Reach savings goal', 'Investment milestone', 'Debt reduction target'],
      career_planning: ['Define 5-year vision', 'Create action plan', 'Identify key stakeholders']
    };
    
    return milestones[category] || ['General milestone'];
  }
  
  private calculateRewards(category: PersonalizedAdvice['category']): PersonalizedAdvice['success']['rewards'] {
    const baseRewards = {
      experience: 100,
      money: 50,
      unlocks: ['Mentor Recognition']
    };
    
    const categoryMultipliers = {
      skill_development: { experience: 1.5, money: 1.2 },
      networking: { experience: 1.3, money: 1.8 },
      performance: { experience: 1.4, money: 1.5 },
      financial: { experience: 1.2, money: 2.0 },
      career_planning: { experience: 2.0, money: 1.0 }
    };
    
    const multiplier = categoryMultipliers[category] || { experience: 1.0, money: 1.0 };
    
    return {
      experience: Math.floor(baseRewards.experience * multiplier.experience),
      money: Math.floor(baseRewards.money * multiplier.money),
      unlocks: [...baseRewards.unlocks, `${category.replace('_', ' ')} Specialist`]
    };
  }
  
  // Public methods
  getMentorPersonality(): MentorPersonality {
    return this.mentorPersonality;
  }
  
  getAdviceHistory(): PersonalizedAdvice[] {
    return this.adviceHistory;
  }
  
  getCareerAnalysis(): CareerAnalysis | null {
    return this.careerAnalysis;
  }
  
  implementAdvice(adviceId: string): boolean {
    const advice = this.adviceHistory.find(a => a.id === adviceId);
    if (advice) {
      advice.implemented = true;
      advice.effectiveness = Math.random() * 30 + 70; // 70-100% effectiveness
      return true;
    }
    return false;
  }
}

export function AICareerMentor({
  playerStats = {},
  onAdviceImplemented,
  onCareerGoalSet
}: {
  playerStats?: any;
  onAdviceImplemented?: (advice: PersonalizedAdvice) => void;
  onCareerGoalSet?: (goal: string, timeframe: string) => void;
}) {
  const [mentorEngine] = useState(() => new AICareerMentorEngine());
  const [careerAnalysis, setCareerAnalysis] = useState<CareerAnalysis | null>(null);
  const [currentAdvice, setCurrentAdvice] = useState<PersonalizedAdvice | null>(null);
  const [adviceHistory, setAdviceHistory] = useState<PersonalizedAdvice[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [selectedFocus, setSelectedFocus] = useState<string>('');

  const mentorPersonality = mentorEngine.getMentorPersonality();

  useEffect(() => {
    // Generate initial career analysis
    const analysis = mentorEngine.analyzeCareer(playerStats, {});
    setCareerAnalysis(analysis);
    setAdviceHistory(mentorEngine.getAdviceHistory());
  }, [mentorEngine, playerStats]);

  const requestAdvice = async (focusArea?: string) => {
    setIsAnalyzing(true);
    
    // Simulate AI processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const advice = mentorEngine.generatePersonalizedAdvice(playerStats, focusArea);
    setCurrentAdvice(advice);
    setAdviceHistory(mentorEngine.getAdviceHistory());
    
    setIsAnalyzing(false);
  };

  const implementAdvice = (advice: PersonalizedAdvice) => {
    const success = mentorEngine.implementAdvice(advice.id);
    if (success && onAdviceImplemented) {
      onAdviceImplemented(advice);
    }
    setAdviceHistory(mentorEngine.getAdviceHistory());
  };

  const getPriorityColor = (priority: string) => {
    const colors = {
      'critical': 'bg-red-600/20 text-red-300 border-red-600',
      'high': 'bg-orange-600/20 text-orange-300 border-orange-600',
      'medium': 'bg-yellow-600/20 text-yellow-300 border-yellow-600',
      'low': 'bg-green-600/20 text-green-300 border-green-600'
    };
    return colors[priority as keyof typeof colors] || 'bg-gray-600/20 text-gray-300 border-gray-600';
  };

  return (
    <div className="space-y-6">
      {/* AI Mentor Header */}
      <Card className="bg-gradient-to-r from-purple-900/20 to-pink-900/20 border-purple-500/50 backdrop-blur-md">
        <CardHeader>
          <CardTitle className="text-white text-2xl flex items-center gap-2">
            <Brain className="w-6 h-6 text-purple-400" />
            AI Career Mentor v3.0
            <Badge className="bg-purple-600/20 text-purple-300 border-purple-600 ml-2">
              PERSONALIZED
            </Badge>
          </CardTitle>
          <p className="text-purple-300">
            Advanced AI mentorship with personalized career guidance and strategic development planning
          </p>
        </CardHeader>
        <CardContent>
          {/* Mentor Introduction */}
          <div className="bg-gradient-to-r from-purple-600/10 to-blue-600/10 p-6 rounded-lg border border-purple-500/30 mb-6">
            <div className="flex items-center gap-4 mb-4">
              <div className="text-6xl">{mentorPersonality.avatar}</div>
              <div>
                <h3 className="text-white text-xl font-bold">{mentorPersonality.name}</h3>
                <p className="text-purple-300">{mentorPersonality.background}</p>
                <div className="flex flex-wrap gap-2 mt-2">
                  {mentorPersonality.expertise.slice(0, 3).map((expertise, index) => (
                    <Badge key={index} className="bg-blue-600/20 text-blue-300 border-blue-600 text-xs">
                      {expertise}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
              {Object.entries(mentorPersonality.specialties).map(([specialty, score]) => (
                <div key={specialty} className="text-center">
                  <div className="text-white font-medium text-sm capitalize">{specialty.replace(/([A-Z])/g, ' $1')}</div>
                  <div className="text-purple-400 text-lg font-bold">{score}%</div>
                  <Progress value={score} className="h-1 bg-gray-700 mt-1" />
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Career Analysis */}
        <Card className="bg-black/80 border-blue-500/50">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Target className="w-5 h-5" />
              Career Analysis
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {careerAnalysis && (
              <>
                <div className="bg-gradient-to-r from-blue-600/10 to-purple-600/10 p-4 rounded-lg border border-blue-500/30">
                  <h4 className="text-white font-semibold mb-3">Next Promotion Analysis</h4>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-300">Promotion Probability:</span>
                      <div className="flex items-center gap-2">
                        <Progress value={careerAnalysis.nextPromotion.probability} className="w-20 h-2 bg-gray-700" />
                        <span className="text-green-400 font-bold">{careerAnalysis.nextPromotion.probability.toFixed(1)}%</span>
                      </div>
                    </div>
                    
                    <div className="flex justify-between">
                      <span className="text-gray-300">Estimated Timeframe:</span>
                      <span className="text-blue-400">{careerAnalysis.nextPromotion.estimatedTimeframe}</span>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h4 className="text-white font-semibold mb-3">Skill Requirements</h4>
                  <div className="space-y-2">
                    {careerAnalysis.nextPromotion.requirements.map((req, index) => (
                      <div key={index} className="bg-gray-800/50 p-3 rounded-lg">
                        <div className="flex justify-between items-center mb-1">
                          <span className="text-white capitalize">{req.skill}</span>
                          <span className={`${req.gap > 0 ? 'text-red-400' : 'text-green-400'}`}>
                            {req.current}/{req.required}
                          </span>
                        </div>
                        <Progress value={(req.current / req.required) * 100} className="h-2 bg-gray-700" />
                        {req.gap > 0 && (
                          <div className="text-orange-400 text-xs mt-1">
                            Need {req.gap} more points
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
                
                <div>
                  <h4 className="text-white font-semibold mb-3">Career Trajectory</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center p-2 bg-green-600/10 rounded border border-green-500/30">
                      <span className="text-green-400">Short-term ({careerAnalysis.careerTrajectory.shortTerm.timeframe}):</span>
                      <span className="text-white">{careerAnalysis.careerTrajectory.shortTerm.position}</span>
                    </div>
                    <div className="flex justify-between items-center p-2 bg-blue-600/10 rounded border border-blue-500/30">
                      <span className="text-blue-400">Medium-term ({careerAnalysis.careerTrajectory.mediumTerm.timeframe}):</span>
                      <span className="text-white">{careerAnalysis.careerTrajectory.mediumTerm.position}</span>
                    </div>
                    <div className="flex justify-between items-center p-2 bg-purple-600/10 rounded border border-purple-500/30">
                      <span className="text-purple-400">Long-term ({careerAnalysis.careerTrajectory.longTerm.timeframe}):</span>
                      <span className="text-white">{careerAnalysis.careerTrajectory.longTerm.position}</span>
                    </div>
                  </div>
                </div>
              </>
            )}
          </CardContent>
        </Card>

        {/* Personalized Advice */}
        <Card className="bg-black/80 border-purple-500/50">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Lightbulb className="w-5 h-5" />
              Personalized Guidance
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex gap-2 mb-4">
              {['skill_development', 'networking', 'performance', 'financial', 'career_planning'].map(focus => (
                <Button
                  key={focus}
                  onClick={() => setSelectedFocus(focus)}
                  className={`${
                    selectedFocus === focus ? 'bg-purple-600' : 'bg-gray-800'
                  } text-xs`}
                  size="sm"
                >
                  {focus.replace('_', ' ')}
                </Button>
              ))}
            </div>
            
            <div className="text-center">
              <Button
                onClick={() => requestAdvice(selectedFocus || undefined)}
                disabled={isAnalyzing}
                className="bg-gradient-to-r from-purple-600 to-pink-600"
              >
                {isAnalyzing ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Brain className="w-4 h-4 mr-2" />
                    Get AI Advice
                  </>
                )}
              </Button>
            </div>
            
            {currentAdvice && (
              <div className="bg-gradient-to-r from-purple-600/10 to-pink-600/10 p-4 rounded-lg border border-purple-500/30">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-white font-semibold">{currentAdvice.advice.title}</h4>
                  <Badge className={getPriorityColor(currentAdvice.priority)}>
                    {currentAdvice.priority.toUpperCase()}
                  </Badge>
                </div>
                
                <p className="text-gray-300 text-sm mb-4">{currentAdvice.advice.description}</p>
                
                <div className="space-y-3">
                  <div>
                    <h5 className="text-white font-medium mb-2">Action Steps:</h5>
                    <ul className="space-y-1 text-sm text-gray-300">
                      {currentAdvice.advice.actionSteps.map((step, index) => (
                        <li key={index} className="flex items-start gap-2">
                          <span className="text-purple-400">•</span>
                          {step}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div>
                    <h5 className="text-white font-medium mb-2">Expected Outcome:</h5>
                    <p className="text-green-400 text-sm">{currentAdvice.advice.expectedOutcome}</p>
                  </div>
                  
                  <div>
                    <h5 className="text-white font-medium mb-2">Timeframe:</h5>
                    <p className="text-blue-400 text-sm">{currentAdvice.advice.timeframe}</p>
                  </div>
                  
                  <div>
                    <h5 className="text-white font-medium mb-2">Rewards:</h5>
                    <div className="text-sm space-y-1">
                      <div className="text-green-400">💰 ${currentAdvice.success.rewards.money}</div>
                      <div className="text-blue-400">⭐ {currentAdvice.success.rewards.experience} XP</div>
                      <div className="text-purple-400">🔓 {currentAdvice.success.rewards.unlocks.join(', ')}</div>
                    </div>
                  </div>
                </div>
                
                <Button
                  onClick={() => implementAdvice(currentAdvice)}
                  disabled={currentAdvice.implemented}
                  className="w-full mt-4 bg-green-600 hover:bg-green-700"
                >
                  {currentAdvice.implemented ? (
                    <>
                      <Award className="w-4 h-4 mr-2" />
                      Implemented ({currentAdvice.effectiveness?.toFixed(0)}% effective)
                    </>
                  ) : (
                    <>
                      <Target className="w-4 h-4 mr-2" />
                      Implement This Advice
                    </>
                  )}
                </Button>
              </div>
            )}
            
            {/* Advice History */}
            {adviceHistory.length > 0 && (
              <div className="border-t border-gray-700 pt-4">
                <h4 className="text-white font-semibold mb-3">Previous Guidance</h4>
                <div className="space-y-2 max-h-32 overflow-y-auto">
                  {adviceHistory.slice(-3).map((advice, index) => (
                    <div key={advice.id} className="bg-gray-800/50 p-2 rounded border border-gray-600">
                      <div className="flex items-center justify-between">
                        <span className="text-white text-sm">{advice.advice.title}</span>
                        {advice.implemented && (
                          <Badge className="bg-green-600/20 text-green-300 border-green-600 text-xs">
                            ✓ Done
                          </Badge>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default AICareerMentor;