import { 
  Influencer, 
  Campaign, 
  AIMatchingCriteria, 
  AIMatchResult,
  AnalyticsData
} from '../types';

// Mock data for development purposes
// In a real application, these would be API calls to a backend server

// Influencer API
export const influencerAPI = {
  // Get all influencers
  getAll: async (): Promise<Influencer[]> => {
    // Simulate API call
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(mockInfluencers);
      }, 500);
    });
  },

  // Get influencer by ID
  getById: async (id: number): Promise<Influencer | undefined> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(mockInfluencers.find(inf => inf.id === id));
      }, 300);
    });
  },

  // Search influencers by criteria
  search: async (query: string, filters: any): Promise<Influencer[]> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        let results = [...mockInfluencers];
        
        // Apply search query
        if (query) {
          const lowerQuery = query.toLowerCase();
          results = results.filter(inf => 
            inf.name.toLowerCase().includes(lowerQuery) || 
            inf.username.toLowerCase().includes(lowerQuery)
          );
        }
        
        // Apply filters
        if (filters.category && filters.category !== 'all') {
          results = results.filter(inf => inf.category === filters.category);
        }
        
        if (filters.minFollowers) {
          results = results.filter(inf => 
            parseInt(inf.followers.replace(/[^0-9]/g, '')) >= filters.minFollowers
          );
        }
        
        if (filters.minEngagement) {
          results = results.filter(inf => 
            parseFloat(inf.engagement) >= filters.minEngagement
          );
        }
        
        resolve(results);
      }, 500);
    });
  },

  // Get detailed analytics for an influencer
  getAnalytics: async (id: number): Promise<any> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          performanceHistory: {
            engagement: [5.2, 6.8, 7.4, 8.1, 7.9, 8.5],
            reach: [10000, 12000, 15000, 14000, 16000, 18000],
            months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun']
          },
          audienceData: {
            ageGroups: [
              { age: '13-17', percentage: 12 },
              { age: '18-24', percentage: 45 },
              { age: '25-34', percentage: 28 },
              { age: '35-44', percentage: 10 },
              { age: '45+', percentage: 5 }
            ],
            genderSplit: [
              { gender: 'Female', percentage: 65 },
              { gender: 'Male', percentage: 32 },
              { gender: 'Other', percentage: 3 }
            ],
            topLocations: [
              { location: 'United States', percentage: 45 },
              { location: 'United Kingdom', percentage: 15 },
              { location: 'Canada', percentage: 12 },
              { location: 'Australia', percentage: 8 },
              { location: 'Germany', percentage: 5 }
            ]
          },
          contentPerformance: [
            { type: 'Photos', count: 24, avgEngagement: '8.2%' },
            { type: 'Videos', count: 12, avgEngagement: '10.5%' },
            { type: 'Stories', count: 45, avgEngagement: '5.1%' },
            { type: 'Reels', count: 18, avgEngagement: '12.3%' }
          ]
        });
      }, 700);
    });
  }
};

// Campaign API
export const campaignAPI = {
  // Get all campaigns
  getAll: async (): Promise<Campaign[]> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(mockCampaigns);
      }, 500);
    });
  },

  // Get campaign by ID
  getById: async (id: number): Promise<Campaign | undefined> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(mockCampaigns.find(campaign => campaign.id === id));
      }, 300);
    });
  },

  // Create a new campaign
  create: async (campaign: Omit<Campaign, 'id'>): Promise<Campaign> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const newCampaign = {
          ...campaign,
          id: Math.max(...mockCampaigns.map(c => c.id)) + 1
        } as Campaign;
        mockCampaigns.push(newCampaign);
        resolve(newCampaign);
      }, 700);
    });
  },

  // Update an existing campaign
  update: async (id: number, updates: Partial<Campaign>): Promise<Campaign | undefined> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const index = mockCampaigns.findIndex(c => c.id === id);
        if (index !== -1) {
          mockCampaigns[index] = { ...mockCampaigns[index], ...updates };
          resolve(mockCampaigns[index]);
        } else {
          resolve(undefined);
        }
      }, 600);
    });
  },

  // Delete a campaign
  delete: async (id: number): Promise<boolean> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const index = mockCampaigns.findIndex(c => c.id === id);
        if (index !== -1) {
          mockCampaigns.splice(index, 1);
          resolve(true);
        } else {
          resolve(false);
        }
      }, 500);
    });
  },

  // Get campaign analytics
  getAnalytics: async (id: number): Promise<any> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          performance: {
            reach: [50000, 120000, 180000, 210000, 250000, 220000],
            engagement: [5.2, 7.8, 8.4, 7.9, 8.2, 7.5],
            clicks: [1200, 2800, 3500, 3200, 3800, 3400],
            conversions: [120, 280, 350, 320, 380, 340],
            months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun']
          },
          influencerPerformance: mockInfluencers.slice(0, 5).map(inf => ({
            id: inf.id,
            name: inf.name,
            username: inf.username,
            reach: inf.followers,
            engagement: inf.engagement,
            posts: Math.floor(Math.random() * 5) + 1,
            performance: Math.floor(Math.random() * 30) + 70
          })),
          contentBreakdown: [
            { type: 'Photos', count: 24, engagement: '8.2%', conversion: '2.1%' },
            { type: 'Videos', count: 12, engagement: '10.5%', conversion: '3.4%' },
            { type: 'Stories', count: 45, engagement: '5.1%', conversion: '1.2%' },
            { type: 'Reels', count: 18, engagement: '12.3%', conversion: '4.5%' }
          ],
          roi: {
            total: '3.8x',
            byPlatform: [
              { platform: 'Instagram', roi: '4.2x' },
              { platform: 'TikTok', roi: '3.5x' },
              { platform: 'YouTube', roi: '2.8x' }
            ]
          }
        });
      }, 800);
    });
  }
};

