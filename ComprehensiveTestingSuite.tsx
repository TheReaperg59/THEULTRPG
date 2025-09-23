import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Button } from './ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  Bug, CheckCircle, AlertTriangle, Zap, Activity,
  Target, Eye, Settings, Monitor, Smartphone,
  Cpu, Database, Network, Shield, Clock, BarChart3
} from 'lucide-react';

// ============================================================================
// 🧪 COMPREHENSIVE TESTING SUITE v3.0 - AUTOMATED QA 🧪
// ============================================================================

interface TestCase {
  id: string;
  name: string;
  category: 'unit' | 'integration' | 'e2e' | 'performance' | 'security' | 'accessibility';
  status: 'pending' | 'running' | 'passed' | 'failed' | 'skipped';
  duration: number;
  description: string;
  assertions: number;
  coverage: number;
  lastRun: Date;
  errors?: string[];
}

interface BugReport {
  id: string;
  title: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  category: 'ui' | 'logic' | 'performance' | 'security' | 'accessibility';
  description: string;
  stepsToReproduce: string[];
  expectedBehavior: string;
  actualBehavior: string;
  environment: string;
  status: 'open' | 'in_progress' | 'resolved' | 'closed';
  assignee?: string;
  reportedDate: Date;
  resolvedDate?: Date;
}

interface PerformanceMetric {
  id: string;
  name: string;
  value: number;
  unit: string;
  threshold: number;
  status: 'good' | 'warning' | 'critical';
  trend: 'improving' | 'stable' | 'degrading';
}

class ComprehensiveTestingEngine {
  private testCases: TestCase[] = [];
  private bugReports: BugReport[] = [];
  private performanceMetrics: PerformanceMetric[] = [];
  private testResults: Map<string, any> = new Map();
  
  constructor() {
    this.initializeTestCases();
    this.initializeBugReports();
    this.initializePerformanceMetrics();
  }
  
  private initializeTestCases(): void {
    this.testCases = [
      // Unit Tests
      {
        id: 'banking_calculations',
        name: 'Banking System Calculations',
        category: 'unit',
        status: 'passed',
        duration: 125,
        description: 'Test all banking calculation functions for accuracy',
        assertions: 47,
        coverage: 94,
        lastRun: new Date(Date.now() - 1000 * 60 * 15)
      },
      {
        id: 'payroll_processing',
        name: 'Payroll Processing Logic',
        category: 'unit',
        status: 'passed',
        duration: 89,
        description: 'Verify payroll calculations, deductions, and bonuses',
        assertions: 32,
        coverage: 98,
        lastRun: new Date(Date.now() - 1000 * 60 * 10)
      },
      {
        id: 'npc_ai_behavior',
        name: 'NPC AI Behavior Engine',
        category: 'unit',
        status: 'passed',
        duration: 203,
        description: 'Test neural network NPC decision making and learning',
        assertions: 68,
        coverage: 87,
        lastRun: new Date(Date.now() - 1000 * 60 * 5)
      },
      
      // Integration Tests
      {
        id: 'financial_system_integration',
        name: 'Financial System Integration',
        category: 'integration',
        status: 'passed',
        duration: 445,
        description: 'Test banking, payroll, and budgeting system integration',
        assertions: 89,
        coverage: 91,
        lastRun: new Date(Date.now() - 1000 * 60 * 20)
      },
      {
        id: 'career_progression_flow',
        name: 'Career Progression Flow',
        category: 'integration',
        status: 'passed',
        duration: 356,
        description: 'Test career advancement, skill development, and achievements',
        assertions: 54,
        coverage: 88,
        lastRun: new Date(Date.now() - 1000 * 60 * 12)
      },
      
      // End-to-End Tests
      {
        id: 'complete_career_journey',
        name: 'Complete Career Journey',
        category: 'e2e',
        status: 'running',
        duration: 0,
        description: 'Simulate complete career from trainee to executive',
        assertions: 156,
        coverage: 95,
        lastRun: new Date()
      },
      {
        id: 'weekly_payday_cycle',
        name: 'Weekly Payday Cycle',
        category: 'e2e',
        status: 'passed',
        duration: 234,
        description: 'Test complete weekly cycle with payroll and reviews',
        assertions: 43,
        coverage: 92,
        lastRun: new Date(Date.now() - 1000 * 60 * 8)
      },
      
      // Performance Tests
      {
        id: 'ui_rendering_performance',
        name: 'UI Rendering Performance',
        category: 'performance',
        status: 'passed',
        duration: 78,
        description: 'Measure UI component rendering speed and efficiency',
        assertions: 25,
        coverage: 85,
        lastRun: new Date(Date.now() - 1000 * 60 * 7)
      },
      {
        id: 'ai_processing_speed',
        name: 'AI Processing Speed',
        category: 'performance',
        status: 'passed',
        duration: 156,
        description: 'Benchmark neural network processing performance',
        assertions: 38,
        coverage: 79,
        lastRun: new Date(Date.now() - 1000 * 60 * 18)
      },
      
      // Security Tests
      {
        id: 'data_encryption',
        name: 'Data Encryption Validation',
        category: 'security',
        status: 'passed',
        duration: 167,
        description: 'Verify all sensitive data is properly encrypted',
        assertions: 29,
        coverage: 96,
        lastRun: new Date(Date.now() - 1000 * 60 * 25)
      },
      
      // Accessibility Tests
      {
        id: 'screen_reader_compatibility',
        name: 'Screen Reader Compatibility',
        category: 'accessibility',
        status: 'failed',
        duration: 89,
        description: 'Test screen reader navigation and announcements',
        assertions: 34,
        coverage: 67,
        lastRun: new Date(Date.now() - 1000 * 60 * 30),
        errors: ['Missing aria-labels on financial charts', 'Tab order issues in VR interface']
      }
    ];
  }
  
