import React, { useState, useEffect, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { GlowingProgressBar, HolographicCard } from './VisualEffects';
import { 
  BarChart3, TrendingUp, TrendingDown, Target, Award, Clock, 
  Users, DollarSign, Brain, Zap, Star, Activity, Eye, Heart,
  Calendar, MapPin, Flame, Shield, Gem, Lightning
} from 'lucide-react';

// ============================================================================
// 📊 ULTRA ANALYTICS DASHBOARD v2.0
// ============================================================================

interface AnalyticsData {
  performance: {
    overall: number;
    trend: number;
    breakdown: {
      hospitality: number;
      efficiency: number;
      communication: number;
      leadership: number;
      crisisManagement: number;
    };
    recentScores: number[];
    milestones: Array<{
      date: string;
      achievement: string;
      score: number;
    }>;
  };
  career: {
    level: number;
    experience: number;
    nextLevelXP: number;
    promotionReadiness: number;
    specializations: string[];
    certifications: Array<{
      name: string;
      level: number;
      progress: number;
    }>;
  };
  relationships: {
    networkSize: number;
    averageRelationship: number;
    strongConnections: number;
    influenceScore: number;
    networkGrowth: number;
    topRelationships: Array<{
      name: string;
      role: string;
      strength: number;
      trend: 'up' | 'down' | 'stable';
    }>;
  };
  financial: {
    totalEarnings: number;
    averageWage: number;
    tips: number;
    bonuses: number;
    monthlyGrowth: number;
    savingsRate: number;
    projectedIncome: number;
  };
  achievements: {
    total: number;
    recent: Array<{
      name: string;
      rarity: 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary';
      date: string;
      points: number;
    }>;
    categories: {
      performance: number;
      social: number;
      career: number;
      special: number;
    };
    completionRate: number;
  };
  insights: {
    strengths: string[];
    improvements: string[];
    predictions: Array<{
      type: 'career' | 'skill' | 'relationship' | 'financial';
      prediction: string;
      confidence: number;
      timeframe: string;
    }>;
    personalizedTips: string[];
  };
}

// Mock data generator for demonstration
function generateMockAnalytics(): AnalyticsData {
  return {
    performance: {
      overall: 78,
      trend: 12,
      breakdown: {
        hospitality: 82,
        efficiency: 75,
        communication: 88,
        leadership: 65,
        crisisManagement: 71
      },
      recentScores: [72, 75, 78, 81, 79, 83, 78, 85, 82, 78],
      milestones: [
        { date: '2024-01-15', achievement: 'Perfect Shift', score: 95 },
        { date: '2024-01-10', achievement: 'Crisis Averted', score: 88 },
        { date: '2024-01-05', achievement: 'Guest Favorite', score: 92 }
      ]
    },
    career: {
      level: 15,
      experience: 12750,
      nextLevelXP: 15000,
      promotionReadiness: 67,
      specializations: ['Customer Service', 'Crisis Management'],
      certifications: [
        { name: 'Hospitality Excellence', level: 3, progress: 75 },
        { name: 'Leadership Fundamentals', level: 2, progress: 45 },
        { name: 'Emergency Response', level: 4, progress: 90 }
      ]
    },
    relationships: {
      networkSize: 24,
      averageRelationship: 72,
      strongConnections: 8,
      influenceScore: 156,
      networkGrowth: 15,
      topRelationships: [
        { name: 'Marcus Chen', role: 'Night Manager', strength: 85, trend: 'up' },
        { name: 'Sofia Rodriguez', role: 'Day Supervisor', strength: 78, trend: 'stable' },
        { name: 'Dr. Williams', role: 'VIP Guest', strength: 92, trend: 'up' },
        { name: 'James Park', role: 'Colleague', strength: 65, trend: 'down' }
      ]
    },
    financial: {
      totalEarnings: 48750,
      averageWage: 18.50,
      tips: 8420,
      bonuses: 3200,
      monthlyGrowth: 8.5,
      savingsRate: 0.35,
      projectedIncome: 62000
    },
    achievements: {
      total: 47,
      recent: [
        { name: 'Master Communicator', rarity: 'epic', date: '2024-01-20', points: 500 },
        { name: 'Crisis Hero', rarity: 'rare', date: '2024-01-18', points: 300 },
        { name: 'Guest Whisperer', rarity: 'uncommon', date: '2024-01-15', points: 150 }
      ],
      categories: {
        performance: 18,
        social: 12,
        career: 9,
        special: 8
      },
      completionRate: 38.5
    },
    insights: {
      strengths: [
        'Exceptional communication skills',
        'Strong crisis management abilities',
        'Building meaningful relationships',
        'Consistent performance improvement'
      ],
      improvements: [
        'Leadership skills need development',
        'Efficiency could be optimized',
        'Stress management techniques',
        'Technical skills advancement'
      ],
      predictions: [
        {
          type: 'career',
          prediction: 'Promotion to Assistant Manager within 3 months',
          confidence: 78,
          timeframe: '3 months'
        },
        {
          type: 'skill',
          prediction: 'Leadership mastery achievable in 6 weeks',
          confidence: 65,
          timeframe: '6 weeks'
        },
        {
          type: 'financial',
          prediction: '15% salary increase with next promotion',
          confidence: 85,
          timeframe: '4 months'
        }
      ],
      personalizedTips: [
        'Focus on delegation skills to improve leadership score',
        'Take on more challenging shifts to boost experience',
        'Attend networking events to expand professional connections',
        'Consider pursuing advanced hospitality certification'
      ]
    }
  };
}

export function UltraAnalyticsDashboard() {
  const [analytics, setAnalytics] = useState<AnalyticsData>(generateMockAnalytics);
  const [selectedTimeframe, setSelectedTimeframe] = useState<'week' | 'month' | 'quarter' | 'year'>('month');
  const [activeTab, setActiveTab] = useState<'overview' | 'performance' | 'career' | 'relationships' | 'financial' | 'insights'>('overview');

  // Refresh analytics data periodically
  useEffect(() => {
    const interval = setInterval(() => {
      setAnalytics(generateMockAnalytics());
    }, 30000); // Refresh every 30 seconds

    return () => clearInterval(interval);
  }, []);

  const performanceChartData = useMemo(() => {
    return analytics.performance.recentScores.map((score, index) => ({
      x: index,
      y: score,
      label: `Shift ${index + 1}`
    }));
  }, [analytics.performance.recentScores]);

  const getRarityColor = (rarity: string) => {
    const colors = {
      common: 'text-gray-400 bg-gray-600/20',
      uncommon: 'text-green-400 bg-green-600/20',
      rare: 'text-blue-400 bg-blue-600/20',
      epic: 'text-purple-400 bg-purple-600/20',
      legendary: 'text-yellow-400 bg-yellow-600/20'
    };
    return colors[rarity as keyof typeof colors] || colors.common;
  };

  const getTrendIcon = (trend: 'up' | 'down' | 'stable') => {
    switch (trend) {
      case 'up': return <TrendingUp className="w-4 h-4 text-green-400" />;
      case 'down': return <TrendingDown className="w-4 h-4 text-red-400" />;
      default: return <Activity className="w-4 h-4 text-gray-400" />;
    }
  };

  const tabButtons = [
    { id: 'overview', label: 'Overview', icon: BarChart3 },
    { id: 'performance', label: 'Performance', icon: Target },
    { id: 'career', label: 'Career', icon: Award },
    { id: 'relationships', label: 'Network', icon: Users },
    { id: 'financial', label: 'Financial', icon: DollarSign },
    { id: 'insights', label: 'AI Insights', icon: Brain }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900/20 to-blue-900/20 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Header */}
        <HolographicCard>
          <div className="p-6 bg-gradient-to-r from-purple-900/20 to-blue-900/20 backdrop-blur-md rounded-xl">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-4xl font-bold text-white mb-2">
                  Ultra Analytics Dashboard
                </h1>
                <p className="text-gray-300 text-lg">
                  AI-Powered Career Intelligence & Performance Analytics
                </p>
              </div>
              <div className="flex items-center space-x-4">
                <Badge className="bg-gradient-to-r from-green-600 to-teal-600 text-white">
                  <Activity className="w-4 h-4 mr-2" />
                  Live Data
                </Badge>
                <select
                  value={selectedTimeframe}
                  onChange={(e) => setSelectedTimeframe(e.target.value as any)}
                  className="bg-gray-700 text-white rounded px-3 py-2 border border-gray-600"
                >
                  <option value="week">This Week</option>
                  <option value="month">This Month</option>
                  <option value="quarter">This Quarter</option>
                  <option value="year">This Year</option>
                </select>
              </div>
            </div>
          </div>
        </HolographicCard>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2 justify-center">
          {tabButtons.map((tab) => {
            const TabIcon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-300 ${
                  activeTab === tab.id
                    ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg'
                    : 'bg-gray-800/50 text-gray-300 hover:bg-gray-700/50'
                }`}
              >
                <TabIcon className="w-5 h-5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Content Sections */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Key Metrics */}
            <HolographicCard>
              <div className="p-6 text-center bg-gradient-to-br from-purple-600/20 to-blue-600/20 backdrop-blur-md rounded-xl">
                <Target className="w-12 h-12 mx-auto mb-4 text-purple-400" />
                <div className="text-3xl font-bold text-white mb-2">{analytics.performance.overall}</div>
                <div className="text-gray-300 text-sm">Overall Score</div>
                <div className="flex items-center justify-center mt-2">
                  <TrendingUp className="w-4 h-4 text-green-400 mr-1" />
                  <span className="text-green-400 text-sm">+{analytics.performance.trend}%</span>
                </div>
              </div>
            </HolographicCard>

            <HolographicCard>
              <div className="p-6 text-center bg-gradient-to-br from-green-600/20 to-teal-600/20 backdrop-blur-md rounded-xl">
                <Award className="w-12 h-12 mx-auto mb-4 text-green-400" />
                <div className="text-3xl font-bold text-white mb-2">Level {analytics.career.level}</div>
                <div className="text-gray-300 text-sm">Career Level</div>
                <GlowingProgressBar 
                  value={(analytics.career.experience / analytics.career.nextLevelXP) * 100}
                  color="green"
                  className="mt-2"
                />
              </div>
            </HolographicCard>

            <HolographicCard>
              <div className="p-6 text-center bg-gradient-to-br from-blue-600/20 to-cyan-600/20 backdrop-blur-md rounded-xl">
                <Users className="w-12 h-12 mx-auto mb-4 text-blue-400" />
                <div className="text-3xl font-bold text-white mb-2">{analytics.relationships.networkSize}</div>
                <div className="text-gray-300 text-sm">Network Size</div>
                <div className="flex items-center justify-center mt-2">
                  <TrendingUp className="w-4 h-4 text-green-400 mr-1" />
                  <span className="text-green-400 text-sm">+{analytics.relationships.networkGrowth}%</span>
                </div>
              </div>
            </HolographicCard>

            <HolographicCard>
              <div className="p-6 text-center bg-gradient-to-br from-yellow-600/20 to-orange-600/20 backdrop-blur-md rounded-xl">
                <DollarSign className="w-12 h-12 mx-auto mb-4 text-yellow-400" />
                <div className="text-3xl font-bold text-white mb-2">${analytics.financial.totalEarnings.toLocaleString()}</div>
                <div className="text-gray-300 text-sm">Total Earnings</div>
                <div className="flex items-center justify-center mt-2">
                  <TrendingUp className="w-4 h-4 text-green-400 mr-1" />
                  <span className="text-green-400 text-sm">+{analytics.financial.monthlyGrowth}%</span>
                </div>
              </div>
            </HolographicCard>
          </div>
        )}

        {activeTab === 'performance' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Performance Breakdown */}
            <HolographicCard>
              <div className="p-6 bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-md rounded-xl">
                <h3 className="text-xl font-bold text-white mb-6">Skill Breakdown</h3>
                <div className="space-y-4">
                  {Object.entries(analytics.performance.breakdown).map(([skill, value]) => (
                    <div key={skill}>
                      <div className="flex justify-between mb-2">
                        <span className="text-gray-300 capitalize">{skill.replace(/([A-Z])/g, ' $1').trim()}</span>
                        <span className="text-white font-bold">{value}</span>
                      </div>
                      <GlowingProgressBar 
                        value={value}
                        color={value >= 80 ? 'green' : value >= 60 ? 'blue' : value >= 40 ? 'yellow' : 'red'}
                        animated={true}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </HolographicCard>

            {/* Recent Milestones */}
            <HolographicCard>
              <div className="p-6 bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-md rounded-xl">
                <h3 className="text-xl font-bold text-white mb-6">Recent Milestones</h3>
                <div className="space-y-4">
                  {analytics.performance.milestones.map((milestone, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-700/30 rounded-lg">
                      <div>
                        <div className="text-white font-semibold">{milestone.achievement}</div>
                        <div className="text-gray-400 text-sm">{milestone.date}</div>
                      </div>
                      <Badge className={`${milestone.score >= 90 ? 'bg-green-600' : milestone.score >= 80 ? 'bg-blue-600' : 'bg-yellow-600'} text-white`}>
                        {milestone.score}
                      </Badge>
                    </div>
                  ))}
                </div>
              </div>
            </HolographicCard>
          </div>
        )}

        {activeTab === 'career' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Career Progress */}
            <HolographicCard>
              <div className="p-6 bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-md rounded-xl">
                <h3 className="text-xl font-bold text-white mb-6">Career Progression</h3>
                <div className="space-y-6">
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-gray-300">Experience Points</span>
                      <span className="text-white">{analytics.career.experience} / {analytics.career.nextLevelXP}</span>
                    </div>
                    <GlowingProgressBar 
                      value={(analytics.career.experience / analytics.career.nextLevelXP) * 100}
                      color="purple"
                      animated={true}
                    />
                  </div>
                  
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-gray-300">Promotion Readiness</span>
                      <span className="text-white">{analytics.career.promotionReadiness}%</span>
                    </div>
                    <GlowingProgressBar 
                      value={analytics.career.promotionReadiness}
                      color="green"
                      animated={true}
                    />
                  </div>

                  <div>
                    <h4 className="text-white font-semibold mb-3">Specializations</h4>
                    <div className="flex flex-wrap gap-2">
                      {analytics.career.specializations.map((spec, index) => (
                        <Badge key={index} className="bg-blue-600/20 text-blue-300 border-blue-600">
                          <Star className="w-3 h-3 mr-1" />
                          {spec}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </HolographicCard>

            {/* Certifications */}
            <HolographicCard>
              <div className="p-6 bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-md rounded-xl">
                <h3 className="text-xl font-bold text-white mb-6">Certifications</h3>
                <div className="space-y-4">
                  {analytics.career.certifications.map((cert, index) => (
                    <div key={index} className="p-4 bg-gray-700/30 rounded-lg">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-white font-semibold">{cert.name}</span>
                        <Badge className="bg-yellow-600/20 text-yellow-300 border-yellow-600">
                          Level {cert.level}
                        </Badge>
                      </div>
                      <GlowingProgressBar 
                        value={cert.progress}
                        color="yellow"
                        animated={true}
                        showValue={true}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </HolographicCard>
          </div>
        )}

        {activeTab === 'relationships' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Network Overview */}
            <HolographicCard>
              <div className="p-6 bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-md rounded-xl">
                <h3 className="text-xl font-bold text-white mb-6">Network Overview</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-blue-400">{analytics.relationships.networkSize}</div>
                    <div className="text-gray-300 text-sm">Total Connections</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-green-400">{analytics.relationships.strongConnections}</div>
                    <div className="text-gray-300 text-sm">Strong Bonds</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-purple-400">{analytics.relationships.influenceScore}</div>
                    <div className="text-gray-300 text-sm">Influence Score</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-yellow-400">{analytics.relationships.averageRelationship}</div>
                    <div className="text-gray-300 text-sm">Average Strength</div>
                  </div>
                </div>
              </div>
            </HolographicCard>

            {/* Top Relationships */}
            <HolographicCard>
              <div className="p-6 bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-md rounded-xl">
                <h3 className="text-xl font-bold text-white mb-6">Key Relationships</h3>
                <div className="space-y-4">
                  {analytics.relationships.topRelationships.map((rel, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-700/30 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                          <Users className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <div className="text-white font-semibold">{rel.name}</div>
                          <div className="text-gray-400 text-sm">{rel.role}</div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-white font-bold">{rel.strength}</span>
                        {getTrendIcon(rel.trend)}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </HolographicCard>
          </div>
        )}

        {activeTab === 'financial' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Financial Overview */}
            <HolographicCard>
              <div className="p-6 bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-md rounded-xl">
                <h3 className="text-xl font-bold text-white mb-6">Financial Summary</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-3 bg-gray-700/30 rounded-lg">
                    <span className="text-gray-300">Total Earnings</span>
                    <span className="text-white font-bold text-xl">${analytics.financial.totalEarnings.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-gray-700/30 rounded-lg">
                    <span className="text-gray-300">Average Wage</span>
                    <span className="text-green-400 font-bold">${analytics.financial.averageWage}/hr</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-gray-700/30 rounded-lg">
                    <span className="text-gray-300">Tips</span>
                    <span className="text-blue-400 font-bold">${analytics.financial.tips.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-gray-700/30 rounded-lg">
                    <span className="text-gray-300">Bonuses</span>
                    <span className="text-purple-400 font-bold">${analytics.financial.bonuses.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </HolographicCard>

            {/* Financial Projections */}
            <HolographicCard>
              <div className="p-6 bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-md rounded-xl">
                <h3 className="text-xl font-bold text-white mb-6">Financial Projections</h3>
                <div className="space-y-6">
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-gray-300">Monthly Growth</span>
                      <span className="text-green-400 font-bold">+{analytics.financial.monthlyGrowth}%</span>
                    </div>
                    <GlowingProgressBar 
                      value={analytics.financial.monthlyGrowth}
                      max={20}
                      color="green"
                      animated={true}
                    />
                  </div>
                  
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-gray-300">Savings Rate</span>
                      <span className="text-blue-400 font-bold">{(analytics.financial.savingsRate * 100).toFixed(1)}%</span>
                    </div>
                    <GlowingProgressBar 
                      value={analytics.financial.savingsRate * 100}
                      color="blue"
                      animated={true}
                    />
                  </div>

                  <div className="p-4 bg-gradient-to-r from-yellow-600/20 to-orange-600/20 rounded-lg">
                    <div className="text-sm text-gray-300 mb-1">Projected Annual Income</div>
                    <div className="text-2xl font-bold text-yellow-400">
                      ${analytics.financial.projectedIncome.toLocaleString()}
                    </div>
                  </div>
                </div>
              </div>
            </HolographicCard>
          </div>
        )}

        {activeTab === 'insights' && (
          <div className="grid grid-cols-1 gap-6">
            {/* AI Predictions */}
            <HolographicCard>
              <div className="p-6 bg-gradient-to-br from-purple-900/20 to-blue-900/20 backdrop-blur-md rounded-xl">
                <h3 className="text-xl font-bold text-white mb-6 flex items-center">
                  <Brain className="w-6 h-6 mr-2 text-purple-400" />
                  AI-Powered Predictions
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {analytics.insights.predictions.map((prediction, index) => (
                    <div key={index} className="p-4 bg-gray-800/50 rounded-lg">
                      <div className="flex items-center justify-between mb-3">
                        <Badge className={`bg-${prediction.type === 'career' ? 'purple' : prediction.type === 'skill' ? 'blue' : prediction.type === 'relationship' ? 'green' : 'yellow'}-600/20 text-${prediction.type === 'career' ? 'purple' : prediction.type === 'skill' ? 'blue' : prediction.type === 'relationship' ? 'green' : 'yellow'}-300 border-${prediction.type === 'career' ? 'purple' : prediction.type === 'skill' ? 'blue' : prediction.type === 'relationship' ? 'green' : 'yellow'}-600`}>
                          {prediction.type.charAt(0).toUpperCase() + prediction.type.slice(1)}
                        </Badge>
                        <span className="text-sm text-gray-400">{prediction.confidence}% confident</span>
                      </div>
                      <p className="text-white text-sm mb-2">{prediction.prediction}</p>
                      <div className="flex items-center text-xs text-gray-400">
                        <Clock className="w-3 h-3 mr-1" />
                        {prediction.timeframe}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </HolographicCard>

            {/* Strengths & Improvements */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <HolographicCard>
                <div className="p-6 bg-gradient-to-br from-green-900/20 to-teal-900/20 backdrop-blur-md rounded-xl">
                  <h3 className="text-xl font-bold text-white mb-6 flex items-center">
                    <Shield className="w-6 h-6 mr-2 text-green-400" />
                    Key Strengths
                  </h3>
                  <div className="space-y-3">
                    {analytics.insights.strengths.map((strength, index) => (
                      <div key={index} className="flex items-center p-3 bg-green-600/10 rounded-lg">
                        <Star className="w-5 h-5 text-green-400 mr-3" />
                        <span className="text-white">{strength}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </HolographicCard>

              <HolographicCard>
                <div className="p-6 bg-gradient-to-br from-orange-900/20 to-red-900/20 backdrop-blur-md rounded-xl">
                  <h3 className="text-xl font-bold text-white mb-6 flex items-center">
                    <Target className="w-6 h-6 mr-2 text-orange-400" />
                    Growth Areas
                  </h3>
                  <div className="space-y-3">
                    {analytics.insights.improvements.map((improvement, index) => (
                      <div key={index} className="flex items-center p-3 bg-orange-600/10 rounded-lg">
                        <Zap className="w-5 h-5 text-orange-400 mr-3" />
                        <span className="text-white">{improvement}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </HolographicCard>
            </div>

            {/* Personalized Tips */}
            <HolographicCard>
              <div className="p-6 bg-gradient-to-br from-blue-900/20 to-purple-900/20 backdrop-blur-md rounded-xl">
                <h3 className="text-xl font-bold text-white mb-6 flex items-center">
                  <Gem className="w-6 h-6 mr-2 text-blue-400" />
                  Personalized Recommendations
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {analytics.insights.personalizedTips.map((tip, index) => (
                    <div key={index} className="p-4 bg-blue-600/10 rounded-lg border-l-4 border-blue-400">
                      <div className="flex items-start">
                        <Lightning className="w-5 h-5 text-blue-400 mr-3 mt-0.5 flex-shrink-0" />
                        <span className="text-white">{tip}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </HolographicCard>
          </div>
        )}
      </div>
    </div>
  );
}