import React, { useState, useEffect } from 'react';
import { 
  User, 
  MapPin, 
  Instagram, 
  Youtube, 
  Twitter, 
  Twitch, 
  TrendingUp, 
  DollarSign, 
  Calendar, 
  CheckCircle, 
  XCircle,
  BarChart3,
  Users,
  Heart,
  Eye,
  MessageCircle,
  Share2,
  ChevronLeft
} from 'lucide-react';
import { Influencer } from '../types';
import { influencerAPI } from '../services/api';
import Chart from './Chart';

interface InfluencerProfileProps {
  influencerId: number;
  onBack: () => void;
}

const InfluencerProfile: React.FC<InfluencerProfileProps> = ({ influencerId, onBack }) => {
  const [influencer, setInfluencer] = useState<Influencer | null>(null);
  const [analytics, setAnalytics] = useState<any | null>(null);
  const [activeTab, setActiveTab] = useState<'overview' | 'analytics' | 'campaigns'>('overview');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      try {
        const influencerData = await influencerAPI.getById(influencerId);
        if (influencerData) {
          setInfluencer(influencerData);
          const analyticsData = await influencerAPI.getAnalytics(influencerId);
          setAnalytics(analyticsData);
        }
      } catch (error) {
        console.error('Error fetching influencer data:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [influencerId]);

  if (isLoading) {
    return (
      <div className="p-8 flex justify-center items-center h-full">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (!influencer) {
    return (
      <div className="p-8">
        <div className="bg-dark-800 rounded-lg p-6 border border-dark-700 text-center">
          <h3 className="text-xl font-semibold mb-2">Influencer Not Found</h3>
          <p className="text-dark-400 mb-4">The influencer you're looking for doesn't exist or has been removed.</p>
          <button 
            onClick={onBack}
            className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg transition-colors"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  const renderOverview = () => (
    <div className="space-y-8">
      {/* Basic Info */}
      <div className="bg-dark-800 rounded-lg p-6 border border-dark-700">
        <div className="flex flex-col md:flex-row items-start md:items-center space-y-4 md:space-y-0 md:space-x-6">
          <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-2xl font-bold">
            {influencer.avatar}
          </div>
          <div className="flex-1">
            <div className="flex items-center space-x-2 mb-1">
              <h2 className="text-2xl font-bold">{influencer.name}</h2>
              {influencer.verified && (
                <div className="w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center">
                  <div className="w-2.5 h-2.5 bg-white rounded-full"></div>
                </div>
              )}
            </div>
            <p className="text-dark-400 mb-2">{influencer.username}</p>
            <p className="text-sm mb-3">{influencer.bio}</p>
            <div className="flex items-center space-x-4 text-sm">
              <div className="flex items-center space-x-1 text-dark-400">
                <MapPin className="h-4 w-4" />
                <span>{influencer.location}</span>
              </div>
              <div className="flex items-center space-x-1 text-dark-400">
                <Calendar className="h-4 w-4" />
                <span>{influencer.pastCampaigns} campaigns</span>
              </div>
            </div>
          </div>
          <div className="flex flex-col space-y-2">
            <div className="bg-dark-700 rounded-lg px-4 py-2 text-center">
              <div className="text-sm text-dark-400">AI Match Score</div>
              <div className="text-xl font-bold text-blue-500">{influencer.aiMatchScore}%</div>
            </div>
            <button className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg transition-colors w-full">
              Add to Campaign
            </button>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-dark-800 rounded-lg p-4 border border-dark-700">
          <div className="flex items-center space-x-3">
            <div className="bg-blue-500/20 p-2 rounded-lg">
              <Users className="h-5 w-5 text-blue-400" />
            </div>
            <div>
              <h3 className="text-xl font-bold">{influencer.followers}</h3>
              <p className="text-dark-400 text-sm">Followers</p>
            </div>
          </div>
        </div>
        
        <div className="bg-dark-800 rounded-lg p-4 border border-dark-700">
          <div className="flex items-center space-x-3">
            <div className="bg-green-500/20 p-2 rounded-lg">
              <Heart className="h-5 w-5 text-green-400" />
            </div>
            <div>
              <h3 className="text-xl font-bold">{influencer.engagement}</h3>
              <p className="text-dark-400 text-sm">Engagement</p>
            </div>
          </div>
        </div>
        
        <div className="bg-dark-800 rounded-lg p-4 border border-dark-700">
          <div className="flex items-center space-x-3">
            <div className="bg-purple-500/20 p-2 rounded-lg">
              <DollarSign className="h-5 w-5 text-purple-400" />
            </div>
            <div>
              <h3 className="text-xl font-bold">{influencer.rate}</h3>
              <p className="text-dark-400 text-sm">Rate</p>
            </div>
          </div>
        </div>
        
        <div className="bg-dark-800 rounded-lg p-4 border border-dark-700">
          <div className="flex items-center space-x-3">
            <div className="bg-orange-500/20 p-2 rounded-lg">
              <TrendingUp className="h-5 w-5 text-orange-400" />
            </div>
            <div>
              <h3 className="text-xl font-bold">{influencer.category}</h3>
              <p className="text-dark-400 text-sm">Category</p>
            </div>
          </div>
        </div>
      </div>

      {/* Platforms */}
      <div className="bg-dark-800 rounded-lg p-6 border border-dark-700">
        <h3 className="text-lg font-semibold mb-4">Platforms</h3>
        <div className="space-y-4">
          {influencer.platforms?.map((platform, index) => {
            const PlatformIcon = 
              platform.name === 'Instagram' ? Instagram :
              platform.name === 'YouTube' ? Youtube :
              platform.name === 'Twitter' ? Twitter :
              platform.name === 'Twitch' ? Twitch : 
              User;
            
            return (
              <div key={index} className="flex items-center justify-between p-3 bg-dark-750 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="bg-dark-700 p-2 rounded-full">
                    <PlatformIcon className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-medium">{platform.name}</h4>
                    <p className="text-sm text-dark-400">{platform.username}</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-medium">{platform.followers}</div>
                  <div className="text-sm text-green-400">{platform.engagement} engagement</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Content Types */}
      <div className="bg-dark-800 rounded-lg p-6 border border-dark-700">
        <h3 className="text-lg font-semibold mb-4">Content Types</h3>
        <div className="flex flex-wrap gap-2">
          {influencer.contentTypes?.map((type, index) => (
            <span key={index} className="bg-dark-700 px-3 py-1 rounded-full text-sm">
              {type}
            </span>
          ))}
        </div>
      </div>
    </div>
  );

  const renderAnalytics = () => {
    if (!analytics) return <div>Loading analytics...</div>;
    
    return (
      <div className="space-y-8">
        {/* Performance Chart */}
        <div className="bg-dark-800 rounded-lg p-6 border border-dark-700">
          <h3 className="text-lg font-semibold mb-4">Performance History</h3>
          <div className="h-64">
            <Chart />
          </div>
        </div>
        
        {/* Audience Demographics */}
        <div className="bg-dark-800 rounded-lg p-6 border border-dark-700">
          <h3 className="text-lg font-semibold mb-4">Audience Demographics</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Age Groups */}
            <div>
              <h4 className="text-sm font-medium mb-3 text-dark-400">Age Distribution</h4>
              <div className="space-y-2">
                {analytics.audienceData.ageGroups.map((group: any, index: number) => (
                  <div key={index} className="space-y-1">
                    <div className="flex justify-between text-sm">
                      <span>{group.age}</span>
                      <span>{group.percentage}%</span>
                    </div>
                    <div className="w-full bg-dark-700 rounded-full h-2">
                      <div 
                        className="bg-blue-500 h-2 rounded-full" 
                        style={{ width: `${group.percentage}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Gender Split */}
            <div>
              <h4 className="text-sm font-medium mb-3 text-dark-400">Gender Split</h4>
              <div className="space-y-2">
                {analytics.audienceData.genderSplit.map((gender: any, index: number) => (
                  <div key={index} className="space-y-1">
                    <div className="flex justify-between text-sm">
                      <span>{gender.gender}</span>
                      <span>{gender.percentage}%</span>
                    </div>
                    <div className="w-full bg-dark-700 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full ${
                          index === 0 ? 'bg-pink-500' : 
                          index === 1 ? 'bg-blue-500' : 'bg-purple-500'
                        }`}
                        style={{ width: `${gender.percentage}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Top Locations */}
            <div>
              <h4 className="text-sm font-medium mb-3 text-dark-400">Top Locations</h4>
              <div className="space-y-2">
                {analytics.audienceData.topLocations.map((location: any, index: number) => (
                  <div key={index} className="space-y-1">
                    <div className="flex justify-between text-sm">
                      <span>{location.location}</span>
                      <span>{location.percentage}%</span>
                    </div>
                    <div className="w-full bg-dark-700 rounded-full h-2">
                      <div 
                        className="bg-green-500 h-2 rounded-full" 
                        style={{ width: `${location.percentage}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        
        {/* Content Performance */}
        <div className="bg-dark-800 rounded-lg p-6 border border-dark-700">
          <h3 className="text-lg font-semibold mb-4">Content Performance</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-dark-700">
                <tr>
                  <th className="px-4 py-2 text-left text-xs font-medium text-dark-400 uppercase tracking-wider">Content Type</th>
                  <th className="px-4 py-2 text-left text-xs font-medium text-dark-400 uppercase tracking-wider">Count</th>
                  <th className="px-4 py-2 text-left text-xs font-medium text-dark-400 uppercase tracking-wider">Avg. Engagement</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-dark-700">
                {analytics.contentPerformance.map((item: any, index: number) => (
                  <tr key={index} className="hover:bg-dark-750">
                    <td className="px-4 py-3">{item.type}</td>
                    <td className="px-4 py-3">{item.count}</td>
                    <td className="px-4 py-3 text-green-400">{item.avgEngagement}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  };

  const renderCampaigns = () => (
    <div className="bg-dark-800 rounded-lg p-6 border border-dark-700">
      <h3 className="text-lg font-semibold mb-4">Past Campaigns</h3>
      <div className="space-y-4">
        {[
          { name: 'Summer Fashion 2024', date: 'Jun 2024', performance: 92, posts: 3, engagement: '9.2%' },
          { name: 'Spring Collection', date: 'Mar 2024', performance: 87, posts: 2, engagement: '8.7%' },
          { name: 'Holiday Special', date: 'Dec 2023', performance: 94, posts: 4, engagement: '10.1%' },
        ].map((campaign, index) => (
          <div key={index} className="flex items-center justify-between p-4 bg-dark-750 rounded-lg">
            <div>
              <h4 className="font-medium">{campaign.name}</h4>
              <p className="text-sm text-dark-400">{campaign.date} • {campaign.posts} posts</p>
            </div>
            <div className="text-right">
              <div className="text-sm mb-1">
                <span className="text-dark-400">Performance: </span>
                <span className={campaign.performance >= 90 ? 'text-green-400' : 'text-yellow-400'}>
                  {campaign.performance}%
                </span>
              </div>
              <div className="text-sm">
                <span className="text-dark-400">Engagement: </span>
                <span className="text-green-400">{campaign.engagement}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="p-8">
      <button 
        onClick={onBack}
        className="flex items-center space-x-2 text-dark-400 hover:text-white mb-6 transition-colors"
      >
        <ChevronLeft className="h-5 w-5" />
        <span>Back to Influencers</span>
      </button>
      
      {/* Tabs */}
      <div className="flex border-b border-dark-700 mb-6">
        <button
          className={`px-4 py-2 font-medium text-sm ${
            activeTab === 'overview' 
              ? 'text-blue-500 border-b-2 border-blue-500' 
              : 'text-dark-400 hover:text-white'
          }`}
          onClick={() => setActiveTab('overview')}
        >
          Overview
        </button>
        <button
          className={`px-4 py-2 font-medium text-sm ${
            activeTab === 'analytics' 
              ? 'text-blue-500 border-b-2 border-blue-500' 
              : 'text-dark-400 hover:text-white'
          }`}
          onClick={() => setActiveTab('analytics')}
        >
          Analytics
        </button>
        <button
          className={`px-4 py-2 font-medium text-sm ${
            activeTab === 'campaigns' 
              ? 'text-blue-500 border-b-2 border-blue-500' 
              : 'text-dark-400 hover:text-white'
          }`}
          onClick={() => setActiveTab('campaigns')}
        >
          Campaigns
        </button>
      </div>
      
      {/* Tab Content */}
      {activeTab === 'overview' && renderOverview()}
      {activeTab === 'analytics' && renderAnalytics()}
      {activeTab === 'campaigns' && renderCampaigns()}
    </div>
  );
};

export default InfluencerProfile;