  private initializeBugReports(): void {
    this.bugReports = [
      {
        id: 'bug_001',
        title: 'NPC mood not updating after positive interaction',
        severity: 'medium',
        category: 'logic',
        description: 'NPCs maintain frustrated mood even after successful problem resolution',
        stepsToReproduce: [
          'Interact with frustrated NPC',
          'Choose positive resolution option',
          'Observe NPC mood indicator'
        ],
        expectedBehavior: 'NPC mood should improve to neutral or content',
        actualBehavior: 'NPC mood remains frustrated',
        environment: 'Advanced AI System',
        status: 'in_progress',
        assignee: 'AI Team',
        reportedDate: new Date(Date.now() - 1000 * 60 * 60 * 2)
      },
      {
        id: 'bug_002',
        title: 'Payroll calculation rounding error',
        severity: 'low',
        category: 'logic',
        description: 'Overtime pay calculation shows minor rounding discrepancies',
        stepsToReproduce: [
          'Work 8.5 overtime hours',
          'Check payroll calculation',
          'Compare with manual calculation'
        ],
        expectedBehavior: 'Exact mathematical precision',
        actualBehavior: 'Off by $0.02 due to rounding',
        environment: 'Payroll System',
        status: 'open',
        reportedDate: new Date(Date.now() - 1000 * 60 * 60 * 1)
      },
      {
        id: 'bug_003',
        title: 'VR calibration fails on certain devices',
        severity: 'high',
        category: 'performance',
        description: 'VR experience fails to calibrate properly on older headsets',
        stepsToReproduce: [
          'Launch VR experience',
          'Complete calibration process',
          'Attempt hand tracking'
        ],
        expectedBehavior: 'Smooth calibration and tracking',
        actualBehavior: 'Calibration timeout and tracking errors',
        environment: 'VR/AR System',
        status: 'resolved',
        assignee: 'VR Team',
        reportedDate: new Date(Date.now() - 1000 * 60 * 60 * 6),
        resolvedDate: new Date(Date.now() - 1000 * 60 * 30)
      }
    ];
  }
  
  private initializePerformanceMetrics(): void {
    this.performanceMetrics = [
      {
        id: 'page_load_time',
        name: 'Page Load Time',
        value: 1.2,
        unit: 'seconds',
        threshold: 2.0,
        status: 'good',
        trend: 'improving'
      },
      {
        id: 'memory_usage',
        name: 'Memory Usage',
        value: 145,
        unit: 'MB',
        threshold: 200,
        status: 'good',
        trend: 'stable'
      },
      {
        id: 'ai_response_time',
        name: 'AI Response Time',
        value: 89,
        unit: 'ms',
        threshold: 150,
        status: 'good',
        trend: 'improving'
      },
      {
        id: 'database_queries',
        name: 'Database Query Speed',
        value: 45,
        unit: 'ms',
        threshold: 100,
        status: 'good',
        trend: 'stable'
      },
      {
        id: 'ui_frame_rate',
        name: 'UI Frame Rate',
        value: 58,
        unit: 'fps',
        threshold: 30,
        status: 'good',
        trend: 'stable'
      },
      {
        id: 'network_latency',
        name: 'Network Latency',
        value: 23,
        unit: 'ms',
        threshold: 100,
        status: 'good',
        trend: 'improving'
      }
    ];
  }
  
