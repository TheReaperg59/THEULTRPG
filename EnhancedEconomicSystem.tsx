import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Button } from './ui/button';
import { 
  TrendingUp, TrendingDown, DollarSign, BarChart3, 
  Building, Users, Calendar, MapPin, AlertTriangle,
  Zap, Target, Activity, Clock, Star
} from 'lucide-react';

// ============================================================================
// 💰 ENHANCED ECONOMIC SIMULATION SYSTEM v2.0 💰
// ============================================================================

interface MarketCondition {
  id: string;
  name: string;
  type: 'seasonal' | 'event' | 'economic' | 'local' | 'global';
  impact: number; // -100 to +100
  duration: number; // days
  description: string;
  affectedMetrics: ('demand' | 'pricing' | 'competition' | 'costs' | 'satisfaction')[];
}

interface EconomicMetrics {
  // Market Dynamics
  localDemand: number; // 0-100
  regionalDemand: number;
  seasonalMultiplier: number; // 0.5 - 2.0
  competitorPricing: number; // average competitor rate
  marketShare: number; // 0-100%
  
  // Financial Performance
  revenue: number;
  costs: number;
  profit: number;
  profitMargin: number;
  occupancyRate: number;
  averageDailyRate: number;
  revenuePer: number; // RevPAR - Revenue Per Available Room
  
  // External Factors
  economicHealth: number; // 0-100
  inflationRate: number;
  unemploymentRate: number;
  tourismIndex: number;
  businessTravelIndex: number;
  
  // Predictive Indicators
  bookingTrend: 'increasing' | 'stable' | 'decreasing';
  demandForecast: number[]; // next 30 days
  pricingOptimization: {
    recommendedRate: number;
    confidence: number;
    reasoning: string;
  };
}

interface LocalEvent {
  id: string;
  name: string;
  type: 'conference' | 'festival' | 'sports' | 'weather' | 'construction' | 'emergency';
  startDate: Date;
  endDate: Date;
  impact: {
    demand: number;
    pricing: number;
    competition: number;
  };
  description: string;
  attendees?: number;
}

class EconomicSimulationEngine {
  private baseMetrics: EconomicMetrics;
  private activeConditions: MarketCondition[] = [];
  private localEvents: LocalEvent[] = [];
  private historicalData: Array<{ date: Date; metrics: Partial<EconomicMetrics> }> = [];
  
  constructor() {
    this.baseMetrics = this.initializeBaseMetrics();
    this.generateInitialConditions();
    this.generateLocalEvents();
  }
  
  private initializeBaseMetrics(): EconomicMetrics {
    return {
      localDemand: 75,
      regionalDemand: 68,
      seasonalMultiplier: 1.0,
      competitorPricing: 150,
      marketShare: 12,
      revenue: 45000,
      costs: 32000,
      profit: 13000,
      profitMargin: 28.9,
      occupancyRate: 78,
      averageDailyRate: 165,
      revenuePer: 128.7,
      economicHealth: 72,
      inflationRate: 3.2,
      unemploymentRate: 4.1,
      tourismIndex: 82,
      businessTravelIndex: 76,
      bookingTrend: 'stable',
      demandForecast: Array.from({ length: 30 }, (_, i) => 
        70 + Math.sin(i / 7) * 15 + Math.random() * 10
      ),
      pricingOptimization: {
        recommendedRate: 172,
        confidence: 87,
        reasoning: 'High demand period with limited competition'
      }
    };
  }
  
  private generateInitialConditions(): void {
    this.activeConditions = [
      {
        id: 'summer_peak',
        name: 'Summer Peak Season',
        type: 'seasonal',
        impact: 25,
        duration: 90,
        description: 'High tourism season with increased leisure travel',
        affectedMetrics: ['demand', 'pricing', 'satisfaction']
      },
      {
        id: 'tech_conference',
        name: 'Regional Tech Conference',
        type: 'event',
        impact: 40,
        duration: 5,
        description: '5,000 attendee technology conference in the area',
        affectedMetrics: ['demand', 'pricing', 'competition']
      },
      {
        id: 'economic_growth',
        name: 'Local Economic Growth',
        type: 'economic',
        impact: 15,
        duration: 180,
        description: 'New businesses opening in the area, increased business travel',
        affectedMetrics: ['demand', 'costs', 'competition']
      }
    ];
  }
  
