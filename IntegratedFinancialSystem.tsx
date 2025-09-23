import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Button } from './ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import RealisticBankingSystem from './RealisticBankingSystem';
import WeeklyPayrollSystem from './WeeklyPayrollSystem';
import { 
  Wallet, Receipt, Calendar, TrendingUp, DollarSign,
  PiggyBank, CreditCard, Building, Target, Award,
  BarChart3, Activity, Clock, Star, Zap, Eye,
  Calculator, FileText, Shield, Heart, Crown
} from 'lucide-react';

// ============================================================================
// 💎 INTEGRATED FINANCIAL MANAGEMENT SYSTEM v4.0 💎
// ============================================================================

interface FinancialSnapshot {
  timestamp: Date;
  
  // Banking
  totalNetWorth: number;
  liquidAssets: number;
  investments: number;
  retirement: number;
  
  // Income
  weeklyGrossPay: number;
  weeklyNetPay: number;
  monthlyProjectedIncome: number;
  yearlyProjectedIncome: number;
  
  // Expenses
  weeklyExpenses: number;
  monthlyExpenses: number;
  necessaryExpenses: number;
  discretionaryExpenses: number;
  
  // Savings & Goals
  savingsRate: number;
  emergencyFundMonths: number;
  retirementContributions: number;
  goalProgress: { [goalId: string]: number };
  
  // Performance Impact
  performanceBonus: number;
  careerProgressionImpact: number;
  skillDevelopmentROI: number;
  
  // Financial Health Score
  overallFinancialHealth: number;
  creditScore: number;
  debtToIncomeRatio: number;
}

interface ExpenseCategory {
  id: string;
  name: string;
  budgeted: number;
  actual: number;
  type: 'necessary' | 'discretionary';
  subcategories: {
    name: string;
    amount: number;
    frequency: 'weekly' | 'monthly' | 'quarterly' | 'annual';
  }[];
}

interface FinancialMilestone {
  id: string;
  name: string;
  description: string;
  targetAmount: number;
  currentProgress: number;
  estimatedCompletion: Date;
  priority: 'low' | 'medium' | 'high' | 'critical';
  category: 'career' | 'personal' | 'investment' | 'education';
  dependencies: string[];
  rewards: {
    financial: number;
    career: string[];
    personal: string[];
  };
}

class IntegratedFinancialEngine {
  private financialHistory: FinancialSnapshot[] = [];
  private expenseCategories: ExpenseCategory[] = [];
  private financialMilestones: FinancialMilestone[] = [];
  private weeklyBudget: number = 850; // Weekly take-home target
  
  constructor() {
    this.initializeExpenseCategories();
    this.initializeFinancialMilestones();
  }
  
