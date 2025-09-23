import React, { useState, useEffect, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  MessageCircle, Share2, Heart, ThumbsUp, ThumbsDown, TrendingUp,
  TrendingDown, Star, Users, Eye, AlertTriangle, CheckCircle,
  Twitter, Facebook, Instagram, Linkedin, Youtube, Globe,
  Bell, Send, Reply, Retweet, Bookmark, MoreHorizontal,
  Camera, Video, Image, Mic, MapPin, Calendar, Clock,
  Award, Target, Zap, Shield, Flame, Crown
} from 'lucide-react';

// ============================================================================
// 📱 ADVANCED SOCIAL MEDIA & REPUTATION SYSTEM v3.0 📱
// ============================================================================

export interface SocialMediaPost {
  id: string;
  platform: 'twitter' | 'facebook' | 'instagram' | 'yelp' | 'google' | 'tripadvisor';
  author: {
    username: string;
    displayName: string;
    verified: boolean;
    followers: number;
    profilePicture: string;
    influencerLevel: 'none' | 'micro' | 'macro' | 'mega';
  };
  content: {
    text: string;
    images?: string[];
    video?: string;
    rating?: number; // 1-5 stars for review platforms
    tags: string[];
    mentions: string[];
  };
  engagement: {
    likes: number;
    shares: number;
    comments: number;
    views: number;
    saves: number;
  };
  sentiment: 'very-positive' | 'positive' | 'neutral' | 'negative' | 'very-negative';
  category: 'review' | 'complaint' | 'praise' | 'question' | 'event' | 'news';
  timestamp: Date;
  isViral: boolean;
  reachPotential: number; // 1-100 scale
  responseRequired: boolean;
  responded: boolean;
  response?: SocialMediaResponse;
}

export interface SocialMediaResponse {
  id: string;
  content: string;
  timestamp: Date;
  author: 'hotel' | 'player';
  tone: 'professional' | 'friendly' | 'apologetic' | 'promotional';
  effectiveness: number; // 0-100
  publicReaction: 'positive' | 'neutral' | 'negative';
}

export interface ReputationMetrics {
  overallScore: number; // 0-100
  platformScores: {
    google: number;
    yelp: number;
    tripadvisor: number;
    facebook: number;
    twitter: number;
    instagram: number;
  };
  sentimentAnalysis: {
    positive: number;
    neutral: number;
    negative: number;
  };
  trendingTopics: string[];
  viralPosts: SocialMediaPost[];
  responseTime: number; // average hours
  responseRate: number; // percentage
  influencerMentions: number;
  crisisLevel: 'none' | 'low' | 'medium' | 'high' | 'critical';
}

export interface SocialMediaCampaign {
  id: string;
  name: string;
  type: 'promotion' | 'damage-control' | 'brand-building' | 'event-marketing';
  platforms: string[];
  budget: number;
  duration: number; // days
  objectives: string[];
  targetAudience: string;
  content: {
    posts: string[];
    images: string[];
    videos: string[];
    hashtags: string[];
  };
  metrics: {
    reach: number;
    engagement: number;
    conversions: number;
    roi: number;
  };
  status: 'draft' | 'active' | 'paused' | 'completed';
  results: {
    reputationChange: number;
    bookingIncrease: number;
    brandAwareness: number;
  };
}

class SocialMediaEngine {
  private static instance: SocialMediaEngine;
  private posts: SocialMediaPost[] = [];
  private reputation: ReputationMetrics;
  private campaigns: SocialMediaCampaign[] = [];
  private lastUpdate: Date;
  
  static getInstance(): SocialMediaEngine {
    if (!SocialMediaEngine.instance) {
      SocialMediaEngine.instance = new SocialMediaEngine();
    }
    return SocialMediaEngine.instance;
  }
  
  constructor() {
    this.reputation = this.initializeReputation();
    this.lastUpdate = new Date();
    this.generateInitialPosts();
  }
  
  private initializeReputation(): ReputationMetrics {
    return {
      overallScore: 65,
      platformScores: {
        google: 3.8,
        yelp: 3.5,
        tripadvisor: 3.6,
        facebook: 4.0,
        twitter: 70,
        instagram: 75
      },
      sentimentAnalysis: {
        positive: 45,
        neutral: 35,
        negative: 20
      },
      trendingTopics: ['hotel service', 'room quality', 'staff friendliness'],
      viralPosts: [],
      responseTime: 4.2,
      responseRate: 78,
      influencerMentions: 3,
      crisisLevel: 'none'
    };
  }
  
