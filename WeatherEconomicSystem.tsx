import React, { useState, useEffect, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Button } from './ui/button';
import { 
  Cloud, Sun, CloudRain, CloudSnow, CloudLightning, Wind,
  TrendingUp, TrendingDown, DollarSign, Users, Calendar,
  Plane, Car, Home, ShoppingBag, Briefcase, MapPin,
  AlertTriangle, CheckCircle, Info, Zap, Target
} from 'lucide-react';

// ============================================================================
// 🌤️ DYNAMIC WEATHER & ECONOMIC SIMULATION SYSTEM v2.0 🌤️
// ============================================================================

export interface WeatherCondition {
  id: string;
  name: string;
  description: string;
  temperature: number; // Fahrenheit
  humidity: number; // 0-100%
  windSpeed: number; // mph
  visibility: number; // miles
  icon: React.ComponentType<any>;
  effects: {
    guestMood: number; // -50 to +50
    occupancyRate: number; // -30% to +30%
    maintenanceIssues: number; // 0-100% chance
    energyCosts: number; // -50% to +200%
    staffEfficiency: number; // -20% to +20%
    emergencyRisk: number; // 0-100% chance
  };
  seasonalProbability: {
    spring: number;
    summer: number;
    fall: number;
    winter: number;
  };
}

export interface EconomicFactors {
  localEvents: LocalEvent[];
  marketConditions: MarketCondition;
  competitorAnalysis: CompetitorData[];
  demandForecast: DemandForecast;
  seasonalTrends: SeasonalTrend;
  economicIndicators: EconomicIndicators;
}

interface LocalEvent {
  id: string;
  name: string;
  type: 'conference' | 'concert' | 'sports' | 'festival' | 'disaster' | 'construction';
  impact: 'very-positive' | 'positive' | 'neutral' | 'negative' | 'very-negative';
  duration: number; // days
  startDate: Date;
  effects: {
    occupancyChange: number; // -100% to +300%
    priceElasticity: number; // -50% to +100%
    staffRequirement: number; // -50% to +200%
    reputationImpact: number; // -50 to +50
    specialRequests: string[];
  };
  description: string;
}

interface MarketCondition {
  demandLevel: 'very-low' | 'low' | 'normal' | 'high' | 'very-high';
  priceIndex: number; // 0.5 to 2.0
  competitionLevel: 'low' | 'medium' | 'high' | 'very-high';
  customerSegment: 'budget' | 'mid-range' | 'luxury' | 'mixed';
  trendDirection: 'declining' | 'stable' | 'growing' | 'booming';
}

interface CompetitorData {
  name: string;
  rating: number; // 1-5 stars
  pricing: number; // relative to player's hotel
  occupancy: number; // 0-100%
  strengths: string[];
  weaknesses: string[];
  recentChanges: string[];
}

interface DemandForecast {
  nextWeek: number; // -50% to +200%
  nextMonth: number;
  nextSeason: number;
  confidence: number; // 0-100%
  factors: string[];
}

interface SeasonalTrend {
  current: 'spring' | 'summer' | 'fall' | 'winter';
  peakSeason: boolean;
  adjustmentFactor: number; // 0.5 to 2.0
  typicalEvents: string[];
}

interface EconomicIndicators {
  gdpGrowth: number; // -10% to +10%
  unemploymentRate: number; // 0-20%
  consumerSpending: number; // 50-150 index
  travelIndex: number; // 0-200
  businessInvestment: number; // 0-200
}