  private initializeExpenseCategories(): void {
    this.expenseCategories = [
      {
        id: 'housing',
        name: 'Housing & Utilities',
        budgeted: 280, // weekly
        actual: 275,
        type: 'necessary',
        subcategories: [
          { name: 'Rent', amount: 1200, frequency: 'monthly' },
          { name: 'Electricity', amount: 85, frequency: 'monthly' },
          { name: 'Internet', amount: 65, frequency: 'monthly' },
          { name: 'Water/Sewer', amount: 45, frequency: 'monthly' }
        ]
      },
      {
        id: 'transportation',
        name: 'Transportation',
        budgeted: 120,
        actual: 115,
        type: 'necessary',
        subcategories: [
          { name: 'Car Payment', amount: 285, frequency: 'monthly' },
          { name: 'Gas', amount: 60, frequency: 'weekly' },
          { name: 'Insurance', amount: 125, frequency: 'monthly' },
          { name: 'Maintenance', amount: 80, frequency: 'monthly' }
        ]
      },
      {
        id: 'food',
        name: 'Food & Dining',
        budgeted: 100,
        actual: 95,
        type: 'necessary',
        subcategories: [
          { name: 'Groceries', amount: 75, frequency: 'weekly' },
          { name: 'Work Meals', amount: 25, frequency: 'weekly' },
          { name: 'Dining Out', amount: 40, frequency: 'weekly' }
        ]
      },
      {
        id: 'healthcare',
        name: 'Healthcare',
        budgeted: 50,
        actual: 45,
        type: 'necessary',
        subcategories: [
          { name: 'Health Insurance Premium', amount: 45.50, frequency: 'weekly' },
          { name: 'Prescriptions', amount: 25, frequency: 'monthly' },
          { name: 'Doctor Visits', amount: 35, frequency: 'monthly' }
        ]
      },
      {
        id: 'entertainment',
        name: 'Entertainment & Lifestyle',
        budgeted: 80,
        actual: 85,
        type: 'discretionary',
        subcategories: [
          { name: 'Streaming Services', amount: 35, frequency: 'monthly' },
          { name: 'Hobbies', amount: 50, frequency: 'monthly' },
          { name: 'Social Activities', amount: 60, frequency: 'monthly' }
        ]
      },
      {
        id: 'education',
        name: 'Education & Development',
        budgeted: 60,
        actual: 55,
        type: 'discretionary',
        subcategories: [
          { name: 'Professional Courses', amount: 120, frequency: 'monthly' },
          { name: 'Books & Materials', amount: 30, frequency: 'monthly' },
          { name: 'Conferences', amount: 200, frequency: 'quarterly' }
        ]
      }
    ];
  }
  
