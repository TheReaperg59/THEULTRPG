import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Button } from './ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  DollarSign, CreditCard, PiggyBank, TrendingUp, TrendingDown,
  Building, Receipt, Calendar, AlertTriangle, CheckCircle,
  ArrowUpRight, ArrowDownLeft, Eye, Target, Award,
  Wallet, Banknote, Calculator, FileText, Clock
} from 'lucide-react';

// ============================================================================
// 🏦 REALISTIC BANKING SYSTEM v3.0 - FULL FINANCIAL SIMULATION 🏦
// ============================================================================

interface BankAccount {
  id: string;
  type: 'checking' | 'savings' | 'investment' | 'retirement';
  accountNumber: string;
  routingNumber: string;
  balance: number;
  availableBalance: number;
  interestRate: number;
  monthlyFee: number;
  minimumBalance: number;
  overdraftProtection: boolean;
  overdraftLimit: number;
  rewardProgram?: {
    name: string;
    cashbackRate: number;
    bonusCategories: string[];
  };
}

interface Transaction {
  id: string;
  accountId: string;
  type: 'deposit' | 'withdrawal' | 'transfer' | 'fee' | 'interest' | 'payroll' | 'expense';
  amount: number;
  description: string;
  category: string;
  timestamp: Date;
  balance: number;
  pending: boolean;
  merchant?: string;
  location?: string;
}

interface PayrollInfo {
  employeeId: string;
  payPeriod: {
    startDate: Date;
    endDate: Date;
    payDate: Date;
  };
  grossPay: number;
  deductions: {
    federalTax: number;
    stateTax: number;
    socialSecurity: number;
    medicare: number;
    healthInsurance: number;
    retirement401k: number;
    other: { name: string; amount: number }[];
  };
  netPay: number;
  hoursWorked: number;
  overtimeHours: number;
  hourlyRate: number;
  overtimeRate: number;
  bonuses: { name: string; amount: number }[];
  ytdEarnings: number;
  ytdDeductions: number;
}

interface CreditScore {
  score: number;
  rating: 'Poor' | 'Fair' | 'Good' | 'Very Good' | 'Excellent';
  factors: {
    paymentHistory: number;
    creditUtilization: number;
    lengthOfHistory: number;
    creditMix: number;
    newCredit: number;
  };
  recommendations: string[];
}

interface FinancialGoal {
  id: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  targetDate: Date;
  priority: 'low' | 'medium' | 'high';
  category: 'emergency' | 'vacation' | 'education' | 'house' | 'car' | 'retirement';
  monthlyContribution: number;
  autoTransfer: boolean;
}

class RealisticBankingEngine {
  private accounts: Map<string, BankAccount> = new Map();
  private transactions: Transaction[] = [];
  private payrollHistory: PayrollInfo[] = [];
  private creditScore: CreditScore;
  private financialGoals: FinancialGoal[] = [];
  
  constructor() {
    this.initializeAccounts();
    this.initializeCreditScore();
    this.initializeFinancialGoals();
  }
  
