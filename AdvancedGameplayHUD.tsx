import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  CloudRain, Sun, Snowflake, Wind, Thermometer, TrendingUp, TrendingDown,
  Zap, Wifi, Droplets, Shield, Camera, Users, Clock, Star, AlertTriangle,
  Phone, MessageSquare, Building, Car, Plane, Coffee, Bell, Activity
} from 'lucide-react';
import { ultraAIEngine, WeatherSystem, EconomicFactors, HotelSystemStatus } from './UltraGameEngine';

interface AdvancedHUDProps {
  playerStats: any;
  playerSkills: any;
  gameTime: any;
  isPaused: boolean;
  onTogglePause: () => void;
}

export function AdvancedGameplayHUD({ 
  playerStats, 
  playerSkills, 
  gameTime, 
  isPaused, 
  onTogglePause 
}: AdvancedHUDProps) {
  const [weather, setWeather] = useState<WeatherSystem | null>(null);
  const [economy, setEconomy] = useState<EconomicFactors | null>(null);
  const [hotelSystems, setHotelSystems] = useState<HotelSystemStatus | null>(null);
  const [activeNotifications, setActiveNotifications] = useState<string[]>([]);
  const [selectedTab, setSelectedTab] = useState('overview');

  useEffect(() => {
    // Update advanced systems data
    const updateInterval = setInterval(() => {
      setWeather(ultraAIEngine.getWeatherData());
      setEconomy(ultraAIEngine.getEconomicData());
      setHotelSystems(ultraAIEngine.getHotelSystemsStatus());
    }, 5000);

    return () => clearInterval(updateInterval);
  }, []);

  const getWeatherIcon = (condition: string) => {
    switch (condition) {
      case 'clear': return <Sun className="w-5 h-5 text-yellow-500" />;
      case 'rainy': return <CloudRain className="w-5 h-5 text-blue-500" />;
      case 'stormy': return <CloudRain className="w-5 h-5 text-purple-500" />;
      case 'snowy': return <Snowflake className="w-5 h-5 text-blue-200" />;
      case 'foggy': return <Wind className="w-5 h-5 text-gray-400" />;
      default: return <Sun className="w-5 h-5" />;
    }
  };

  const getSystemHealthColor = (value: number) => {
    if (value >= 80) return 'text-green-400';
    if (value >= 60) return 'text-yellow-400';
    if (value >= 40) return 'text-orange-400';
    return 'text-red-400';
  };

  const calculateOverallSystemHealth = () => {
    if (!hotelSystems) return 0;
    
    const elevatorHealth = hotelSystems.elevators.filter(e => e.working).length / hotelSystems.elevators.length * 100;
    const acHealth = hotelSystems.airConditioning.efficiency;
    const internetHealth = hotelSystems.internet.stability;
    const powerHealth = hotelSystems.electrical.powerStability;
    
    return Math.round((elevatorHealth + acHealth + internetHealth + powerHealth) / 4);
  };

  return (
    <div className="fixed top-4 left-4 right-4 z-40 pointer-events-none">
      <div className="flex gap-4 pointer-events-auto">
        {/* Main HUD Panel */}
        <Card className="bg-black/95 border-gray-600/50 backdrop-blur-xl shadow-2xl min-w-[300px]">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-white text-lg">Command Center</CardTitle>
              <div className="flex items-center gap-2">
                <Badge className={`${isPaused ? 'bg-yellow-600/20 text-yellow-300' : 'bg-green-600/20 text-green-300'}`}>
                  {isPaused ? 'PAUSED' : 'ACTIVE'}
                </Badge>
                <Button
                  onClick={onTogglePause}
                  size="sm"
                  className="bg-gray-700 hover:bg-gray-600 text-white"
                >
                  {isPaused ? '▶️' : '⏸️'}
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <Tabs value={selectedTab} onValueChange={setSelectedTab} className="w-full">
              <TabsList className="grid w-full grid-cols-4 bg-gray-800 h-8">
                <TabsTrigger value="overview" className="text-xs text-white data-[state=active]:bg-blue-600">
                  Overview
                </TabsTrigger>
                <TabsTrigger value="systems" className="text-xs text-white data-[state=active]:bg-blue-600">
                  Systems
                </TabsTrigger>
                <TabsTrigger value="weather" className="text-xs text-white data-[state=active]:bg-blue-600">
                  Weather
                </TabsTrigger>
                <TabsTrigger value="business" className="text-xs text-white data-[state=active]:bg-blue-600">
                  Business
                </TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-3 mt-3">
                {/* Player Status */}
                <div className="grid grid-cols-2 gap-2">
                  <div className="p-2 bg-gray-800/50 rounded">
                    <div className="flex items-center gap-1 mb-1">
                      <Activity className="w-3 h-3 text-green-400" />
                      <span className="text-xs text-gray-300">Energy</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Progress value={playerStats.energy} className="flex-1 h-2 bg-gray-700" />
                      <span className="text-xs text-white">{Math.round(playerStats.energy)}</span>
                    </div>
                  </div>
                  
                  <div className="p-2 bg-gray-800/50 rounded">
                    <div className="flex items-center gap-1 mb-1">
                      <AlertTriangle className="w-3 h-3 text-yellow-400" />
                      <span className="text-xs text-gray-300">Stress</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Progress value={playerStats.stress} className="flex-1 h-2 bg-gray-700" />
                      <span className="text-xs text-white">{Math.round(playerStats.stress)}</span>
                    </div>
                  </div>
                </div>

                {/* Key Skills */}
                <div className="space-y-1">
                  <h4 className="text-xs text-gray-400 uppercase tracking-wide">Top Skills</h4>
                  {Object.entries(playerSkills)
                    .sort(([,a], [,b]) => (b as number) - (a as number))
                    .slice(0, 3)
                    .map(([skill, level]) => (
                      <div key={skill} className="flex justify-between items-center">
                        <span className="text-xs text-gray-300 capitalize">{skill.replace(/([A-Z])/g, ' $1').trim()}</span>
                        <Badge className="text-xs bg-blue-600/20 text-blue-300">
                          {Math.round(level as number)}
                        </Badge>
                      </div>
                    ))
                  }
                </div>

                {/* Active Alerts */}
                <div className="space-y-1">
                  <h4 className="text-xs text-gray-400 uppercase tracking-wide">Active Alerts</h4>
                  <div className="space-y-1 max-h-20 overflow-y-auto">
                    {hotelSystems && calculateOverallSystemHealth() < 70 && (
                      <div className="flex items-center gap-2 p-1 bg-red-600/10 rounded text-xs">
                        <AlertTriangle className="w-3 h-3 text-red-400" />
                        <span className="text-red-300">System maintenance needed</span>
                      </div>
                    )}
                    {weather?.condition === 'stormy' && (
                      <div className="flex items-center gap-2 p-1 bg-yellow-600/10 rounded text-xs">
                        <CloudRain className="w-3 h-3 text-yellow-400" />
                        <span className="text-yellow-300">Severe weather advisory</span>
                      </div>
                    )}
                    {playerStats.stress > 70 && (
                      <div className="flex items-center gap-2 p-1 bg-orange-600/10 rounded text-xs">
                        <Activity className="w-3 h-3 text-orange-400" />
                        <span className="text-orange-300">High stress levels detected</span>
                      </div>
                    )}
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="systems" className="space-y-3 mt-3">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-300">Overall Health</span>
                    <Badge className={`text-xs ${getSystemHealthColor(calculateOverallSystemHealth())}`}>
                      {calculateOverallSystemHealth()}%
                    </Badge>
                  </div>
                  
                  {hotelSystems && (
                    <>
                      <div className="grid grid-cols-2 gap-2 text-xs">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-1">
                            <Zap className="w-3 h-3" />
                            <span className="text-gray-300">Power</span>
                          </div>
                          <span className={getSystemHealthColor(hotelSystems.electrical.powerStability)}>
                            {hotelSystems.electrical.powerStability}%
                          </span>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-1">
                            <Wifi className="w-3 h-3" />
                            <span className="text-gray-300">Internet</span>
                          </div>
                          <span className={getSystemHealthColor(hotelSystems.internet.stability)}>
                            {hotelSystems.internet.stability}%
                          </span>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-1">
                            <Thermometer className="w-3 h-3" />
                            <span className="text-gray-300">AC</span>
                          </div>
                          <span className={getSystemHealthColor(hotelSystems.airConditioning.efficiency)}>
                            {hotelSystems.airConditioning.efficiency}%
                          </span>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-1">
                            <Droplets className="w-3 h-3" />
                            <span className="text-gray-300">Water</span>
                          </div>
                          <span className={getSystemHealthColor(hotelSystems.plumbing.pressure)}>
                            {hotelSystems.plumbing.pressure} PSI
                          </span>
                        </div>
                      </div>
                      
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <Shield className="w-3 h-3 text-blue-400" />
                          <span className="text-xs text-gray-300">Security Systems</span>
                        </div>
                        <div className="pl-5 space-y-1 text-xs">
                          <div className="flex justify-between">
                            <span className="text-gray-400">Cameras Active</span>
                            <span className="text-green-400">{hotelSystems.security.cameras}/24</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-400">Alarms</span>
                            <span className={hotelSystems.security.alarms ? 'text-green-400' : 'text-red-400'}>
                              {hotelSystems.security.alarms ? 'Online' : 'Offline'}
                            </span>
                          </div>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </TabsContent>

              <TabsContent value="weather" className="space-y-3 mt-3">
                {weather && (
                  <>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        {getWeatherIcon(weather.condition)}
                        <span className="text-white capitalize">{weather.condition}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Thermometer className="w-3 h-3 text-orange-400" />
                        <span className="text-white">{weather.temperature}°F</span>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div className="flex justify-between">
                        <span className="text-gray-400">Humidity</span>
                        <span className="text-white">{weather.humidity}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Wind</span>
                        <span className="text-white">{weather.windSpeed} mph</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Pressure</span>
                        <span className="text-white">{weather.pressure} mb</span>
                      </div>
                    </div>
                    
                    <div className="space-y-1">
                      <h4 className="text-xs text-gray-400 uppercase">Forecast</h4>
                      <div className="flex justify-between text-xs">
                        <span className="text-gray-300">Tomorrow</span>
                        <span className="text-white capitalize">{weather.forecast.tomorrow}</span>
                      </div>
                      <div className="flex justify-between text-xs">
                        <span className="text-gray-300">Day After</span>
                        <span className="text-white capitalize">{weather.forecast.dayAfter}</span>
                      </div>
                    </div>
                    
                    {weather.condition === 'stormy' && (
                      <div className="p-2 bg-yellow-600/10 border border-yellow-500/30 rounded text-xs">
                        <div className="flex items-center gap-1 mb-1">
                          <AlertTriangle className="w-3 h-3 text-yellow-400" />
                          <span className="text-yellow-300 font-medium">Weather Advisory</span>
                        </div>
                        <span className="text-yellow-200">
                          Severe weather may affect guest arrivals and hotel operations.
                        </span>
                      </div>
                    )}
                  </>
                )}
              </TabsContent>

              <TabsContent value="business" className="space-y-3 mt-3">
                {economy && (
                  <>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-gray-300">Market Demand</span>
                        <div className="flex items-center gap-1">
                          {economy.marketDemand > 70 ? (
                            <TrendingUp className="w-3 h-3 text-green-400" />
                          ) : economy.marketDemand < 30 ? (
                            <TrendingDown className="w-3 h-3 text-red-400" />
                          ) : (
                            <Activity className="w-3 h-3 text-yellow-400" />
                          )}
                          <span className="text-white">{Math.round(economy.marketDemand)}%</span>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-gray-300">Local Events</span>
                        <Badge className={`text-xs ${
                          economy.localEventImpact > 1.5 ? 'bg-green-600/20 text-green-300' :
                          economy.localEventImpact < 0.8 ? 'bg-red-600/20 text-red-300' :
                          'bg-yellow-600/20 text-yellow-300'
                        }`}>
                          {economy.localEventImpact > 1.5 ? 'High Impact' :
                           economy.localEventImpact < 0.8 ? 'Low Impact' : 'Normal'}
                        </Badge>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-gray-300">Competitor Rate</span>
                        <span className="text-white">${Math.round(economy.competitorPricing)}/night</span>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-gray-300">Economic Health</span>
                        <span className={getSystemHealthColor(economy.economicHealth)}>
                          {Math.round(economy.economicHealth)}%
                        </span>
                      </div>
                    </div>
                    
                    {economy.localEventImpact > 1.5 && (
                      <div className="p-2 bg-green-600/10 border border-green-500/30 rounded text-xs">
                        <div className="flex items-center gap-1 mb-1">
                          <TrendingUp className="w-3 h-3 text-green-400" />
                          <span className="text-green-300 font-medium">Business Opportunity</span>
                        </div>
                        <span className="text-green-200">
                          High demand period - consider premium pricing strategies.
                        </span>
                      </div>
                    )}
                  </>
                )}
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        {/* Quick Actions Panel */}
        <Card className="bg-black/95 border-gray-600/50 backdrop-blur-xl shadow-2xl">
          <CardHeader className="pb-3">
            <CardTitle className="text-white text-lg">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <Button className="w-full justify-start h-8 bg-blue-600/20 hover:bg-blue-600/30 text-blue-300 border-blue-600/50" variant="outline">
              <Phone className="w-3 h-3 mr-2" />
              Call Manager
            </Button>
            <Button className="w-full justify-start h-8 bg-green-600/20 hover:bg-green-600/30 text-green-300 border-green-600/50" variant="outline">
              <Coffee className="w-3 h-3 mr-2" />
              Take Break
            </Button>
            <Button className="w-full justify-start h-8 bg-purple-600/20 hover:bg-purple-600/30 text-purple-300 border-purple-600/50" variant="outline">
              <MessageSquare className="w-3 h-3 mr-2" />
              Guest Services
            </Button>
            <Button className="w-full justify-start h-8 bg-orange-600/20 hover:bg-orange-600/30 text-orange-300 border-orange-600/50" variant="outline">
              <AlertTriangle className="w-3 h-3 mr-2" />
              Maintenance
            </Button>
          </CardContent>
        </Card>

        {/* Time & Location Panel */}
        <Card className="bg-black/95 border-gray-600/50 backdrop-blur-xl shadow-2xl">
          <CardContent className="p-4 space-y-2">
            <div className="text-center">
              <div className="text-white text-xl font-mono">
                {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </div>
              <div className="text-gray-400 text-xs">
                Day {gameTime.day} • Week {gameTime.week}
              </div>
            </div>
            
            <div className="space-y-1 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-gray-400">Shift</span>
                <span className="text-white">Night</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-400">Location</span>
                <span className="text-white">Front Desk</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-400">Status</span>
                <Badge className="bg-green-600/20 text-green-300 text-xs">
                  On Duty
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}