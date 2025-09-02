// Core data models for the application

export interface Influencer {
  id: number;
  name: string;
  username: string;
  followers: string;
  engagement: string;
  category: string;
  location: string;
  rate: string;
  avatar: string;
  verified: boolean;
  bio?: string;
  contentTypes?: string[];
  platforms?: Platform[];
  pastCampaigns?: number;
  aiMatchScore?: number;
  demographics?: InfluencerDemographics;
  contactInfo?: ContactInfo;
}

export interface InfluencerDemographics {
  ageRanges: {
    range: string;
    percentage: number;
  }[];
  genderSplit: {
    gender: string;
    percentage: number;
  }[];
  topLocations: {
    location: string;
    percentage: number;
  }[];
  interests: string[];
}

export interface ContactInfo {
  email: string;
  phone?: string;
  preferredContact: 'email' | 'phone' | 'platform';
  manager?: string;
  managerEmail?: string;
}

export interface Platform {
  name: string;
  username: string;
  url: string;
  followers: string;
  engagement: string;
}

export interface Campaign {
  id: number;
  name: string;
  budget: string;
  startDate: string;
  endDate: string;
  influencers: number;
  status: 'Active' | 'Pending' | 'Completed' | 'Draft';
  reach: string;
  engagement: string;
  spent: string;
  description?: string;
  goals?: CampaignGoals;
  targetAudience?: TargetAudience;
  contentRequirements?: ContentRequirements;
  kpis?: KPIs;
  influencerList?: number[];
}

export interface CampaignGoals {
  primary: string;
  secondary?: string;
  metrics: string[];
  targetROI?: string;
}

export interface TargetAudience {
  ageRange: string[];
  gender: string[];
  locations: string[];
  interests: string[];
  platforms: string[];
}

export interface ContentRequirements {
  contentTypes: string[];
  guidelines: string;
  hashtags: string[];
  mentions: string[];
  approvalProcess: string;
}

export interface KPIs {
  impressions?: string;
  engagement?: string;
  clicks?: string;
  conversions?: string;
  sales?: string;
  customKPIs?: {
    name: string;
    target: string;
  }[];
}

export interface AnalyticsData {
  timeRange: string;
  metrics: {
    label: string;
    value: string;
    change: string;
    icon: any;
  }[];
  performanceTrends: {
    labels: string[];
    datasets: {
      label: string;
      data: number[];
      borderColor: string;
      backgroundColor: string;
    }[];
  };
  topInfluencers: {
    name: string;
    engagement: string;
    reach: string;
    conversions: number;
  }[];
  campaignPerformance: {
    name: string;
    spend: string;
    reach: string;
    roas: string;
    performance: number;
  }[];
  contentPerformance: {
    type: string;
    count: number;
    engagement: string;
    conversion: string;
  }[];
}

export interface AIMatchingCriteria {
  campaignId: number;
  targetAudience: TargetAudience;
  contentTypes: string[];
  budget: {
    total: number;
    perInfluencer: {
      min: number;
      max: number;
    };
  };
  brandValues: string[];
  preferredCategories: string[];
  excludedCategories: string[];
  minEngagementRate: number;
  minFollowers: number;
  maxFollowers: number;
  preferredLocations: string[];
}

export interface AIMatchResult {
  influencerId: number;
  matchScore: number;
  matchReasons: string[];
  predictedEngagement: string;
  predictedReach: string;
  recommendedRate: string;
  audienceOverlap: number;
}

export interface User {
  id: number;
  name: string;
  email: string;
  role: 'admin' | 'manager' | 'viewer';
  avatar: string;
  permissions: string[];
}

export interface Notification {
  id: number;
  type: 'campaign' | 'influencer' | 'system';
  title: string;
  message: string;
  date: string;
  read: boolean;
  actionUrl?: string;
}