  private initializeAccounts(): void {
    // Primary Checking Account
    this.accounts.set('checking_primary', {
      id: 'checking_primary',
      type: 'checking',
      accountNumber: '****4829',
      routingNumber: '021000021',
      balance: 2847.52,
      availableBalance: 2847.52,
      interestRate: 0.01,
      monthlyFee: 0,
      minimumBalance: 0,
      overdraftProtection: true,
      overdraftLimit: 500,
      rewardProgram: {
        name: 'Cashback Rewards',
        cashbackRate: 0.01,
        bonusCategories: ['Restaurants', 'Gas', 'Groceries']
      }
    });
    
    // High-Yield Savings Account
    this.accounts.set('savings_primary', {
      id: 'savings_primary',
      type: 'savings',
      accountNumber: '****7293',
      routingNumber: '021000021',
      balance: 8945.67,
      availableBalance: 8945.67,
      interestRate: 4.5,
      monthlyFee: 0,
      minimumBalance: 100,
      overdraftProtection: false,
      overdraftLimit: 0
    });
    
    // Investment Account
    this.accounts.set('investment_growth', {
      id: 'investment_growth',
      type: 'investment',
      accountNumber: '****1847',
      routingNumber: '021000021',
      balance: 12450.33,
      availableBalance: 12450.33,
      interestRate: 7.2,
      monthlyFee: 5,
      minimumBalance: 1000,
      overdraftProtection: false,
      overdraftLimit: 0
    });
    
    // 401k Retirement Account
    this.accounts.set('retirement_401k', {
      id: 'retirement_401k',
      type: 'retirement',
      accountNumber: '****9384',
      routingNumber: '021000021',
      balance: 5234.88,
      availableBalance: 0, // Can't withdraw without penalty
      interestRate: 6.8,
      monthlyFee: 0,
      minimumBalance: 0,
      overdraftProtection: false,
      overdraftLimit: 0
    });
  }
  
  private initializeCreditScore(): void {
    this.creditScore = {
      score: 742,
      rating: 'Very Good',
      factors: {
        paymentHistory: 95,
        creditUtilization: 23,
        lengthOfHistory: 68,
        creditMix: 82,
        newCredit: 91
      },
      recommendations: [
        'Pay down credit card balances to improve utilization ratio',
        'Continue making on-time payments to maintain excellent payment history',
        'Consider opening a new credit line to improve credit mix'
      ]
    };
  }
  