  private initializeFinancialMilestones(): void {
    this.financialMilestones = [
      {
        id: 'emergency_fund_complete',
        name: 'Emergency Fund Complete',
        description: 'Build 6-month emergency fund for financial security',
        targetAmount: 15000,
        currentProgress: 8945.67,
        estimatedCompletion: new Date(Date.now() + 180 * 24 * 60 * 60 * 1000),
        priority: 'high',
        category: 'personal',
        dependencies: [],
        rewards: {
          financial: 500, // bonus for completing
          career: ['Financial Stability Achievement'],
          personal: ['Peace of Mind', 'Risk Tolerance Increase']
        }
      },
      {
        id: 'debt_free',
        name: 'Debt-Free Achievement',
        description: 'Pay off all consumer debt and achieve financial freedom',
        targetAmount: 5500,
        currentProgress: 2100,
        estimatedCompletion: new Date(Date.now() + 240 * 24 * 60 * 60 * 1000),
        priority: 'high',
        category: 'personal',
        dependencies: ['emergency_fund_complete'],
        rewards: {
          financial: 1000,
          career: ['Financial Responsibility Recognition'],
          personal: ['Debt Freedom', 'Credit Score Boost']
        }
      },
      {
        id: 'house_down_payment',
        name: 'House Down Payment Fund',
        description: 'Save for first home down payment and closing costs',
        targetAmount: 50000,
        currentProgress: 12450.33,
        estimatedCompletion: new Date(Date.now() + 730 * 24 * 60 * 60 * 1000),
        priority: 'medium',
        category: 'personal',
        dependencies: ['debt_free'],
        rewards: {
          financial: 2000,
          career: ['Homeowner Status'],
          personal: ['Property Ownership', 'Stability Milestone']
        }
      },
      {
        id: 'professional_certification',
        name: 'Advanced Hospitality Certification',
        description: 'Complete advanced certification for career advancement',
        targetAmount: 3500,
        currentProgress: 800,
        estimatedCompletion: new Date(Date.now() + 120 * 24 * 60 * 60 * 1000),
        priority: 'high',
        category: 'education',
        dependencies: [],
        rewards: {
          financial: 5000, // salary increase potential
          career: ['Certification Bonus', 'Promotion Eligibility'],
          personal: ['Professional Recognition', 'Skill Mastery']
        }
      },
      {
        id: 'investment_portfolio',
        name: 'Investment Portfolio Launch',
        description: 'Build diversified investment portfolio for long-term wealth',
        targetAmount: 25000,
        currentProgress: 12450.33,
        estimatedCompletion: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000),
        priority: 'medium',
        category: 'investment',
        dependencies: ['emergency_fund_complete'],
        rewards: {
          financial: 10000, // projected returns
          career: ['Investment Savvy Recognition'],
          personal: ['Wealth Building', 'Financial Independence Path']
        }
      }
    ];
  }
  
  generateFinancialSnapshot(
    bankingData: any,
    payrollData: any,
    performanceData: any
  ): FinancialSnapshot {
    const totalNetWorth = bankingData?.totalNetWorth || 29477.40;
    const weeklyNetPay = payrollData?.netPay || 687.50;
    const monthlyExpenses = this.calculateMonthlyExpenses();
    
    return {
      timestamp: new Date(),
      
      // Banking
      totalNetWorth,
      liquidAssets: 11793.19, // checking + savings
      investments: 12450.33,
      retirement: 5234.88,
      
      // Income
      weeklyGrossPay: 825.00,
      weeklyNetPay,
      monthlyProjectedIncome: weeklyNetPay * 4.33,
      yearlyProjectedIncome: weeklyNetPay * 52,
      
      // Expenses
      weeklyExpenses: 650,
      monthlyExpenses,
      necessaryExpenses: monthlyExpenses * 0.75,
      discretionaryExpenses: monthlyExpenses * 0.25,
      
      // Savings & Goals
      savingsRate: ((weeklyNetPay - 650) / weeklyNetPay) * 100,
      emergencyFundMonths: 11793.19 / (monthlyExpenses / 6),
      retirementContributions: 49.50, // weekly 401k
      goalProgress: this.calculateGoalProgress(),
      
      // Performance Impact
      performanceBonus: this.calculatePerformanceImpact(performanceData),
      careerProgressionImpact: this.calculateCareerImpact(performanceData),
      skillDevelopmentROI: this.calculateSkillROI(performanceData),
      
      // Financial Health
      overallFinancialHealth: this.calculateFinancialHealth(totalNetWorth, monthlyExpenses),
      creditScore: 742,
      debtToIncomeRatio: 0.23
    };
  }
  
  private calculateMonthlyExpenses(): number {
    return this.expenseCategories.reduce((total, category) => {
      return total + (category.actual * 4.33); // weekly to monthly
    }, 0);
  }
  
  private calculateGoalProgress(): { [goalId: string]: number } {
    const progress: { [goalId: string]: number } = {};
    
    this.financialMilestones.forEach(milestone => {
      progress[milestone.id] = (milestone.currentProgress / milestone.targetAmount) * 100;
    });
    
    return progress;
  }
  
  private calculatePerformanceImpact(performanceData: any): number {
    // Calculate how performance affects financial outcomes
    const performanceScore = performanceData?.overallRating || 85;
    return (performanceScore - 70) * 2; // Each point above 70 = $2 bonus potential
  }
  
  private calculateCareerImpact(performanceData: any): number {
    // Calculate career progression financial impact
    const careerLevel = performanceData?.level || 1;
    return careerLevel * 1000; // Each level = $1000 annual salary potential
  }
  
  private calculateSkillROI(performanceData: any): number {
    // Calculate return on investment for skill development
    const skillLevel = performanceData?.averageSkill || 45;
    return skillLevel * 50; // Each skill point = $50 annual value
  }
  
  private calculateFinancialHealth(netWorth: number, monthlyExpenses: number): number {
    const emergencyFundRatio = Math.min(100, (netWorth / (monthlyExpenses * 6)) * 100);
    const savingsRate = 15; // Assume 15% savings rate
    const debtRatio = 23; // 23% debt-to-income
    
    // Weighted financial health score
    return (emergencyFundRatio * 0.3) + (savingsRate * 0.3) + ((100 - debtRatio) * 0.4);
  }
  
  generateFinancialInsights(snapshot: FinancialSnapshot): string[] {
    const insights: string[] = [];
    
    if (snapshot.savingsRate > 20) {
      insights.push('💰 Excellent savings rate - you\'re building wealth effectively');
    } else if (snapshot.savingsRate < 10) {
      insights.push('⚠️ Low savings rate - consider reducing discretionary spending');
    }
    
    if (snapshot.emergencyFundMonths >= 6) {
      insights.push('🛡️ Emergency fund complete - excellent financial security');
    } else if (snapshot.emergencyFundMonths < 3) {
      insights.push('🚨 Build emergency fund - prioritize 3-6 months of expenses');
    }
    
    if (snapshot.overallFinancialHealth > 80) {
      insights.push('🌟 Outstanding financial health - consider advanced investment strategies');
    } else if (snapshot.overallFinancialHealth < 60) {
      insights.push('📈 Focus on debt reduction and emergency fund building');
    }
    
    if (snapshot.performanceBonus > 50) {
      insights.push('🎯 High performance is significantly boosting your income');
    }
    
    if (snapshot.skillDevelopmentROI > 2000) {
      insights.push('🎓 Your skill development is paying off with higher earning potential');
    }
    
    return insights;
  }
  
  generateWeeklyFinancialReport(snapshot: FinancialSnapshot): {
    summary: string;
    recommendations: string[];
    nextWeekFocus: string[];
  } {
    const summary = `This week you earned $${snapshot.weeklyNetPay.toLocaleString()} and spent $${snapshot.weeklyExpenses.toLocaleString()}, ` +
                   `saving $${(snapshot.weeklyNetPay - snapshot.weeklyExpenses).toLocaleString()} (${snapshot.savingsRate.toFixed(1)}% savings rate). ` +
                   `Your net worth increased to $${snapshot.totalNetWorth.toLocaleString()}.`;
    
    const recommendations: string[] = [];
    
    if (snapshot.savingsRate < 15) {
      recommendations.push('Increase savings rate to 15-20% for optimal wealth building');
    }
    if (snapshot.discretionaryExpenses > snapshot.necessaryExpenses * 0.5) {
      recommendations.push('Review discretionary spending - entertainment and lifestyle costs are high');
    }
    if (snapshot.retirementContributions < snapshot.weeklyGrossPay * 0.1) {
      recommendations.push('Consider increasing 401k contribution to maximize employer match');
    }
    
    const nextWeekFocus = [
      'Track all expenses for budget accuracy',
      'Look for opportunities to increase performance bonuses',
      'Review and optimize subscription services',
      'Continue building emergency fund',
      'Focus on skill development for career advancement'
    ];
    
    return { summary, recommendations, nextWeekFocus };
  }
  
  // Public methods
  getFinancialMilestones(): FinancialMilestone[] {
    return this.financialMilestones;
  }
  
  getExpenseCategories(): ExpenseCategory[] {
    return this.expenseCategories;
  }
  
  updateMilestoneProgress(milestoneId: string, newProgress: number): void {
    const milestone = this.financialMilestones.find(m => m.id === milestoneId);
    if (milestone) {
      milestone.currentProgress = newProgress;
    }
  }
}

