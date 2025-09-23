import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Button } from './ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  Calendar, DollarSign, FileText, TrendingUp, Clock,
  Award, Target, BarChart3, CheckCircle, AlertTriangle,
  Receipt, Calculator, PiggyBank, Shield, Star,
  Users, Activity, Eye, Zap, Heart
} from 'lucide-react';

// ============================================================================
// 💰 WEEKLY PAYROLL SYSTEM v3.0 - REALISTIC PAYROLL & REVIEWS 💰
// ============================================================================

interface WeeklyPerformance {
  week: number;
  startDate: Date;
  endDate: Date;
  
  // Work Metrics
  hoursScheduled: number;
  hoursWorked: number;
  overtimeHours: number;
  lateArrivals: number;
  earlyDepartures: number;
  
  // Performance Metrics
  guestSatisfactionScore: number;
  problemsResolved: number;
  complaintsReceived: number;
  complimentsReceived: number;
  upsellsAchieved: number;
  
  // Skill Demonstrations
  skillsImproved: { skill: string; improvement: number }[];
  trainingCompleted: string[];
  mentorshipProvided: number; // hours spent mentoring others
  
  // Team Collaboration
  teamworkRating: number;
  helpedColleagues: number;
  initiativesTaken: string[];
  
  // Overall Ratings
  managerRating: number;
  peerRating: number;
  guestRating: number;
  overallGrade: 'A+' | 'A' | 'B+' | 'B' | 'C+' | 'C' | 'D' | 'F';
}

interface PayStub {
  id: string;
  employeeInfo: {
    name: string;
    employeeId: string;
    department: string;
    position: string;
    hireDate: Date;
  };
  
  payPeriod: {
    startDate: Date;
    endDate: Date;
    payDate: Date;
    weekNumber: number;
  };
  
  earnings: {
    regularHours: number;
    regularRate: number;
    regularPay: number;
    
    overtimeHours: number;
    overtimeRate: number;
    overtimePay: number;
    
    bonuses: Array<{
      type: 'performance' | 'attendance' | 'customer_service' | 'teamwork' | 'innovation';
      amount: number;
      description: string;
    }>;
    
    grossPay: number;
  };
  
  deductions: {
    federalTax: { rate: number; amount: number };
    stateTax: { rate: number; amount: number };
    socialSecurity: { rate: number; amount: number };
    medicare: { rate: number; amount: number };
    
    benefits: {
      healthInsurance: number;
      dentalInsurance: number;
      visionInsurance: number;
      lifeInsurance: number;
    };
    
    retirement: {
      employee401k: number;
      employerMatch: number;
    };
    
    other: Array<{
      name: string;
      amount: number;
      description: string;
    }>;
    
    totalDeductions: number;
  };
  
  netPay: number;
  
  yearToDate: {
    grossPay: number;
    totalDeductions: number;
    netPay: number;
    federalTaxWithheld: number;
    stateTaxWithheld: number;
    socialSecurityWithheld: number;
    medicareWithheld: number;
  };
}

interface WeeklyReview {
  week: number;
  reviewDate: Date;
  reviewer: string;
  
  performanceMetrics: {
    punctuality: { score: number; notes: string };
    productivity: { score: number; notes: string };
    customerService: { score: number; notes: string };
    teamwork: { score: number; notes: string };
    initiative: { score: number; notes: string };
    professionalism: { score: number; notes: string };
  };
  
  highlights: string[];
  areasForImprovement: string[];
  goals: string[];
  
  managerComments: string;
  employeeComments?: string;
  
  overallRating: number;
  grade: 'A+' | 'A' | 'B+' | 'B' | 'C+' | 'C' | 'D' | 'F';
  
  developmentPlan: {
    trainingRecommended: string[];
    skillFocus: string[];
    nextReviewGoals: string[];
  };
  
  compensationChanges?: {
    salaryIncrease?: number;
    bonusEligibility?: string[];
    promotionConsideration?: boolean;
  };
}

class WeeklyPayrollEngine {
  private currentWeek: number = 1;
  private payrollHistory: PayStub[] = [];
  private reviewHistory: WeeklyReview[] = [];
  private baseHourlyRate: number = 16.50;
  private currentPosition: string = 'Front Desk Associate';
  
