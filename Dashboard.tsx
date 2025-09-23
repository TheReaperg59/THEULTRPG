import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { useGameState } from './GameState';
import { 
  ArrowLeft, User, TrendingUp, DollarSign, Star, Users, 
  Calendar, Target, Award, AlertTriangle, BookOpen,
  BarChart3, PieChart, Activity, Clock, Building, Trophy, Brain
} from 'lucide-react';
import { AchievementGallery, achievementTracker } from './AchievementSystem';
import { AIAnalyticsDashboard } from './AIAnalyticsDashboard';

export function Dashboard() {
  const { 
    setPhase, 
    playerStats, 
    playerSkills, 
    playerInfo, 
    relationships, 
    gameTime 
  } = useGameState();

  const [activeTab, setActiveTab] = useState('overview');

  // Calculate career progression
  const totalSkillPoints = Object.values(playerSkills).reduce((sum, skill) => sum + skill, 0);
  const averageSkillLevel = totalSkillPoints / Object.keys(playerSkills).length;
  
  // Determine next promotion requirements
  const getPromotionProgress = () => {
    if (averageSkillLevel < 40) {
      return {
        nextRole: 'Senior Night Clerk',
        requirement: 'Average skill level 40+',
        progress: (averageSkillLevel / 40) * 100,
        description: 'Handle more responsibilities and complex situations'
      };
    } else if (averageSkillLevel < 60) {
      return {
        nextRole: 'Assistant Manager',
        requirement: 'Average skill level 60+ and strong relationships',
        progress: (averageSkillLevel / 60) * 100,
        description: 'Supervise other staff and handle day-to-day operations'
      };
    } else if (averageSkillLevel < 80) {
      return {
        nextRole: 'Night Manager',
        requirement: 'Average skill level 80+ and leadership experience',
        progress: (averageSkillLevel / 80) * 100,
        description: 'Full responsibility for night operations'
      };
    } else {
      return {
        nextRole: 'General Manager',
        requirement: 'Master-level skills and business experience',
        progress: (averageSkillLevel / 100) * 100,
        description: 'Oversee entire hotel operations'
      };
    }
  };

  const promotionInfo = getPromotionProgress();

  // Calculate financial health
  const monthlyIncome = playerInfo.hourlyWage * 40 * 4.33; // 40 hours/week * ~4.33 weeks/month
  const monthlyExpenses = 1200; // Rough estimate for basic living
  const netMonthly = monthlyIncome - monthlyExpenses;
  const debtToIncomeRatio = (playerInfo.debt / monthlyIncome) * 100;

  // Get relationship summary
  const relationshipSummary = {
    positive: relationships.filter(r => r.relationship > 20).length,
    neutral: relationships.filter(r => r.relationship >= -20 && r.relationship <= 20).length,
    negative: relationships.filter(r => r.relationship < -20).length
  };

  // Life quality indicators
  const getLifeQuality = () => {
    const health = playerStats.health;
    const happiness = playerStats.happiness;
    const stress = 100 - playerStats.stress;
    const financial = Math.max(0, Math.min(100, (playerInfo.bankAccount / 5000) * 100));
    
    const overall = (health + happiness + stress + financial) / 4;
    
    if (overall >= 80) return { level: 'Thriving', color: 'text-green-400', description: 'Life is going well!' };
    if (overall >= 60) return { level: 'Stable', color: 'text-blue-400', description: 'Making progress steadily' };
    if (overall >= 40) return { level: 'Struggling', color: 'text-yellow-400', description: 'Facing some challenges' };
    if (overall >= 20) return { level: 'Difficult', color: 'text-orange-400', description: 'Times are tough' };
    return { level: 'Crisis', color: 'text-red-400', description: 'Need immediate changes' };
  };

  const lifeQuality = getLifeQuality();

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl text-white">{playerInfo.name}</h1>
            <p className="text-gray-400">{playerInfo.position} at {playerInfo.hotel}</p>
            <div className="flex items-center space-x-4 mt-2">
              <Badge className="bg-blue-600/20 text-blue-300 border-blue-600">
                Day {gameTime.day}
              </Badge>
              <Badge className="bg-green-600/20 text-green-300 border-green-600">
                Week {gameTime.week}
              </Badge>
              <Badge className={`${lifeQuality.color.replace('text-', 'bg-').replace('-400', '-600/20')} ${lifeQuality.color} border-${lifeQuality.color.split('-')[1]}-600`}>
                {lifeQuality.level}
              </Badge>
            </div>
          </div>
          <div className="flex space-x-3">
            <Button 
              onClick={() => setPhase('gameplay')}
              className="bg-blue-600 hover:bg-blue-700 text-white"
            >
              <Clock className="w-4 h-4 mr-2" />
              Continue Shift
            </Button>
            <Button 
              onClick={() => setPhase('menu')}
              variant="outline" 
              className="bg-gray-800 border-gray-600 text-white hover:bg-gray-700"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Main Menu
            </Button>
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-7 bg-gray-800 mb-6">
            <TabsTrigger value="overview" className="text-white data-[state=active]:bg-blue-600">
              Overview
            </TabsTrigger>
            <TabsTrigger value="analytics" className="text-white data-[state=active]:bg-purple-600">
              <Brain className="w-4 h-4 mr-1" />
              AI Analytics
            </TabsTrigger>
            <TabsTrigger value="skills" className="text-white data-[state=active]:bg-blue-600">
              Skills & Growth
            </TabsTrigger>
            <TabsTrigger value="career" className="text-white data-[state=active]:bg-blue-600">
              Career Progress
            </TabsTrigger>
            <TabsTrigger value="relationships" className="text-white data-[state=active]:bg-blue-600">
              Relationships
            </TabsTrigger>
            <TabsTrigger value="achievements" className="text-white data-[state=active]:bg-blue-600">
              Achievements
            </TabsTrigger>
            <TabsTrigger value="life" className="text-white data-[state=active]:bg-blue-600">
              Life & Finance
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            {/* Key Metrics Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <Card className="bg-gray-800 border-gray-700">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-400 text-sm">Performance</p>
                      <p className="text-2xl text-white">{Math.round(playerStats.performance)}</p>
                    </div>
                    <TrendingUp className="w-8 h-8 text-green-400" />
                  </div>
                  <Progress value={playerStats.performance} className="mt-2 bg-gray-700" />
                </CardContent>
              </Card>

              <Card className="bg-gray-800 border-gray-700">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-400 text-sm">Bank Account</p>
                      <p className="text-2xl text-white">${playerInfo.bankAccount.toFixed(0)}</p>
                    </div>
                    <DollarSign className="w-8 h-8 text-yellow-400" />
                  </div>
                  <p className="text-xs text-gray-400 mt-2">
                    {netMonthly > 0 ? `+$${netMonthly.toFixed(0)}/month` : `${netMonthly.toFixed(0)}/month`}
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-gray-800 border-gray-700">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-400 text-sm">Skill Average</p>
                      <p className="text-2xl text-white">{Math.round(averageSkillLevel)}</p>
                    </div>
                    <Star className="w-8 h-8 text-blue-400" />
                  </div>
                  <Progress value={averageSkillLevel} className="mt-2 bg-gray-700" />
                </CardContent>
              </Card>

              <Card className="bg-gray-800 border-gray-700">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-400 text-sm">Stress Level</p>
                      <p className="text-2xl text-white">{Math.round(playerStats.stress)}</p>
                    </div>
                    <Activity className={`w-8 h-8 ${playerStats.stress > 70 ? 'text-red-400' : playerStats.stress > 40 ? 'text-yellow-400' : 'text-green-400'}`} />
                  </div>
                  <Progress value={playerStats.stress} className="mt-2 bg-gray-700" />
                </CardContent>
              </Card>
            </div>

            {/* Recent Progress Summary */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-gray-800 border-gray-700">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <Target className="w-5 h-5" />
                    Current Goals
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-white">Next Promotion</span>
                        <span className="text-gray-400">{Math.round(promotionInfo.progress)}%</span>
                      </div>
                      <Progress value={promotionInfo.progress} className="bg-gray-700" />
                      <p className="text-sm text-gray-400 mt-1">{promotionInfo.requirement}</p>
                    </div>
                    
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-white">Financial Stability</span>
                        <span className="text-gray-400">{Math.round(Math.min(100, (playerInfo.bankAccount / 2000) * 100))}%</span>
                      </div>
                      <Progress value={Math.min(100, (playerInfo.bankAccount / 2000) * 100)} className="bg-gray-700" />
                      <p className="text-sm text-gray-400 mt-1">Build emergency fund ($2,000)</p>
                    </div>

                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-white">Debt Reduction</span>
                        <span className="text-gray-400">{Math.round(Math.max(0, 100 - (playerInfo.debt / 3000) * 100))}%</span>
                      </div>
                      <Progress value={Math.max(0, 100 - (playerInfo.debt / 3000) * 100)} className="bg-gray-700" />
                      <p className="text-sm text-gray-400 mt-1">Pay down debt (${playerInfo.debt} remaining)</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gray-800 border-gray-700">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <Award className="w-5 h-5" />
                    Life Quality Assessment
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="text-center">
                    <div className={`text-4xl mb-2 ${lifeQuality.color}`}>
                      {lifeQuality.level === 'Thriving' ? '🌟' :
                       lifeQuality.level === 'Stable' ? '✅' :
                       lifeQuality.level === 'Struggling' ? '⚠️' :
                       lifeQuality.level === 'Difficult' ? '😰' : '🆘'}
                    </div>
                    <h3 className={`text-xl ${lifeQuality.color}`}>{lifeQuality.level}</h3>
                    <p className="text-gray-400 text-sm">{lifeQuality.description}</p>
                  </div>

                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-300">Health</span>
                      <div className="flex items-center space-x-2">
                        <Progress value={playerStats.health} className="w-20 bg-gray-700" />
                        <span className="text-sm text-gray-400">{Math.round(playerStats.health)}</span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-300">Happiness</span>
                      <div className="flex items-center space-x-2">
                        <Progress value={playerStats.happiness} className="w-20 bg-gray-700" />
                        <span className="text-sm text-gray-400">{Math.round(playerStats.happiness)}</span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-300">Energy</span>
                      <div className="flex items-center space-x-2">
                        <Progress value={playerStats.energy} className="w-20 bg-gray-700" />
                        <span className="text-sm text-gray-400">{Math.round(playerStats.energy)}</span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-300">Financial Security</span>
                      <div className="flex items-center space-x-2">
                        <Progress value={Math.max(0, Math.min(100, (playerInfo.bankAccount / 5000) * 100))} className="w-20 bg-gray-700" />
                        <span className="text-sm text-gray-400">{Math.round(Math.max(0, Math.min(100, (playerInfo.bankAccount / 5000) * 100)))}</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <AIAnalyticsDashboard
              playerStats={playerStats}
              playerSkills={playerSkills}
              playerInfo={playerInfo}
              gameTime={gameTime}
              relationships={relationships}
            />
          </TabsContent>

          <TabsContent value="skills" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-gray-800 border-gray-700">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <BookOpen className="w-5 h-5" />
                    Core Skills
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {Object.entries(playerSkills).map(([skill, level]) => (
                    <div key={skill}>
                      <div className="flex justify-between mb-2">
                        <span className="text-white capitalize">
                          {skill.replace(/([A-Z])/g, ' $1').trim()}
                        </span>
                        <div className="flex items-center space-x-2">
                          <span className="text-gray-400">{Math.round(level)}</span>
                          <Badge variant={level >= 80 ? 'default' : level >= 60 ? 'secondary' : level >= 40 ? 'outline' : 'destructive'}>
                            {level >= 80 ? 'Expert' : level >= 60 ? 'Advanced' : level >= 40 ? 'Competent' : level >= 20 ? 'Basic' : 'Novice'}
                          </Badge>
                        </div>
                      </div>
                      <Progress value={level} className="bg-gray-700" />
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card className="bg-gray-800 border-gray-700">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <TrendingUp className="w-5 h-5" />
                    Skill Development Tips
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    {Object.entries(playerSkills)
                      .sort((a, b) => a[1] - b[1])
                      .slice(0, 3)
                      .map(([skill, level]) => (
                        <div key={skill} className="p-3 bg-blue-600/10 border border-blue-500/50 rounded">
                          <h4 className="text-blue-400 mb-1 capitalize">
                            Improve {skill.replace(/([A-Z])/g, ' $1').trim()}
                          </h4>
                          <p className="text-sm text-gray-300">
                            {skill === 'hospitality' && 'Focus on guest satisfaction and service excellence during shifts.'}
                            {skill === 'communication' && 'Practice active listening and clear responses with difficult guests.'}
                            {skill === 'efficiency' && 'Learn keyboard shortcuts and optimize your workflow processes.'}
                            {skill === 'composure' && 'Stay calm under pressure and practice stress management techniques.'}
                            {skill === 'leadership' && 'Take initiative in training newer staff and leading by example.'}
                            {skill === 'crisisManagement' && 'Study emergency procedures and practice quick decision-making.'}
                            {skill === 'networking' && 'Build relationships with coworkers, management, and regular guests.'}
                            {skill === 'techSkills' && 'Master the PMS system and learn new hotel technology tools.'}
                          </p>
                        </div>
                      ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="career" className="space-y-6">
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Building className="w-5 h-5" />
                  Career Progression Path
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  {/* Current Position */}
                  <div className="flex items-center space-x-4 p-4 bg-blue-600/20 border border-blue-500 rounded-lg">
                    <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                    <div className="flex-1">
                      <h3 className="text-white text-lg">{playerInfo.position}</h3>
                      <p className="text-blue-300">Current Position • ${playerInfo.hourlyWage}/hour</p>
                      <p className="text-gray-400 text-sm">Day {gameTime.day} in position</p>
                    </div>
                    <Badge className="bg-blue-600/20 text-blue-300 border-blue-600">CURRENT</Badge>
                  </div>

                  {/* Next Position */}
                  <div className="flex items-center space-x-4 p-4 bg-gray-700/50 border border-gray-600 rounded-lg">
                    <div className="w-3 h-3 bg-gray-500 rounded-full"></div>
                    <div className="flex-1">
                      <h3 className="text-white text-lg">{promotionInfo.nextRole}</h3>
                      <p className="text-gray-300">{promotionInfo.description}</p>
                      <div className="mt-2">
                        <div className="flex justify-between items-center mb-1">
                          <span className="text-sm text-gray-400">Progress to promotion</span>
                          <span className="text-sm text-gray-400">{Math.round(promotionInfo.progress)}%</span>
                        </div>
                        <Progress value={promotionInfo.progress} className="bg-gray-700" />
                        <p className="text-xs text-gray-500 mt-1">{promotionInfo.requirement}</p>
                      </div>
                    </div>
                  </div>

                  {/* Future Positions */}
                  <div className="space-y-3 opacity-60">
                    <div className="flex items-center space-x-4 p-4 bg-gray-800/50 border border-gray-700 rounded-lg">
                      <div className="w-3 h-3 bg-gray-600 rounded-full"></div>
                      <div>
                        <h3 className="text-white">Department Manager</h3>
                        <p className="text-gray-400 text-sm">Oversee multiple departments • $50K+ annually</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4 p-4 bg-gray-800/50 border border-gray-700 rounded-lg">
                      <div className="w-3 h-3 bg-gray-600 rounded-full"></div>
                      <div>
                        <h3 className="text-white">General Manager</h3>
                        <p className="text-gray-400 text-sm">Full hotel operations • $70K+ annually</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4 p-4 bg-gray-800/50 border border-gray-700 rounded-lg">
                      <div className="w-3 h-3 bg-gray-600 rounded-full"></div>
                      <div>
                        <h3 className="text-white">Hotel Owner</h3>
                        <p className="text-gray-400 text-sm">Own and operate hotels • $200K+ annually</p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="relationships" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-gray-800 border-gray-700">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <Users className="w-5 h-5" />
                    Workplace Relationships
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {relationships.map((rel) => (
                    <div key={rel.name} className="flex items-center justify-between p-3 bg-gray-700/50 rounded">
                      <div className="flex-1">
                        <h4 className="text-white">{rel.name}</h4>
                        <p className="text-gray-400 text-sm">{rel.role} • {rel.personality}</p>
                        <p className="text-gray-500 text-xs">{rel.lastInteraction}</p>
                      </div>
                      <div className="text-right">
                        <div className={`text-lg ${
                          rel.relationship > 20 ? 'text-green-400' :
                          rel.relationship < -20 ? 'text-red-400' : 'text-yellow-400'
                        }`}>
                          {rel.relationship > 60 ? '😊' :
                           rel.relationship > 20 ? '🙂' :
                           rel.relationship > -20 ? '😐' :
                           rel.relationship > -60 ? '😠' : '😡'}
                        </div>
                        <Badge className={
                          rel.relationship > 20 ? 'bg-green-600/20 text-green-300 border-green-600' :
                          rel.relationship < -20 ? 'bg-red-600/20 text-red-300 border-red-600' :
                          'bg-yellow-600/20 text-yellow-300 border-yellow-600'
                        }>
                          {rel.relationship > 40 ? 'Excellent' :
                           rel.relationship > 20 ? 'Good' :
                           rel.relationship > -20 ? 'Neutral' :
                           rel.relationship > -40 ? 'Poor' : 'Hostile'}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card className="bg-gray-800 border-gray-700">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <PieChart className="w-5 h-5" />
                    Relationship Summary
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div>
                      <div className="text-2xl text-green-400">{relationshipSummary.positive}</div>
                      <div className="text-sm text-gray-400">Positive</div>
                    </div>
                    <div>
                      <div className="text-2xl text-yellow-400">{relationshipSummary.neutral}</div>
                      <div className="text-sm text-gray-400">Neutral</div>
                    </div>
                    <div>
                      <div className="text-2xl text-red-400">{relationshipSummary.negative}</div>
                      <div className="text-sm text-gray-400">Negative</div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h4 className="text-white">Networking Tips:</h4>
                    <div className="space-y-2 text-sm text-gray-300">
                      <p>• Greet coworkers warmly at shift changes</p>
                      <p>• Offer help during busy periods</p>
                      <p>• Remember personal details about colleagues</p>
                      <p>• Show appreciation for good teamwork</p>
                      <p>• Stay professional during conflicts</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="achievements" className="space-y-6">
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Trophy className="w-5 h-5" />
                  Achievement Progress
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                  <div className="text-center">
                    <div className="text-3xl text-yellow-400 mb-1">
                      {achievementTracker.getProgress().unlocked}
                    </div>
                    <div className="text-sm text-gray-400">Unlocked</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl text-blue-400 mb-1">
                      {achievementTracker.getProgress().total}
                    </div>
                    <div className="text-sm text-gray-400">Total</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl text-green-400 mb-1">
                      {Math.round(achievementTracker.getProgress().percentage)}%
                    </div>
                    <div className="text-sm text-gray-400">Complete</div>
                  </div>
                </div>
                <Progress 
                  value={achievementTracker.getProgress().percentage} 
                  className="bg-gray-700 mb-4" 
                />
              </CardContent>
            </Card>
            
            <AchievementGallery achievements={achievementTracker.getAchievements()} />
          </TabsContent>

          <TabsContent value="life" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-gray-800 border-gray-700">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <DollarSign className="w-5 h-5" />
                    Financial Overview
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-300">Bank Account</span>
                      <span className="text-white text-xl">${playerInfo.bankAccount.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-300">Outstanding Debt</span>
                      <span className="text-red-400 text-xl">-${playerInfo.debt.toFixed(2)}</span>
                    </div>
                    <div className="border-t border-gray-600 pt-4 flex justify-between items-center">
                      <span className="text-white">Net Worth</span>
                      <span className={`text-xl ${playerInfo.bankAccount - playerInfo.debt > 0 ? 'text-green-400' : 'text-red-400'}`}>
                        ${(playerInfo.bankAccount - playerInfo.debt).toFixed(2)}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h4 className="text-white">Monthly Budget</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-400">Gross Income</span>
                        <span className="text-green-400">+${monthlyIncome.toFixed(0)}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-400">Living Expenses</span>
                        <span className="text-red-400">-${monthlyExpenses.toFixed(0)}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-400">Debt Payments</span>
                        <span className="text-red-400">-${(playerInfo.debt * 0.02).toFixed(0)}</span>
                      </div>
                      <div className="border-t border-gray-600 pt-2 flex justify-between">
                        <span className="text-white">Net Monthly</span>
                        <span className={netMonthly > 0 ? 'text-green-400' : 'text-red-400'}>
                          ${netMonthly.toFixed(0)}
                        </span>
                      </div>
                    </div>
                  </div>

                  {debtToIncomeRatio > 40 && (
                    <div className="p-3 bg-red-600/10 border border-red-500/50 rounded">
                      <div className="flex items-center gap-2 mb-1">
                        <AlertTriangle className="w-4 h-4 text-red-400" />
                        <span className="text-red-400">High Debt Warning</span>
                      </div>
                      <p className="text-red-300 text-sm">
                        Your debt-to-income ratio is {debtToIncomeRatio.toFixed(0)}%. Focus on debt reduction.
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>

              <Card className="bg-gray-800 border-gray-700">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <Activity className="w-5 h-5" />
                    Work-Life Balance
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-gray-300">Sleep Quality</span>
                        <span className="text-gray-400">{100 - playerStats.stress}%</span>
                      </div>
                      <Progress value={100 - playerStats.stress} className="bg-gray-700" />
                      <p className="text-xs text-gray-500 mt-1">Affected by stress and night shift schedule</p>
                    </div>

                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-gray-300">Social Life</span>
                        <span className="text-gray-400">{Math.max(0, 100 - playerStats.stress - (100 - playerStats.happiness))}%</span>
                      </div>
                      <Progress value={Math.max(0, 100 - playerStats.stress - (100 - playerStats.happiness))} className="bg-gray-700" />
                      <p className="text-xs text-gray-500 mt-1">Night shift makes social activities challenging</p>
                    </div>

                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-gray-300">Job Satisfaction</span>
                        <span className="text-gray-400">{Math.round((playerStats.performance + playerStats.happiness) / 2)}%</span>
                      </div>
                      <Progress value={(playerStats.performance + playerStats.happiness) / 2} className="bg-gray-700" />
                      <p className="text-xs text-gray-500 mt-1">Based on performance and overall happiness</p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h4 className="text-white">Improvement Suggestions:</h4>
                    <div className="space-y-2 text-sm text-gray-300">
                      {playerStats.stress > 60 && <p>• Consider stress management techniques or counseling</p>}
                      {playerStats.energy < 40 && <p>• Improve sleep schedule and nutrition</p>}
                      {playerStats.happiness < 50 && <p>• Find hobbies and maintain social connections</p>}
                      {netMonthly < 200 && <p>• Look for opportunities to increase income</p>}
                      {playerInfo.bankAccount < 1000 && <p>• Build an emergency fund for financial security</p>}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}