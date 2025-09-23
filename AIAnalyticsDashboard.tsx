import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  Brain, TrendingUp, Eye, Target, Zap, Activity, BarChart3, 
  PieChart, LineChart, Map, Network, Lightbulb, Award, 
  Users, Clock, DollarSign, Star, AlertTriangle
} from 'lucide-react';

interface AnalyticsData {
  performance: {
    averageScore: number;
    trend: 'up' | 'down' | 'stable';
    consistency: number;
    peakPerformance: number;
    improvementRate: number;
  };
  skills: {
    strengths: string[];
    weaknesses: string[];
    learningVelocity: number;
    masteryProgress: number;
    nextMilestone: string;
  };
  decisions: {
    totalDecisions: number;
    successRate: number;
    favoriteStrategies: string[];
    riskProfile: 'conservative' | 'balanced' | 'aggressive';
    adaptability: number;
  };
  relationships: {
    networkStrength: number;
    trustLevel: number;
    influenceScore: number;
    mentorshipPotential: number;
    leadershipStyle: string;
  };
  financial: {
    earningsGrowth: number;
    savingsRate: number;
    debtReduction: number;
    investmentSavvy: number;
    budgetDiscipline: number;
  };
  predictions: {
    careerTrajectory: string;
    nextPromotion: string;
    potentialSalary: number;
    industryImpact: number;
    legacyScore: number;
  };
}