  generateWeeklyPayStub(performance: WeeklyPerformance, playerStats: any): PayStub {
    const payPeriodStart = new Date();
    payPeriodStart.setDate(payPeriodStart.getDate() - 7);
    
    const payPeriodEnd = new Date();
    const payDate = new Date();
    payDate.setDate(payDate.getDate() + 2); // Pay on Friday for previous week
    
    // Calculate earnings
    const regularPay = performance.hoursWorked * this.baseHourlyRate;
    const overtimePay = performance.overtimeHours * (this.baseHourlyRate * 1.5);
    
    // Calculate performance bonuses
    const bonuses = this.calculatePerformanceBonuses(performance, playerStats);
    const totalBonuses = bonuses.reduce((sum, bonus) => sum + bonus.amount, 0);
    
    const grossPay = regularPay + overtimePay + totalBonuses;
    
    // Calculate deductions
    const deductions = this.calculateDeductions(grossPay);
    const netPay = grossPay - deductions.totalDeductions;
    
    // Update YTD totals
    const previousYTD = this.getYearToDateTotals();
    
    const payStub: PayStub = {
      id: `paystub_week_${this.currentWeek}`,
      employeeInfo: {
        name: 'Hotel Professional',
        employeeId: 'EMP001',
        department: 'Front Office',
        position: this.currentPosition,
        hireDate: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000) // 90 days ago
      },
      payPeriod: {
        startDate: payPeriodStart,
        endDate: payPeriodEnd,
        payDate: payDate,
        weekNumber: this.currentWeek
      },
      earnings: {
        regularHours: performance.hoursWorked,
        regularRate: this.baseHourlyRate,
        regularPay: regularPay,
        overtimeHours: performance.overtimeHours,
        overtimeRate: this.baseHourlyRate * 1.5,
        overtimePay: overtimePay,
        bonuses: bonuses,
        grossPay: grossPay
      },
      deductions: deductions,
      netPay: netPay,
      yearToDate: {
        grossPay: previousYTD.grossPay + grossPay,
        totalDeductions: previousYTD.totalDeductions + deductions.totalDeductions,
        netPay: previousYTD.netPay + netPay,
        federalTaxWithheld: previousYTD.federalTaxWithheld + deductions.federalTax.amount,
        stateTaxWithheld: previousYTD.stateTaxWithheld + deductions.stateTax.amount,
        socialSecurityWithheld: previousYTD.socialSecurityWithheld + deductions.socialSecurity.amount,
        medicareWithheld: previousYTD.medicareWithheld + deductions.medicare.amount
      }
    };
    
    this.payrollHistory.push(payStub);
    this.currentWeek++;
    