// AI Matching API
export const aiMatchingAPI = {
  // Find matching influencers based on criteria
  findMatches: async (criteria: AIMatchingCriteria): Promise<AIMatchResult[]> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        // Simulate AI matching algorithm
        const matches = mockInfluencers.map(inf => {
          // Calculate a match score based on criteria
          const audienceMatch = Math.random() * 0.5 + 0.5; // 50-100% match
          const contentMatch = Math.random() * 0.4 + 0.6; // 60-100% match
          const categoryMatch = criteria.preferredCategories.includes(inf.category) ? 0.3 : 0.1;
          
          const matchScore = (audienceMatch + contentMatch + categoryMatch) / 3 * 100;
          
          return {
            influencerId: inf.id,
            matchScore: Math.round(matchScore),
            matchReasons: [
              `${Math.round(audienceMatch * 100)}% audience overlap`,
              `Strong performance in ${inf.category} content`,
              `Engagement rate above campaign minimum`
            ],
            predictedEngagement: `${(parseFloat(inf.engagement.replace('%', '')) * (Math.random() * 0.2 + 0.9)).toFixed(1)}%`,
            predictedReach: `${Math.round(parseInt(inf.followers.replace(/[^0-9]/g, '')) * (Math.random() * 0.3 + 0.8)).toLocaleString()}`,
            recommendedRate: `$${Math.round((parseInt(inf.rate.replace(/[^0-9-]/g, '').split('-')[1] || '500') * (Math.random() * 0.2 + 0.9)) / 10) * 10}`,
            audienceOverlap: Math.round(audienceMatch * 100)
          };
        });
        
        // Sort by match score
        matches.sort((a, b) => b.matchScore - a.matchScore);
        
        resolve(matches);
      }, 1200);
    });
  }
};

// Analytics API
export const analyticsAPI = {
  // Get overall analytics data
  getOverallAnalytics: async (timeRange: string): Promise<AnalyticsData> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          timeRange,
          metrics: [
            { label: 'Total Reach', value: '2.4M', change: '+15%', icon: 'Eye' },
            { label: 'Engagement Rate', value: '8.4%', change: '+3.2%', icon: 'Heart' },
            { label: 'Click-through Rate', value: '2.8%', change: '+0.8%', icon: 'MessageCircle' },
            { label: 'Conversion Rate', value: '4.2%', change: '+1.1%', icon: 'Share2' },
          ],
          performanceTrends: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
            datasets: [
              {
                label: 'Engagement Rate',
                data: [6.5, 7.2, 8.1, 7.8, 9.2, 8.4],
                borderColor: '#3B82F6',
                backgroundColor: 'rgba(59, 130, 246, 0.1)',
              },
              {
                label: 'Reach (K)',
                data: [120, 140, 160, 155, 180, 175],
                borderColor: '#10B981',
                backgroundColor: 'rgba(16, 185, 129, 0.1)',
              },
            ],
          },
          topInfluencers: [
            { name: 'Sarah Johnson', engagement: '12.4%', reach: '125K', conversions: 45 },
            { name: 'Mike Chen', engagement: '10.8%', reach: '89K', conversions: 38 },
            { name: 'Emma Wilson', engagement: '9.2%', reach: '156K', conversions: 52 },
            { name: 'Alex Rodriguez', engagement: '11.5%', reach: '203K', conversions: 67 },
          ],
          campaignPerformance: [
            { name: 'Summer Fashion 2024', spend: '$3,240', reach: '1.2M', roas: '4.2x', performance: 85 },
            { name: 'Tech Review Series', spend: '$3,500', reach: '890K', roas: '3.8x', performance: 78 },
            { name: 'Fitness Challenge', spend: '$2,100', reach: '2.1M', roas: '5.1x', performance: 92 },
            { name: 'Beauty Essentials', spend: '$1,850', reach: '780K', roas: '3.5x', performance: 75 },
          ],
          contentPerformance: [
            { type: 'Photos', count: 24, engagement: '8.2%', conversion: '2.1%' },
            { type: 'Videos', count: 12, engagement: '10.5%', conversion: '3.4%' },
            { type: 'Stories', count: 45, engagement: '5.1%', conversion: '1.2%' },
            { type: 'Reels', count: 18, engagement: '12.3%', conversion: '4.5%' },
          ],
        });
      }, 800);
    });
  },
};