export function IntegratedFinancialSystem({ 
  playerStats = {},
  gameWeek = 1,
  onFinancialUpdate
}: {
  playerStats?: any;
  gameWeek?: number;
  onFinancialUpdate?: (snapshot: FinancialSnapshot) => void;
}) {
  const [financialEngine] = useState(() => new IntegratedFinancialEngine());
  const [currentSnapshot, setCurrentSnapshot] = useState<FinancialSnapshot | null>(null);
  const [viewMode, setViewMode] = useState<'overview' | 'banking' | 'payroll' | 'budget' | 'goals'>('overview');
  const [weeklyReport, setWeeklyReport] = useState<any>(null);

  useEffect(() => {
    // Generate financial snapshot
    const snapshot = financialEngine.generateFinancialSnapshot({}, {}, playerStats);
    setCurrentSnapshot(snapshot);
    
    const report = financialEngine.generateWeeklyFinancialReport(snapshot);
    setWeeklyReport(report);
    
    if (onFinancialUpdate) {
      onFinancialUpdate(snapshot);
    }
  }, [gameWeek, playerStats, financialEngine, onFinancialUpdate]);

  const handlePaydayComplete = (payStub: any, review: any) => {
    // Update financial snapshot when payroll is processed
    const newSnapshot = financialEngine.generateFinancialSnapshot(
      { totalNetWorth: (currentSnapshot?.totalNetWorth || 0) + payStub.netPay },
      payStub,
      playerStats
    );
    setCurrentSnapshot(newSnapshot);
    
    const newReport = financialEngine.generateWeeklyFinancialReport(newSnapshot);
    setWeeklyReport(newReport);
  };

  if (!currentSnapshot) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-400"></div>
        <span className="ml-3 text-purple-300">Loading financial systems...</span>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Financial System Header */}
      <Card className="bg-gradient-to-r from-purple-900/20 to-gold-900/20 border-purple-500/50 backdrop-blur-md">
        <CardHeader>
          <CardTitle className="text-white text-2xl flex items-center gap-2">
            <Crown className="w-6 h-6 text-purple-400" />
            Integrated Financial Management System v4.0
            <Badge className="bg-purple-600/20 text-purple-300 border-purple-600 ml-2">
              COMPREHENSIVE
            </Badge>
          </CardTitle>
          <p className="text-purple-300">
            Complete financial simulation linking banking, payroll, budgeting, and career progression
          </p>
        </CardHeader>
        <CardContent>
          {/* Financial Dashboard */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-gradient-to-br from-green-600/20 to-blue-600/20 rounded-lg border border-green-500/30">
              <Wallet className="w-8 h-8 text-green-400 mx-auto mb-2" />
              <div className="text-white font-semibold">Net Worth</div>
              <div className="text-2xl text-green-400">${currentSnapshot.totalNetWorth.toLocaleString()}</div>
              <div className="text-sm text-green-300">+${((currentSnapshot.weeklyNetPay - currentSnapshot.weeklyExpenses) * 52).toLocaleString()}/year</div>
            </div>
            
            <div className="text-center p-4 bg-gradient-to-br from-blue-600/20 to-purple-600/20 rounded-lg border border-blue-500/30">
              <PiggyBank className="w-8 h-8 text-blue-400 mx-auto mb-2" />
              <div className="text-white font-semibold">Savings Rate</div>
              <div className="text-2xl text-blue-400">{currentSnapshot.savingsRate.toFixed(1)}%</div>
              <div className="text-sm text-blue-300">Target: 20%</div>
            </div>
            
            <div className="text-center p-4 bg-gradient-to-br from-purple-600/20 to-pink-600/20 rounded-lg border border-purple-500/30">
              <Shield className="w-8 h-8 text-purple-400 mx-auto mb-2" />
              <div className="text-white font-semibold">Emergency Fund</div>
              <div className="text-2xl text-purple-400">{currentSnapshot.emergencyFundMonths.toFixed(1)} mo</div>
              <div className="text-sm text-purple-300">Target: 6 months</div>
            </div>
            
            <div className="text-center p-4 bg-gradient-to-br from-yellow-600/20 to-orange-600/20 rounded-lg border border-yellow-500/30">
              <TrendingUp className="w-8 h-8 text-yellow-400 mx-auto mb-2" />
              <div className="text-white font-semibold">Financial Health</div>
              <div className="text-2xl text-yellow-400">{currentSnapshot.overallFinancialHealth.toFixed(0)}%</div>
              <div className="text-sm text-yellow-300">Excellent</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Financial Management Interface */}
      <Tabs value={viewMode} onValueChange={(value: any) => setViewMode(value)} className="w-full">
        <TabsList className="grid w-full grid-cols-5 bg-black/50 border border-purple-500/30">
          <TabsTrigger value="overview" className="data-[state=active]:bg-purple-600 data-[state=active]:text-white">
            <Eye className="w-4 h-4 mr-2" />
            Overview
          </TabsTrigger>
          <TabsTrigger value="banking" className="data-[state=active]:bg-green-600 data-[state=active]:text-white">
            <Building className="w-4 h-4 mr-2" />
            Banking
          </TabsTrigger>
          <TabsTrigger value="payroll" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white">
            <Calendar className="w-4 h-4 mr-2" />
            Payroll
          </TabsTrigger>
          <TabsTrigger value="budget" className="data-[state=active]:bg-yellow-600 data-[state=active]:text-white">
            <Calculator className="w-4 h-4 mr-2" />
            Budget
          </TabsTrigger>
          <TabsTrigger value="goals" className="data-[state=active]:bg-pink-600 data-[state=active]:text-white">
            <Target className="w-4 h-4 mr-2" />
            Goals
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="mt-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="bg-black/80 border-purple-500/50">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <BarChart3 className="w-5 h-5" />
                  Weekly Financial Summary
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {weeklyReport && (
                  <>
                    <div className="bg-gradient-to-r from-blue-600/10 to-green-600/10 p-4 rounded-lg border border-blue-500/30">
                      <h4 className="text-white font-semibold mb-2">This Week's Performance</h4>
                      <p className="text-gray-300 text-sm">{weeklyReport.summary}</p>
                    </div>
                    
                    <div>
                      <h4 className="text-yellow-400 font-semibold mb-2">💡 Financial Insights</h4>
                      <ul className="space-y-1 text-sm text-gray-300">
                        {financialEngine.generateFinancialInsights(currentSnapshot).map((insight, index) => (
                          <li key={index}>{insight}</li>
                        ))}
                      </ul>
                    </div>
                    
                    <div>
                      <h4 className="text-green-400 font-semibold mb-2">📈 Recommendations</h4>
                      <ul className="space-y-1 text-sm text-gray-300">
                        {weeklyReport.recommendations.map((rec: string, index: number) => (
                          <li key={index}>• {rec}</li>
                        ))}
                      </ul>
                    </div>
                  </>
                )}
              </CardContent>
            </Card>

            <Card className="bg-black/80 border-green-500/50">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Target className="w-5 h-5" />
                  Financial Milestones
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {financialEngine.getFinancialMilestones().slice(0, 3).map(milestone => {
                  const progress = (milestone.currentProgress / milestone.targetAmount) * 100;
                  
                  return (
                    <div key={milestone.id} className="bg-gray-800/50 p-3 rounded-lg border border-gray-600">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-white font-medium">{milestone.name}</span>
                        <Badge className={`${
                          milestone.priority === 'high' ? 'bg-red-600/20 text-red-300 border-red-600' :
                          milestone.priority === 'medium' ? 'bg-yellow-600/20 text-yellow-300 border-yellow-600' :
                          'bg-green-600/20 text-green-300 border-green-600'
                        }`}>
                          {milestone.priority}
                        </Badge>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-400">Progress</span>
                          <span className="text-purple-400">{progress.toFixed(1)}%</span>
                        </div>
                        <Progress value={progress} className="h-2 bg-gray-700" />
                        
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-400">${milestone.currentProgress.toLocaleString()}</span>
                          <span className="text-blue-400">${milestone.targetAmount.toLocaleString()}</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="banking" className="mt-6">
          <RealisticBankingSystem 
            playerStats={playerStats}
            onTransactionComplete={(transaction) => {
              console.log('Transaction completed:', transaction);
              // Update financial snapshot
            }}
          />
        </TabsContent>

        <TabsContent value="payroll" className="mt-6">
          <WeeklyPayrollSystem 
            playerStats={playerStats}
            gameWeek={gameWeek}
            onPaydayComplete={handlePaydayComplete}
          />
        </TabsContent>

        <TabsContent value="budget" className="mt-6">
          <Card className="bg-black/80 border-yellow-500/50">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Calculator className="w-5 h-5" />
                Budget Analysis
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {financialEngine.getExpenseCategories().map(category => {
                  const variance = category.actual - category.budgeted;
                  const variancePercentage = (variance / category.budgeted) * 100;
                  
                  return (
                    <div key={category.id} className="bg-gray-800/50 p-4 rounded-lg border border-gray-600">
                      <div className="flex justify-between items-center mb-3">
                        <h4 className="text-white font-semibold">{category.name}</h4>
                        <Badge className={category.type === 'necessary' ? 'bg-blue-600/20 text-blue-300 border-blue-600' : 'bg-purple-600/20 text-purple-300 border-purple-600'}>
                          {category.type}
                        </Badge>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-400">Budgeted:</span>
                          <span className="text-blue-400">${category.budgeted}/week</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-400">Actual:</span>
                          <span className={variance > 0 ? 'text-red-400' : 'text-green-400'}>
                            ${category.actual}/week
                          </span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-400">Variance:</span>
                          <span className={variance > 0 ? 'text-red-400' : 'text-green-400'}>
                            {variance > 0 ? '+' : ''}${variance} ({variancePercentage > 0 ? '+' : ''}{variancePercentage.toFixed(1)}%)
                          </span>
                        </div>
                        
                        <Progress 
                          value={Math.min(100, (category.actual / category.budgeted) * 100)} 
                          className="h-2 bg-gray-700" 
                        />
                      </div>
                      
                      <div className="mt-3 space-y-1">
                        {category.subcategories.slice(0, 3).map((sub, index) => (
                          <div key={index} className="flex justify-between text-xs text-gray-400">
                            <span>{sub.name}:</span>
                            <span>${sub.amount}/{sub.frequency}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="goals" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {financialEngine.getFinancialMilestones().map(milestone => {
              const progress = (milestone.currentProgress / milestone.targetAmount) * 100;
              const daysLeft = Math.ceil((milestone.estimatedCompletion.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));
              
              return (
                <Card key={milestone.id} className="bg-black/80 border-pink-500/50">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="text-white font-semibold">{milestone.name}</h4>
                      <Badge className={`${
                        milestone.priority === 'critical' ? 'bg-red-600/20 text-red-300 border-red-600' :
                        milestone.priority === 'high' ? 'bg-orange-600/20 text-orange-300 border-orange-600' :
                        milestone.priority === 'medium' ? 'bg-yellow-600/20 text-yellow-300 border-yellow-600' :
                        'bg-green-600/20 text-green-300 border-green-600'
                      }`}>
                        {milestone.priority}
                      </Badge>
                    </div>
                    
                    <p className="text-gray-400 text-sm mb-3">{milestone.description}</p>
                    
                    <div className="space-y-3">
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-gray-400">Progress</span>
                          <span className="text-purple-400">{progress.toFixed(1)}%</span>
                        </div>
                        <Progress value={progress} className="h-2 bg-gray-700" />
                      </div>
                      
                      <div className="grid grid-cols-2 gap-3 text-sm">
                        <div>
                          <span className="text-gray-400">Current:</span>
                          <div className="text-green-400">${milestone.currentProgress.toLocaleString()}</div>
                        </div>
                        <div>
                          <span className="text-gray-400">Target:</span>
                          <div className="text-blue-400">${milestone.targetAmount.toLocaleString()}</div>
                        </div>
                        <div>
                          <span className="text-gray-400">Days Left:</span>
                          <div className="text-yellow-400">{daysLeft}</div>
                        </div>
                        <div>
                          <span className="text-gray-400">Category:</span>
                          <div className="text-purple-400 capitalize">{milestone.category}</div>
                        </div>
                      </div>
                      
                      {milestone.rewards.financial > 0 && (
                        <div className="bg-green-600/10 p-2 rounded border border-green-500/30">
                          <div className="text-xs text-green-300">
                            💰 Completion Reward: ${milestone.rewards.financial.toLocaleString()}
                          </div>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

export default IntegratedFinancialSystem;