  private generateLocalEvents(): void {
    const currentDate = new Date();
    
    this.localEvents = [
      {
        id: 'music_festival',
        name: 'Summer Music Festival',
        type: 'festival',
        startDate: new Date(currentDate.getTime() + 7 * 24 * 60 * 60 * 1000),
        endDate: new Date(currentDate.getTime() + 10 * 24 * 60 * 60 * 1000),
        impact: { demand: 60, pricing: 35, competition: -20 },
        description: '3-day music festival expected to draw 15,000 visitors',
        attendees: 15000
      },
      {
        id: 'business_expo',
        name: 'Regional Business Expo',
        type: 'conference',
        startDate: new Date(currentDate.getTime() + 14 * 24 * 60 * 60 * 1000),
        endDate: new Date(currentDate.getTime() + 16 * 24 * 60 * 60 * 1000),
        impact: { demand: 45, pricing: 25, competition: -15 },
        description: 'Major business networking event with 800 exhibitors',
        attendees: 8000
      },
      {
        id: 'road_construction',
        name: 'Highway Construction',
        type: 'construction',
        startDate: new Date(currentDate.getTime() + 21 * 24 * 60 * 60 * 1000),
        endDate: new Date(currentDate.getTime() + 90 * 24 * 60 * 60 * 1000),
        impact: { demand: -25, pricing: -10, competition: 5 },
        description: 'Major highway construction affecting accessibility'
      }
    ];
  }
  
  calculateCurrentMetrics(): EconomicMetrics {
    let adjustedMetrics = { ...this.baseMetrics };
    
    // Apply market conditions
    this.activeConditions.forEach(condition => {
      const impactFactor = condition.impact / 100;
      
      if (condition.affectedMetrics.includes('demand')) {
        adjustedMetrics.localDemand *= (1 + impactFactor * 0.5);
      }
      if (condition.affectedMetrics.includes('pricing')) {
        adjustedMetrics.averageDailyRate *= (1 + impactFactor * 0.3);
      }
      if (condition.affectedMetrics.includes('competition')) {
        adjustedMetrics.competitorPricing *= (1 + impactFactor * 0.2);
      }
    });
    
    // Apply local events
    this.localEvents.forEach(event => {
      if (this.isEventActive(event)) {
        adjustedMetrics.localDemand *= (1 + event.impact.demand / 100);
        adjustedMetrics.averageDailyRate *= (1 + event.impact.pricing / 100);
        adjustedMetrics.competitorPricing *= (1 + event.impact.competition / 100);
      }
    });
    
    // Recalculate derived metrics
    adjustedMetrics.occupancyRate = Math.min(100, adjustedMetrics.localDemand * 1.2);
    adjustedMetrics.revenue = adjustedMetrics.averageDailyRate * adjustedMetrics.occupancyRate * 30;
    adjustedMetrics.profit = adjustedMetrics.revenue - adjustedMetrics.costs;
    adjustedMetrics.profitMargin = (adjustedMetrics.profit / adjustedMetrics.revenue) * 100;
    adjustedMetrics.revenuePer = adjustedMetrics.averageDailyRate * (adjustedMetrics.occupancyRate / 100);
    
    // Update pricing optimization
    adjustedMetrics.pricingOptimization = this.calculateOptimalPricing(adjustedMetrics);
    
    // Clamp values to reasonable ranges
    adjustedMetrics.localDemand = Math.max(0, Math.min(100, adjustedMetrics.localDemand));
    adjustedMetrics.occupancyRate = Math.max(0, Math.min(100, adjustedMetrics.occupancyRate));
    
    return adjustedMetrics;
  }
  