  private initializeFinancialGoals(): void {
    this.financialGoals = [
      {
        id: 'emergency_fund',
        name: 'Emergency Fund',
        targetAmount: 15000,
        currentAmount: 8945.67,
        targetDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000),
        priority: 'high',
        category: 'emergency',
        monthlyContribution: 500,
        autoTransfer: true
      },
      {
        id: 'vacation_fund',
        name: 'European Vacation',
        targetAmount: 5000,
        currentAmount: 1200,
        targetDate: new Date(Date.now() + 180 * 24 * 60 * 60 * 1000),
        priority: 'medium',
        category: 'vacation',
        monthlyContribution: 300,
        autoTransfer: false
      },
      {
        id: 'house_down_payment',
        name: 'House Down Payment',
        targetAmount: 50000,
        currentAmount: 12450.33,
        targetDate: new Date(Date.now() + 730 * 24 * 60 * 60 * 1000),
        priority: 'high',
        category: 'house',
        monthlyContribution: 800,
        autoTransfer: true
      }
    ];
  }
  
  processPayroll(payrollInfo: PayrollInfo): void {
    // Add payroll to history
    this.payrollHistory.push(payrollInfo);
    
    // Deposit net pay to checking account
    this.addTransaction({
      id: `payroll_${Date.now()}`,
      accountId: 'checking_primary',
      type: 'payroll',
      amount: payrollInfo.netPay,
      description: `Payroll Deposit - ${payrollInfo.payPeriod.startDate.toLocaleDateString()} to ${payrollInfo.payPeriod.endDate.toLocaleDateString()}`,
      category: 'Income',
      timestamp: payrollInfo.payPeriod.payDate,
      balance: 0,
      pending: false,
      merchant: 'Luxury Grand Hotel',
      location: 'Direct Deposit'
    });
    
    // Process 401k contribution if any
    if (payrollInfo.deductions.retirement401k > 0) {
      this.addTransaction({
        id: `401k_${Date.now()}`,
        accountId: 'retirement_401k',
        type: 'deposit',
        amount: payrollInfo.deductions.retirement401k,
        description: '401k Contribution',
        category: 'Retirement',
        timestamp: payrollInfo.payPeriod.payDate,
        balance: 0,
        pending: false
      });
    }
    
    // Process automatic savings transfers
    this.processAutoTransfers();
  }
  
  private processAutoTransfers(): void {
    this.financialGoals.forEach(goal => {
      if (goal.autoTransfer && goal.monthlyContribution > 0) {
        // Check if it's time for monthly transfer (simplified to weekly for demo)
        const weeklyContribution = goal.monthlyContribution / 4;
        
        this.transferFunds('checking_primary', 'savings_primary', weeklyContribution, `Auto-transfer for ${goal.name}`);
      }
    });
  }
  
  addTransaction(transaction: Omit<Transaction, 'balance'>): void {
    const account = this.accounts.get(transaction.accountId);
    if (!account) return;
    
    // Calculate new balance
    let newBalance = account.balance;
    if (transaction.type === 'deposit' || transaction.type === 'payroll' || transaction.type === 'interest') {
      newBalance += transaction.amount;
    } else {
      newBalance -= transaction.amount;
    }
    
    // Update account balance
    account.balance = newBalance;
    account.availableBalance = newBalance;
    
    // Add transaction with balance
    const fullTransaction: Transaction = {
      ...transaction,
      balance: newBalance
    };
    
    this.transactions.unshift(fullTransaction);
    
    // Keep only last 100 transactions for performance
    if (this.transactions.length > 100) {
      this.transactions = this.transactions.slice(0, 100);
    }
  }
  
  transferFunds(fromAccountId: string, toAccountId: string, amount: number, description: string): boolean {
    const fromAccount = this.accounts.get(fromAccountId);
    const toAccount = this.accounts.get(toAccountId);
    
    if (!fromAccount || !toAccount || fromAccount.availableBalance < amount) {
      return false;
    }
    
    // Process withdrawal
    this.addTransaction({
      id: `transfer_out_${Date.now()}`,
      accountId: fromAccountId,
      type: 'transfer',
      amount: amount,
      description: `Transfer to ${toAccount.type} ${toAccount.accountNumber}`,
      category: 'Transfer',
      timestamp: new Date(),
      pending: false
    });
    
    // Process deposit
    this.addTransaction({
      id: `transfer_in_${Date.now()}`,
      accountId: toAccountId,
      type: 'transfer',
      amount: amount,
      description: `Transfer from ${fromAccount.type} ${fromAccount.accountNumber}`,
      category: 'Transfer',
      timestamp: new Date(),
      pending: false
    });
    
    return true;
  }
  
  calculateMonthlyInterest(): void {
    this.accounts.forEach(account => {
      if (account.interestRate > 0 && account.balance > 0) {
        const monthlyInterest = (account.balance * (account.interestRate / 100)) / 12;
        
        this.addTransaction({
          id: `interest_${account.id}_${Date.now()}`,
          accountId: account.id,
          type: 'interest',
          amount: monthlyInterest,
          description: 'Monthly Interest Payment',
          category: 'Interest',
          timestamp: new Date(),
          pending: false
        });
      }
    });
  }
  
  processMonthlyFees(): void {
    this.accounts.forEach(account => {
      if (account.monthlyFee > 0) {
        this.addTransaction({
          id: `fee_${account.id}_${Date.now()}`,
          accountId: account.id,
          type: 'fee',
          amount: account.monthlyFee,
          description: 'Monthly Account Fee',
          category: 'Banking Fee',
          timestamp: new Date(),
          pending: false
        });
      }
    });
  }
  
  // Public getters
  getAccounts(): BankAccount[] {
    return Array.from(this.accounts.values());
  }
  
  getTransactions(accountId?: string, limit: number = 20): Transaction[] {
    let filtered = this.transactions;
    if (accountId) {
      filtered = this.transactions.filter(t => t.accountId === accountId);
    }
    return filtered.slice(0, limit);
  }
  
  getPayrollHistory(): PayrollInfo[] {
    return this.payrollHistory;
  }
  
  getCreditScore(): CreditScore {
    return this.creditScore;
  }
  
  getFinancialGoals(): FinancialGoal[] {
    return this.financialGoals;
  }
  
  getTotalNetWorth(): number {
    return Array.from(this.accounts.values()).reduce((total, account) => total + account.balance, 0);
  }
}

