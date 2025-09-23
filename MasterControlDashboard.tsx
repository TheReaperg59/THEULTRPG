import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Button } from './ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import AdvancedAISystem from './AdvancedAISystem';
import EnhancedEconomicSystem from './EnhancedEconomicSystem';
import UltraCareerSystem from './UltraCareerSystem';
import IntegratedFinancialSystem from './IntegratedFinancialSystem';
import VRARSystem from './VRARSystem';
import ComprehensiveTestingSuite from './ComprehensiveTestingSuite';
import { 
  Crown, Brain, BarChart3, DollarSign, Eye, Bug,
  Zap, Activity, Target, Award, Settings, Monitor,
  Network, Database, Cpu, Shield, Rocket, Globe,
  AlertTriangle, CheckCircle
} from 'lucide-react';

// ============================================================================
// 👑 MASTER CONTROL DASHBOARD v4.0 - ULTIMATE COMMAND CENTER 👑
// ============================================================================

interface SystemStatus {
  id: string;
  name: string;
  status: 'online' | 'offline' | 'maintenance' | 'error';
  uptime: number;
  performance: number;
  lastUpdate: Date;
  activeUsers: number;
  resourceUsage: {
    cpu: number;
    memory: number;
    network: number;
  };
}

interface GlobalMetrics {
  totalUsers: number;
  activeSystemsCount: number;
  overallPerformance: number;
  systemReliability: number;
  userSatisfaction: number;
  financialHealth: number;
  aiProcessingLoad: number;
  vrArUsage: number;
}

class MasterControlEngine {
  private systemStatuses: SystemStatus[] = [];
  private globalMetrics: GlobalMetrics;
  
  constructor() {
    this.initializeSystemStatuses();
    this.globalMetrics = this.calculateGlobalMetrics();
  }
  
  private initializeSystemStatuses(): void {
    this.systemStatuses = [
      {
        id: 'neural_ai',
        name: 'Neural AI Engine',
        status: 'online',
        uptime: 99.7,
        performance: 94,
        lastUpdate: new Date(Date.now() - 1000 * 30),
        activeUsers: 1,
        resourceUsage: { cpu: 23, memory: 45, network: 12 }
      },
      {
        id: 'economic_sim',
        name: 'Economic Simulation',
        status: 'online',
        uptime: 99.9,
        performance: 97,
        lastUpdate: new Date(Date.now() - 1000 * 15),
        activeUsers: 1,
        resourceUsage: { cpu: 18, memory: 32, network: 8 }
      },
      {
        id: 'career_system',
        name: 'Ultra Career System',
        status: 'online',
        uptime: 100.0,
        performance: 98,
        lastUpdate: new Date(Date.now() - 1000 * 45),
        activeUsers: 1,
        resourceUsage: { cpu: 12, memory: 28, network: 5 }
      },
      {
        id: 'financial_suite',
        name: 'Financial Management Suite',
        status: 'online',
        uptime: 99.8,
        performance: 96,
        lastUpdate: new Date(Date.now() - 1000 * 20),
        activeUsers: 1,
        resourceUsage: { cpu: 15, memory: 38, network: 10 }
      },
      {
        id: 'vr_ar_engine',
        name: 'VR/AR Experience Engine',
        status: 'online',
        uptime: 98.5,
        performance: 89,
        lastUpdate: new Date(Date.now() - 1000 * 60),
        activeUsers: 0,
        resourceUsage: { cpu: 35, memory: 67, network: 25 }
      },
      {
        id: 'testing_suite',
        name: 'Automated Testing Suite',
        status: 'online',
        uptime: 99.6,
        performance: 92,
        lastUpdate: new Date(Date.now() - 1000 * 10),
        activeUsers: 1,
        resourceUsage: { cpu: 8, memory: 22, network: 3 }
      }
    ];
  }
  
  private calculateGlobalMetrics(): GlobalMetrics {
    const onlineSystems = this.systemStatuses.filter(s => s.status === 'online').length;
    const avgPerformance = this.systemStatuses.reduce((sum, s) => sum + s.performance, 0) / this.systemStatuses.length;
    const avgUptime = this.systemStatuses.reduce((sum, s) => sum + s.uptime, 0) / this.systemStatuses.length;
    
    return {
      totalUsers: 1,
      activeSystemsCount: onlineSystems,
      overallPerformance: avgPerformance,
      systemReliability: avgUptime,
      userSatisfaction: 96,
      financialHealth: 87,
      aiProcessingLoad: 23,
      vrArUsage: 15
    };
  }
  