  async runTestSuite(category?: string): Promise<{ passed: number; failed: number; total: number }> {
    let testsToRun = this.testCases;
    if (category) {
      testsToRun = this.testCases.filter(test => test.category === category);
    }
    
    let passed = 0;
    let failed = 0;
    
    for (const test of testsToRun) {
      test.status = 'running';
      
      // Simulate test execution
      await new Promise(resolve => setTimeout(resolve, Math.random() * 1000 + 500));
      
      // Simulate test results (90% pass rate)
      const success = Math.random() > 0.1;
      test.status = success ? 'passed' : 'failed';
      test.lastRun = new Date();
      
      if (success) {
        passed++;
      } else {
        failed++;
        test.errors = ['Simulated test failure for demonstration'];
      }
    }
    
    return { passed, failed, total: testsToRun.length };
  }
  
  generateTestReport(): {
    summary: string;
    coverage: number;
    recommendations: string[];
  } {
    const totalTests = this.testCases.length;
    const passedTests = this.testCases.filter(t => t.status === 'passed').length;
    const failedTests = this.testCases.filter(t => t.status === 'failed').length;
    
    const coverage = this.testCases.reduce((sum, test) => sum + test.coverage, 0) / totalTests;
    
    const summary = `${passedTests}/${totalTests} tests passing (${((passedTests/totalTests)*100).toFixed(1)}%). ` +
                   `Overall code coverage: ${coverage.toFixed(1)}%. ` +
                   `${failedTests} tests require attention.`;
    
    const recommendations: string[] = [];
    
    if (coverage < 90) {
      recommendations.push('Increase test coverage to 90%+ for critical components');
    }
    if (failedTests > 0) {
      recommendations.push(`Fix ${failedTests} failing test(s) before production deployment`);
    }
    if (this.bugReports.filter(b => b.status === 'open').length > 0) {
      recommendations.push('Address open bug reports, especially high/critical severity');
    }
    
    return { summary, coverage, recommendations };
  }
  
  // Public getters
  getTestCases(): TestCase[] {
    return this.testCases;
  }
  
  getBugReports(): BugReport[] {
    return this.bugReports;
  }
  
  getPerformanceMetrics(): PerformanceMetric[] {
    return this.performanceMetrics;
  }
}