// Mock data
const mockInfluencers: Influencer[] = [
  {
    id: 1,
    name: 'Sarah Johnson',
    username: '@sarahstyle',
    followers: '125K',
    engagement: '8.2%',
    category: 'Fashion',
    location: 'New York, NY',
    rate: '$500-800',
    avatar: 'SJ',
    verified: true,
    bio: 'Fashion blogger and style enthusiast. Sharing daily outfit inspiration and fashion tips.',
    contentTypes: ['Photos', 'Stories', 'Reels'],
    platforms: [
      { name: 'Instagram', username: '@sarahstyle', url: 'https://instagram.com/sarahstyle', followers: '125K', engagement: '8.2%' },
      { name: 'TikTok', username: '@sarahstyle', url: 'https://tiktok.com/@sarahstyle', followers: '85K', engagement: '10.5%' }
    ],
    pastCampaigns: 24,
    aiMatchScore: 92
  },
  {
    id: 2,
    name: 'Mike Chen',
    username: '@techreviews',
    followers: '89K',
    engagement: '12.1%',
    category: 'Technology',
    location: 'San Francisco, CA',
    rate: '$300-600',
    avatar: 'MC',
    verified: true,
    bio: 'Tech reviewer and gadget enthusiast. Honest reviews of the latest tech products.',
    contentTypes: ['Videos', 'Photos', 'Live Streams'],
    platforms: [
      { name: 'YouTube', username: 'TechReviews', url: 'https://youtube.com/techreviews', followers: '120K', engagement: '9.8%' },
      { name: 'Instagram', username: '@techreviews', url: 'https://instagram.com/techreviews', followers: '89K', engagement: '12.1%' }
    ],
    pastCampaigns: 18,
    aiMatchScore: 85
  },
  {
    id: 3,
    name: 'Emma Wilson',
    username: '@fitnessemma',
    followers: '156K',
    engagement: '6.8%',
    category: 'Fitness',
    location: 'Los Angeles, CA',
    rate: '$400-700',
    avatar: 'EW',
    verified: false,
    bio: 'Certified personal trainer sharing workout tips, healthy recipes, and fitness motivation.',
    contentTypes: ['Videos', 'Stories', 'Reels'],
    platforms: [
      { name: 'Instagram', username: '@fitnessemma', url: 'https://instagram.com/fitnessemma', followers: '156K', engagement: '6.8%' },
      { name: 'TikTok', username: '@fitnessemma', url: 'https://tiktok.com/@fitnessemma', followers: '210K', engagement: '9.2%' }
    ],
    pastCampaigns: 32,
    aiMatchScore: 78
  },
  {
    id: 4,
    name: 'Alex Rodriguez',
    username: '@foodietravel',
    followers: '203K',
    engagement: '9.5%',
    category: 'Food & Travel',
    location: 'Miami, FL',
    rate: '$600-1000',
    avatar: 'AR',
    verified: true,
    bio: 'Food blogger and travel enthusiast. Exploring the world one dish at a time.',
    contentTypes: ['Photos', 'Videos', 'Stories'],
    platforms: [
      { name: 'Instagram', username: '@foodietravel', url: 'https://instagram.com/foodietravel', followers: '203K', engagement: '9.5%' },
      { name: 'YouTube', username: 'FoodieTravels', url: 'https://youtube.com/foodietravels', followers: '175K', engagement: '7.8%' }
    ],
    pastCampaigns: 45,
    aiMatchScore: 88
  },
  {
    id: 5,
    name: 'Jessica Lee',
    username: '@beautybyjessy',
    followers: '178K',
    engagement: '7.6%',
    category: 'Beauty',
    location: 'Chicago, IL',
    rate: '$450-750',
    avatar: 'JL',
    verified: true,
    bio: 'Makeup artist and beauty influencer sharing tutorials, product reviews, and beauty tips.',
    contentTypes: ['Photos', 'Videos', 'Reels'],
    platforms: [
      { name: 'Instagram', username: '@beautybyjessy', url: 'https://instagram.com/beautybyjessy', followers: '178K', engagement: '7.6%' },
      { name: 'TikTok', username: '@beautybyjessy', url: 'https://tiktok.com/@beautybyjessy', followers: '145K', engagement: '11.2%' }
    ],
    pastCampaigns: 28,
    aiMatchScore: 82
  },
  {
    id: 6,
    name: 'David Kim',
    username: '@gamingdave',
    followers: '320K',
    engagement: '5.4%',
    category: 'Gaming',
    location: 'Seattle, WA',
    rate: '$800-1200',
    avatar: 'DK',
    verified: true,
    bio: 'Professional gamer and content creator. Streaming gameplay and sharing gaming tips.',
    contentTypes: ['Videos', 'Live Streams', 'Photos'],
    platforms: [
      { name: 'Twitch', username: 'GamingDave', url: 'https://twitch.tv/gamingdave', followers: '450K', engagement: '8.3%' },
      { name: 'Instagram', username: '@gamingdave', url: 'https://instagram.com/gamingdave', followers: '320K', engagement: '5.4%' },
      { name: 'YouTube', username: 'GamingDave', url: 'https://youtube.com/gamingdave', followers: '380K', engagement: '6.2%' }
    ],
    pastCampaigns: 15,
    aiMatchScore: 75
  },
  {
    id: 7,
    name: 'Olivia Martinez',
    username: '@lifestyleolivia',
    followers: '98K',
    engagement: '10.2%',
    category: 'Lifestyle',
    location: 'Austin, TX',
    rate: '$300-550',
    avatar: 'OM',
    verified: false,
    bio: 'Lifestyle blogger sharing home decor, organization tips, and daily life inspiration.',
    contentTypes: ['Photos', 'Stories', 'Reels'],
    platforms: [
      { name: 'Instagram', username: '@lifestyleolivia', url: 'https://instagram.com/lifestyleolivia', followers: '98K', engagement: '10.2%' },
      { name: 'Pinterest', username: 'LifestyleOlivia', url: 'https://pinterest.com/lifestyleolivia', followers: '120K', engagement: '8.5%' }
    ],
    pastCampaigns: 12,
    aiMatchScore: 90
  },
  {
    id: 8,
    name: 'Ryan Thompson',
    username: '@financeryan',
    followers: '65K',
    engagement: '14.5%',
    category: 'Finance',
    location: 'Boston, MA',
    rate: '$400-700',
    avatar: 'RT',
    verified: true,
    bio: 'Financial advisor sharing investment tips, budgeting advice, and financial literacy content.',
    contentTypes: ['Videos', 'Photos', 'Infographics'],
    platforms: [
      { name: 'Instagram', username: '@financeryan', url: 'https://instagram.com/financeryan', followers: '65K', engagement: '14.5%' },
      { name: 'LinkedIn', username: 'Ryan Thompson', url: 'https://linkedin.com/in/financeryan', followers: '45K', engagement: '12.8%' }
    ],
    pastCampaigns: 8,
    aiMatchScore: 79
  }
];