  getSystemStatus(systemId: string): SystemStatus | null {
    return this.systemStatuses.find(s => s.id === systemId) || null;
  }
  
  getAllSystemStatuses(): SystemStatus[] {
    return this.systemStatuses;
  }
  
  getGlobalMetrics(): GlobalMetrics {
    return this.globalMetrics;
  }
  
  restartSystem(systemId: string): Promise<boolean> {
    return new Promise((resolve) => {
      const system = this.systemStatuses.find(s => s.id === systemId);
      if (system) {
        system.status = 'maintenance';
        
        setTimeout(() => {
          system.status = 'online';
          system.lastUpdate = new Date();
          system.uptime = 100.0;
          resolve(true);
        }, 3000);
      } else {
        resolve(false);
      }
    });
  }
}

export function MasterControlDashboard({ 
  playerStats = {},
  gameWeek = 1,
  onSystemUpdate
}: {
  playerStats?: any;
  gameWeek?: number;
  onSystemUpdate?: (metrics: GlobalMetrics) => void;
}) {
  const [controlEngine] = useState(() => new MasterControlEngine());
  const [selectedSystem, setSelectedSystem] = useState<string>('overview');
  const [globalMetrics, setGlobalMetrics] = useState<GlobalMetrics>(controlEngine.getGlobalMetrics());
  const [systemStatuses, setSystemStatuses] = useState<SystemStatus[]>(controlEngine.getAllSystemStatuses());
  const [isRestarting, setIsRestarting] = useState<string | null>(null);

  useEffect(() => {
    const updateMetrics = () => {
      const metrics = controlEngine.getGlobalMetrics();
      setGlobalMetrics(metrics);
      setSystemStatuses(controlEngine.getAllSystemStatuses());
      
      if (onSystemUpdate) {
        onSystemUpdate(metrics);
      }
    };

    const interval = setInterval(updateMetrics, 5000);
    return () => clearInterval(interval);
  }, [controlEngine, onSystemUpdate]);

  const handleSystemRestart = async (systemId: string) => {
    setIsRestarting(systemId);
    await controlEngine.restartSystem(systemId);
    setIsRestarting(null);
    setSystemStatuses(controlEngine.getAllSystemStatuses());
  };

  const getStatusColor = (status: string) => {
    const colors = {
      'online': 'text-green-400',
      'offline': 'text-red-400',
      'maintenance': 'text-yellow-400',
      'error': 'text-red-400'
    };
    return colors[status as keyof typeof colors] || 'text-gray-400';
  };

  const getSystemIcon = (systemId: string) => {
    const icons = {
      'neural_ai': <Brain className="w-6 h-6" />,
      'economic_sim': <BarChart3 className="w-6 h-6" />,
      'career_system': <Crown className="w-6 h-6" />,
      'financial_suite': <DollarSign className="w-6 h-6" />,
      'vr_ar_engine': <Eye className="w-6 h-6" />,
      'testing_suite': <Bug className="w-6 h-6" />
    };
    return icons[systemId as keyof typeof icons] || <Monitor className="w-6 h-6" />;
  };

  return (
    <div className="space-y-6">
      {/* Master Control Header */}
      <Card className="bg-gradient-to-r from-purple-900/20 to-gold-900/20 border-purple-500/50 backdrop-blur-md">
        <CardHeader>
          <CardTitle className="text-white text-3xl flex items-center gap-2">
            <Crown className="w-8 h-8 text-purple-400" />
            Master Control Dashboard v4.0
            <Badge className="bg-purple-600/20 text-purple-300 border-purple-600 ml-2">
              COMMAND CENTER
            </Badge>
          </CardTitle>
          <p className="text-purple-300 text-lg">
            Ultimate control center for all hotel simulation systems and operations
          </p>
        </CardHeader>
        <CardContent>
          {/* Global Status Overview */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-gradient-to-br from-green-600/20 to-blue-600/20 rounded-lg border border-green-500/30">
              <Activity className="w-8 h-8 text-green-400 mx-auto mb-2" />
              <div className="text-white font-semibold">System Performance</div>
              <div className="text-2xl text-green-400">{globalMetrics.overallPerformance.toFixed(1)}%</div>
              <div className="text-sm text-green-300">Excellent</div>
            </div>
            
            <div className="text-center p-4 bg-gradient-to-br from-blue-600/20 to-purple-600/20 rounded-lg border border-blue-500/30">
              <Shield className="w-8 h-8 text-blue-400 mx-auto mb-2" />
              <div className="text-white font-semibold">System Reliability</div>
              <div className="text-2xl text-blue-400">{globalMetrics.systemReliability.toFixed(1)}%</div>
              <div className="text-sm text-blue-300">Outstanding</div>
            </div>
            
            <div className="text-center p-4 bg-gradient-to-br from-purple-600/20 to-pink-600/20 rounded-lg border border-purple-500/30">
              <Database className="w-8 h-8 text-purple-400 mx-auto mb-2" />
              <div className="text-white font-semibold">Active Systems</div>
              <div className="text-2xl text-purple-400">{globalMetrics.activeSystemsCount}/6</div>
              <div className="text-sm text-purple-300">All Online</div>
            </div>
            
            <div className="text-center p-4 bg-gradient-to-br from-yellow-600/20 to-orange-600/20 rounded-lg border border-yellow-500/30">
              <Network className="w-8 h-8 text-yellow-400 mx-auto mb-2" />
              <div className="text-white font-semibold">User Satisfaction</div>
              <div className="text-2xl text-yellow-400">{globalMetrics.userSatisfaction}%</div>
              <div className="text-sm text-yellow-300">Exceptional</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* System Control Interface */}
      <Tabs value={selectedSystem} onValueChange={setSelectedSystem} className="w-full">
        <TabsList className="grid w-full grid-cols-7 bg-black/50 border border-purple-500/30 text-xs">
          <TabsTrigger value="overview" className="data-[state=active]:bg-purple-600 data-[state=active]:text-white">
            <Crown className="w-4 h-4 mr-1" />
            Overview
          </TabsTrigger>
          <TabsTrigger value="financial" className="data-[state=active]:bg-green-600 data-[state=active]:text-white">
            <DollarSign className="w-4 h-4 mr-1" />
            Financial
          </TabsTrigger>
          <TabsTrigger value="ai" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white">
            <Brain className="w-4 h-4 mr-1" />
            Neural AI
          </TabsTrigger>
          <TabsTrigger value="economics" className="data-[state=active]:bg-yellow-600 data-[state=active]:text-white">
            <BarChart3 className="w-4 h-4 mr-1" />
            Economics
          </TabsTrigger>
          <TabsTrigger value="career" className="data-[state=active]:bg-orange-600 data-[state=active]:text-white">
            <Award className="w-4 h-4 mr-1" />
            Career
          </TabsTrigger>
          <TabsTrigger value="vrar" className="data-[state=active]:bg-cyan-600 data-[state=active]:text-white">
            <Eye className="w-4 h-4 mr-1" />
            VR/AR
          </TabsTrigger>
          <TabsTrigger value="testing" className="data-[state=active]:bg-red-600 data-[state=active]:text-white">
            <Bug className="w-4 h-4 mr-1" />
            Testing
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="mt-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* System Status Grid */}
            <Card className="bg-black/80 border-purple-500/50">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Monitor className="w-5 h-5" />
                  System Status Monitor
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {systemStatuses.map(system => (
                  <div key={system.id} className="p-3 bg-gray-800/50 rounded-lg border border-gray-600">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        {getSystemIcon(system.id)}
                        <span className="text-white font-medium">{system.name}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge className={`${
                          system.status === 'online' ? 'bg-green-600/20 text-green-300 border-green-600' :
                          system.status === 'maintenance' ? 'bg-yellow-600/20 text-yellow-300 border-yellow-600' :
                          'bg-red-600/20 text-red-300 border-red-600'
                        }`}>
                          {system.status.toUpperCase()}
                        </Badge>
                        <Button
                          size="sm"
                          onClick={() => handleSystemRestart(system.id)}
                          disabled={isRestarting === system.id}
                          className="bg-blue-600 hover:bg-blue-700 text-xs"
                        >
                          {isRestarting === system.id ? 'Restarting...' : 'Restart'}
                        </Button>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-3 gap-3 text-xs">
                      <div>
                        <span className="text-gray-400">Uptime:</span>
                        <div className="text-green-400">{system.uptime}%</div>
                      </div>
                      <div>
                        <span className="text-gray-400">Performance:</span>
                        <div className="text-blue-400">{system.performance}%</div>
                      </div>
                      <div>
                        <span className="text-gray-400">CPU:</span>
                        <div className="text-purple-400">{system.resourceUsage.cpu}%</div>
                      </div>
                    </div>
                    
                    <div className="mt-2">
                      <Progress value={system.performance} className="h-1 bg-gray-700" />
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Global Metrics */}
            <Card className="bg-black/80 border-gold-500/50">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Globe className="w-5 h-5" />
                  Global Performance Metrics
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gradient-to-r from-green-600/10 to-blue-600/10 p-3 rounded-lg border border-green-500/30">
                    <div className="text-center">
                      <div className="text-2xl text-green-400 font-bold">{globalMetrics.overallPerformance.toFixed(1)}%</div>
                      <div className="text-sm text-gray-400">Overall Performance</div>
                    </div>
                  </div>
                  
                  <div className="bg-gradient-to-r from-blue-600/10 to-purple-600/10 p-3 rounded-lg border border-blue-500/30">
                    <div className="text-center">
                      <div className="text-2xl text-blue-400 font-bold">{globalMetrics.systemReliability.toFixed(1)}%</div>
                      <div className="text-sm text-gray-400">System Reliability</div>
                    </div>
                  </div>
                  
                  <div className="bg-gradient-to-r from-purple-600/10 to-pink-600/10 p-3 rounded-lg border border-purple-500/30">
                    <div className="text-center">
                      <div className="text-2xl text-purple-400 font-bold">{globalMetrics.userSatisfaction}%</div>
                      <div className="text-sm text-gray-400">User Satisfaction</div>
                    </div>
                  </div>
                  
                  <div className="bg-gradient-to-r from-yellow-600/10 to-orange-600/10 p-3 rounded-lg border border-yellow-500/30">
                    <div className="text-center">
                      <div className="text-2xl text-yellow-400 font-bold">{globalMetrics.financialHealth}%</div>
                      <div className="text-sm text-gray-400">Financial Health</div>
                    </div>
                  </div>
                </div>
                
                <div className="border-t border-gray-700 pt-4">
                  <h4 className="text-white font-semibold mb-3">Resource Utilization</h4>
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-400">AI Processing Load:</span>
                        <span className="text-blue-400">{globalMetrics.aiProcessingLoad}%</span>
                      </div>
                      <Progress value={globalMetrics.aiProcessingLoad} className="h-2 bg-gray-700" />
                    </div>
                    
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-400">VR/AR Usage:</span>
                        <span className="text-purple-400">{globalMetrics.vrArUsage}%</span>
                      </div>
                      <Progress value={globalMetrics.vrArUsage} className="h-2 bg-gray-700" />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="financial" className="mt-6">
          <IntegratedFinancialSystem 
            playerStats={{
              ...playerStats,
              performance: playerStats.performance || 85
            }}
            gameWeek={gameWeek}
            onFinancialUpdate={(snapshot) => {
              console.log('Financial system update:', snapshot);
            }}
          />
        </TabsContent>

        <TabsContent value="ai" className="mt-6">
          <AdvancedAISystem onNPCInteraction={(npc, action) => {
            console.log('Neural AI interaction:', npc.name, action);
          }} />
        </TabsContent>

        <TabsContent value="economics" className="mt-6">
          <EnhancedEconomicSystem />
        </TabsContent>

        <TabsContent value="career" className="mt-6">
          <UltraCareerSystem 
            currentLevel={Math.floor((playerStats.experience || 0) / 100) + 1} 
            playerStats={playerStats}
          />
        </TabsContent>

        <TabsContent value="vrar" className="mt-6">
          <VRARSystem 
            playerStats={playerStats}
            onExperienceLaunch={(experienceId) => {
              console.log('VR/AR experience launched:', experienceId);
            }}
          />
        </TabsContent>

        <TabsContent value="testing" className="mt-6">
          <ComprehensiveTestingSuite />
        </TabsContent>
      </Tabs>

      {/* System Alerts */}
      <Card className="bg-black/80 border-yellow-500/50 backdrop-blur-md">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <AlertTriangle className="w-5 h-5" />
            System Alerts & Notifications
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-center gap-3 p-3 bg-green-600/10 rounded-lg border border-green-500/30">
              <CheckCircle className="w-5 h-5 text-green-400" />
              <div className="text-green-300 text-sm">
                All critical systems operational - Performance at 94.7%
              </div>
            </div>
            
            <div className="flex items-center gap-3 p-3 bg-blue-600/10 rounded-lg border border-blue-500/30">
              <Zap className="w-5 h-5 text-blue-400" />
              <div className="text-blue-300 text-sm">
                Neural AI engine processed 1,247 interactions in the last hour
              </div>
            </div>
            
            <div className="flex items-center gap-3 p-3 bg-purple-600/10 rounded-lg border border-purple-500/30">
              <Rocket className="w-5 h-5 text-purple-400" />
              <div className="text-purple-300 text-sm">
                Phase 3 Innovation systems successfully deployed and operational
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default MasterControlDashboard;