  private calculateOptimalPricing(metrics: EconomicMetrics): EconomicMetrics['pricingOptimization'] {
    let recommendedRate = this.baseMetrics.averageDailyRate;
    let confidence = 70;
    let reasoning = 'Standard market conditions';
    
    // Adjust based on demand
    if (metrics.localDemand > 85) {
      recommendedRate *= 1.15;
      confidence += 10;
      reasoning = 'High demand allows for premium pricing';
    } else if (metrics.localDemand < 50) {
      recommendedRate *= 0.9;
      confidence += 5;
      reasoning = 'Lower demand requires competitive pricing';
    }
    
    // Adjust based on competition
    const competitiveDifference = (recommendedRate - metrics.competitorPricing) / metrics.competitorPricing;
    if (competitiveDifference > 0.2) {
      recommendedRate = metrics.competitorPricing * 1.15;
      reasoning += ', adjusted for competitive positioning';
    }
    
    // Consider active events
    const activeEvents = this.localEvents.filter(event => this.isEventActive(event));
    if (activeEvents.length > 0 && activeEvents.some(e => e.impact.demand > 30)) {
      recommendedRate *= 1.1;
      confidence += 15;
      reasoning = 'Major local events justify premium pricing';
    }
    
    return {
      recommendedRate: Math.round(recommendedRate),
      confidence: Math.min(95, confidence),
      reasoning
    };
  }
  
  private isEventActive(event: LocalEvent): boolean {
    const now = new Date();
    return now >= event.startDate && now <= event.endDate;
  }
  
  simulateMarketShock(type: 'positive' | 'negative', intensity: number): MarketCondition {
    const shock: MarketCondition = {
      id: `shock_${Date.now()}`,
      name: type === 'positive' ? 'Market Opportunity' : 'Market Disruption',
      type: 'economic',
      impact: intensity * (type === 'positive' ? 1 : -1),
      duration: Math.floor(Math.random() * 30) + 7,
      description: type === 'positive' 
        ? 'Unexpected positive market conditions'
        : 'Market disruption affecting demand',
      affectedMetrics: ['demand', 'pricing', 'competition']
    };
    
    this.activeConditions.push(shock);
    return shock;
  }
  
  getMarketInsights(): string[] {
    const metrics = this.calculateCurrentMetrics();
    const insights: string[] = [];
    
    if (metrics.occupancyRate > 90) {
      insights.push('🔥 Extremely high occupancy - consider raising rates');
    } else if (metrics.occupancyRate < 60) {
      insights.push('📉 Low occupancy detected - promotional pricing recommended');
    }
    
    if (metrics.profitMargin > 35) {
      insights.push('💰 Exceptional profit margins - strong market position');
    } else if (metrics.profitMargin < 15) {
      insights.push('⚠️ Profit margins under pressure - cost optimization needed');
    }
    
    const upcomingEvents = this.localEvents.filter(event => 
      event.startDate > new Date() && 
      event.startDate.getTime() - new Date().getTime() < 14 * 24 * 60 * 60 * 1000
    );
    
    if (upcomingEvents.length > 0) {
      insights.push(`📅 ${upcomingEvents.length} major event(s) in next 2 weeks - prepare for demand surge`);
    }
    
    const trendDirection = metrics.demandForecast.slice(-7).reduce((a, b) => a + b) / 7 >
                          metrics.demandForecast.slice(-14, -7).reduce((a, b) => a + b) / 7;
    
    if (trendDirection) {
      insights.push('📈 Demand trending upward - positive market momentum');
    } else {
      insights.push('📊 Demand stabilizing - monitor competitor actions');
    }
    
    return insights;
  }
}