const mockCampaigns: Campaign[] = [
  {
    id: 1,
    name: 'Summer Fashion 2024',
    budget: '$5,000',
    startDate: '2024-06-01',
    endDate: '2024-08-31',
    influencers: 8,
    status: 'Active',
    reach: '1.2M',
    engagement: '8.2%',
    spent: '$3,240',
    description: 'Promote our summer fashion collection through influencer content featuring our products in real-life settings.',
    goals: {
      primary: 'Brand Awareness',
      secondary: 'Sales',
      metrics: ['Reach', 'Engagement', 'Website Traffic', 'Conversions'],
      targetROI: '3.5x'
    },
    targetAudience: {
      ageRange: ['18-24', '25-34'],
      gender: ['Female', 'Non-binary'],
      locations: ['United States', 'Canada', 'United Kingdom'],
      interests: ['Fashion', 'Shopping', 'Beauty', 'Lifestyle'],
      platforms: ['Instagram', 'TikTok']
    },
    contentRequirements: {
      contentTypes: ['Photos', 'Stories', 'Reels'],
      guidelines: 'Content should showcase products in natural, everyday settings. Focus on styling tips and outfit inspiration.',
      hashtags: ['#SummerStyle2024', '#BrandName', '#SummerFashion'],
      mentions: ['@brandaccount'],
      approvalProcess: 'Content must be approved 48 hours before posting'
    },
    influencerList: [1, 5, 7]
  },
  {
    id: 2,
    name: 'Tech Review Series',
    budget: '$3,500',
    startDate: '2024-05-15',
    endDate: '2024-07-15',
    influencers: 5,
    status: 'Completed',
    reach: '890K',
    engagement: '12.1%',
    spent: '$3,500',
    description: 'In-depth reviews of our new tech product line by technology influencers.',
    goals: {
      primary: 'Product Education',
      secondary: 'Sales',
      metrics: ['Views', 'Engagement', 'Click-through Rate', 'Sales'],
      targetROI: '3.0x'
    },
    targetAudience: {
      ageRange: ['18-24', '25-34', '35-44'],
      gender: ['All'],
      locations: ['United States', 'Canada', 'Europe', 'Australia'],
      interests: ['Technology', 'Gadgets', 'Innovation', 'Gaming'],
      platforms: ['YouTube', 'Instagram', 'TikTok']
    },
    contentRequirements: {
      contentTypes: ['Videos', 'Reviews', 'Unboxing'],
      guidelines: 'Honest, in-depth reviews highlighting key features and benefits. Include demonstration of product in use.',
      hashtags: ['#TechReview', '#ProductName', '#TechTips'],
      mentions: ['@brandaccount'],
      approvalProcess: 'Script approval required before filming'
    },
    influencerList: [2, 6]
  },
  {
    id: 3,
    name: 'Fitness Challenge',
    budget: '$4,200',
    startDate: '2024-07-01',
    endDate: '2024-09-30',
    influencers: 12,
    status: 'Active',
    reach: '2.1M',
    engagement: '6.8%',
    spent: '$2,100',
    description: '90-day fitness challenge promoting our fitness app and equipment through influencer-led workouts and transformations.',
    goals: {
      primary: 'App Downloads',
      secondary: 'Community Building',
      metrics: ['App Installs', 'Engagement', 'User Retention', 'UGC'],
      targetROI: '4.0x'
    },
    targetAudience: {
      ageRange: ['18-24', '25-34', '35-44'],
      gender: ['All'],
      locations: ['Global'],
      interests: ['Fitness', 'Health', 'Wellness', 'Nutrition', 'Active Lifestyle'],
      platforms: ['Instagram', 'TikTok', 'YouTube']
    },
    contentRequirements: {
      contentTypes: ['Workout Videos', 'Progress Updates', 'Stories', 'Live Sessions'],
      guidelines: 'Content should showcase real workouts using our equipment and app. Focus on progress and results over time.',
      hashtags: ['#FitnessChallenge', '#90DayTransformation', '#BrandName'],
      mentions: ['@brandaccount'],
      approvalProcess: 'Weekly check-ins and content review'
    },
    influencerList: [3, 7]
  },
  {
    id: 4,
    name: 'Holiday Collection',
    budget: '$8,000',
    startDate: '2024-11-01',
    endDate: '2024-12-31',
    influencers: 0,
    status: 'Draft',
    reach: '0',
    engagement: '0%',
    spent: '$0',
    description: 'Promote our holiday collection through festive content and gift guides.',
    goals: {
      primary: 'Sales',
      secondary: 'Brand Awareness',
      metrics: ['Sales', 'Reach', 'Engagement', 'Website Traffic'],
      targetROI: '5.0x'
    },
    targetAudience: {
      ageRange: ['18-24', '25-34', '35-44', '45-54'],
      gender: ['All'],
      locations: ['United States', 'Canada', 'United Kingdom', 'Europe', 'Australia'],
      interests: ['Shopping', 'Gifts', 'Holidays', 'Fashion', 'Lifestyle'],
      platforms: ['Instagram', 'TikTok', 'YouTube', 'Pinterest']
    },
    contentRequirements: {
      contentTypes: ['Gift Guides', 'Unboxing', 'Styling Videos', 'Photos'],
      guidelines: 'Content should capture the festive spirit and showcase products as perfect gift ideas.',
      hashtags: ['#HolidayGifts', '#BrandName', '#GiftGuide'],
      mentions: ['@brandaccount'],
      approvalProcess: 'Content must be approved 1 week before posting'
    }
  }
];