export function RealisticBankingSystem({ 
  onTransactionComplete,
  playerStats 
}: { 
  onTransactionComplete?: (transaction: Transaction) => void;
  playerStats?: any;
}) {
  const [bankingEngine] = useState(() => new RealisticBankingEngine());
  const [selectedAccount, setSelectedAccount] = useState<string>('checking_primary');
  const [viewMode, setViewMode] = useState<'accounts' | 'transactions' | 'goals' | 'credit'>('accounts');
  const [transferAmount, setTransferAmount] = useState('');
  const [transferTo, setTransferTo] = useState('savings_primary');

  const accounts = bankingEngine.getAccounts();
  const transactions = bankingEngine.getTransactions(selectedAccount);
  const creditScore = bankingEngine.getCreditScore();
  const financialGoals = bankingEngine.getFinancialGoals();
  const netWorth = bankingEngine.getTotalNetWorth();

  const selectedAccountData = accounts.find(acc => acc.id === selectedAccount);

  const getAccountTypeIcon = (type: string) => {
    const icons = {
      'checking': <CreditCard className="w-5 h-5" />,
      'savings': <PiggyBank className="w-5 h-5" />,
      'investment': <TrendingUp className="w-5 h-5" />,
      'retirement': <Target className="w-5 h-5" />
    };
    return icons[type as keyof typeof icons] || <Wallet className="w-5 h-5" />;
  };

  const getTransactionIcon = (type: string) => {
    const icons = {
      'deposit': <ArrowUpRight className="w-4 h-4 text-green-400" />,
      'withdrawal': <ArrowDownLeft className="w-4 h-4 text-red-400" />,
      'transfer': <ArrowUpRight className="w-4 h-4 text-blue-400" />,
      'payroll': <DollarSign className="w-4 h-4 text-green-400" />,
      'fee': <AlertTriangle className="w-4 h-4 text-orange-400" />,
      'interest': <TrendingUp className="w-4 h-4 text-purple-400" />
    };
    return icons[type as keyof typeof icons] || <Receipt className="w-4 h-4" />;
  };

  const getCreditScoreColor = (score: number) => {
    if (score >= 800) return 'text-green-400';
    if (score >= 740) return 'text-blue-400';
    if (score >= 670) return 'text-yellow-400';
    if (score >= 580) return 'text-orange-400';
    return 'text-red-400';
  };

  const handleTransfer = () => {
    const amount = parseFloat(transferAmount);
    if (amount > 0 && selectedAccount !== transferTo) {
      const success = bankingEngine.transferFunds(selectedAccount, transferTo, amount, 'Manual Transfer');
      if (success) {
        setTransferAmount('');
        if (onTransactionComplete) {
          onTransactionComplete({
            id: `transfer_${Date.now()}`,
            accountId: selectedAccount,
            type: 'transfer',
            amount: amount,
            description: 'Manual Transfer',
            category: 'Transfer',
            timestamp: new Date(),
            balance: selectedAccountData?.balance || 0,
            pending: false
          });
        }
      }
    }
  };

  return (
    <div className="space-y-6">
      {/* Banking System Header */}
      <Card className="bg-gradient-to-r from-green-900/20 to-blue-900/20 border-green-500/50 backdrop-blur-md">
        <CardHeader>
          <CardTitle className="text-white text-2xl flex items-center gap-2">
            <Building className="w-6 h-6 text-green-400" />
            Realistic Banking System v3.0
            <Badge className="bg-green-600/20 text-green-300 border-green-600 ml-2">
              FDIC INSURED
            </Badge>
          </CardTitle>
          <p className="text-green-300">
            Complete financial simulation with checking, savings, investment, and retirement accounts
          </p>
        </CardHeader>
        <CardContent>
          {/* Financial Overview */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <div className="text-center p-4 bg-gradient-to-br from-green-600/20 to-blue-600/20 rounded-lg border border-green-500/30">
              <DollarSign className="w-8 h-8 text-green-400 mx-auto mb-2" />
              <div className="text-white font-semibold">Net Worth</div>
              <div className="text-2xl text-green-400">${netWorth.toLocaleString()}</div>
            </div>
            <div className="text-center p-4 bg-gradient-to-br from-blue-600/20 to-purple-600/20 rounded-lg border border-blue-500/30">
              <CreditCard className="w-8 h-8 text-blue-400 mx-auto mb-2" />
              <div className="text-white font-semibold">Credit Score</div>
              <div className={`text-2xl ${getCreditScoreColor(creditScore.score)}`}>{creditScore.score}</div>
            </div>
            <div className="text-center p-4 bg-gradient-to-br from-purple-600/20 to-pink-600/20 rounded-lg border border-purple-500/30">
              <Target className="w-8 h-8 text-purple-400 mx-auto mb-2" />
              <div className="text-white font-semibold">Goals Progress</div>
              <div className="text-2xl text-purple-400">{financialGoals.filter(g => (g.currentAmount / g.targetAmount) > 0.8).length}/{financialGoals.length}</div>
            </div>
            <div className="text-center p-4 bg-gradient-to-br from-yellow-600/20 to-orange-600/20 rounded-lg border border-yellow-500/30">
              <TrendingUp className="w-8 h-8 text-yellow-400 mx-auto mb-2" />
              <div className="text-white font-semibold">Monthly Growth</div>
              <div className="text-2xl text-yellow-400">+$2,347</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Banking Interface */}
      <Tabs value={viewMode} onValueChange={(value: any) => setViewMode(value)} className="w-full">
        <TabsList className="grid w-full grid-cols-4 bg-black/50 border border-green-500/30">
          <TabsTrigger value="accounts" className="data-[state=active]:bg-green-600 data-[state=active]:text-white">
            <Wallet className="w-4 h-4 mr-2" />
            Accounts
          </TabsTrigger>
          <TabsTrigger value="transactions" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white">
            <Receipt className="w-4 h-4 mr-2" />
            Transactions
          </TabsTrigger>
          <TabsTrigger value="goals" className="data-[state=active]:bg-purple-600 data-[state=active]:text-white">
            <Target className="w-4 h-4 mr-2" />
            Financial Goals
          </TabsTrigger>
          <TabsTrigger value="credit" className="data-[state=active]:bg-yellow-600 data-[state=active]:text-white">
            <Award className="w-4 h-4 mr-2" />
            Credit Score
          </TabsTrigger>
        </TabsList>

        <TabsContent value="accounts" className="mt-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Account List */}
            <div className="space-y-4">
              {accounts.map(account => (
                <Card 
                  key={account.id}
                  className={`cursor-pointer transition-all ${
                    selectedAccount === account.id 
                      ? 'bg-green-600/20 border-green-400' 
                      : 'bg-black/80 border-gray-600 hover:border-gray-500'
                  }`}
                  onClick={() => setSelectedAccount(account.id)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        {getAccountTypeIcon(account.type)}
                        <div>
                          <div className="text-white font-semibold capitalize">
                            {account.type} Account
                          </div>
                          <div className="text-gray-400 text-sm">
                            {account.accountNumber}
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl text-green-400 font-bold">
                          ${account.balance.toLocaleString()}
                        </div>
                        {account.interestRate > 0 && (
                          <div className="text-sm text-blue-400">
                            {account.interestRate}% APY
                          </div>
                        )}
                      </div>
                    </div>
                    
                    {account.rewardProgram && (
                      <div className="bg-gradient-to-r from-purple-600/10 to-blue-600/10 p-2 rounded border border-purple-500/30">
                        <div className="text-sm text-purple-300">
                          {account.rewardProgram.name}: {(account.rewardProgram.cashbackRate * 100)}% cashback
                        </div>
                      </div>
                    )}
                    
                    {account.overdraftProtection && (
                      <div className="mt-2 text-xs text-blue-400">
                        Overdraft Protection: ${account.overdraftLimit}
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Account Details & Actions */}
            <Card className="bg-black/80 border-green-500/50">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  {selectedAccountData && getAccountTypeIcon(selectedAccountData.type)}
                  Account Actions
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {selectedAccountData && (
                  <>
                    <div className="bg-gradient-to-r from-green-600/10 to-blue-600/10 p-4 rounded-lg border border-green-500/30">
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="text-gray-400">Available Balance:</span>
                          <div className="text-green-400 font-semibold">${selectedAccountData.availableBalance.toLocaleString()}</div>
                        </div>
                        <div>
                          <span className="text-gray-400">Account Type:</span>
                          <div className="text-blue-400 capitalize">{selectedAccountData.type}</div>
                        </div>
                        <div>
                          <span className="text-gray-400">Interest Rate:</span>
                          <div className="text-purple-400">{selectedAccountData.interestRate}% APY</div>
                        </div>
                        <div>
                          <span className="text-gray-400">Monthly Fee:</span>
                          <div className="text-yellow-400">${selectedAccountData.monthlyFee}</div>
                        </div>
                      </div>
                    </div>
                    
                    {/* Transfer Section */}
                    <div className="border-t border-gray-700 pt-4">
                      <h4 className="text-white font-medium mb-3">Transfer Funds</h4>
                      <div className="space-y-3">
                        <div>
                          <label className="text-gray-400 text-sm">Transfer To:</label>
                          <select 
                            value={transferTo}
                            onChange={(e) => setTransferTo(e.target.value)}
                            className="w-full mt-1 bg-gray-800 border border-gray-600 rounded px-3 py-2 text-white"
                          >
                            {accounts.filter(acc => acc.id !== selectedAccount).map(acc => (
                              <option key={acc.id} value={acc.id}>
                                {acc.type.charAt(0).toUpperCase() + acc.type.slice(1)} ({acc.accountNumber})
                              </option>
                            ))}
                          </select>
                        </div>
                        
                        <div>
                          <label className="text-gray-400 text-sm">Amount:</label>
                          <input
                            type="number"
                            value={transferAmount}
                            onChange={(e) => setTransferAmount(e.target.value)}
                            placeholder="0.00"
                            className="w-full mt-1 bg-gray-800 border border-gray-600 rounded px-3 py-2 text-white"
                          />
                        </div>
                        
                        <Button
                          onClick={handleTransfer}
                          className="w-full bg-green-600 hover:bg-green-700"
                          disabled={!transferAmount || parseFloat(transferAmount) <= 0}
                        >
                          Transfer Funds
                        </Button>
                      </div>
                    </div>
                  </>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="transactions" className="mt-6">
          <Card className="bg-black/80 border-blue-500/50">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Receipt className="w-5 h-5" />
                Recent Transactions
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {transactions.map(transaction => (
                  <div key={transaction.id} className="flex items-center justify-between p-3 bg-gray-800/50 rounded-lg border border-gray-600">
                    <div className="flex items-center gap-3">
                      {getTransactionIcon(transaction.type)}
                      <div>
                        <div className="text-white font-medium">{transaction.description}</div>
                        <div className="text-gray-400 text-sm">
                          {transaction.timestamp.toLocaleDateString()} • {transaction.category}
                          {transaction.merchant && ` • ${transaction.merchant}`}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className={`font-semibold ${
                        transaction.type === 'deposit' || transaction.type === 'payroll' || transaction.type === 'interest'
                          ? 'text-green-400' 
                          : 'text-red-400'
                      }`}>
                        {transaction.type === 'deposit' || transaction.type === 'payroll' || transaction.type === 'interest' ? '+' : '-'}
                        ${transaction.amount.toLocaleString()}
                      </div>
                      <div className="text-gray-400 text-sm">
                        Balance: ${transaction.balance.toLocaleString()}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="goals" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {financialGoals.map(goal => {
              const progress = (goal.currentAmount / goal.targetAmount) * 100;
              const daysLeft = Math.ceil((goal.targetDate.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));
              
              return (
                <Card key={goal.id} className="bg-black/80 border-purple-500/50">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="text-white font-semibold">{goal.name}</h4>
                      <Badge className={`${
                        goal.priority === 'high' ? 'bg-red-600/20 text-red-300 border-red-600' :
                        goal.priority === 'medium' ? 'bg-yellow-600/20 text-yellow-300 border-yellow-600' :
                        'bg-green-600/20 text-green-300 border-green-600'
                      }`}>
                        {goal.priority}
                      </Badge>
                    </div>
                    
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
                          <div className="text-green-400">${goal.currentAmount.toLocaleString()}</div>
                        </div>
                        <div>
                          <span className="text-gray-400">Target:</span>
                          <div className="text-blue-400">${goal.targetAmount.toLocaleString()}</div>
                        </div>
                        <div>
                          <span className="text-gray-400">Monthly:</span>
                          <div className="text-purple-400">${goal.monthlyContribution}</div>
                        </div>
                        <div>
                          <span className="text-gray-400">Days Left:</span>
                          <div className="text-yellow-400">{daysLeft}</div>
                        </div>
                      </div>
                      
                      {goal.autoTransfer && (
                        <div className="bg-green-600/10 p-2 rounded border border-green-500/30">
                          <div className="text-xs text-green-300 flex items-center gap-1">
                            <CheckCircle className="w-3 h-3" />
                            Auto-transfer enabled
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

        <TabsContent value="credit" className="mt-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="bg-black/80 border-yellow-500/50">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Award className="w-5 h-5" />
                  Credit Score Analysis
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center">
                  <div className={`text-6xl font-bold ${getCreditScoreColor(creditScore.score)} mb-2`}>
                    {creditScore.score}
                  </div>
                  <Badge className={`${getCreditScoreColor(creditScore.score)} border-current`} variant="outline">
                    {creditScore.rating}
                  </Badge>
                </div>
                
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-400">Payment History</span>
                      <span className="text-green-400">{creditScore.factors.paymentHistory}%</span>
                    </div>
                    <Progress value={creditScore.factors.paymentHistory} className="h-2 bg-gray-700" />
                  </div>
                  
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-400">Credit Utilization</span>
                      <span className="text-yellow-400">{creditScore.factors.creditUtilization}%</span>
                    </div>
                    <Progress value={creditScore.factors.creditUtilization} className="h-2 bg-gray-700" />
                  </div>
                  
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-400">Length of History</span>
                      <span className="text-blue-400">{creditScore.factors.lengthOfHistory}%</span>
                    </div>
                    <Progress value={creditScore.factors.lengthOfHistory} className="h-2 bg-gray-700" />
                  </div>
                  
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-400">Credit Mix</span>
                      <span className="text-purple-400">{creditScore.factors.creditMix}%</span>
                    </div>
                    <Progress value={creditScore.factors.creditMix} className="h-2 bg-gray-700" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-black/80 border-blue-500/50">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Eye className="w-5 h-5" />
                  Credit Recommendations
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {creditScore.recommendations.map((rec, index) => (
                  <div key={index} className="flex items-start gap-3 p-3 bg-gradient-to-r from-blue-600/10 to-purple-600/10 rounded-lg border border-blue-500/30">
                    <CheckCircle className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                    <div className="text-gray-300 text-sm">{rec}</div>
                  </div>
                ))}
                
                <div className="border-t border-gray-700 pt-4">
                  <h4 className="text-white font-medium mb-3">Credit Score Impact</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Excellent Credit Benefits:</span>
                    </div>
                    <ul className="text-green-400 space-y-1 ml-4">
                      <li>• Lower interest rates on loans</li>
                      <li>• Higher credit limits</li>
                      <li>• Better insurance rates</li>
                      <li>• Easier apartment approvals</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

export default RealisticBankingSystem;