export function EnhancedEconomicSystem() {
  const [economicEngine] = useState(() => new EconomicSimulationEngine());
  const [currentMetrics, setCurrentMetrics] = useState<EconomicMetrics | null>(null);
  const [marketInsights, setMarketInsights] = useState<string[]>([]);
  const [selectedTimeframe, setSelectedTimeframe] = useState<'daily' | 'weekly' | 'monthly'>('weekly');
  const [isSimulating, setIsSimulating] = useState(false);

  useEffect(() => {
    const updateMetrics = () => {
      const metrics = economicEngine.calculateCurrentMetrics();
      setCurrentMetrics(metrics);
      setMarketInsights(economicEngine.getMarketInsights());
    };

    updateMetrics();
    const interval = setInterval(updateMetrics, 10000); // Update every 10 seconds

    return () => clearInterval(interval);
  }, [economicEngine]);

  const simulateMarketEvent = async (type: 'positive' | 'negative') => {
    setIsSimulating(true);
    
    const intensity = Math.floor(Math.random() * 50) + 25; // 25-75% impact
    const shock = economicEngine.simulateMarketShock(type, intensity);
    
    // Simulate processing time
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const updatedMetrics = economicEngine.calculateCurrentMetrics();
    setCurrentMetrics(updatedMetrics);
    setMarketInsights(economicEngine.getMarketInsights());
    
    setIsSimulating(false);
  };

  if (!currentMetrics) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-400"></div>
        <span className="ml-3 text-purple-300">Loading economic simulation...</span>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Economic Dashboard Header */}
      <Card className="bg-gradient-to-r from-green-900/20 to-blue-900/20 border-green-500/50 backdrop-blur-md">
        <CardHeader>
          <CardTitle className="text-white text-2xl flex items-center gap-2">
            <BarChart3 className="w-6 h-6 text-green-400" />
            Enhanced Economic Simulation v2.0
            <Badge className="bg-green-600/20 text-green-300 border-green-600 ml-2">
              REAL-TIME
            </Badge>
          </CardTitle>
          <p className="text-green-300">
            Advanced market dynamics with predictive analytics and real-time optimization
          </p>
        </CardHeader>
      </Card>

      {/* Key Metrics Dashboard */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-black/80 border-green-500/50">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Revenue (Monthly)</p>
                <p className="text-2xl font-bold text-green-400">
                  ${currentMetrics.revenue.toLocaleString()}
                </p>
              </div>
              <DollarSign className="w-8 h-8 text-green-400" />
            </div>
            <div className="mt-2 flex items-center gap-1 text-sm">
              <TrendingUp className="w-4 h-4 text-green-400" />
              <span className="text-green-400">+12.5% vs last month</span>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-black/80 border-blue-500/50">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Occupancy Rate</p>
                <p className="text-2xl font-bold text-blue-400">
                  {currentMetrics.occupancyRate.toFixed(1)}%
                </p>
              </div>
              <Building className="w-8 h-8 text-blue-400" />
            </div>
            <div className="mt-2">
              <Progress value={currentMetrics.occupancyRate} className="h-2 bg-gray-700" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-black/80 border-purple-500/50">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Average Daily Rate</p>
                <p className="text-2xl font-bold text-purple-400">
                  ${currentMetrics.averageDailyRate.toFixed(0)}
                </p>
              </div>
              <Target className="w-8 h-8 text-purple-400" />
            </div>
            <div className="mt-2 flex items-center gap-1 text-sm">
              <span className="text-gray-400">Optimal:</span>
              <span className="text-purple-400">${currentMetrics.pricingOptimization.recommendedRate}</span>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-black/80 border-yellow-500/50">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Profit Margin</p>
                <p className="text-2xl font-bold text-yellow-400">
                  {currentMetrics.profitMargin.toFixed(1)}%
                </p>
              </div>
              <Activity className="w-8 h-8 text-yellow-400" />
            </div>
            <div className="mt-2 flex items-center gap-1 text-sm">
              <span className="text-gray-400">Profit:</span>
              <span className="text-yellow-400">${currentMetrics.profit.toLocaleString()}</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Market Analysis */}
        <Card className="bg-black/80 border-green-500/50 backdrop-blur-md">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <TrendingUp className="w-5 h-5" />
              Market Analysis
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="text-sm text-gray-400 mb-1">Local Demand</div>
                <div className="text-lg text-green-400">{currentMetrics.localDemand.toFixed(0)}%</div>
                <Progress value={currentMetrics.localDemand} className="h-2 bg-gray-700 mt-1" />
              </div>
              <div>
                <div className="text-sm text-gray-400 mb-1">Market Share</div>
                <div className="text-lg text-blue-400">{currentMetrics.marketShare.toFixed(1)}%</div>
                <Progress value={currentMetrics.marketShare} className="h-2 bg-gray-700 mt-1" />
              </div>
              <div>
                <div className="text-sm text-gray-400 mb-1">Tourism Index</div>
                <div className="text-lg text-purple-400">{currentMetrics.tourismIndex}</div>
                <Progress value={currentMetrics.tourismIndex} className="h-2 bg-gray-700 mt-1" />
              </div>
              <div>
                <div className="text-sm text-gray-400 mb-1">Business Travel</div>
                <div className="text-lg text-yellow-400">{currentMetrics.businessTravelIndex}</div>
                <Progress value={currentMetrics.businessTravelIndex} className="h-2 bg-gray-700 mt-1" />
              </div>
            </div>

            <div className="border-t border-gray-700 pt-4">
              <h4 className="text-white font-medium mb-3">Pricing Optimization</h4>
              <div className="bg-gradient-to-r from-purple-600/10 to-blue-600/10 p-3 rounded-lg border border-purple-500/30">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-300">Recommended Rate:</span>
                  <span className="text-purple-400 font-semibold">${currentMetrics.pricingOptimization.recommendedRate}</span>
                </div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-300">Confidence:</span>
                  <span className="text-green-400">{currentMetrics.pricingOptimization.confidence}%</span>
                </div>
                <div className="text-sm text-gray-400 mt-2">
                  {currentMetrics.pricingOptimization.reasoning}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Market Insights & Events */}
        <Card className="bg-black/80 border-blue-500/50 backdrop-blur-md">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Zap className="w-5 h-5" />
              Market Insights & Events
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <h4 className="text-white font-medium">AI Market Insights</h4>
              {marketInsights.map((insight, index) => (
                <div key={index} className="flex items-start gap-3 p-3 bg-gradient-to-r from-blue-600/10 to-purple-600/10 rounded-lg border border-blue-500/30">
                  <Star className="w-4 h-4 text-blue-400 flex-shrink-0 mt-0.5" />
                  <div className="text-gray-300 text-sm">{insight}</div>
                </div>
              ))}
            </div>

            <div className="border-t border-gray-700 pt-4">
              <h4 className="text-white font-medium mb-3">Market Simulation</h4>
              <div className="flex gap-2">
                <Button
                  onClick={() => simulateMarketEvent('positive')}
                  disabled={isSimulating}
                  className="bg-green-600 hover:bg-green-700 flex-1"
                  size="sm"
                >
                  <TrendingUp className="w-4 h-4 mr-2" />
                  Market Boom
                </Button>
                <Button
                  onClick={() => simulateMarketEvent('negative')}
                  disabled={isSimulating}
                  className="bg-red-600 hover:bg-red-700 flex-1"
                  size="sm"
                >
                  <TrendingDown className="w-4 h-4 mr-2" />
                  Market Shock
                </Button>
              </div>
              
              {isSimulating && (
                <div className="mt-3 flex items-center justify-center p-3 bg-gradient-to-r from-purple-600/10 to-blue-600/10 rounded-lg border border-purple-500/30">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-purple-400 mr-2"></div>
                  <span className="text-purple-300 text-sm">Simulating market conditions...</span>
                </div>
              )}
            </div>

            <div className="border-t border-gray-700 pt-4">
              <h4 className="text-white font-medium mb-3">Economic Indicators</h4>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-400">Economic Health:</span>
                  <span className="text-green-400">{currentMetrics.economicHealth}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Inflation Rate:</span>
                  <span className="text-yellow-400">{currentMetrics.inflationRate}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Unemployment:</span>
                  <span className="text-blue-400">{currentMetrics.unemploymentRate}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">RevPAR:</span>
                  <span className="text-purple-400">${currentMetrics.revenuePer.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default EnhancedEconomicSystem;