    return payStub;
  }
  
  generateWeeklyReview(performance: WeeklyPerformance, playerStats: any): WeeklyReview {
    const review: WeeklyReview = {
      week: this.currentWeek,
      reviewDate: new Date(),
      reviewer: 'Marcus Chen - Night Manager',
      
      performanceMetrics: {
        punctuality: {
          score: Math.max(0, 100 - (performance.lateArrivals * 10) - (performance.earlyDepartures * 5)),
          notes: performance.lateArrivals > 0 ? 'Work on consistent arrival times' : 'Excellent punctuality this week'
        },
        productivity: {
          score: Math.min(100, (performance.hoursWorked / performance.hoursScheduled) * 100),
          notes: performance.hoursWorked >= performance.hoursScheduled ? 'Met all scheduled hours' : 'Missed some scheduled time'
        },
        customerService: {
          score: Math.max(0, performance.guestSatisfactionScore - (performance.complaintsReceived * 5) + (performance.complimentsReceived * 10)),
          notes: performance.complimentsReceived > 3 ? 'Outstanding guest feedback!' : 'Continue focusing on guest satisfaction'
        },
        teamwork: {
          score: performance.teamworkRating,
          notes: performance.helpedColleagues > 2 ? 'Great team collaboration' : 'Look for more opportunities to help teammates'
        },
        initiative: {
          score: Math.min(100, performance.initiativesTaken.length * 20 + performance.mentorshipProvided * 5),
          notes: performance.initiativesTaken.length > 0 ? 'Showed excellent initiative' : 'Take more initiative in problem-solving'
        },
        professionalism: {
          score: Math.min(100, playerStats.performance || 75),
          notes: 'Maintains professional demeanor and appearance'
        }
      },
      
      highlights: this.generateHighlights(performance),
      areasForImprovement: this.generateImprovementAreas(performance),
      goals: this.generateWeeklyGoals(performance),
      
      managerComments: this.generateManagerComments(performance),
      
      overallRating: this.calculateOverallRating(performance),
      grade: this.calculateGrade(performance),
      
      developmentPlan: {
        trainingRecommended: this.recommendTraining(performance),
        skillFocus: this.identifySkillFocus(performance),
        nextReviewGoals: this.setNextWeekGoals(performance)
      },
      
      compensationChanges: this.evaluateCompensationChanges(performance)
    };
    
    this.reviewHistory.push(review);
    return review;
  }
  
  private calculatePerformanceBonuses(performance: WeeklyPerformance, playerStats: any): PayStub['earnings']['bonuses'] {
    const bonuses: PayStub['earnings']['bonuses'] = [];
    
    // Attendance Bonus
    if (performance.lateArrivals === 0 && performance.earlyDepartures === 0) {
      bonuses.push({
        type: 'attendance',
        amount: 25,
        description: 'Perfect Attendance Bonus'
      });
    }
    
    // Customer Service Excellence
    if (performance.guestSatisfactionScore > 90) {
      bonuses.push({
        type: 'customer_service',
        amount: 50,
        description: 'Customer Service Excellence Bonus'
      });
    }
    
    // Performance Bonus
    if (performance.overallGrade === 'A+' || performance.overallGrade === 'A') {
      bonuses.push({
        type: 'performance',
        amount: 75,
        description: 'Outstanding Performance Bonus'
      });
    }
    
    // Teamwork Bonus
    if (performance.helpedColleagues > 3) {
      bonuses.push({
        type: 'teamwork',
        amount: 30,
        description: 'Team Collaboration Bonus'
      });
    }
    
    // Innovation Bonus
    if (performance.initiativesTaken.length > 2) {
      bonuses.push({
        type: 'innovation',
        amount: 40,
        description: 'Initiative and Innovation Bonus'
      });
    }
    
    return bonuses;
  }
  
  private calculateDeductions(grossPay: number): PayStub['deductions'] {
    // Federal tax (simplified progressive rate)
    const federalTaxRate = grossPay > 1000 ? 0.22 : grossPay > 500 ? 0.12 : 0.10;
    const federalTax = grossPay * federalTaxRate;
    
    // State tax (varies by state, using average)
    const stateTaxRate = 0.05;
    const stateTax = grossPay * stateTaxRate;
    
    // Social Security (6.2% up to wage base)
    const socialSecurityRate = 0.062;
    const socialSecurity = grossPay * socialSecurityRate;
    
    // Medicare (1.45%)
    const medicareRate = 0.0145;
    const medicare = grossPay * medicareRate;
    
    // Benefits
    const healthInsurance = 45.50;
    const dentalInsurance = 12.00;
    const visionInsurance = 8.50;
    const lifeInsurance = 5.25;
    
    // 401k contribution (6% with 3% employer match)
    const employee401k = grossPay * 0.06;
    const employerMatch = grossPay * 0.03;
    
    const totalDeductions = federalTax + stateTax + socialSecurity + medicare + 
                           healthInsurance + dentalInsurance + visionInsurance + lifeInsurance + employee401k;
    
    return {
      federalTax: { rate: federalTaxRate, amount: federalTax },
      stateTax: { rate: stateTaxRate, amount: stateTax },
      socialSecurity: { rate: socialSecurityRate, amount: socialSecurity },
      medicare: { rate: medicareRate, amount: medicare },
      benefits: {
        healthInsurance,
        dentalInsurance,
        visionInsurance,
        lifeInsurance
      },
      retirement: {
        employee401k,
        employerMatch
      },
      other: [],
      totalDeductions
    };
  }
  
  private getYearToDateTotals(): PayStub['yearToDate'] {
    if (this.payrollHistory.length === 0) {
      return {
        grossPay: 0,
        totalDeductions: 0,
        netPay: 0,
        federalTaxWithheld: 0,
        stateTaxWithheld: 0,
        socialSecurityWithheld: 0,
        medicareWithheld: 0
      };
    }
    
    return this.payrollHistory.reduce((ytd, stub) => ({
      grossPay: ytd.grossPay + stub.earnings.grossPay,
      totalDeductions: ytd.totalDeductions + stub.deductions.totalDeductions,
      netPay: ytd.netPay + stub.netPay,
      federalTaxWithheld: ytd.federalTaxWithheld + stub.deductions.federalTax.amount,
      stateTaxWithheld: ytd.stateTaxWithheld + stub.deductions.stateTax.amount,
      socialSecurityWithheld: ytd.socialSecurityWithheld + stub.deductions.socialSecurity.amount,
      medicareWithheld: ytd.medicareWithheld + stub.deductions.medicare.amount
    }), {
      grossPay: 0,
      totalDeductions: 0,
      netPay: 0,
      federalTaxWithheld: 0,
      stateTaxWithheld: 0,
      socialSecurityWithheld: 0,
      medicareWithheld: 0
    });
  }
  
  private generateHighlights(performance: WeeklyPerformance): string[] {
    const highlights: string[] = [];
    
    if (performance.guestSatisfactionScore > 95) {
      highlights.push('🌟 Exceptional guest satisfaction ratings');
    }
    if (performance.complimentsReceived > 5) {
      highlights.push('👏 Multiple guest compliments received');
    }
    if (performance.problemsResolved > 10) {
      highlights.push('🔧 Excellent problem-solving performance');
    }
    if (performance.mentorshipProvided > 2) {
      highlights.push('👨‍🏫 Outstanding mentorship and training support');
    }
    if (performance.initiativesTaken.length > 2) {
      highlights.push('💡 Demonstrated exceptional initiative');
    }
    if (performance.overtimeHours === 0 && performance.hoursWorked >= performance.hoursScheduled) {
      highlights.push('⏰ Perfect time management');
    }
    
    return highlights.length > 0 ? highlights : ['Consistent professional performance'];
  }
  
  private generateImprovementAreas(performance: WeeklyPerformance): string[] {
    const areas: string[] = [];
    
    if (performance.lateArrivals > 0) {
      areas.push('🕐 Focus on punctual arrival times');
    }
    if (performance.complaintsReceived > 2) {
      areas.push('🎯 Work on preventing guest complaints');
    }
    if (performance.teamworkRating < 80) {
      areas.push('🤝 Enhance team collaboration');
    }
    if (performance.guestSatisfactionScore < 85) {
      areas.push('😊 Improve guest satisfaction techniques');
    }
    
    return areas.length > 0 ? areas : ['Continue maintaining excellent standards'];
  }
  
  private generateWeeklyGoals(performance: WeeklyPerformance): string[] {
    return [
      'Maintain 95%+ guest satisfaction rating',
      'Complete all scheduled training modules',
      'Assist at least 3 colleagues with challenges',
      'Identify and implement one process improvement',
      'Achieve zero guest complaints'
    ];
  }
  
  private generateManagerComments(performance: WeeklyPerformance): string {
    if (performance.overallGrade === 'A+') {
      return "Outstanding work this week! Your dedication to excellence and guest satisfaction is exemplary. You're showing real leadership potential and making a significant impact on our team's success.";
    } else if (performance.overallGrade === 'A') {
      return "Excellent performance this week. You consistently deliver high-quality service and demonstrate strong professional skills. Keep up the great work!";
    } else if (performance.overallGrade === 'B+' || performance.overallGrade === 'B') {
      return "Good work this week. You're meeting expectations and showing steady improvement. Focus on the development areas we discussed to reach the next level.";
    } else {
      return "This week shows room for improvement. Let's work together on the areas identified in your development plan. I'm confident you can reach your potential with focused effort.";
    }
  }
  
  private calculateOverallRating(performance: WeeklyPerformance): number {
    const metrics = [
      performance.guestSatisfactionScore,
      Math.max(0, 100 - (performance.lateArrivals * 10)),
      Math.min(100, (performance.problemsResolved / 5) * 100),
      performance.teamworkRating,
      Math.min(100, performance.initiativesTaken.length * 25)
    ];
    
    return metrics.reduce((sum, metric) => sum + metric, 0) / metrics.length;
  }
  
  private calculateGrade(performance: WeeklyPerformance): WeeklyReview['grade'] {
    const rating = this.calculateOverallRating(performance);
    
    if (rating >= 97) return 'A+';
    if (rating >= 93) return 'A';
    if (rating >= 87) return 'B+';
    if (rating >= 83) return 'B';
    if (rating >= 77) return 'C+';
    if (rating >= 70) return 'C';
    if (rating >= 60) return 'D';
    return 'F';
  }
  
  private recommendTraining(performance: WeeklyPerformance): string[] {
    const training: string[] = [];
    
    if (performance.guestSatisfactionScore < 85) {
      training.push('Advanced Customer Service Techniques');
    }
    if (performance.complaintsReceived > 1) {
      training.push('Conflict Resolution and De-escalation');
    }
    if (performance.teamworkRating < 80) {
      training.push('Team Collaboration and Communication');
    }
    if (performance.upsellsAchieved < 3) {
      training.push('Sales Techniques and Revenue Optimization');
    }
    
    return training.length > 0 ? training : ['Leadership Development Program'];
  }
  
  private identifySkillFocus(performance: WeeklyPerformance): string[] {
    const skills: string[] = [];
    
    if (performance.problemsResolved < 5) skills.push('Problem Solving');
    if (performance.guestSatisfactionScore < 90) skills.push('Guest Relations');
    if (performance.teamworkRating < 85) skills.push('Team Leadership');
    if (performance.initiativesTaken.length < 2) skills.push('Proactive Thinking');
    
    return skills.length > 0 ? skills : ['Advanced Hospitality Management'];
  }
  
  private setNextWeekGoals(performance: WeeklyPerformance): string[] {
    return [
      'Achieve 95%+ guest satisfaction',
      'Zero tardiness or early departures',
      'Complete 2 training modules',
      'Mentor 1 new team member',
      'Implement 1 process improvement'
    ];
  }
  
  private evaluateCompensationChanges(performance: WeeklyPerformance): WeeklyReview['compensationChanges'] {
    if (performance.overallGrade === 'A+' && this.currentWeek % 4 === 0) {
      return {
        salaryIncrease: 0.50, // $0.50/hour raise
        bonusEligibility: ['Quarterly Excellence Bonus'],
        promotionConsideration: true
      };
    } else if (performance.overallGrade === 'A' && this.currentWeek % 8 === 0) {
      return {
        salaryIncrease: 0.25,
        bonusEligibility: ['Performance Recognition'],
        promotionConsideration: false
      };
    }
    
    return undefined;
  }
  
  // Public methods
  getPayrollHistory(): PayStub[] {
    return this.payrollHistory;
  }
  
  getReviewHistory(): WeeklyReview[] {
    return this.reviewHistory;
  }
  
  getCurrentWeek(): number {
    return this.currentWeek;
  }
  
  getHourlyRate(): number {
    return this.baseHourlyRate;
  }
  
  updateHourlyRate(newRate: number): void {
    this.baseHourlyRate = newRate;
  }
  
  updatePosition(newPosition: string): void {
    this.currentPosition = newPosition;
  }
}

