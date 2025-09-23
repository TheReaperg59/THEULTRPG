import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Button } from './ui/button';
import { 
  Coins, Award, Trophy, Star, Zap, Crown,
  Shield, Diamond, Sparkles, Target, Activity,
  TrendingUp, Lock, Unlock, Gift, Wallet
} from 'lucide-react';

// ============================================================================
// ⛓️ BLOCKCHAIN REWARDS & NFT ACHIEVEMENTS v2.0 ⛓️
// ============================================================================

interface NFTAchievement {
  id: string;
  name: string;
  description: string;
  category: 'performance' | 'milestone' | 'rare' | 'legendary' | 'mythic';
  rarity: 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary' | 'mythic';
  
  nftMetadata: {
    image: string;
    animation?: string;
    attributes: Array<{ trait_type: string; value: string | number }>;
    edition: number;
    totalSupply: number;
  };
  
  unlockConditions: string[];
  rewards: {
    cryptoTokens: number;
    utilityTokens: number;
    exclusiveAccess: string[];
    realWorldBenefits: string[];
  };
  
  unlocked: boolean;
  mintDate?: Date;
  blockchainHash?: string;
  marketValue?: number;
}

interface CryptoWallet {
  address: string;
  balances: {
    HOTEL: number; // Hotel Token (utility)
    CAREER: number; // Career Token (governance)
    ETH: number; // Ethereum (for transactions)
    USDC: number; // Stable coin
  };
  
  stakingRewards: {
    dailyYield: number;
    totalStaked: number;
    pendingRewards: number;
  };
  
  nftCollection: NFTAchievement[];
  transactionHistory: Array<{
    hash: string;
    type: 'earn' | 'stake' | 'trade' | 'mint';
    amount: number;
    token: string;
    timestamp: Date;
  }>;
}

interface DeFiOpportunity {
  id: string;
  name: string;
  description: string;
  type: 'staking' | 'liquidity' | 'yield_farming' | 'governance';
  
  requirements: {
    minimumTokens: number;
    minimumLevel: number;
    achievements: string[];
  };
  
  returns: {
    apy: number;
    tokenRewards: string[];
    nftDrops: boolean;
  };
  
  risks: {
    level: 'low' | 'medium' | 'high';
    factors: string[];
  };
  
  lockPeriod: number; // days
  available: boolean;
}

class BlockchainEngine {
  private wallet: CryptoWallet;
  private nftAchievements: NFTAchievement[] = [];
  private defiOpportunities: DeFiOpportunity[] = [];
  private tokenEconomics: any = {};
  
  constructor() {
    this.initializeWallet();
    this.initializeNFTAchievements();
    this.initializeDeFiOpportunities();
    this.initializeTokenEconomics();
  }
  