  private generateInitialPosts(): void {
    const samplePosts: Partial<SocialMediaPost>[] = [
      {
        platform: 'google',
        author: {
          username: 'traveler_jane',
          displayName: 'Jane Smith',
          verified: false,
          followers: 150,
          profilePicture: '',
          influencerLevel: 'none'
        },
        content: {
          text: 'Great stay at this hotel! Staff was friendly and room was clean. Would definitely recommend.',
          rating: 4,
          tags: ['hotel', 'travel', 'vacation'],
          mentions: []
        },
        sentiment: 'positive',
        category: 'review',
        isViral: false,
        reachPotential: 25,
        responseRequired: true,
        responded: false
      },
      {
        platform: 'twitter',
        author: {
          username: 'business_traveler',
          displayName: 'Mike Johnson',
          verified: true,
          followers: 5000,
          profilePicture: '',
          influencerLevel: 'micro'
        },
        content: {
          text: 'Terrible experience at the front desk. Waited 20 minutes to check in. Not acceptable for business travelers. #CustomerService',
          tags: ['CustomerService', 'hotel', 'business'],
          mentions: ['@hotel']
        },
        sentiment: 'negative',
        category: 'complaint',
        isViral: false,
        reachPotential: 65,
        responseRequired: true,
        responded: false
      },
      {
        platform: 'instagram',
        author: {
          username: 'foodie_explorer',
          displayName: 'Sarah Chen',
          verified: false,
          followers: 12000,
          profilePicture: '',
          influencerLevel: 'micro'
        },
        content: {
          text: 'Amazing breakfast at the hotel restaurant! 📸 The presentation was beautiful and taste was even better! #foodie #hotel #breakfast',
          images: ['breakfast_photo.jpg'],
          tags: ['foodie', 'hotel', 'breakfast'],
          mentions: []
        },
        sentiment: 'very-positive',
        category: 'praise',
        isViral: false,
        reachPotential: 80,
        responseRequired: false,
        responded: false
      }
    ];
    
    this.posts = samplePosts.map((post, index) => ({
      id: `post_${index}`,
      platform: post.platform!,
      author: post.author!,
      content: post.content!,
      engagement: {
        likes: Math.floor(Math.random() * 100) + 10,
        shares: Math.floor(Math.random() * 20) + 2,
        comments: Math.floor(Math.random() * 30) + 5,
        views: Math.floor(Math.random() * 1000) + 100,
        saves: Math.floor(Math.random() * 10) + 1
      },
      sentiment: post.sentiment!,
      category: post.category!,
      timestamp: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000),
      isViral: post.isViral!,
      reachPotential: post.reachPotential!,
      responseRequired: post.responseRequired!,
      responded: post.responded!
    }));
  }
  
  public generateNewPost(): SocialMediaPost | null {
    if (Math.random() < 0.3) { // 30% chance of new post
      const platforms = ['google', 'yelp', 'twitter', 'facebook', 'instagram', 'tripadvisor'];
      const sentiments = ['very-positive', 'positive', 'neutral', 'negative', 'very-negative'];
      const categories = ['review', 'complaint', 'praise', 'question', 'event'];
      
      const platform = platforms[Math.floor(Math.random() * platforms.length)] as any;
      const sentiment = sentiments[Math.floor(Math.random() * sentiments.length)] as any;
      const category = categories[Math.floor(Math.random() * categories.length)] as any;
      
      const post: SocialMediaPost = {
        id: `post_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        platform,
        author: this.generateRandomAuthor(),
        content: this.generatePostContent(sentiment, category, platform),
        engagement: {
          likes: Math.floor(Math.random() * 50) + 5,
          shares: Math.floor(Math.random() * 10) + 1,
          comments: Math.floor(Math.random() * 20) + 2,
          views: Math.floor(Math.random() * 500) + 50,
          saves: Math.floor(Math.random() * 5) + 1
        },
        sentiment,
        category,
        timestamp: new Date(),
        isViral: Math.random() < 0.05, // 5% chance of viral
        reachPotential: Math.floor(Math.random() * 100) + 1,
        responseRequired: sentiment === 'negative' || sentiment === 'very-negative' || category === 'complaint',
        responded: false
      };
      
      this.posts.unshift(post);
      this.updateReputation();
      return post;
    }
    return null;
  }
  
  private generateRandomAuthor(): SocialMediaPost['author'] {
    const usernames = ['traveler_mike', 'hotel_critic', 'vacation_mom', 'business_pro', 'foodie_fan', 'adventure_seeker'];
    const names = ['Mike Johnson', 'Sarah Wilson', 'David Chen', 'Lisa Rodriguez', 'Tom Anderson', 'Emma Davis'];
    
    return {
      username: usernames[Math.floor(Math.random() * usernames.length)],
      displayName: names[Math.floor(Math.random() * names.length)],
      verified: Math.random() < 0.1,
      followers: Math.floor(Math.random() * 50000) + 100,
      profilePicture: '',
      influencerLevel: Math.random() < 0.05 ? 'macro' : Math.random() < 0.15 ? 'micro' : 'none'
    };
  }
  
  private generatePostContent(sentiment: string, category: string, platform: string): SocialMediaPost['content'] {
    const positiveTexts = [
      'Excellent service and beautiful rooms! Highly recommend this hotel.',
      'Staff went above and beyond to make our stay memorable.',
      'Perfect location and amazing amenities. Will definitely return!',
      'Outstanding hospitality and attention to detail.',
      'Best hotel experience we\'ve had in years!'
    ];
    
    const negativeTexts = [
      'Very disappointed with the service quality. Room was not clean.',
      'Long wait times and unhelpful staff. Not worth the money.',
      'Terrible experience. Would not recommend to anyone.',
      'Overpriced for what you get. Many issues with the room.',
      'Poor customer service and outdated facilities.'
    ];
    
    const neutralTexts = [
      'Decent hotel for the price. Nothing special but adequate.',
      'Average stay. Some good points, some areas for improvement.',
      'Standard hotel experience. Met basic expectations.',
      'Okay for a short stay. Could be better maintained.',
      'Fair value for money. Service was acceptable.'
    ];
    
    let text = '';
    let rating = 3;
    
    if (sentiment === 'very-positive' || sentiment === 'positive') {
      text = positiveTexts[Math.floor(Math.random() * positiveTexts.length)];
      rating = sentiment === 'very-positive' ? 5 : 4;
    } else if (sentiment === 'very-negative' || sentiment === 'negative') {
      text = negativeTexts[Math.floor(Math.random() * negativeTexts.length)];
      rating = sentiment === 'very-negative' ? 1 : 2;
    } else {
      text = neutralTexts[Math.floor(Math.random() * neutralTexts.length)];
      rating = 3;
    }
    
    return {
      text,
      rating: ['google', 'yelp', 'tripadvisor'].includes(platform) ? rating : undefined,
      tags: ['hotel', 'travel', 'service'],
      mentions: category === 'complaint' ? ['@hotel'] : []
    };
  }
  
  public respondToPost(postId: string, response: string, tone: SocialMediaResponse['tone']): void {
    const post = this.posts.find(p => p.id === postId);
    if (!post) return;
    
    const effectiveness = this.calculateResponseEffectiveness(post, response, tone);
    
    post.response = {
      id: `response_${Date.now()}`,
      content: response,
      timestamp: new Date(),
      author: 'player',
      tone,
      effectiveness,
      publicReaction: effectiveness > 70 ? 'positive' : effectiveness > 40 ? 'neutral' : 'negative'
    };
    
    post.responded = true;
    this.updateReputation();
  }
  
  private calculateResponseEffectiveness(post: SocialMediaPost, response: string, tone: string): number {
    let effectiveness = 50; // Base score
    
    // Tone matching
    if (post.sentiment === 'negative' || post.sentiment === 'very-negative') {
      if (tone === 'apologetic') effectiveness += 20;
      if (tone === 'professional') effectiveness += 10;
    } else if (post.sentiment === 'positive' || post.sentiment === 'very-positive') {
      if (tone === 'friendly') effectiveness += 15;
      if (tone === 'professional') effectiveness += 10;
    }
    
    // Response speed
    const hoursToRespond = (Date.now() - post.timestamp.getTime()) / (1000 * 60 * 60);
    if (hoursToRespond < 2) effectiveness += 15;
    else if (hoursToRespond < 6) effectiveness += 10;
    else if (hoursToRespond < 24) effectiveness += 5;
    else effectiveness -= 10;
    
    // Response length and quality
    if (response.length > 50 && response.length < 200) effectiveness += 10;
    if (response.includes('sorry') || response.includes('apologize')) effectiveness += 5;
    if (response.includes('thank you')) effectiveness += 5;
    
    // Author influence
    if (post.author.influencerLevel === 'macro' || post.author.influencerLevel === 'mega') {
      effectiveness += 10; // Higher stakes
    }
    
    return Math.max(0, Math.min(100, effectiveness));
  }
  
  private updateReputation(): void {
    const recentPosts = this.posts.filter(p => {
      const daysSince = (Date.now() - p.timestamp.getTime()) / (1000 * 60 * 60 * 24);
      return daysSince <= 30; // Last 30 days
    });
    
    // Calculate sentiment distribution
    const sentimentCounts = recentPosts.reduce((acc, post) => {
      if (post.sentiment === 'very-positive' || post.sentiment === 'positive') acc.positive++;
      else if (post.sentiment === 'very-negative' || post.sentiment === 'negative') acc.negative++;
      else acc.neutral++;
      return acc;
    }, { positive: 0, neutral: 0, negative: 0 });
    
    const total = sentimentCounts.positive + sentimentCounts.neutral + sentimentCounts.negative;
    if (total > 0) {
      this.reputation.sentimentAnalysis = {
        positive: (sentimentCounts.positive / total) * 100,
        neutral: (sentimentCounts.neutral / total) * 100,
        negative: (sentimentCounts.negative / total) * 100
      };
    }
    
    // Update overall score
    this.reputation.overallScore = Math.max(0, Math.min(100, 
      (this.reputation.sentimentAnalysis.positive * 1.0 + 
       this.reputation.sentimentAnalysis.neutral * 0.5 + 
       this.reputation.sentimentAnalysis.negative * 0.0)
    ));
    
    // Update response metrics
    const responsiblePosts = recentPosts.filter(p => p.responseRequired);
    const respondedPosts = responsiblePosts.filter(p => p.responded);
    
    this.reputation.responseRate = responsiblePosts.length > 0 
      ? (respondedPosts.length / responsiblePosts.length) * 100 
      : 100;
    
    // Update crisis level
    const negativePosts = recentPosts.filter(p => p.sentiment === 'very-negative' || p.sentiment === 'negative');
    const crisisScore = negativePosts.length + (negativePosts.filter(p => p.isViral).length * 3);
    
    if (crisisScore >= 10) this.reputation.crisisLevel = 'critical';
    else if (crisisScore >= 7) this.reputation.crisisLevel = 'high';
    else if (crisisScore >= 4) this.reputation.crisisLevel = 'medium';
    else if (crisisScore >= 2) this.reputation.crisisLevel = 'low';
    else this.reputation.crisisLevel = 'none';
  }
  
  public launchCampaign(campaign: SocialMediaCampaign): void {
    campaign.status = 'active';
    this.campaigns.push(campaign);
    
    // Generate positive buzz
    for (let i = 0; i < 3; i++) {
      const promotionalPost: SocialMediaPost = {
        id: `campaign_post_${Date.now()}_${i}`,
        platform: campaign.platforms[Math.floor(Math.random() * campaign.platforms.length)] as any,
        author: {
          username: 'hotel_official',
          displayName: 'Hotel Official',
          verified: true,
          followers: 10000,
          profilePicture: '',
          influencerLevel: 'none'
        },
        content: {
          text: campaign.content.posts[Math.floor(Math.random() * campaign.content.posts.length)],
          tags: campaign.content.hashtags,
          mentions: []
        },
        engagement: {
          likes: Math.floor(Math.random() * 200) + 50,
          shares: Math.floor(Math.random() * 50) + 10,
          comments: Math.floor(Math.random() * 100) + 20,
          views: Math.floor(Math.random() * 2000) + 500,
          saves: Math.floor(Math.random() * 30) + 5
        },
        sentiment: 'positive',
        category: 'event',
        timestamp: new Date(),
        isViral: Math.random() < 0.1,
        reachPotential: 85,
        responseRequired: false,
        responded: false
      };
      
      this.posts.unshift(promotionalPost);
    }
    
    this.updateReputation();
  }
  
  public getPosts(): SocialMediaPost[] {
    return this.posts;
  }
  
  public getReputation(): ReputationMetrics {
    return this.reputation;
  }
  
  public getCampaigns(): SocialMediaCampaign[] {
    return this.campaigns;
  }
  
  public getUnrespondedPosts(): SocialMediaPost[] {
    return this.posts.filter(p => p.responseRequired && !p.responded);
  }
}

// Social Media Post Component
function SocialMediaPostComponent({ 
  post, 
  onRespond 
}: { 
  post: SocialMediaPost; 
  onRespond: (postId: string, response: string, tone: SocialMediaResponse['tone']) => void;
}) {
  const [showResponse, setShowResponse] = useState(false);
  const [responseText, setResponseText] = useState('');
  const [selectedTone, setSelectedTone] = useState<SocialMediaResponse['tone']>('professional');
  
  const getPlatformIcon = (platform: string) => {
    switch (platform) {
      case 'twitter': return <Twitter className="w-4 h-4" />;
      case 'facebook': return <Facebook className="w-4 h-4" />;
      case 'instagram': return <Instagram className="w-4 h-4" />;
      case 'linkedin': return <Linkedin className="w-4 h-4" />;
      case 'youtube': return <Youtube className="w-4 h-4" />;
      default: return <Globe className="w-4 h-4" />;
    }
  };
  
  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case 'very-positive': return 'text-green-500';
      case 'positive': return 'text-green-400';
      case 'neutral': return 'text-gray-400';
      case 'negative': return 'text-orange-400';
      case 'very-negative': return 'text-red-400';
      default: return 'text-gray-400';
    }
  };
  
  const getSentimentBadge = (sentiment: string) => {
    switch (sentiment) {
      case 'very-positive': return 'bg-green-600';
      case 'positive': return 'bg-green-500';
      case 'neutral': return 'bg-gray-600';
      case 'negative': return 'bg-orange-600';
      case 'very-negative': return 'bg-red-600';
      default: return 'bg-gray-600';
    }
  };
  
  const handleSubmitResponse = () => {
    if (responseText.trim()) {
      onRespond(post.id, responseText, selectedTone);
      setShowResponse(false);
      setResponseText('');
    }
  };
  
  return (
    <Card className={`mb-4 ${post.isViral ? 'border-yellow-500 shadow-yellow-500/20 shadow-lg' : 'border-gray-600'} ${
      post.responseRequired && !post.responded ? 'bg-red-900/10' : 'bg-gray-800/50'
    }`}>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center">
              {getPlatformIcon(post.platform)}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-semibold text-white">{post.author.displayName}</span>
                {post.author.verified && <CheckCircle className="w-4 h-4 text-blue-400" />}
                <Badge className={getSentimentBadge(post.sentiment)}>
                  {post.sentiment.replace('-', ' ').toUpperCase()}
                </Badge>
                {post.isViral && (
                  <Badge className="bg-yellow-600 animate-pulse">
                    <Flame className="w-3 h-3 mr-1" />
                    VIRAL
                  </Badge>
                )}
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-400">
                <span>@{post.author.username}</span>
                <span>•</span>
                <span>{post.author.followers.toLocaleString()} followers</span>
                <span>•</span>
                <span>{new Date(post.timestamp).toLocaleDateString()}</span>
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            {post.content.rating && (
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star 
                    key={star} 
                    className={`w-4 h-4 ${star <= post.content.rating! ? 'text-yellow-400 fill-current' : 'text-gray-600'}`} 
                  />
                ))}
              </div>
            )}
            {post.responseRequired && !post.responded && (
              <Badge className="bg-red-600 animate-pulse">
                <Bell className="w-3 h-3 mr-1" />
                Response Needed
              </Badge>
            )}
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <p className="text-white leading-relaxed">{post.content.text}</p>
        
        {post.content.tags.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {post.content.tags.map((tag, index) => (
              <Badge key={index} variant="outline" className="text-xs border-gray-500 text-blue-400">
                #{tag}
              </Badge>
            ))}
          </div>
        )}
        
        <div className="flex items-center justify-between pt-3 border-t border-gray-600">
          <div className="flex items-center gap-6 text-sm text-gray-400">
            <div className="flex items-center gap-1">
              <Heart className="w-4 h-4" />
              <span>{post.engagement.likes}</span>
            </div>
            <div className="flex items-center gap-1">
              <Share2 className="w-4 h-4" />
              <span>{post.engagement.shares}</span>
            </div>
            <div className="flex items-center gap-1">
              <MessageCircle className="w-4 h-4" />
              <span>{post.engagement.comments}</span>
            </div>
            <div className="flex items-center gap-1">
              <Eye className="w-4 h-4" />
              <span>{post.engagement.views}</span>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <Badge className="bg-blue-600">
              Reach: {post.reachPotential}%
            </Badge>
            {post.responseRequired && !post.responded && (
              <Button 
                size="sm" 
                onClick={() => setShowResponse(!showResponse)}
                className="bg-blue-600 hover:bg-blue-700"
              >
                <Reply className="w-4 h-4 mr-1" />
                Respond
              </Button>
            )}
          </div>
        </div>
        
        {post.responded && post.response && (
          <div className="mt-4 p-4 bg-blue-600/10 border border-blue-600/30 rounded-lg">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                <CheckCircle className="w-4 h-4 text-white" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <span className="font-semibold text-white">Your Response</span>
                  <Badge className="bg-blue-600 capitalize">{post.response.tone}</Badge>
                  <Badge className={`${
                    post.response.effectiveness > 70 ? 'bg-green-600' :
                    post.response.effectiveness > 40 ? 'bg-yellow-600' : 'bg-red-600'
                  }`}>
                    {post.response.effectiveness}% Effective
                  </Badge>
                </div>
                <p className="text-blue-300">{post.response.content}</p>
                <p className="text-xs text-gray-400 mt-2">
                  Public reaction: <span className="capitalize">{post.response.publicReaction}</span>
                </p>
              </div>
            </div>
          </div>
        )}
        
        {showResponse && !post.responded && (
          <div className="mt-4 p-4 bg-gray-800/50 border border-gray-600 rounded-lg">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-white mb-2">Response Tone</label>
                <div className="flex gap-2">
                  {(['professional', 'friendly', 'apologetic', 'promotional'] as const).map((tone) => (
                    <Button
                      key={tone}
                      size="sm"
                      variant={selectedTone === tone ? 'default' : 'outline'}
                      onClick={() => setSelectedTone(tone)}
                      className={selectedTone === tone ? 'bg-blue-600' : 'border-gray-600 text-gray-300'}
                    >
                      {tone.charAt(0).toUpperCase() + tone.slice(1)}
                    </Button>
                  ))}
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-white mb-2">Your Response</label>
                <textarea
                  value={responseText}
                  onChange={(e) => setResponseText(e.target.value)}
                  placeholder="Write your response..."
                  className="w-full h-24 px-3 py-2 bg-gray-700 border border-gray-600 rounded text-white placeholder-gray-400 resize-none focus:border-blue-500 focus:outline-none"
                  maxLength={280}
                />
                <div className="flex justify-between items-center mt-2">
                  <span className="text-xs text-gray-400">{responseText.length}/280 characters</span>
                  <div className="flex gap-2">
                    <Button 
                      size="sm" 
                      variant="outline" 
                      onClick={() => setShowResponse(false)}
                      className="border-gray-600 text-gray-300"
                    >
                      Cancel
                    </Button>
                    <Button 
                      size="sm" 
                      onClick={handleSubmitResponse}
                      disabled={!responseText.trim()}
                      className="bg-blue-600 hover:bg-blue-700"
                    >
                      <Send className="w-4 h-4 mr-1" />
                      Send Response
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

// Reputation Dashboard Component
function ReputationDashboard({ reputation }: { reputation: ReputationMetrics }) {
  const getCrisisColor = (level: string) => {
    switch (level) {
      case 'critical': return 'text-red-500';
      case 'high': return 'text-red-400';
      case 'medium': return 'text-orange-400';
      case 'low': return 'text-yellow-400';
      default: return 'text-green-400';
    }
  };
  
  const getCrisisIcon = (level: string) => {
    switch (level) {
      case 'critical': return <AlertTriangle className="w-5 h-5 text-red-500" />;
      case 'high': return <AlertTriangle className="w-5 h-5 text-red-400" />;
      case 'medium': return <AlertTriangle className="w-5 h-5 text-orange-400" />;
      case 'low': return <AlertTriangle className="w-5 h-5 text-yellow-400" />;
      default: return <Shield className="w-5 h-5 text-green-400" />;
    }
  };
  
  return (
    <div className="space-y-6">
      {/* Overall Score */}
      <Card className="bg-gradient-to-br from-blue-600/20 to-purple-600/20 border-blue-500/30">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Award className="w-5 h-5" />
            Overall Reputation Score
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center">
            <div className="text-6xl font-bold text-white mb-2">{Math.round(reputation.overallScore)}</div>
            <Progress value={reputation.overallScore} className="h-4 mb-4" />
            <div className="grid grid-cols-3 gap-4 text-sm">
              <div className="text-center">
                <div className="text-2xl font-bold text-green-400">{Math.round(reputation.sentimentAnalysis.positive)}%</div>
                <div className="text-gray-400">Positive</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-400">{Math.round(reputation.sentimentAnalysis.neutral)}%</div>
                <div className="text-gray-400">Neutral</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-red-400">{Math.round(reputation.sentimentAnalysis.negative)}%</div>
                <div className="text-gray-400">Negative</div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
      
      {/* Crisis Level */}
      <Card className={`${reputation.crisisLevel !== 'none' ? 'border-red-500/50 bg-red-900/10' : 'border-green-500/50 bg-green-900/10'}`}>
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            {getCrisisIcon(reputation.crisisLevel)}
            Crisis Level: <span className={getCrisisColor(reputation.crisisLevel)}>{reputation.crisisLevel.toUpperCase()}</span>
          </CardTitle>
        </CardHeader>
        {reputation.crisisLevel !== 'none' && (
          <CardContent>
            <div className="bg-red-600/10 border border-red-600/30 rounded-lg p-4">
              <p className="text-red-300">
                ⚠️ Reputation crisis detected! Immediate action recommended to address negative sentiment.
              </p>
            </div>
          </CardContent>
        )}
      </Card>
      
      {/* Platform Scores */}
      <Card className="bg-gray-800/50 border-gray-600">
        <CardHeader>
          <CardTitle className="text-white">Platform Ratings</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {Object.entries(reputation.platformScores).map(([platform, score]) => (
              <div key={platform} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-gray-700 rounded flex items-center justify-center">
                    {getPlatformIcon(platform)}
                  </div>
                  <span className="text-white capitalize">{platform}</span>
                </div>
                <div className="flex items-center gap-2">
                  {platform === 'twitter' || platform === 'instagram' ? (
                    <span className="text-white font-semibold">{Math.round(score)}%</span>
                  ) : (
                    <div className="flex items-center gap-1">
                      <span className="text-white font-semibold">{score.toFixed(1)}</span>
                      <div className="flex">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star 
                            key={star} 
                            className={`w-4 h-4 ${star <= score ? 'text-yellow-400 fill-current' : 'text-gray-600'}`} 
                          />
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
      
      {/* Response Metrics */}
      <Card className="bg-gray-800/50 border-gray-600">
        <CardHeader>
          <CardTitle className="text-white">Response Performance</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center p-4 bg-blue-600/10 rounded-lg">
              <div className="text-2xl font-bold text-blue-400">{reputation.responseRate.toFixed(0)}%</div>
              <div className="text-gray-400 text-sm">Response Rate</div>
            </div>
            <div className="text-center p-4 bg-green-600/10 rounded-lg">
              <div className="text-2xl font-bold text-green-400">{reputation.responseTime.toFixed(1)}h</div>
              <div className="text-gray-400 text-sm">Avg Response Time</div>
            </div>
          </div>
        </CardContent>
      </Card>
      
      {/* Trending Topics */}
      <Card className="bg-gray-800/50 border-gray-600">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <TrendingUp className="w-5 h-5" />
            Trending Topics
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {reputation.trendingTopics.map((topic, index) => (
              <Badge key={index} className="bg-purple-600">
                #{topic.replace(' ', '')}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
  
  function getPlatformIcon(platform: string) {
    switch (platform) {
      case 'twitter': return <Twitter className="w-4 h-4" />;
      case 'facebook': return <Facebook className="w-4 h-4" />;
      case 'instagram': return <Instagram className="w-4 h-4" />;
      case 'linkedin': return <Linkedin className="w-4 h-4" />;
      case 'youtube': return <Youtube className="w-4 h-4" />;
      default: return <Globe className="w-4 h-4" />;
    }
  }
}

// Main Social Media System Component
interface SocialMediaSystemProps {
  onClose: () => void;
}

export function SocialMediaSystem({ onClose }: SocialMediaSystemProps) {
  const [engine] = useState(() => SocialMediaEngine.getInstance());
  const [posts, setPosts] = useState(engine.getPosts());
  const [reputation, setReputation] = useState(engine.getReputation());
  const [unrespondedCount, setUnrespondedCount] = useState(engine.getUnrespondedPosts().length);
  const [activeTab, setActiveTab] = useState<'posts' | 'reputation' | 'campaigns'>('posts');
  
  const updateData = useCallback(() => {
    const newPost = engine.generateNewPost();
    if (newPost) {
      setPosts(engine.getPosts());
    }
    setReputation(engine.getReputation());
    setUnrespondedCount(engine.getUnrespondedPosts().length);
  }, [engine]);
  
  useEffect(() => {
    const interval = setInterval(updateData, 30000); // Update every 30 seconds
    return () => clearInterval(interval);
  }, [updateData]);
  
  const handleRespond = (postId: string, response: string, tone: SocialMediaResponse['tone']) => {
    engine.respondToPost(postId, response, tone);
    setPosts(engine.getPosts());
    setReputation(engine.getReputation());
    setUnrespondedCount(engine.getUnrespondedPosts().length);
  };
  
  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl font-bold text-white mb-2">Social Media & Reputation</h2>
          <p className="text-gray-400">Monitor and manage your hotel's online presence</p>
        </div>
        <div className="flex items-center gap-3">
          {unrespondedCount > 0 && (
            <Badge className="bg-red-600 animate-pulse">
              <Bell className="w-4 h-4 mr-1" />
              {unrespondedCount} Need Response
            </Badge>
          )}
          <Button onClick={updateData} className="bg-blue-600 hover:bg-blue-700">
            <Zap className="w-4 h-4 mr-2" />
            Refresh
          </Button>
          <Button onClick={onClose} variant="outline" className="border-gray-600 text-gray-300 hover:bg-gray-700">
            Close
          </Button>
        </div>
      </div>
      
      {/* Tab Navigation */}
      <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as any)} className="w-full">
        <TabsList className="grid w-full grid-cols-3 bg-gray-800 mb-6">
          <TabsTrigger value="posts" className="text-white data-[state=active]:bg-blue-600">
            <MessageCircle className="w-4 h-4 mr-2" />
            Posts & Reviews ({posts.length})
          </TabsTrigger>
          <TabsTrigger value="reputation" className="text-white data-[state=active]:bg-green-600">
            <Award className="w-4 h-4 mr-2" />
            Reputation Dashboard
          </TabsTrigger>
          <TabsTrigger value="campaigns" className="text-white data-[state=active]:bg-purple-600">
            <Target className="w-4 h-4 mr-2" />
            Marketing Campaigns
          </TabsTrigger>
        </TabsList>
        
        <TabsContent value="posts" className="space-y-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-bold text-white">Recent Posts & Reviews</h3>
            <div className="flex gap-2">
              <Badge className="bg-green-600">
                {posts.filter(p => p.sentiment === 'positive' || p.sentiment === 'very-positive').length} Positive
              </Badge>
              <Badge className="bg-red-600">
                {posts.filter(p => p.sentiment === 'negative' || p.sentiment === 'very-negative').length} Negative
              </Badge>
              <Badge className="bg-yellow-600">
                {posts.filter(p => p.isViral).length} Viral
              </Badge>
            </div>
          </div>
          
          <div className="max-h-[800px] overflow-y-auto space-y-4">
            {posts.map((post) => (
              <SocialMediaPostComponent
                key={post.id}
                post={post}
                onRespond={handleRespond}
              />
            ))}
          </div>
        </TabsContent>
        
        <TabsContent value="reputation">
          <ReputationDashboard reputation={reputation} />
        </TabsContent>
        
        <TabsContent value="campaigns">
          <div className="text-center py-12">
            <Target className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">Marketing Campaigns</h3>
            <p className="text-gray-400 mb-6">Launch targeted social media campaigns to boost your reputation</p>
            <Button className="bg-purple-600 hover:bg-purple-700">
              <Zap className="w-4 h-4 mr-2" />
              Coming Soon
            </Button>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

export { SocialMediaEngine };
export type { SocialMediaPost, ReputationMetrics, SocialMediaResponse };