export function WeeklyPayrollSystem({ 
  onPaydayComplete,
  playerStats = {},
  gameWeek = 1 
}: { 
  onPaydayComplete?: (payStub: PayStub, review: WeeklyReview) => void;
  playerStats?: any;
  gameWeek?: number;
}) {
  const [payrollEngine] = useState(() => new WeeklyPayrollEngine());
  const [currentPayStub, setCurrentPayStub] = useState<PayStub | null>(null);
  const [currentReview, setCurrentReview] = useState<WeeklyReview | null>(null);
  const [showPayday, setShowPayday] = useState(false);
  const [viewMode, setViewMode] = useState<'current' | 'history' | 'review'>('current');

  // Simulate weekly payroll processing
  useEffect(() => {
    const processWeeklyPayroll = () => {
      // Generate realistic weekly performance
      const weeklyPerformance: WeeklyPerformance = {
        week: gameWeek,
        startDate: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
        endDate: new Date(),
        hoursScheduled: 40,
        hoursWorked: 38 + Math.floor(Math.random() * 4),
        overtimeHours: Math.random() > 0.7 ? Math.floor(Math.random() * 8) : 0,
        lateArrivals: Math.random() > 0.8 ? Math.floor(Math.random() * 2) : 0,
        earlyDepartures: Math.random() > 0.9 ? 1 : 0,
        guestSatisfactionScore: 85 + Math.floor(Math.random() * 15),
        problemsResolved: Math.floor(Math.random() * 8) + 3,
        complaintsReceived: Math.random() > 0.7 ? Math.floor(Math.random() * 3) : 0,
        complimentsReceived: Math.floor(Math.random() * 6) + 1,
        upsellsAchieved: Math.floor(Math.random() * 5),
        skillsImproved: [
          { skill: 'hospitality', improvement: Math.floor(Math.random() * 5) + 1 },
          { skill: 'communication', improvement: Math.floor(Math.random() * 3) + 1 }
        ],
        trainingCompleted: Math.random() > 0.5 ? ['Customer Service Excellence'] : [],
        mentorshipProvided: Math.random() > 0.6 ? Math.floor(Math.random() * 4) + 1 : 0,
        teamworkRating: 80 + Math.floor(Math.random() * 20),
        helpedColleagues: Math.floor(Math.random() * 5) + 1,
        initiativesTaken: Math.random() > 0.5 ? ['Process Improvement', 'Guest Experience Enhancement'] : ['Process Improvement'],
        managerRating: 85 + Math.floor(Math.random() * 15),
        peerRating: 80 + Math.floor(Math.random() * 20),
        guestRating: 88 + Math.floor(Math.random() * 12),
        overallGrade: 'A'
      };
      
      const payStub = payrollEngine.generateWeeklyPayStub(weeklyPerformance, playerStats);
      const review = payrollEngine.generateWeeklyReview(weeklyPerformance, playerStats);
      
      setCurrentPayStub(payStub);
      setCurrentReview(review);
      setShowPayday(true);
      
      if (onPaydayComplete) {
        onPaydayComplete(payStub, review);
      }
    };

    // Process payroll every 30 seconds for demo (represents weekly in game time)
    const interval = setInterval(processWeeklyPayroll, 30000);
    
    // Process first payroll immediately
    processWeeklyPayroll();
    
    return () => clearInterval(interval);
  }, [gameWeek, playerStats, payrollEngine, onPaydayComplete]);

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

  if (showPayday && currentPayStub && currentReview) {
    return (
      <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
        <Card className="w-full max-w-4xl bg-gradient-to-br from-green-900/90 to-blue-900/90 border-green-500/50 backdrop-blur-md">
          <CardHeader className="text-center">
            <CardTitle className="text-white text-3xl flex items-center justify-center gap-2">
              <DollarSign className="w-8 h-8 text-green-400" />
              🎉 PAYDAY! 🎉
            </CardTitle>
            <p className="text-green-300 text-lg">
              Week {currentPayStub.payPeriod.weekNumber} • {currentPayStub.payPeriod.payDate.toLocaleDateString()}
            </p>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="text-center">
              <div className="text-5xl text-green-400 font-bold mb-2">
                ${currentPayStub.netPay.toLocaleString()}
              </div>
              <Badge className="bg-green-600/20 text-green-300 border-green-600 text-lg px-4 py-2">
                Net Pay Deposited
              </Badge>
            </div>
            
            {/* Performance Summary */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-gradient-to-r from-blue-600/10 to-purple-600/10 p-4 rounded-lg border border-blue-500/30">
                <h3 className="text-white font-semibold mb-3 flex items-center gap-2">
                  <Award className="w-5 h-5" />
                  Weekly Performance
                </h3>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Overall Grade:</span>
                    <span className={`font-bold text-2xl ${getGradeColor(currentReview.grade)}`}>
                      {currentReview.grade}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Rating:</span>
                    <span className="text-blue-400">{currentReview.overallRating.toFixed(1)}%</span>
                  </div>
                  <Progress value={currentReview.overallRating} className="h-2 bg-gray-700" />
                </div>
              </div>
              
              <div className="bg-gradient-to-r from-green-600/10 to-yellow-600/10 p-4 rounded-lg border border-green-500/30">
                <h3 className="text-white font-semibold mb-3 flex items-center gap-2">
                  <Receipt className="w-5 h-5" />
                  Earnings Breakdown
                </h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Regular Pay:</span>
                    <span className="text-green-400">${currentPayStub.earnings.regularPay.toFixed(2)}</span>
                  </div>
                  {currentPayStub.earnings.overtimePay > 0 && (
                    <div className="flex justify-between">
                      <span className="text-gray-400">Overtime Pay:</span>
                      <span className="text-blue-400">${currentPayStub.earnings.overtimePay.toFixed(2)}</span>
                    </div>
                  )}
                  {currentPayStub.earnings.bonuses.map((bonus, index) => (
                    <div key={index} className="flex justify-between">
                      <span className="text-gray-400">{bonus.description}:</span>
                      <span className="text-purple-400">${bonus.amount.toFixed(2)}</span>
                    </div>
                  ))}
                  <div className="border-t border-gray-600 pt-2 flex justify-between font-semibold">
                    <span className="text-white">Gross Pay:</span>
                    <span className="text-green-400">${currentPayStub.earnings.grossPay.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Total Deductions:</span>
                    <span className="text-red-400">-${currentPayStub.deductions.totalDeductions.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Weekly Highlights */}
            <div className="bg-gradient-to-r from-purple-600/10 to-pink-600/10 p-4 rounded-lg border border-purple-500/30">
              <h3 className="text-white font-semibold mb-3 flex items-center gap-2">
                <Star className="w-5 h-5" />
                Week {currentReview.week} Highlights
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="text-green-400 font-medium mb-2">🌟 Achievements</h4>
                  <ul className="space-y-1 text-sm text-gray-300">
                    {currentReview.highlights.map((highlight, index) => (
                      <li key={index}>{highlight}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="text-yellow-400 font-medium mb-2">🎯 Next Week Goals</h4>
                  <ul className="space-y-1 text-sm text-gray-300">
                    {currentReview.goals.slice(0, 3).map((goal, index) => (
                      <li key={index}>{goal}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
            
            <div className="text-center">
              <Button 
                onClick={() => setShowPayday(false)}
                className="bg-gradient-to-r from-green-600 to-blue-600 text-white px-8 py-3"
                size="lg"
              >
                <CheckCircle className="w-5 h-5 mr-2" />
                Continue Working
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Payroll System Header */}
      <Card className="bg-gradient-to-r from-blue-900/20 to-green-900/20 border-blue-500/50 backdrop-blur-md">
        <CardHeader>
          <CardTitle className="text-white text-2xl flex items-center gap-2">
            <Calendar className="w-6 h-6 text-blue-400" />
            Weekly Payroll System v3.0
            <Badge className="bg-blue-600/20 text-blue-300 border-blue-600 ml-2">
              AUTOMATED
            </Badge>
          </CardTitle>
          <p className="text-blue-300">
            Comprehensive payroll processing with performance reviews and career tracking
          </p>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center">
              <Clock className="w-8 h-8 text-blue-400 mx-auto mb-2" />
              <div className="text-white font-semibold">Current Week</div>
              <div className="text-2xl text-blue-400">{payrollEngine.getCurrentWeek()}</div>
            </div>
            <div className="text-center">
              <DollarSign className="w-8 h-8 text-green-400 mx-auto mb-2" />
              <div className="text-white font-semibold">Hourly Rate</div>
              <div className="text-2xl text-green-400">${payrollEngine.getHourlyRate()}</div>
            </div>
            <div className="text-center">
              <FileText className="w-8 h-8 text-purple-400 mx-auto mb-2" />
              <div className="text-white font-semibold">Pay Stubs</div>
              <div className="text-2xl text-purple-400">{payrollEngine.getPayrollHistory().length}</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Payroll Interface */}
      <Tabs value={viewMode} onValueChange={(value: any) => setViewMode(value)} className="w-full">
        <TabsList className="grid w-full grid-cols-3 bg-black/50 border border-blue-500/30">
          <TabsTrigger value="current" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white">
            <Calendar className="w-4 h-4 mr-2" />
            Current Week
          </TabsTrigger>
          <TabsTrigger value="history" className="data-[state=active]:bg-green-600 data-[state=active]:text-white">
            <FileText className="w-4 h-4 mr-2" />
            Pay History
          </TabsTrigger>
          <TabsTrigger value="review" className="data-[state=active]:bg-purple-600 data-[state=active]:text-white">
            <Award className="w-4 h-4 mr-2" />
            Performance Reviews
          </TabsTrigger>
        </TabsList>

        <TabsContent value="current" className="mt-6">
          <Card className="bg-black/80 border-blue-500/50">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Activity className="w-5 h-5" />
                Week {payrollEngine.getCurrentWeek()} Progress
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="text-center p-4 bg-gradient-to-br from-blue-600/20 to-purple-600/20 rounded-lg border border-blue-500/30">
                  <Clock className="w-6 h-6 text-blue-400 mx-auto mb-2" />
                  <div className="text-white font-semibold">Hours This Week</div>
                  <div className="text-2xl text-blue-400">32/40</div>
                  <Progress value={80} className="h-2 bg-gray-700 mt-2" />
                </div>
                
                <div className="text-center p-4 bg-gradient-to-br from-green-600/20 to-blue-600/20 rounded-lg border border-green-500/30">
                  <Heart className="w-6 h-6 text-green-400 mx-auto mb-2" />
                  <div className="text-white font-semibold">Guest Satisfaction</div>
                  <div className="text-2xl text-green-400">94%</div>
                  <Progress value={94} className="h-2 bg-gray-700 mt-2" />
                </div>
                
                <div className="text-center p-4 bg-gradient-to-br from-purple-600/20 to-pink-600/20 rounded-lg border border-purple-500/30">
                  <Target className="w-6 h-6 text-purple-400 mx-auto mb-2" />
                  <div className="text-white font-semibold">Performance</div>
                  <div className="text-2xl text-purple-400">A</div>
                  <Badge className="bg-green-600/20 text-green-300 border-green-600 mt-1">
                    Excellent
                  </Badge>
                </div>
                
                <div className="text-center p-4 bg-gradient-to-br from-yellow-600/20 to-orange-600/20 rounded-lg border border-yellow-500/30">
                  <Calculator className="w-6 h-6 text-yellow-400 mx-auto mb-2" />
                  <div className="text-white font-semibold">Projected Pay</div>
                  <div className="text-2xl text-yellow-400">$687</div>
                  <div className="text-sm text-gray-400">Est. net pay</div>
                </div>
              </div>
              
              <div className="bg-gradient-to-r from-blue-600/10 to-green-600/10 p-4 rounded-lg border border-blue-500/30">
                <h4 className="text-white font-semibold mb-3">Week in Review</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <h5 className="text-green-400 font-medium mb-2">This Week's Wins</h5>
                    <ul className="space-y-1 text-gray-300">
                      <li>• Resolved 8 guest issues successfully</li>
                      <li>• Received 4 guest compliments</li>
                      <li>• Helped train new team member</li>
                      <li>• Implemented check-in efficiency improvement</li>
                    </ul>
                  </div>
                  <div>
                    <h5 className="text-blue-400 font-medium mb-2">Next Week's Focus</h5>
                    <ul className="space-y-1 text-gray-300">
                      <li>• Complete advanced customer service training</li>
                      <li>• Achieve 95%+ guest satisfaction</li>
                      <li>• Mentor 2 new team members</li>
                      <li>• Zero guest complaints target</li>
                    </ul>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="history" className="mt-6">
          <Card className="bg-black/80 border-green-500/50">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <FileText className="w-5 h-5" />
                Payroll History
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {payrollEngine.getPayrollHistory().map((stub, index) => (
                  <div key={stub.id} className="p-4 bg-gray-800/50 rounded-lg border border-gray-600">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <div className="text-white font-semibold">
                          Week {stub.payPeriod.weekNumber} - {stub.payPeriod.payDate.toLocaleDateString()}
                        </div>
                        <div className="text-gray-400 text-sm">
                          {stub.earnings.regularHours}h regular + {stub.earnings.overtimeHours}h overtime
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl text-green-400 font-bold">
                          ${stub.netPay.toLocaleString()}
                        </div>
                        <div className="text-sm text-gray-400">
                          Gross: ${stub.earnings.grossPay.toLocaleString()}
                        </div>
                      </div>
                    </div>
                    
                    {stub.earnings.bonuses.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {stub.earnings.bonuses.map((bonus, bonusIndex) => (
                          <Badge key={bonusIndex} className="bg-purple-600/20 text-purple-300 border-purple-600">
                            {bonus.description}: +${bonus.amount}
                          </Badge>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="review" className="mt-6">
          <div className="space-y-6">
            {payrollEngine.getReviewHistory().map((review, index) => (
              <Card key={index} className="bg-black/80 border-purple-500/50">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <Award className="w-5 h-5" />
                    Week {review.week} Performance Review
                    <Badge className={`ml-2 ${getGradeColor(review.grade)} border-current`} variant="outline">
                      Grade: {review.grade}
                    </Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {Object.entries(review.performanceMetrics).map(([metric, data]) => (
                      <div key={metric} className="bg-gray-800/50 p-3 rounded-lg">
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-gray-400 capitalize text-sm">{metric.replace(/([A-Z])/g, ' $1')}</span>
                          <span className="text-blue-400 font-semibold">{data.score}%</span>
                        </div>
                        <Progress value={data.score} className="h-2 bg-gray-700 mb-2" />
                        <div className="text-xs text-gray-300">{data.notes}</div>
                      </div>
                    ))}
                  </div>
                  
                  <div className="bg-gradient-to-r from-blue-600/10 to-purple-600/10 p-4 rounded-lg border border-blue-500/30">
                    <h4 className="text-white font-semibold mb-2">Manager Comments</h4>
                    <p className="text-gray-300 text-sm italic">"{review.managerComments}"</p>
                  </div>
                  
                  {review.compensationChanges && (
                    <div className="bg-gradient-to-r from-green-600/10 to-yellow-600/10 p-4 rounded-lg border border-green-500/30">
                      <h4 className="text-green-400 font-semibold mb-2 flex items-center gap-2">
                        <TrendingUp className="w-4 h-4" />
                        Compensation Changes
                      </h4>
                      {review.compensationChanges.salaryIncrease && (
                        <div className="text-green-300">
                          🎉 Hourly rate increase: +${review.compensationChanges.salaryIncrease}/hour
                        </div>
                      )}
                      {review.compensationChanges.promotionConsideration && (
                        <div className="text-yellow-300">
                          🌟 Under consideration for promotion
                        </div>
                      )}
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

export default WeeklyPayrollSystem;