export function AIAnalyticsDashboard({ 
  playerStats, 
  playerSkills, 
  playerInfo, 
  gameTime, 
  relationships 
}: {
  playerStats: any;
  playerSkills: any;
  playerInfo: any;
  gameTime: any;
  relationships: any[];
}) {
  const [analytics, setAnalytics] = useState<AnalyticsData | null>(null);
  const [selectedTab, setSelectedTab] = useState('overview');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate AI analysis
    setTimeout(() => {
      setAnalytics(generateAnalytics());
      setIsLoading(false);
    }, 2000);
  }, [playerStats, playerSkills, playerInfo, gameTime, relationships]);

  const generateAnalytics = (): AnalyticsData => {
    const avgSkill = Object.values(playerSkills).reduce((a: number, b: number) => a + b, 0) / Object.keys(playerSkills).length;
    const avgRelationship = relationships.reduce((sum, rel) => sum + rel.relationship, 0) / relationships.length;
    
    return {
      performance: {
        averageScore: playerStats.performance,
        trend: playerStats.performance > 70 ? 'up' : playerStats.performance < 40 ? 'down' : 'stable',
        consistency: Math.min(100, avgSkill * 1.2),
        peakPerformance: Math.min(100, playerStats.performance * 1.1),
        improvementRate: Math.max(0, (playerStats.performance - 50) * 2)
      },
      skills: {
        strengths: Object.entries(playerSkills)
          .sort(([,a], [,b]) => (b as number) - (a as number))
          .slice(0, 3)
          .map(([skill]) => skill),
        weaknesses: Object.entries(playerSkills)
          .sort(([,a], [,b]) => (a as number) - (b as number))
          .slice(0, 2)
          .map(([skill]) => skill),
        learningVelocity: Math.min(100, avgSkill * 1.5),
        masteryProgress: (avgSkill / 100) * 100,
        nextMilestone: avgSkill < 40 ? 'Competent Professional' : avgSkill < 70 ? 'Expert Level' : 'Master Craftsperson'
      },
      decisions: {
        totalDecisions: gameTime.day * 3,
        successRate: Math.min(95, playerStats.performance * 0.8 + 20),
        favoriteStrategies: ['Customer-focused', 'Solution-oriented', 'Team collaboration'],
        riskProfile: playerStats.stress < 30 ? 'conservative' : playerStats.stress > 70 ? 'aggressive' : 'balanced',
        adaptability: Math.min(100, (playerSkills.composure + playerSkills.crisisManagement) / 2)
      },
      relationships: {
        networkStrength: Math.min(100, avgRelationship + 50),
        trustLevel: Math.min(100, avgRelationship + 60),
        influenceScore: Math.min(100, playerSkills.leadership * 0.8 + playerSkills.networking * 0.6),
        mentorshipPotential: Math.min(100, (playerSkills.leadership + playerSkills.communication) / 2),
        leadershipStyle: playerSkills.leadership > 60 ? 'Transformational' : playerSkills.communication > 60 ? 'Collaborative' : 'Supportive'
      },
      financial: {
        earningsGrowth: Math.max(0, (playerInfo.bankAccount / 1000) * 20),
        savingsRate: playerInfo.bankAccount > 1000 ? 75 : playerInfo.bankAccount > 500 ? 50 : 25,
        debtReduction: Math.max(0, 100 - (playerInfo.debt / 30)),
        investmentSavvy: playerInfo.bankAccount > 2000 ? 60 : 30,
        budgetDiscipline: playerInfo.bankAccount > playerInfo.debt ? 80 : 40
      },
      predictions: {
        careerTrajectory: avgSkill > 70 ? 'Executive Track' : avgSkill > 50 ? 'Management Track' : 'Specialist Track',
        nextPromotion: avgSkill > 60 ? '3-6 months' : avgSkill > 40 ? '6-12 months' : '12+ months',
        potentialSalary: Math.round(playerInfo.hourlyWage * 2080 * (1 + avgSkill / 100)),
        industryImpact: Math.min(100, avgSkill * 0.8 + playerSkills.networking * 0.4),
        legacyScore: Math.min(100, (avgSkill + avgRelationship + playerStats.performance) / 3)
      }
    };
  };

  if (isLoading) {
    return (
      <Card className="bg-black/95 border-purple-500/50 backdrop-blur-xl">
        <CardContent className="p-8 text-center">
          <div className="flex flex-col items-center space-y-4">
            <Brain className="w-12 h-12 text-purple-400 animate-pulse" />
            <h3 className="text-white text-xl">AI Analysis in Progress</h3>
            <p className="text-purple-300">Analyzing your career data with advanced neural networks...</p>
            <div className="flex space-x-1">
              {[1, 2, 3].map(i => (
                <div 
                  key={i}
                  className="w-2 h-2 bg-purple-400 rounded-full animate-pulse"
                  style={{ animationDelay: `${i * 0.2}s` }}
                />
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!analytics) return null;

  return (
    <div className="space-y-6">
      <Card className="bg-gradient-to-r from-purple-600/20 to-blue-600/20 border-purple-500/50 backdrop-blur-xl">
        <CardHeader>
          <CardTitle className="text-white text-2xl flex items-center gap-2">
            <Brain className="w-6 h-6 text-purple-400" />
            AI Career Analytics Dashboard
          </CardTitle>
          <p className="text-purple-300">Advanced AI analysis of your professional journey</p>
        </CardHeader>
      </Card>

      <Tabs value={selectedTab} onValueChange={setSelectedTab} className="w-full">
        <TabsList className="grid w-full grid-cols-6 bg-gray-800 mb-6">
          <TabsTrigger value="overview" className="text-white data-[state=active]:bg-purple-600">
            <Eye className="w-4 h-4 mr-1" />
            Overview
          </TabsTrigger>
          <TabsTrigger value="performance" className="text-white data-[state=active]:bg-purple-600">
            <TrendingUp className="w-4 h-4 mr-1" />
            Performance
          </TabsTrigger>
          <TabsTrigger value="skills" className="text-white data-[state=active]:bg-purple-600">
            <Target className="w-4 h-4 mr-1" />
            Skills
          </TabsTrigger>
          <TabsTrigger value="relationships" className="text-white data-[state=active]:bg-purple-600">
            <Users className="w-4 h-4 mr-1" />
            Network
          </TabsTrigger>
          <TabsTrigger value="financial" className="text-white data-[state=active]:bg-purple-600">
            <DollarSign className="w-4 h-4 mr-1" />
            Financial
          </TabsTrigger>
          <TabsTrigger value="predictions" className="text-white data-[state=active]:bg-purple-600">
            <Lightbulb className="w-4 h-4 mr-1" />
            Future
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card className="bg-gray-800/50 border-gray-600">
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-gray-300 text-sm">Career Score</h4>
                  <TrendingUp className={`w-4 h-4 ${analytics.performance.trend === 'up' ? 'text-green-400' : 'text-yellow-400'}`} />
                </div>
                <div className="text-2xl text-white mb-1">{Math.round(analytics.predictions.legacyScore)}</div>
                <Progress value={analytics.predictions.legacyScore} className="h-2 bg-gray-700" />
              </CardContent>
            </Card>

            <Card className="bg-gray-800/50 border-gray-600">
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-gray-300 text-sm">Skill Mastery</h4>
                  <Target className="w-4 h-4 text-blue-400" />
                </div>
                <div className="text-2xl text-white mb-1">{Math.round(analytics.skills.masteryProgress)}%</div>
                <Progress value={analytics.skills.masteryProgress} className="h-2 bg-gray-700" />
              </CardContent>
            </Card>

            <Card className="bg-gray-800/50 border-gray-600">
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-gray-300 text-sm">Network Strength</h4>
                  <Network className="w-4 h-4 text-green-400" />
                </div>
                <div className="text-2xl text-white mb-1">{Math.round(analytics.relationships.networkStrength)}%</div>
                <Progress value={analytics.relationships.networkStrength} className="h-2 bg-gray-700" />
              </CardContent>
            </Card>

            <Card className="bg-gray-800/50 border-gray-600">
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-gray-300 text-sm">Financial Health</h4>
                  <DollarSign className="w-4 h-4 text-yellow-400" />
                </div>
                <div className="text-2xl text-white mb-1">{Math.round(analytics.financial.budgetDiscipline)}%</div>
                <Progress value={analytics.financial.budgetDiscipline} className="h-2 bg-gray-700" />
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="bg-gray-800/50 border-gray-600">
              <CardHeader>
                <CardTitle className="text-white text-lg flex items-center gap-2">
                  <Award className="w-5 h-5 text-yellow-400" />
                  Key Strengths
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {analytics.skills.strengths.map((strength, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <Star className="w-4 h-4 text-yellow-400" />
                    <span className="text-white capitalize">{strength.replace(/([A-Z])/g, ' $1').trim()}</span>
                    <Badge className="ml-auto bg-yellow-600/20 text-yellow-300">Expert</Badge>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="bg-gray-800/50 border-gray-600">
              <CardHeader>
                <CardTitle className="text-white text-lg flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-orange-400" />
                  Growth Areas
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {analytics.skills.weaknesses.map((weakness, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <Target className="w-4 h-4 text-orange-400" />
                    <span className="text-white capitalize">{weakness.replace(/([A-Z])/g, ' $1').trim()}</span>
                    <Badge className="ml-auto bg-orange-600/20 text-orange-300">Focus</Badge>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="performance" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="bg-gray-800/50 border-gray-600">
              <CardContent className="p-4 text-center">
                <BarChart3 className="w-8 h-8 text-blue-400 mx-auto mb-2" />
                <div className="text-2xl text-white mb-1">{Math.round(analytics.performance.averageScore)}</div>
                <div className="text-gray-400 text-sm">Average Score</div>
              </CardContent>
            </Card>
            
            <Card className="bg-gray-800/50 border-gray-600">
              <CardContent className="p-4 text-center">
                <Activity className="w-8 h-8 text-green-400 mx-auto mb-2" />
                <div className="text-2xl text-white mb-1">{Math.round(analytics.performance.consistency)}%</div>
                <div className="text-gray-400 text-sm">Consistency</div>
              </CardContent>
            </Card>
            
            <Card className="bg-gray-800/50 border-gray-600">
              <CardContent className="p-4 text-center">
                <TrendingUp className="w-8 h-8 text-purple-400 mx-auto mb-2" />
                <div className="text-2xl text-white mb-1">{Math.round(analytics.performance.improvementRate)}%</div>
                <div className="text-gray-400 text-sm">Growth Rate</div>
              </CardContent>
            </Card>
          </div>

          <Card className="bg-gray-800/50 border-gray-600">
            <CardHeader>
              <CardTitle className="text-white">Performance Analysis</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-300">Peak Performance</span>
                  <span className="text-white">{Math.round(analytics.performance.peakPerformance)}/100</span>
                </div>
                <Progress value={analytics.performance.peakPerformance} className="bg-gray-700" />
              </div>
              
              <div className="p-4 bg-blue-600/10 border border-blue-500/30 rounded">
                <h4 className="text-blue-400 mb-2">AI Insights</h4>
                <p className="text-blue-300 text-sm">
                  Your performance shows a {analytics.performance.trend} trend with {analytics.performance.consistency > 80 ? 'excellent' : 'good'} consistency. 
                  Focus on maintaining your strengths while addressing growth areas for optimal development.
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="predictions" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="bg-gradient-to-br from-purple-600/20 to-blue-600/20 border-purple-500/50">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Lightbulb className="w-5 h-5 text-yellow-400" />
                  Career Trajectory
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center">
                  <div className="text-3xl mb-2">🚀</div>
                  <h3 className="text-xl text-white mb-2">{analytics.predictions.careerTrajectory}</h3>
                  <p className="text-gray-300 text-sm">Based on current performance and skills</p>
                </div>
                
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Next Promotion</span>
                    <span className="text-green-400">{analytics.predictions.nextPromotion}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Projected Salary</span>
                    <span className="text-green-400">${analytics.predictions.potentialSalary.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Industry Impact</span>
                    <span className="text-purple-400">{Math.round(analytics.predictions.industryImpact)}%</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-green-600/20 to-blue-600/20 border-green-500/50">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Award className="w-5 h-5 text-gold-400" />
                  Legacy Potential
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center">
                  <div className="text-4xl text-yellow-400 mb-2">{Math.round(analytics.predictions.legacyScore)}</div>
                  <Progress value={analytics.predictions.legacyScore} className="bg-gray-700 mb-2" />
                  <p className="text-gray-300 text-sm">Legacy Score out of 100</p>
                </div>
                
                <div className="p-3 bg-yellow-600/10 border border-yellow-500/30 rounded">
                  <h4 className="text-yellow-400 mb-1">AI Prediction</h4>
                  <p className="text-yellow-300 text-sm">
                    {analytics.predictions.legacyScore > 80 
                      ? "You're on track to become an industry legend with lasting impact."
                      : analytics.predictions.legacyScore > 60
                        ? "Strong potential for significant industry contribution."
                        : "Building foundation for future success and recognition."
                    }
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Other tabs would be implemented similarly */}
      </Tabs>
    </div>
  );
}