// Weather Conditions Database
const WEATHER_CONDITIONS: WeatherCondition[] = [
  {
    id: 'sunny',
    name: 'Sunny',
    description: 'Clear skies and bright sunshine',
    temperature: 75,
    humidity: 45,
    windSpeed: 5,
    visibility: 10,
    icon: Sun,
    effects: {
      guestMood: +20,
      occupancyRate: +15,
      maintenanceIssues: 5,
      energyCosts: -10,
      staffEfficiency: +10,
      emergencyRisk: 2
    },
    seasonalProbability: { spring: 0.3, summer: 0.6, fall: 0.25, winter: 0.15 }
  },
  {
    id: 'cloudy',
    name: 'Cloudy',
    description: 'Overcast skies with gray clouds',
    temperature: 68,
    humidity: 65,
    windSpeed: 8,
    visibility: 8,
    icon: Cloud,
    effects: {
      guestMood: -5,
      occupancyRate: 0,
      maintenanceIssues: 10,
      energyCosts: +5,
      staffEfficiency: 0,
      emergencyRisk: 5
    },
    seasonalProbability: { spring: 0.4, summer: 0.2, fall: 0.45, winter: 0.4 }
  },
  {
    id: 'rainy',
    name: 'Rainy',
    description: 'Steady rainfall throughout the day',
    temperature: 62,
    humidity: 85,
    windSpeed: 12,
    visibility: 4,
    icon: CloudRain,
    effects: {
      guestMood: -15,
      occupancyRate: -10,
      maintenanceIssues: 25,
      energyCosts: +15,
      staffEfficiency: -5,
      emergencyRisk: 15
    },
    seasonalProbability: { spring: 0.4, summer: 0.3, fall: 0.35, winter: 0.25 }
  },
  {
    id: 'stormy',
    name: 'Thunderstorm',
    description: 'Heavy rain with thunder and lightning',
    temperature: 58,
    humidity: 90,
    windSpeed: 25,
    visibility: 2,
    icon: CloudLightning,
    effects: {
      guestMood: -30,
      occupancyRate: -25,
      maintenanceIssues: 60,
      energyCosts: +50,
      staffEfficiency: -15,
      emergencyRisk: 40
    },
    seasonalProbability: { spring: 0.15, summer: 0.2, fall: 0.1, winter: 0.05 }
  },
  {
    id: 'snowy',
    name: 'Snow',
    description: 'Falling snow with cold temperatures',
    temperature: 28,
    humidity: 75,
    windSpeed: 15,
    visibility: 3,
    icon: CloudSnow,
    effects: {
      guestMood: +5, // Some guests love snow
      occupancyRate: -15,
      maintenanceIssues: 40,
      energyCosts: +80,
      staffEfficiency: -10,
      emergencyRisk: 25
    },
    seasonalProbability: { spring: 0.05, summer: 0, fall: 0.1, winter: 0.4 }
  },
  {
    id: 'windy',
    name: 'Windy',
    description: 'Strong winds with clear skies',
    temperature: 70,
    humidity: 40,
    windSpeed: 30,
    visibility: 10,
    icon: Wind,
    effects: {
      guestMood: -10,
      occupancyRate: -5,
      maintenanceIssues: 20,
      energyCosts: +10,
      staffEfficiency: -5,
      emergencyRisk: 15
    },
    seasonalProbability: { spring: 0.2, summer: 0.1, fall: 0.25, winter: 0.2 }
  }
];

// Economic Events Database
const LOCAL_EVENTS: LocalEvent[] = [
  {
    id: 'tech-conference',
    name: 'Annual Tech Conference',
    type: 'conference',
    impact: 'very-positive',
    duration: 5,
    startDate: new Date(),
    effects: {
      occupancyChange: +150,
      priceElasticity: +50,
      staffRequirement: +100,
      reputationImpact: +25,
      specialRequests: ['High-speed WiFi', 'Business centers', 'Late checkout', 'Conference rooms']
    },
    description: 'Major technology conference bringing 10,000+ attendees to the city'
  },
  {
    id: 'music-festival',
    name: 'Summer Music Festival',
    type: 'festival',
    impact: 'positive',
    duration: 3,
    startDate: new Date(),
    effects: {
      occupancyChange: +80,
      priceElasticity: +30,
      staffRequirement: +60,
      reputationImpact: +10,
      specialRequests: ['Noise tolerance', 'Late night services', 'Group bookings', 'Party areas']
    },
    description: 'Popular music festival expected to draw thousands of young visitors'
  },
  {
    id: 'construction',
    name: 'Highway Construction',
    type: 'construction',
    impact: 'negative',
    duration: 30,
    startDate: new Date(),
    effects: {
      occupancyChange: -25,
      priceElasticity: -20,
      staffRequirement: -10,
      reputationImpact: -15,
      specialRequests: ['Quiet rooms', 'Alternative routes', 'Noise compensation']
    },
    description: 'Major highway construction causing traffic delays and noise'
  },
  {
    id: 'natural-disaster',
    name: 'Severe Weather Warning',
    type: 'disaster',
    impact: 'very-negative',
    duration: 7,
    startDate: new Date(),
    effects: {
      occupancyChange: -60,
      priceElasticity: -40,
      staffRequirement: +50,
      reputationImpact: 0,
      specialRequests: ['Emergency shelter', 'Extended stays', 'Food services', 'Communication']
    },
    description: 'Severe weather system threatening the region'
  }
];