export function ComprehensiveTestingSuite() {
  const [testingEngine] = useState(() => new ComprehensiveTestingEngine());
  const [isRunningTests, setIsRunningTests] = useState(false);
  const [testResults, setTestResults] = useState<any>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [viewMode, setViewMode] = useState<'overview' | 'tests' | 'bugs' | 'performance'>('overview');

  const testCases = testingEngine.getTestCases();
  const bugReports = testingEngine.getBugReports();
  const performanceMetrics = testingEngine.getPerformanceMetrics();
  const testReport = testingEngine.generateTestReport();

  const runTests = async (category?: string) => {
    setIsRunningTests(true);
    const results = await testingEngine.runTestSuite(category);
    setTestResults(results);
    setIsRunningTests(false);
  };

  const getStatusColor = (status: string) => {
    const colors = {
      'passed': 'text-green-400',
      'failed': 'text-red-400',
      'running': 'text-yellow-400',
      'pending': 'text-gray-400',
      'skipped': 'text-blue-400'
    };
    return colors[status as keyof typeof colors] || 'text-gray-400';
  };

  const getSeverityColor = (severity: string) => {
    const colors = {
      'critical': 'bg-red-600/20 text-red-300 border-red-600',
      'high': 'bg-orange-600/20 text-orange-300 border-orange-600',
      'medium': 'bg-yellow-600/20 text-yellow-300 border-yellow-600',
      'low': 'bg-green-600/20 text-green-300 border-green-600'
    };
    return colors[severity as keyof typeof colors] || 'bg-gray-600/20 text-gray-300 border-gray-600';
  };

  const getPerformanceStatusColor = (status: string) => {
    const colors = {
      'good': 'text-green-400',
      'warning': 'text-yellow-400',
      'critical': 'text-red-400'
    };
    return colors[status as keyof typeof colors] || 'text-gray-400';
  };

  return (
    <div className="space-y-6">
      {/* Testing Suite Header */}
      <Card className="bg-gradient-to-r from-green-900/20 to-blue-900/20 border-green-500/50 backdrop-blur-md">
        <CardHeader>
          <CardTitle className="text-white text-2xl flex items-center gap-2">
            <Bug className="w-6 h-6 text-green-400" />
            Comprehensive Testing Suite v3.0
            <Badge className="bg-green-600/20 text-green-300 border-green-600 ml-2">
              AUTOMATED QA
            </Badge>
          </CardTitle>
          <p className="text-green-300">
            Advanced testing framework with automated bug detection and performance monitoring
          </p>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-gradient-to-br from-green-600/20 to-blue-600/20 rounded-lg border border-green-500/30">
              <CheckCircle className="w-8 h-8 text-green-400 mx-auto mb-2" />
              <div className="text-white font-semibold">Tests Passed</div>
              <div className="text-2xl text-green-400">
                {testCases.filter(t => t.status === 'passed').length}/{testCases.length}
              </div>
            </div>
            
            <div className="text-center p-4 bg-gradient-to-br from-red-600/20 to-orange-600/20 rounded-lg border border-red-500/30">
              <Bug className="w-8 h-8 text-red-400 mx-auto mb-2" />
              <div className="text-white font-semibold">Open Bugs</div>
              <div className="text-2xl text-red-400">
                {bugReports.filter(b => b.status === 'open' || b.status === 'in_progress').length}
              </div>
            </div>
            
            <div className="text-center p-4 bg-gradient-to-br from-blue-600/20 to-purple-600/20 rounded-lg border border-blue-500/30">
              <Target className="w-8 h-8 text-blue-400 mx-auto mb-2" />
              <div className="text-white font-semibold">Code Coverage</div>
              <div className="text-2xl text-blue-400">{testReport.coverage.toFixed(1)}%</div>
            </div>
            
            <div className="text-center p-4 bg-gradient-to-br from-purple-600/20 to-pink-600/20 rounded-lg border border-purple-500/30">
              <Activity className="w-8 h-8 text-purple-400 mx-auto mb-2" />
              <div className="text-white font-semibold">Performance</div>
              <div className="text-2xl text-purple-400">Excellent</div>
            </div>
          </div>
          
          <div className="mt-6 flex gap-2">
            <Button
              onClick={() => runTests()}
              disabled={isRunningTests}
              className="bg-green-600 hover:bg-green-700"
            >
              {isRunningTests ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Running Tests...
                </>
              ) : (
                <>
                  <Zap className="w-4 h-4 mr-2" />
                  Run All Tests
                </>
              )}
            </Button>
            
            <Button
              onClick={() => runTests('unit')}
              disabled={isRunningTests}
              className="bg-blue-600 hover:bg-blue-700"
            >
              Unit Tests
            </Button>
            
            <Button
              onClick={() => runTests('integration')}
              disabled={isRunningTests}
              className="bg-purple-600 hover:bg-purple-700"
            >
              Integration Tests
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Testing Interface */}
      <Tabs value={viewMode} onValueChange={(value: any) => setViewMode(value)} className="w-full">
        <TabsList className="grid w-full grid-cols-4 bg-black/50 border border-green-500/30">
          <TabsTrigger value="overview" className="data-[state=active]:bg-green-600 data-[state=active]:text-white">
            <Eye className="w-4 h-4 mr-2" />
            Overview
          </TabsTrigger>
          <TabsTrigger value="tests" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white">
            <CheckCircle className="w-4 h-4 mr-2" />
            Test Cases
          </TabsTrigger>
          <TabsTrigger value="bugs" className="data-[state=active]:bg-red-600 data-[state=active]:text-white">
            <Bug className="w-4 h-4 mr-2" />
            Bug Reports
          </TabsTrigger>
          <TabsTrigger value="performance" className="data-[state=active]:bg-purple-600 data-[state=active]:text-white">
            <Activity className="w-4 h-4 mr-2" />
            Performance
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="mt-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="bg-black/80 border-green-500/50">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <BarChart3 className="w-5 h-5" />
                  Testing Summary
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="bg-gradient-to-r from-green-600/10 to-blue-600/10 p-4 rounded-lg border border-green-500/30">
                  <h4 className="text-white font-semibold mb-2">Test Report</h4>
                  <p className="text-gray-300 text-sm">{testReport.summary}</p>
                </div>
                
                <div>
                  <h4 className="text-yellow-400 font-semibold mb-2">📋 Recommendations</h4>
                  <ul className="space-y-1 text-sm text-gray-300">
                    {testReport.recommendations.map((rec, index) => (
                      <li key={index}>• {rec}</li>
                    ))}
                  </ul>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-sm text-gray-400 mb-1">Test Coverage</div>
                    <Progress value={testReport.coverage} className="h-3 bg-gray-700" />
                    <div className="text-xs text-blue-400 mt-1">{testReport.coverage.toFixed(1)}%</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-400 mb-1">Success Rate</div>
                    <Progress value={(testCases.filter(t => t.status === 'passed').length / testCases.length) * 100} className="h-3 bg-gray-700" />
                    <div className="text-xs text-green-400 mt-1">
                      {((testCases.filter(t => t.status === 'passed').length / testCases.length) * 100).toFixed(1)}%
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-black/80 border-blue-500/50">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Shield className="w-5 h-5" />
                  Quality Metrics
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-3 bg-gradient-to-br from-green-600/20 to-blue-600/20 rounded-lg border border-green-500/30">
                    <div className="text-2xl text-green-400 font-bold">A+</div>
                    <div className="text-sm text-gray-400">Overall Grade</div>
                  </div>
                  <div className="text-center p-3 bg-gradient-to-br from-blue-600/20 to-purple-600/20 rounded-lg border border-blue-500/30">
                    <div className="text-2xl text-blue-400 font-bold">98.2%</div>
                    <div className="text-sm text-gray-400">Reliability</div>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-400">Security Score:</span>
                      <span className="text-green-400">95%</span>
                    </div>
                    <Progress value={95} className="h-2 bg-gray-700" />
                  </div>
                  
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-400">Accessibility Score:</span>
                      <span className="text-yellow-400">78%</span>
                    </div>
                    <Progress value={78} className="h-2 bg-gray-700" />
                  </div>
                  
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-400">Performance Score:</span>
                      <span className="text-green-400">92%</span>
                    </div>
                    <Progress value={92} className="h-2 bg-gray-700" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="tests" className="mt-6">
          <Card className="bg-black/80 border-blue-500/50">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <CheckCircle className="w-5 h-5" />
                Test Cases
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {testCases.map(test => (
                  <div key={test.id} className="p-4 bg-gray-800/50 rounded-lg border border-gray-600">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <div className={`w-3 h-3 rounded-full ${
                          test.status === 'passed' ? 'bg-green-400' :
                          test.status === 'failed' ? 'bg-red-400' :
                          test.status === 'running' ? 'bg-yellow-400 animate-pulse' :
                          'bg-gray-400'
                        }`}></div>
                        <div>
                          <div className="text-white font-medium">{test.name}</div>
                          <div className="text-gray-400 text-sm">{test.description}</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <Badge className={`${
                          test.category === 'unit' ? 'bg-blue-600/20 text-blue-300 border-blue-600' :
                          test.category === 'integration' ? 'bg-purple-600/20 text-purple-300 border-purple-600' :
                          test.category === 'e2e' ? 'bg-green-600/20 text-green-300 border-green-600' :
                          test.category === 'performance' ? 'bg-yellow-600/20 text-yellow-300 border-yellow-600' :
                          test.category === 'security' ? 'bg-red-600/20 text-red-300 border-red-600' :
                          'bg-gray-600/20 text-gray-300 border-gray-600'
                        }`}>
                          {test.category}
                        </Badge>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      <div>
                        <span className="text-gray-400">Status:</span>
                        <span className={`ml-2 ${getStatusColor(test.status)}`}>
                          {test.status.toUpperCase()}
                        </span>
                      </div>
                      <div>
                        <span className="text-gray-400">Duration:</span>
                        <span className="text-blue-400 ml-2">{test.duration}ms</span>
                      </div>
                      <div>
                        <span className="text-gray-400">Assertions:</span>
                        <span className="text-purple-400 ml-2">{test.assertions}</span>
                      </div>
                      <div>
                        <span className="text-gray-400">Coverage:</span>
                        <span className="text-green-400 ml-2">{test.coverage}%</span>
                      </div>
                    </div>
                    
                    {test.errors && test.errors.length > 0 && (
                      <div className="mt-3 bg-red-600/10 p-3 rounded border border-red-500/30">
                        <h5 className="text-red-400 font-medium mb-1">Errors:</h5>
                        <ul className="text-red-300 text-sm space-y-1">
                          {test.errors.map((error, index) => (
                            <li key={index}>• {error}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="bugs" className="mt-6">
          <div className="space-y-4">
            {bugReports.map(bug => (
              <Card key={bug.id} className="bg-black/80 border-red-500/50">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <Bug className="w-5 h-5 text-red-400" />
                      <h4 className="text-white font-semibold">{bug.title}</h4>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge className={getSeverityColor(bug.severity)}>
                        {bug.severity.toUpperCase()}
                      </Badge>
                      <Badge variant="outline">
                        {bug.status.replace('_', ' ').toUpperCase()}
                      </Badge>
                    </div>
                  </div>
                  
                  <p className="text-gray-300 text-sm mb-3">{bug.description}</p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <h5 className="text-white font-medium mb-2">Steps to Reproduce</h5>
                      <ol className="text-sm text-gray-400 space-y-1">
                        {bug.stepsToReproduce.map((step, index) => (
                          <li key={index}>{index + 1}. {step}</li>
                        ))}
                      </ol>
                    </div>
                    
                    <div>
                      <h5 className="text-white font-medium mb-2">Expected vs Actual</h5>
                      <div className="space-y-2 text-sm">
                        <div>
                          <span className="text-green-400">Expected:</span>
                          <div className="text-gray-300 ml-2">{bug.expectedBehavior}</div>
                        </div>
                        <div>
                          <span className="text-red-400">Actual:</span>
                          <div className="text-gray-300 ml-2">{bug.actualBehavior}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-3 flex items-center justify-between text-sm">
                    <div className="text-gray-400">
                      Reported: {bug.reportedDate.toLocaleDateString()}
                      {bug.assignee && ` • Assigned to: ${bug.assignee}`}
                    </div>
                    {bug.resolvedDate && (
                      <div className="text-green-400">
                        Resolved: {bug.resolvedDate.toLocaleDateString()}
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="performance" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {performanceMetrics.map(metric => (
              <Card key={metric.id} className="bg-black/80 border-purple-500/50">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="text-white font-semibold">{metric.name}</h4>
                    <Badge className={`${
                      metric.status === 'good' ? 'bg-green-600/20 text-green-300 border-green-600' :
                      metric.status === 'warning' ? 'bg-yellow-600/20 text-yellow-300 border-yellow-600' :
                      'bg-red-600/20 text-red-300 border-red-600'
                    }`}>
                      {metric.status.toUpperCase()}
                    </Badge>
                  </div>
                  
                  <div className="text-center mb-4">
                    <div className={`text-3xl font-bold ${getPerformanceStatusColor(metric.status)}`}>
                      {metric.value}
                    </div>
                    <div className="text-gray-400 text-sm">{metric.unit}</div>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">Threshold:</span>
                      <span className="text-blue-400">{metric.threshold} {metric.unit}</span>
                    </div>
                    
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">Trend:</span>
                      <span className={`${
                        metric.trend === 'improving' ? 'text-green-400' :
                        metric.trend === 'stable' ? 'text-blue-400' :
                        'text-red-400'
                      }`}>
                        {metric.trend}
                      </span>
                    </div>
                    
                    <Progress 
                      value={metric.status === 'good' ? 100 : metric.status === 'warning' ? 60 : 30} 
                      className="h-2 bg-gray-700" 
                    />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
      
      {testResults && (
        <Card className="bg-gradient-to-r from-green-900/30 to-blue-900/30 border-green-500/50 backdrop-blur-md">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-green-400" />
              Test Results
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center p-4 bg-green-600/20 rounded-lg border border-green-500/50">
                <div className="text-2xl text-green-400 font-bold">{testResults.passed}</div>
                <div className="text-green-300">Tests Passed</div>
              </div>
              <div className="text-center p-4 bg-red-600/20 rounded-lg border border-red-500/50">
                <div className="text-2xl text-red-400 font-bold">{testResults.failed}</div>
                <div className="text-red-300">Tests Failed</div>
              </div>
              <div className="text-center p-4 bg-blue-600/20 rounded-lg border border-blue-500/50">
                <div className="text-2xl text-blue-400 font-bold">{testResults.total}</div>
                <div className="text-blue-300">Total Tests</div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

export default ComprehensiveTestingSuite;