  private initializeWallet(): void {
    this.wallet = {
      address: '0x742d35Cc6634C0532925a3b8D6Ac492395d4B9A2',
      balances: {
        HOTEL: 1250.50, // Earned through gameplay
        CAREER: 89.25,   // Earned through achievements
        ETH: 0.0847,     // For transactions
        USDC: 156.78     // Stable value storage
      },
      stakingRewards: {
        dailyYield: 12.34,
        totalStaked: 800.00,
        pendingRewards: 45.67
      },
      nftCollection: [],
      transactionHistory: [
        {
          hash: '0xabc123...def789',
          type: 'earn',
          amount: 50,
          token: 'HOTEL',
          timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000)
        },
        {
          hash: '0x456ghi...jkl012',
          type: 'stake',
          amount: 200,
          token: 'HOTEL',
          timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000)
        }
      ]
    };
  }
  
  private initializeNFTAchievements(): void {
    this.nftAchievements = [
      {
        id: 'first_week_survivor',
        name: 'First Week Survivor',
        description: 'Successfully completed your first week in the hospitality industry',
        category: 'milestone',
        rarity: 'common',
        nftMetadata: {
          image: '🏨',
          attributes: [
            { trait_type: 'Category', value: 'Milestone' },
            { trait_type: 'Rarity', value: 'Common' },
            { trait_type: 'Week', value: 1 },
            { trait_type: 'Industry', value: 'Hospitality' }
          ],
          edition: 1,
          totalSupply: 10000
        },
        unlockConditions: ['Complete 7 consecutive days of work'],
        rewards: {
          cryptoTokens: 25,
          utilityTokens: 10,
          exclusiveAccess: ['Rookie Badge Display'],
          realWorldBenefits: ['Industry Newsletter Subscription']
        },
        unlocked: true,
        mintDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
        blockchainHash: '0xabc123def456...',
        marketValue: 15.50
      },
      {
        id: 'guest_satisfaction_master',
        name: 'Guest Satisfaction Master',
        description: 'Achieved 95%+ guest satisfaction for 4 consecutive weeks',
        category: 'performance',
        rarity: 'rare',
        nftMetadata: {
          image: '⭐',
          animation: 'sparkle_effect.gif',
          attributes: [
            { trait_type: 'Category', value: 'Performance' },
            { trait_type: 'Rarity', value: 'Rare' },
            { trait_type: 'Satisfaction_Rating', value: 95 },
            { trait_type: 'Consistency', value: 'Exceptional' }
          ],
          edition: 1,
          totalSupply: 500
        },
        unlockConditions: ['Maintain 95%+ guest satisfaction for 4 weeks'],
        rewards: {
          cryptoTokens: 150,
          utilityTokens: 75,
          exclusiveAccess: ['VIP Guest Training', 'Service Excellence Badge'],
          realWorldBenefits: ['Industry Conference Invitation', 'Professional Recognition']
        },
        unlocked: false
      },
      {
        id: 'crisis_commander_legendary',
        name: 'Legendary Crisis Commander',
        description: 'Successfully managed 10 critical hotel emergencies without escalation',
        category: 'legendary',
        rarity: 'legendary',
        nftMetadata: {
          image: '🛡️',
          animation: 'shield_glow.mp4',
          attributes: [
            { trait_type: 'Category', value: 'Legendary' },
            { trait_type: 'Rarity', value: 'Legendary' },
            { trait_type: 'Crises_Handled', value: 10 },
            { trait_type: 'Success_Rate', value: 100 }
          ],
          edition: 1,
          totalSupply: 50
        },
        unlockConditions: ['Handle 10 critical emergencies', 'Zero escalations', 'Maintain team morale'],
        rewards: {
          cryptoTokens: 1000,
          utilityTokens: 500,
          exclusiveAccess: ['Crisis Management Certification', 'Emergency Response Authority', 'Industry Board Seat'],
          realWorldBenefits: ['Professional Certification', 'Industry Recognition', 'Career Advancement Opportunities']
        },
        unlocked: false
      },
      {
        id: 'hospitality_deity',
        name: 'Hospitality Deity',
        description: 'Achieved the ultimate level of hospitality excellence and industry transformation',
        category: 'mythic',
        rarity: 'mythic',
        nftMetadata: {
          image: '👑',
          animation: 'divine_aura.mp4',
          attributes: [
            { trait_type: 'Category', value: 'Mythic' },
            { trait_type: 'Rarity', value: 'Mythic' },
            { trait_type: 'Level', value: 50 },
            { trait_type: 'Status', value: 'Deity' },
            { trait_type: 'Industry_Impact', value: 'Revolutionary' }
          ],
          edition: 1,
          totalSupply: 1
        },
        unlockConditions: ['Reach Level 50', 'Complete all legendary achievements', 'Transform the industry'],
        rewards: {
          cryptoTokens: 10000,
          utilityTokens: 5000,
          exclusiveAccess: ['Divine Recognition', 'Industry Hall of Fame', 'Immortal Legacy'],
          realWorldBenefits: ['Industry Legend Status', 'Lifetime Achievement Award', 'Educational Endowment']
        },
        unlocked: false
      }
    ];
  }
  
  private initializeDeFiOpportunities(): void {
    this.defiOpportunities = [
      {
        id: 'hotel_token_staking',
        name: 'HOTEL Token Staking',
        description: 'Stake your HOTEL tokens to earn passive rewards and governance rights',
        type: 'staking',
        requirements: {
          minimumTokens: 100,
          minimumLevel: 5,
          achievements: ['First Week Survivor']
        },
        returns: {
          apy: 12.5,
          tokenRewards: ['HOTEL', 'CAREER'],
          nftDrops: true
        },
        risks: {
          level: 'low',
          factors: ['Smart contract risk', 'Token price volatility']
        },
        lockPeriod: 30,
        available: true
      },
      {
        id: 'career_governance',
        name: 'Career Token Governance',
        description: 'Use CAREER tokens to vote on game features and industry initiatives',
        type: 'governance',
        requirements: {
          minimumTokens: 50,
          minimumLevel: 10,
          achievements: ['Leadership Development']
        },
        returns: {
          apy: 8.0,
          tokenRewards: ['CAREER'],
          nftDrops: false
        },
        risks: {
          level: 'low',
          factors: ['Governance decisions', 'Token utility changes']
        },
        lockPeriod: 0,
        available: true
      },
      {
        id: 'hospitality_liquidity',
        name: 'Hospitality Liquidity Pool',
        description: 'Provide liquidity for HOTEL/ETH trading pair and earn trading fees',
        type: 'liquidity',
        requirements: {
          minimumTokens: 500,
          minimumLevel: 20,
          achievements: ['Financial Mastery', 'Investment Savvy']
        },
        returns: {
          apy: 24.7,
          tokenRewards: ['HOTEL', 'ETH'],
          nftDrops: true
        },
        risks: {
          level: 'medium',
          factors: ['Impermanent loss', 'Market volatility', 'Smart contract risk']
        },
        lockPeriod: 0,
        available: false
      }
    ];
  }
  
  private initializeTokenEconomics(): void {
    this.tokenEconomics = {
      HOTEL: {
        name: 'Hotel Token',
        symbol: 'HOTEL',
        totalSupply: 1000000,
        circulatingSupply: 234567,
        price: 2.45, // USD
        marketCap: 574789,
        volume24h: 45678,
        utilities: [
          'In-game purchases and upgrades',
          'Staking for passive rewards',
          'Access to premium features',
          'Real-world hotel discounts'
        ]
      },
      CAREER: {
        name: 'Career Token',
        symbol: 'CAREER',
        totalSupply: 500000,
        circulatingSupply: 89234,
        price: 8.92, // USD
        marketCap: 796249,
        volume24h: 23456,
        utilities: [
          'Governance voting rights',
          'Career advancement bonuses',
          'Industry certification access',
          'Professional networking events'
        ]
      }
    };
  }
  
  earnTokens(amount: number, tokenType: 'HOTEL' | 'CAREER', reason: string): void {
    this.wallet.balances[tokenType] += amount;
    
    this.wallet.transactionHistory.unshift({
      hash: `0x${Math.random().toString(16).substring(2, 15)}...${Math.random().toString(16).substring(2, 8)}`,
      type: 'earn',
      amount,
      token: tokenType,
      timestamp: new Date()
    });
  }
  
  mintNFTAchievement(achievementId: string): boolean {
    const achievement = this.nftAchievements.find(a => a.id === achievementId);
    if (achievement && !achievement.unlocked) {
      achievement.unlocked = true;
      achievement.mintDate = new Date();
      achievement.blockchainHash = `0x${Math.random().toString(16).substring(2, 15)}...${Math.random().toString(16).substring(2, 8)}`;
      achievement.marketValue = this.calculateNFTValue(achievement);
      
      this.wallet.nftCollection.push(achievement);
      
      // Earn tokens for minting
      this.earnTokens(achievement.rewards.cryptoTokens, 'HOTEL', `NFT Achievement: ${achievement.name}`);
      this.earnTokens(achievement.rewards.utilityTokens, 'CAREER', `NFT Achievement: ${achievement.name}`);
      
      return true;
    }
    return false;
  }
  
  private calculateNFTValue(nft: NFTAchievement): number {
    const rarityMultipliers = {
      'common': 1,
      'uncommon': 2.5,
      'rare': 8,
      'epic': 25,
      'legendary': 100,
      'mythic': 1000
    };
    
    const baseValue = 10; // USD
    const rarityMultiplier = rarityMultipliers[nft.rarity];
    const scarcityBonus = (1000 - nft.nftMetadata.totalSupply) / 100;
    
    return baseValue * rarityMultiplier * (1 + scarcityBonus);
  }
  
  // Public getters
  getWallet(): CryptoWallet {
    return this.wallet;
  }
  
  getNFTAchievements(): NFTAchievement[] {
    return this.nftAchievements;
  }
  
  getDeFiOpportunities(): DeFiOpportunity[] {
    return this.defiOpportunities;
  }
  
  getTokenEconomics(): any {
    return this.tokenEconomics;
  }
  
  getTotalPortfolioValue(): number {
    const tokenValues = 
      (this.wallet.balances.HOTEL * this.tokenEconomics.HOTEL.price) +
      (this.wallet.balances.CAREER * this.tokenEconomics.CAREER.price) +
      (this.wallet.balances.ETH * 2400) + // ETH price
      (this.wallet.balances.USDC * 1); // USDC stable
    
    const nftValues = this.wallet.nftCollection.reduce((sum, nft) => sum + (nft.marketValue || 0), 0);
    
    return tokenValues + nftValues;
  }
}