class WeatherEconomicEngine {
  private static instance: WeatherEconomicEngine;
  private currentWeather: WeatherCondition;
  private economicFactors: EconomicFactors;
  private lastUpdate: Date;
  private season: 'spring' | 'summer' | 'fall' | 'winter';
  
  static getInstance(): WeatherEconomicEngine {
    if (!WeatherEconomicEngine.instance) {
      WeatherEconomicEngine.instance = new WeatherEconomicEngine();
    }
    return WeatherEconomicEngine.instance;
  }
  
  constructor() {
    this.season = this.getCurrentSeason();
    this.currentWeather = this.generateWeather();
    this.economicFactors = this.generateEconomicFactors();
    this.lastUpdate = new Date();
  }
  
  private getCurrentSeason(): 'spring' | 'summer' | 'fall' | 'winter' {
    const month = new Date().getMonth();
    if (month >= 2 && month <= 4) return 'spring';
    if (month >= 5 && month <= 7) return 'summer';
    if (month >= 8 && month <= 10) return 'fall';
    return 'winter';
  }
  
  private generateWeather(): WeatherCondition {
    const seasonalWeights = WEATHER_CONDITIONS.map(condition => 
      condition.seasonalProbability[this.season]
    );
    
    const totalWeight = seasonalWeights.reduce((sum, weight) => sum + weight, 0);
    let random = Math.random() * totalWeight;
    
    for (let i = 0; i < WEATHER_CONDITIONS.length; i++) {
      random -= seasonalWeights[i];
      if (random <= 0) {
        return {
          ...WEATHER_CONDITIONS[i],
          temperature: WEATHER_CONDITIONS[i].temperature + (Math.random() - 0.5) * 20,
          humidity: Math.max(0, Math.min(100, WEATHER_CONDITIONS[i].humidity + (Math.random() - 0.5) * 30)),
          windSpeed: Math.max(0, WEATHER_CONDITIONS[i].windSpeed + (Math.random() - 0.5) * 10)
        };
      }
    }
    
    return WEATHER_CONDITIONS[0];
  }
  
  private generateEconomicFactors(): EconomicFactors {
    const activeEvents = LOCAL_EVENTS.filter(event => {
      const daysSinceStart = Math.floor((Date.now() - event.startDate.getTime()) / (1000 * 60 * 60 * 24));
      return daysSinceStart >= 0 && daysSinceStart < event.duration;
    });
    
    const demandLevel = this.calculateDemandLevel(activeEvents);
    
    return {
      localEvents: activeEvents,
      marketConditions: {
        demandLevel,
        priceIndex: this.calculatePriceIndex(demandLevel),
        competitionLevel: 'medium',
        customerSegment: 'mixed',
        trendDirection: activeEvents.length > 0 ? 'growing' : 'stable'
      },
      competitorAnalysis: this.generateCompetitorData(),
      demandForecast: {
        nextWeek: Math.random() * 100 - 25,
        nextMonth: Math.random() * 150 - 50,
        nextSeason: Math.random() * 200 - 75,
        confidence: 60 + Math.random() * 30,
        factors: ['Weather patterns', 'Local events', 'Economic trends']
      },
      seasonalTrends: {
        current: this.season,
        peakSeason: this.season === 'summer' || this.season === 'winter',
        adjustmentFactor: this.season === 'summer' ? 1.5 : this.season === 'winter' ? 1.3 : 1.0,
        typicalEvents: this.getSeasonalEvents()
      },
      economicIndicators: {
        gdpGrowth: Math.random() * 6 - 2,
        unemploymentRate: Math.random() * 10 + 3,
        consumerSpending: Math.random() * 50 + 75,
        travelIndex: Math.random() * 100 + 50,
        businessInvestment: Math.random() * 100 + 50
      }
    };
  }
  
  private calculateDemandLevel(events: LocalEvent[]): 'very-low' | 'low' | 'normal' | 'high' | 'very-high' {
    const positiveEvents = events.filter(e => e.impact === 'positive' || e.impact === 'very-positive').length;
    const negativeEvents = events.filter(e => e.impact === 'negative' || e.impact === 'very-negative').length;
    
    const score = positiveEvents * 2 - negativeEvents;
    
    if (score >= 3) return 'very-high';
    if (score >= 1) return 'high';
    if (score <= -3) return 'very-low';
    if (score <= -1) return 'low';
    return 'normal';
  }
  
  private calculatePriceIndex(demandLevel: string): number {
    const basePrice = 1.0;
    switch (demandLevel) {
      case 'very-high': return basePrice * 1.8;
      case 'high': return basePrice * 1.4;
      case 'normal': return basePrice;
      case 'low': return basePrice * 0.8;
      case 'very-low': return basePrice * 0.6;
      default: return basePrice;
    }
  }
  
  private generateCompetitorData(): CompetitorData[] {
    return [
      {
        name: 'Grand Plaza Hotel',
        rating: 4.2,
        pricing: 1.3,
        occupancy: 75,
        strengths: ['Prime location', 'Luxury amenities', 'Excellent service'],
        weaknesses: ['High prices', 'Limited parking'],
        recentChanges: ['Renovated lobby', 'New restaurant opened']
      },
      {
        name: 'Budget Inn Express',
        rating: 3.1,
        pricing: 0.6,
        occupancy: 85,
        strengths: ['Low prices', 'Free breakfast', 'Pet-friendly'],
        weaknesses: ['Basic amenities', 'Outdated rooms'],
        recentChanges: ['Price increase', 'WiFi upgrade']
      },
      {
        name: 'Business Center Suites',
        rating: 3.8,
        pricing: 1.1,
        occupancy: 68,
        strengths: ['Business facilities', 'Meeting rooms', 'Airport shuttle'],
        weaknesses: ['Limited leisure amenities', 'Corporate atmosphere'],
        recentChanges: ['New conference center', 'Partnership with airlines']
      }
    ];
  }
  
  private getSeasonalEvents(): string[] {
    const events = {
      spring: ['Spring festivals', 'Business conferences', 'Wedding season'],
      summer: ['Music festivals', 'Family vacations', 'Outdoor events'],
      fall: ['Harvest festivals', 'Business travel', 'Conference season'],
      winter: ['Holiday celebrations', 'Winter sports', 'New Year events']
    };
    return events[this.season];
  }
  
  public updateWeather(): void {
    const hoursSinceUpdate = (Date.now() - this.lastUpdate.getTime()) / (1000 * 60 * 60);
    
    if (hoursSinceUpdate >= 6) { // Update every 6 hours
      this.currentWeather = this.generateWeather();
      this.lastUpdate = new Date();
    }
  }
  
  public updateEconomy(): void {
    this.economicFactors = this.generateEconomicFactors();
  }
  
  public getCurrentWeather(): WeatherCondition {
    return this.currentWeather;
  }
  
  public getEconomicFactors(): EconomicFactors {
    return this.economicFactors;
  }
  
  public getImpactOnGameplay(): {
    occupancyModifier: number;
    priceModifier: number;
    staffEfficiencyModifier: number;
    maintenanceRisk: number;
    emergencyRisk: number;
    guestSatisfactionModifier: number;
    energyCostModifier: number;
  } {
    const weather = this.currentWeather;
    const economy = this.economicFactors;
    
    // Calculate combined impacts
    const eventImpacts = economy.localEvents.reduce((acc, event) => {
      acc.occupancy += event.effects.occupancyChange;
      acc.pricing += event.effects.priceElasticity;
      acc.staff += event.effects.staffRequirement;
      acc.reputation += event.effects.reputationImpact;
      return acc;
    }, { occupancy: 0, pricing: 0, staff: 0, reputation: 0 });
    
    return {
      occupancyModifier: (weather.effects.occupancyRate + eventImpacts.occupancy / 100) / 100,
      priceModifier: (economy.marketConditions.priceIndex + eventImpacts.pricing / 100),
      staffEfficiencyModifier: (weather.effects.staffEfficiency + eventImpacts.staff / 100) / 100,
      maintenanceRisk: weather.effects.maintenanceIssues / 100,
      emergencyRisk: weather.effects.emergencyRisk / 100,
      guestSatisfactionModifier: (weather.effects.guestMood + eventImpacts.reputation) / 100,
      energyCostModifier: weather.effects.energyCosts / 100
    };
  }
}