export function BlockchainRewardsSystem({
  playerStats = {},
  onTokenEarned,
  onNFTMinted
}: {
  playerStats?: any;
  onTokenEarned?: (amount: number, token: string) => void;
  onNFTMinted?: (nft: NFTAchievement) => void;
}) {
  const [blockchainEngine] = useState(() => new BlockchainEngine());
  const [wallet, setWallet] = useState<CryptoWallet>(blockchainEngine.getWallet());
  const [nftAchievements, setNftAchievements] = useState<NFTAchievement[]>(blockchainEngine.getNFTAchievements());
  const [defiOpportunities, setDefiOpportunities] = useState<DeFiOpportunity[]>(blockchainEngine.getDeFiOpportunities());
  const [selectedView, setSelectedView] = useState<'wallet' | 'nfts' | 'defi' | 'marketplace'>('wallet');
  const [isStaking, setIsStaking] = useState(false);

  const tokenEconomics = blockchainEngine.getTokenEconomics();
  const portfolioValue = blockchainEngine.getTotalPortfolioValue();

  useEffect(() => {
    // Simulate earning tokens based on performance
    const earnTokens = setInterval(() => {
      const performanceScore = playerStats.performance || 75;
      
      if (performanceScore > 80) {
        const hotelTokens = Math.floor((performanceScore - 80) / 2);
        const careerTokens = Math.floor((performanceScore - 90) / 5);
        
        if (hotelTokens > 0) {
          blockchainEngine.earnTokens(hotelTokens, 'HOTEL', 'Performance Bonus');
          if (onTokenEarned) onTokenEarned(hotelTokens, 'HOTEL');
        }
        
        if (careerTokens > 0) {
          blockchainEngine.earnTokens(careerTokens, 'CAREER', 'Excellence Bonus');
          if (onTokenEarned) onTokenEarned(careerTokens, 'CAREER');
        }
        
        setWallet(blockchainEngine.getWallet());
      }
    }, 15000); // Every 15 seconds

    return () => clearInterval(earnTokens);
  }, [playerStats, blockchainEngine, onTokenEarned]);

  const stakeTokens = async (amount: number, tokenType: 'HOTEL' | 'CAREER') => {
    setIsStaking(true);
    
    // Simulate staking transaction
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Update staking rewards
    const currentWallet = blockchainEngine.getWallet();
    currentWallet.stakingRewards.totalStaked += amount;
    currentWallet.balances[tokenType] -= amount;
    
    setWallet(currentWallet);
    setIsStaking(false);
  };

  const mintAchievementNFT = (achievementId: string) => {
    const success = blockchainEngine.mintNFTAchievement(achievementId);
    if (success) {
      const nft = nftAchievements.find(a => a.id === achievementId);
      if (nft && onNFTMinted) {
        onNFTMinted(nft);
      }
      setWallet(blockchainEngine.getWallet());
      setNftAchievements(blockchainEngine.getNFTAchievements());
    }
  };

  const getRarityColor = (rarity: string) => {
    const colors = {
      'common': 'text-gray-400 border-gray-500',
      'uncommon': 'text-green-400 border-green-500',
      'rare': 'text-blue-400 border-blue-500',
      'epic': 'text-purple-400 border-purple-500',
      'legendary': 'text-yellow-400 border-yellow-500',
      'mythic': 'text-pink-400 border-pink-500'
    };
    return colors[rarity as keyof typeof colors] || 'text-gray-400 border-gray-500';
  };

  return (
    <div className="space-y-6">
      {/* Blockchain Header */}
      <Card className="bg-gradient-to-r from-purple-900/20 to-gold-900/20 border-purple-500/50 backdrop-blur-md">
        <CardHeader>
          <CardTitle className="text-white text-2xl flex items-center gap-2">
            <Coins className="w-6 h-6 text-purple-400" />
            Blockchain Rewards & NFT System v2.0
            <Badge className="bg-purple-600/20 text-purple-300 border-purple-600 ml-2">
              WEB3 ENABLED
            </Badge>
          </CardTitle>
          <p className="text-purple-300">
            Earn crypto tokens and mint exclusive NFT achievements through exceptional hospitality performance
          </p>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-gradient-to-br from-green-600/20 to-blue-600/20 rounded-lg border border-green-500/30">
              <Wallet className="w-8 h-8 text-green-400 mx-auto mb-2" />
              <div className="text-white font-semibold">Portfolio Value</div>
              <div className="text-2xl text-green-400">${portfolioValue.toFixed(2)}</div>
            </div>
            
            <div className="text-center p-4 bg-gradient-to-br from-purple-600/20 to-pink-600/20 rounded-lg border border-purple-500/30">
              <Diamond className="w-8 h-8 text-purple-400 mx-auto mb-2" />
              <div className="text-white font-semibold">NFT Collection</div>
              <div className="text-2xl text-purple-400">{wallet.nftCollection.length}</div>
            </div>
            
            <div className="text-center p-4 bg-gradient-to-br from-yellow-600/20 to-orange-600/20 rounded-lg border border-yellow-500/30">
              <TrendingUp className="w-8 h-8 text-yellow-400 mx-auto mb-2" />
              <div className="text-white font-semibold">Staking Yield</div>
              <div className="text-2xl text-yellow-400">{wallet.stakingRewards.dailyYield.toFixed(2)}</div>
            </div>
            
            <div className="text-center p-4 bg-gradient-to-br from-blue-600/20 to-cyan-600/20 rounded-lg border border-blue-500/30">
              <Activity className="w-8 h-8 text-blue-400 mx-auto mb-2" />
              <div className="text-white font-semibold">Daily Rewards</div>
              <div className="text-2xl text-blue-400">${(wallet.stakingRewards.dailyYield * tokenEconomics.HOTEL.price).toFixed(2)}</div>
            </div>
          </div>
          
          <div className="mt-6 flex gap-2">
            {['wallet', 'nfts', 'defi', 'marketplace'].map(view => (
              <Button
                key={view}
                onClick={() => setSelectedView(view as any)}
                className={selectedView === view ? 'bg-purple-600' : 'bg-gray-800'}
                size="sm"
              >
                {view.charAt(0).toUpperCase() + view.slice(1)}
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Wallet View */}
      {selectedView === 'wallet' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="bg-black/80 border-purple-500/50">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Wallet className="w-5 h-5" />
                Crypto Wallet
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-gradient-to-r from-purple-600/10 to-blue-600/10 p-4 rounded-lg border border-purple-500/30">
                <div className="text-center mb-4">
                  <div className="text-2xl text-purple-400 font-bold">${portfolioValue.toFixed(2)}</div>
                  <div className="text-gray-400">Total Portfolio Value</div>
                </div>
                
                <div className="text-xs text-gray-400 font-mono">
                  Address: {wallet.address}
                </div>
              </div>
              
              <div className="space-y-3">
                {Object.entries(wallet.balances).map(([token, balance]) => {
                  const tokenInfo = tokenEconomics[token];
                  const value = tokenInfo ? balance * tokenInfo.price : balance;
                  
                  return (
                    <div key={token} className="flex items-center justify-between p-3 bg-gray-800/50 rounded-lg border border-gray-600">
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                          token === 'HOTEL' ? 'bg-blue-600' :
                          token === 'CAREER' ? 'bg-purple-600' :
                          token === 'ETH' ? 'bg-gray-600' :
                          'bg-green-600'
                        }`}>
                          {token === 'ETH' ? 'Ξ' : token.substring(0, 2)}
                        </div>
                        <div>
                          <div className="text-white font-medium">{token}</div>
                          <div className="text-gray-400 text-sm">
                            {tokenInfo?.name || token}
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-white font-semibold">{balance.toFixed(2)}</div>
                        <div className="text-gray-400 text-sm">
                          ${value.toFixed(2)}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-black/80 border-yellow-500/50">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <TrendingUp className="w-5 h-5" />
                Staking Rewards
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-3 bg-gradient-to-br from-green-600/20 to-blue-600/20 rounded-lg border border-green-500/30">
                  <div className="text-2xl text-green-400 font-bold">{wallet.stakingRewards.totalStaked}</div>
                  <div className="text-sm text-gray-400">Total Staked</div>
                </div>
                <div className="text-center p-3 bg-gradient-to-br from-yellow-600/20 to-orange-600/20 rounded-lg border border-yellow-500/30">
                  <div className="text-2xl text-yellow-400 font-bold">{wallet.stakingRewards.pendingRewards.toFixed(2)}</div>
                  <div className="text-sm text-gray-400">Pending Rewards</div>
                </div>
              </div>
              
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-400">Daily Yield:</span>
                    <span className="text-green-400">{wallet.stakingRewards.dailyYield.toFixed(2)} HOTEL</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">USD Value:</span>
                    <span className="text-green-400">${(wallet.stakingRewards.dailyYield * tokenEconomics.HOTEL.price).toFixed(2)}</span>
                  </div>
                </div>
                
                <div className="border-t border-gray-700 pt-3">
                  <div className="flex gap-2">
                    <Button
                      onClick={() => stakeTokens(100, 'HOTEL')}
                      disabled={isStaking || wallet.balances.HOTEL < 100}
                      className="bg-green-600 hover:bg-green-700 flex-1"
                      size="sm"
                    >
                      Stake 100 HOTEL
                    </Button>
                    <Button
                      onClick={() => stakeTokens(50, 'CAREER')}
                      disabled={isStaking || wallet.balances.CAREER < 50}
                      className="bg-purple-600 hover:bg-purple-700 flex-1"
                      size="sm"
                    >
                      Stake 50 CAREER
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* NFT Collection View */}
      {selectedView === 'nfts' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {nftAchievements.map(nft => (
            <Card key={nft.id} className={`bg-black/80 backdrop-blur-md transition-all ${
              nft.unlocked 
                ? `border-${nft.rarity === 'mythic' ? 'pink' : nft.rarity === 'legendary' ? 'yellow' : nft.rarity === 'epic' ? 'purple' : 'blue'}-500/50 shadow-lg` 
                : 'border-gray-600/50 opacity-75'
            }`}>
              <CardContent className="p-4">
                <div className="text-center mb-4">
                  <div className="text-6xl mb-2">{nft.nftMetadata.image}</div>
                  <h3 className="text-white font-bold">{nft.name}</h3>
                  <Badge className={`${getRarityColor(nft.rarity)} mt-1`} variant="outline">
                    {nft.rarity.toUpperCase()}
                  </Badge>
                </div>
                
                <p className="text-gray-300 text-sm mb-4 text-center">
                  {nft.description}
                </p>
                
                <div className="space-y-3">
                  <div>
                    <div className="text-white font-medium mb-2">Attributes</div>
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      {nft.nftMetadata.attributes.slice(0, 4).map((attr, index) => (
                        <div key={index} className="bg-gray-800/50 p-2 rounded">
                          <div className="text-gray-400">{attr.trait_type}</div>
                          <div className="text-white">{attr.value}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <div className="text-white font-medium mb-2">Rewards</div>
                    <div className="text-sm space-y-1">
                      <div className="text-green-400">
                        🪙 {nft.rewards.cryptoTokens} HOTEL + {nft.rewards.utilityTokens} CAREER
                      </div>
                      {nft.marketValue && (
                        <div className="text-yellow-400">
                          💎 Market Value: ${nft.marketValue.toFixed(2)}
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <div>
                    <div className="text-white font-medium mb-2">Edition</div>
                    <div className="text-sm text-gray-400">
                      #{nft.nftMetadata.edition} of {nft.nftMetadata.totalSupply}
                    </div>
                  </div>
                </div>
                
                {!nft.unlocked && (
                  <div className="mt-4">
                    <div className="text-yellow-400 font-medium text-sm mb-2">Unlock Requirements:</div>
                    <ul className="text-xs text-gray-400 space-y-1">
                      {nft.unlockConditions.map((condition, index) => (
                        <li key={index}>• {condition}</li>
                      ))}
                    </ul>
                    
                    <Button
                      onClick={() => mintAchievementNFT(nft.id)}
                      disabled={!nft.unlocked}
                      className="w-full mt-3 bg-gradient-to-r from-purple-600 to-pink-600"
                      size="sm"
                    >
                      <Lock className="w-3 h-3 mr-1" />
                      Locked
                    </Button>
                  </div>
                )}
                
                {nft.unlocked && (
                  <div className="mt-4 bg-green-600/10 p-3 rounded border border-green-500/30">
                    <div className="text-green-400 font-medium text-sm flex items-center gap-1">
                      <Unlock className="w-3 h-3" />
                      Minted & Owned
                    </div>
                    {nft.mintDate && (
                      <div className="text-xs text-gray-400 mt-1">
                        Minted: {nft.mintDate.toLocaleDateString()}
                      </div>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* DeFi Opportunities View */}
      {selectedView === 'defi' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {defiOpportunities.map(opportunity => (
            <Card key={opportunity.id} className="bg-black/80 border-green-500/50">
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-white font-bold">{opportunity.name}</h3>
                  <Badge className={opportunity.available ? 'bg-green-600/20 text-green-300 border-green-600' : 'bg-gray-600/20 text-gray-300 border-gray-600'}>
                    {opportunity.available ? 'Available' : 'Coming Soon'}
                  </Badge>
                </div>
                
                <p className="text-gray-300 text-sm mb-4">{opportunity.description}</p>
                
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <div className="text-gray-400 text-sm">APY</div>
                      <div className="text-green-400 text-xl font-bold">{opportunity.returns.apy}%</div>
                    </div>
                    <div>
                      <div className="text-gray-400 text-sm">Lock Period</div>
                      <div className="text-blue-400">{opportunity.lockPeriod} days</div>
                    </div>
                  </div>
                  
                  <div>
                    <div className="text-white font-medium mb-2">Requirements</div>
                    <div className="text-sm space-y-1">
                      <div className="text-gray-400">
                        Min Tokens: {opportunity.requirements.minimumTokens}
                      </div>
                      <div className="text-gray-400">
                        Min Level: {opportunity.requirements.minimumLevel}
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <div className="text-white font-medium mb-2">Risk Level</div>
                    <Badge className={`${
                      opportunity.risks.level === 'low' ? 'bg-green-600/20 text-green-300 border-green-600' :
                      opportunity.risks.level === 'medium' ? 'bg-yellow-600/20 text-yellow-300 border-yellow-600' :
                      'bg-red-600/20 text-red-300 border-red-600'
                    }`}>
                      {opportunity.risks.level.toUpperCase()}
                    </Badge>
                  </div>
                </div>
                
                <Button
                  onClick={() => console.log('Participating in DeFi:', opportunity.id)}
                  disabled={!opportunity.available}
                  className="w-full mt-4 bg-gradient-to-r from-green-600 to-blue-600"
                >
                  {opportunity.available ? 'Participate' : 'Coming Soon'}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

export default BlockchainRewardsSystem;