// Weather Display Component
function WeatherDisplay({ weather }: { weather: WeatherCondition }) {
  const WeatherIcon = weather.icon;
  
  return (
    <Card className="bg-gradient-to-br from-blue-600/20 to-cyan-600/20 border-blue-500/30">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <WeatherIcon className="w-8 h-8 text-blue-400" />
            <div>
              <CardTitle className="text-white text-xl">{weather.name}</CardTitle>
              <p className="text-blue-300 text-sm">{weather.description}</p>
            </div>
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold text-white">{Math.round(weather.temperature)}°F</div>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-3">
        <div className="grid grid-cols-3 gap-4 text-sm">
          <div className="text-center">
            <div className="text-white font-semibold">{weather.humidity}%</div>
            <div className="text-gray-400">Humidity</div>
          </div>
          <div className="text-center">
            <div className="text-white font-semibold">{weather.windSpeed} mph</div>
            <div className="text-gray-400">Wind</div>
          </div>
          <div className="text-center">
            <div className="text-white font-semibold">{weather.visibility} mi</div>
            <div className="text-gray-400">Visibility</div>
          </div>
        </div>
        
        <div className="pt-3 border-t border-blue-500/30">
          <h4 className="text-white font-semibold mb-2">Impact on Operations</h4>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-300">Guest Mood</span>
              <span className={weather.effects.guestMood >= 0 ? 'text-green-400' : 'text-red-400'}>
                {weather.effects.guestMood >= 0 ? '+' : ''}{weather.effects.guestMood}%
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-300">Occupancy Rate</span>
              <span className={weather.effects.occupancyRate >= 0 ? 'text-green-400' : 'text-red-400'}>
                {weather.effects.occupancyRate >= 0 ? '+' : ''}{weather.effects.occupancyRate}%
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-300">Energy Costs</span>
              <span className={weather.effects.energyCosts <= 0 ? 'text-green-400' : 'text-red-400'}>
                {weather.effects.energyCosts >= 0 ? '+' : ''}{weather.effects.energyCosts}%
              </span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

// Economic Dashboard Component
function EconomicDashboard({ factors }: { factors: EconomicFactors }) {
  const getDemandColor = (level: string) => {
    switch (level) {
      case 'very-high': return 'text-green-500';
      case 'high': return 'text-green-400';
      case 'normal': return 'text-yellow-400';
      case 'low': return 'text-orange-400';
      case 'very-low': return 'text-red-400';
      default: return 'text-gray-400';
    }
  };
  
  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'booming': return <TrendingUp className="w-4 h-4 text-green-500" />;
      case 'growing': return <TrendingUp className="w-4 h-4 text-green-400" />;
      case 'stable': return <Target className="w-4 h-4 text-yellow-400" />;
      case 'declining': return <TrendingDown className="w-4 h-4 text-red-400" />;
      default: return <Target className="w-4 h-4 text-gray-400" />;
    }
  };
  
  return (
    <div className="space-y-6">
      {/* Market Overview */}
      <Card className="bg-gradient-to-br from-green-600/20 to-emerald-600/20 border-green-500/30">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <TrendingUp className="w-5 h-5" />
            Market Overview
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className={`text-xl font-bold ${getDemandColor(factors.marketConditions.demandLevel)}`}>
                {factors.marketConditions.demandLevel.replace('-', ' ').toUpperCase()}
              </div>
              <div className="text-gray-400 text-sm">Demand Level</div>
            </div>
            
            <div className="text-center">
              <div className="text-xl font-bold text-white">
                {(factors.marketConditions.priceIndex * 100).toFixed(0)}%
              </div>
              <div className="text-gray-400 text-sm">Price Index</div>
            </div>
            
            <div className="text-center">
              <div className="flex items-center justify-center gap-1">
                {getTrendIcon(factors.marketConditions.trendDirection)}
                <span className="text-white font-semibold capitalize">
                  {factors.marketConditions.trendDirection}
                </span>
              </div>
              <div className="text-gray-400 text-sm">Market Trend</div>
            </div>
            
            <div className="text-center">
              <div className="text-xl font-bold text-white capitalize">
                {factors.marketConditions.competitionLevel}
              </div>
              <div className="text-gray-400 text-sm">Competition</div>
            </div>
          </div>
        </CardContent>
      </Card>
      
      {/* Active Events */}
      {factors.localEvents.length > 0 && (
        <Card className="bg-gradient-to-br from-purple-600/20 to-pink-600/20 border-purple-500/30">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Calendar className="w-5 h-5" />
              Active Local Events
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {factors.localEvents.map((event) => (
              <div key={event.id} className="p-4 bg-gray-800/50 rounded-lg border border-gray-600/50">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h4 className="text-white font-semibold">{event.name}</h4>
                    <p className="text-gray-400 text-sm">{event.description}</p>
                  </div>
                  <Badge className={`${
                    event.impact === 'very-positive' ? 'bg-green-600' :
                    event.impact === 'positive' ? 'bg-green-500' :
                    event.impact === 'neutral' ? 'bg-gray-600' :
                    event.impact === 'negative' ? 'bg-orange-600' : 'bg-red-600'
                  }`}>
                    {event.impact.replace('-', ' ').toUpperCase()}
                  </Badge>
                </div>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
                  <div>
                    <span className="text-gray-400">Occupancy:</span>
                    <span className={`ml-1 font-semibold ${
                      event.effects.occupancyChange >= 0 ? 'text-green-400' : 'text-red-400'
                    }`}>
                      {event.effects.occupancyChange >= 0 ? '+' : ''}{event.effects.occupancyChange}%
                    </span>
                  </div>
                  <div>
                    <span className="text-gray-400">Pricing:</span>
                    <span className={`ml-1 font-semibold ${
                      event.effects.priceElasticity >= 0 ? 'text-green-400' : 'text-red-400'
                    }`}>
                      {event.effects.priceElasticity >= 0 ? '+' : ''}{event.effects.priceElasticity}%
                    </span>
                  </div>
                  <div>
                    <span className="text-gray-400">Staff Need:</span>
                    <span className={`ml-1 font-semibold ${
                      event.effects.staffRequirement >= 0 ? 'text-orange-400' : 'text-green-400'
                    }`}>
                      {event.effects.staffRequirement >= 0 ? '+' : ''}{event.effects.staffRequirement}%
                    </span>
                  </div>
                  <div>
                    <span className="text-gray-400">Duration:</span>
                    <span className="ml-1 font-semibold text-white">{event.duration} days</span>
                  </div>
                </div>
                
                {event.effects.specialRequests.length > 0 && (
                  <div className="mt-3 pt-3 border-t border-gray-600/50">
                    <p className="text-gray-400 text-sm mb-2">Special Requests:</p>
                    <div className="flex flex-wrap gap-1">
                      {event.effects.specialRequests.map((request, index) => (
                        <Badge key={index} variant="outline" className="text-xs border-gray-500 text-gray-300">
                          {request}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </CardContent>
        </Card>
      )}
      
      {/* Competitor Analysis */}
      <Card className="bg-gradient-to-br from-orange-600/20 to-red-600/20 border-orange-500/30">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Users className="w-5 h-5" />
            Competitor Analysis
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {factors.competitorAnalysis.map((competitor, index) => (
              <div key={index} className="p-4 bg-gray-800/50 rounded-lg border border-gray-600/50">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h4 className="text-white font-semibold">{competitor.name}</h4>
                    <div className="flex items-center gap-2 mt-1">
                      <div className="flex">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <span key={star} className={star <= competitor.rating ? 'text-yellow-400' : 'text-gray-600'}>
                            ⭐
                          </span>
                        ))}
                      </div>
                      <span className="text-gray-400 text-sm">({competitor.rating}/5)</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-white font-semibold">{competitor.occupancy}%</div>
                    <div className="text-gray-400 text-sm">Occupancy</div>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-green-400 font-semibold mb-1">Strengths:</p>
                    <ul className="text-gray-300 space-y-1">
                      {competitor.strengths.map((strength, i) => (
                        <li key={i} className="flex items-center gap-1">
                          <CheckCircle className="w-3 h-3 text-green-400" />
                          {strength}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="text-red-400 font-semibold mb-1">Weaknesses:</p>
                    <ul className="text-gray-300 space-y-1">
                      {competitor.weaknesses.map((weakness, i) => (
                        <li key={i} className="flex items-center gap-1">
                          <AlertTriangle className="w-3 h-3 text-red-400" />
                          {weakness}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
      
      {/* Economic Indicators */}
      <Card className="bg-gradient-to-br from-blue-600/20 to-indigo-600/20 border-blue-500/30">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <DollarSign className="w-5 h-5" />
            Economic Indicators
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <div className="text-center p-3 bg-gray-800/50 rounded-lg">
              <div className="text-xl font-bold text-white">
                {factors.economicIndicators.gdpGrowth >= 0 ? '+' : ''}{factors.economicIndicators.gdpGrowth.toFixed(1)}%
              </div>
              <div className="text-gray-400 text-sm">GDP Growth</div>
            </div>
            
            <div className="text-center p-3 bg-gray-800/50 rounded-lg">
              <div className="text-xl font-bold text-white">
                {factors.economicIndicators.unemploymentRate.toFixed(1)}%
              </div>
              <div className="text-gray-400 text-sm">Unemployment</div>
            </div>
            
            <div className="text-center p-3 bg-gray-800/50 rounded-lg">
              <div className="text-xl font-bold text-white">
                {factors.economicIndicators.consumerSpending.toFixed(0)}
              </div>
              <div className="text-gray-400 text-sm">Consumer Index</div>
            </div>
            
            <div className="text-center p-3 bg-gray-800/50 rounded-lg">
              <div className="text-xl font-bold text-white">
                {factors.economicIndicators.travelIndex.toFixed(0)}
              </div>
              <div className="text-gray-400 text-sm">Travel Index</div>
            </div>
            
            <div className="text-center p-3 bg-gray-800/50 rounded-lg">
              <div className="text-xl font-bold text-white">
                {factors.economicIndicators.businessInvestment.toFixed(0)}
              </div>
              <div className="text-gray-400 text-sm">Business Investment</div>
            </div>
            
            <div className="text-center p-3 bg-gray-800/50 rounded-lg">
              <div className="text-xl font-bold text-green-400">
                {factors.demandForecast.confidence.toFixed(0)}%
              </div>
              <div className="text-gray-400 text-sm">Forecast Confidence</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// Main Weather & Economic System Component
interface WeatherEconomicSystemProps {
  onClose: () => void;
}

export function WeatherEconomicSystem({ onClose }: WeatherEconomicSystemProps) {
  const [engine] = useState(() => WeatherEconomicEngine.getInstance());
  const [currentWeather, setCurrentWeather] = useState(engine.getCurrentWeather());
  const [economicFactors, setEconomicFactors] = useState(engine.getEconomicFactors());
  const [gameplayImpact, setGameplayImpact] = useState(engine.getImpactOnGameplay());
  const [activeTab, setActiveTab] = useState<'weather' | 'economy' | 'impact'>('weather');
  
  const updateData = useCallback(() => {
    engine.updateWeather();
    engine.updateEconomy();
    setCurrentWeather(engine.getCurrentWeather());
    setEconomicFactors(engine.getEconomicFactors());
    setGameplayImpact(engine.getImpactOnGameplay());
  }, [engine]);
  
  useEffect(() => {
    const interval = setInterval(updateData, 300000); // Update every 5 minutes
    return () => clearInterval(interval);
  }, [updateData]);
  
  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl font-bold text-white mb-2">Environmental Systems</h2>
          <p className="text-gray-400">Weather conditions and economic factors affecting your hotel</p>
        </div>
        <div className="flex gap-3">
          <Button onClick={updateData} className="bg-blue-600 hover:bg-blue-700">
            <Zap className="w-4 h-4 mr-2" />
            Update Data
          </Button>
          <Button onClick={onClose} variant="outline" className="border-gray-600 text-gray-300 hover:bg-gray-700">
            Close
          </Button>
        </div>
      </div>
      
      {/* Tab Navigation */}
      <div className="flex gap-2 mb-6">
        <Button
          onClick={() => setActiveTab('weather')}
          variant={activeTab === 'weather' ? 'default' : 'outline'}
          className={activeTab === 'weather' ? 'bg-blue-600' : 'border-gray-600 text-gray-300 hover:bg-gray-700'}
        >
          <Cloud className="w-4 h-4 mr-2" />
          Weather
        </Button>
        <Button
          onClick={() => setActiveTab('economy')}
          variant={activeTab === 'economy' ? 'default' : 'outline'}
          className={activeTab === 'economy' ? 'bg-green-600' : 'border-gray-600 text-gray-300 hover:bg-gray-700'}
        >
          <DollarSign className="w-4 h-4 mr-2" />
          Economy
        </Button>
        <Button
          onClick={() => setActiveTab('impact')}
          variant={activeTab === 'impact' ? 'default' : 'outline'}
          className={activeTab === 'impact' ? 'bg-purple-600' : 'border-gray-600 text-gray-300 hover:bg-gray-700'}
        >
          <Target className="w-4 h-4 mr-2" />
          Impact Analysis
        </Button>
      </div>
      
      {/* Tab Content */}
      {activeTab === 'weather' && <WeatherDisplay weather={currentWeather} />}
      {activeTab === 'economy' && <EconomicDashboard factors={economicFactors} />}
      {activeTab === 'impact' && (
        <Card className="bg-gradient-to-br from-purple-600/20 to-indigo-600/20 border-purple-500/30">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Target className="w-5 h-5" />
              Gameplay Impact Analysis
            </CardTitle>
            <p className="text-gray-300">How current conditions affect your hotel operations</p>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="p-4 bg-gray-800/50 rounded-lg border border-gray-600/50">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-300">Occupancy Rate</span>
                  <span className={`font-bold ${
                    gameplayImpact.occupancyModifier >= 0 ? 'text-green-400' : 'text-red-400'
                  }`}>
                    {gameplayImpact.occupancyModifier >= 0 ? '+' : ''}{(gameplayImpact.occupancyModifier * 100).toFixed(1)}%
                  </span>
                </div>
                <Progress value={Math.max(0, Math.min(100, 50 + gameplayImpact.occupancyModifier * 50))} className="h-2" />
              </div>
              
              <div className="p-4 bg-gray-800/50 rounded-lg border border-gray-600/50">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-300">Price Modifier</span>
                  <span className="font-bold text-white">
                    {(gameplayImpact.priceModifier * 100).toFixed(0)}%
                  </span>
                </div>
                <Progress value={Math.max(0, Math.min(100, gameplayImpact.priceModifier * 50))} className="h-2" />
              </div>
              
              <div className="p-4 bg-gray-800/50 rounded-lg border border-gray-600/50">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-300">Staff Efficiency</span>
                  <span className={`font-bold ${
                    gameplayImpact.staffEfficiencyModifier >= 0 ? 'text-green-400' : 'text-red-400'
                  }`}>
                    {gameplayImpact.staffEfficiencyModifier >= 0 ? '+' : ''}{(gameplayImpact.staffEfficiencyModifier * 100).toFixed(1)}%
                  </span>
                </div>
                <Progress value={Math.max(0, Math.min(100, 50 + gameplayImpact.staffEfficiencyModifier * 50))} className="h-2" />
              </div>
              
              <div className="p-4 bg-gray-800/50 rounded-lg border border-gray-600/50">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-300">Maintenance Risk</span>
                  <span className="font-bold text-orange-400">
                    {(gameplayImpact.maintenanceRisk * 100).toFixed(1)}%
                  </span>
                </div>
                <Progress value={gameplayImpact.maintenanceRisk * 100} className="h-2" />
              </div>
              
              <div className="p-4 bg-gray-800/50 rounded-lg border border-gray-600/50">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-300">Emergency Risk</span>
                  <span className="font-bold text-red-400">
                    {(gameplayImpact.emergencyRisk * 100).toFixed(1)}%
                  </span>
                </div>
                <Progress value={gameplayImpact.emergencyRisk * 100} className="h-2" />
              </div>
              
              <div className="p-4 bg-gray-800/50 rounded-lg border border-gray-600/50">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-300">Energy Costs</span>
                  <span className={`font-bold ${
                    gameplayImpact.energyCostModifier <= 0 ? 'text-green-400' : 'text-red-400'
                  }`}>
                    {gameplayImpact.energyCostModifier >= 0 ? '+' : ''}{(gameplayImpact.energyCostModifier * 100).toFixed(1)}%
                  </span>
                </div>
                <Progress value={Math.max(0, Math.min(100, 50 + gameplayImpact.energyCostModifier * 25))} className="h-2" />
              </div>
            </div>
            
            <div className="mt-6 p-4 bg-blue-600/10 border border-blue-500/30 rounded-lg">
              <div className="flex items-start gap-3">
                <Info className="w-5 h-5 text-blue-400 mt-0.5" />
                <div>
                  <h4 className="text-blue-400 font-semibold mb-2">Strategic Recommendations</h4>
                  <ul className="text-blue-300 text-sm space-y-1">
                    {gameplayImpact.occupancyModifier > 0.1 && (
                      <li>• Consider raising room rates due to high demand</li>
                    )}
                    {gameplayImpact.occupancyModifier < -0.1 && (
                      <li>• Implement promotional pricing to boost occupancy</li>
                    )}
                    {gameplayImpact.maintenanceRisk > 0.3 && (
                      <li>• Increase maintenance staff and conduct preventive checks</li>
                    )}
                    {gameplayImpact.emergencyRisk > 0.2 && (
                      <li>• Review emergency procedures and ensure staff readiness</li>
                    )}
                    {gameplayImpact.energyCostModifier > 0.5 && (
                      <li>• Implement energy-saving measures to control costs</li>
                    )}
                    {gameplayImpact.staffEfficiencyModifier < -0.1 && (
                      <li>• Provide additional support and resources to staff</li>
                    )}
                  </ul>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

export { WeatherEconomicEngine };
export type { WeatherCondition, EconomicFactors, LocalEvent };