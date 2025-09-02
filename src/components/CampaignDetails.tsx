import React, { useState, useEffect } from 'react';
import { 
  Calendar, 
  DollarSign, 
  Users, 
  Target, 
  TrendingUp, 
  ChevronLeft,
  Eye,
  Heart,
  MessageCircle,
  Share2,
  CheckCircle,
  XCircle,
  Edit,
  Trash2,
  Plus
} from 'lucide-react';
import { Campaign, Influencer } from '../types';
import { campaignAPI, influencerAPI } from '../services/api';
import Chart from './Chart';

interface CampaignDetailsProps {
  campaignId: number;
  onBack: () => void;
}

const CampaignDetails: React.FC<CampaignDetailsProps> = ({ campaignId, onBack }) => {
  const [campaign, setCampaign] = useState<Campaign | null>(null);
  const [analytics, setAnalytics] = useState<any | null>(null);
  const [influencers, setInfluencers] = useState<Influencer[]>([]);
  const [activeTab, setActiveTab] = useState<'overview' | 'influencers' | 'analytics' | 'content'>('overview');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      try {
        const campaignData = await campaignAPI.getById(campaignId);
        if (campaignData) {
          setCampaign(campaignData);
          const analyticsData = await campaignAPI.getAnalytics(campaignId);
          setAnalytics(analyticsData);
          
          // Fetch influencers if campaign has influencerList
          if (campaignData.influencerList && campaignData.influencerList.length > 0) {
            const influencerPromises = campaignData.influencerList.map(id => 
              influencerAPI.getById(id)
            );
            const influencerResults = await Promise.all(influencerPromises);
            setInfluencers(influencerResults.filter(Boolean) as Influencer[]);
          }
        }
      } catch (error) {
        console.error('Error fetching campaign data:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [campaignId]);

  if (isLoading) {
    return (
      <div className="p-8 flex justify-center items-center h-full">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (!campaign) {
    return (
      <div className="p-8">
        <div className="bg-dark-800 rounded-lg p-6 border border-dark-700 text-center">
          <h3 className="text-xl font-semibold mb-2">Campaign Not Found</h3>
          <p className="text-dark-400 mb-4">The campaign you're looking for doesn't exist or has been removed.</p>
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

  const getStatusColor = (status: Campaign['status']) => {
    switch (status) {
      case 'Active':
        return 'bg-green-500/20 text-green-400';
      case 'Completed':
        return 'bg-blue-500/20 text-blue-400';
      case 'Pending':
        return 'bg-yellow-500/20 text-yellow-400';
      case 'Draft':
        return 'bg-gray-500/20 text-gray-400';
      default:
        return 'bg-gray-500/20 text-gray-400';
    }
  };

  const renderOverview = () => (
    <div className="space-y-8">
      {/* Basic Info */}
      <div className="bg-dark-800 rounded-lg p-6 border border-dark-700">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center space-y-4 md:space-y-0">
          <div>
            <div className="flex items-center space-x-2 mb-1">
              <h2 className="text-2xl font-bold">{campaign.name}</h2>
              <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(campaign.status)}`}>
                {campaign.status}
              </span>
            </div>
            <p className="text-dark-400 mb-3">{campaign.description}</p>
            <div className="flex items-center space-x-4 text-sm">
              <div className="flex items-center space-x-1 text-dark-400">
                <Calendar className="h-4 w-4" />
                <span>{campaign.startDate} to {campaign.endDate}</span>
              </div>
              <div className="flex items-center space-x-1 text-dark-400">
                <DollarSign className="h-4 w-4" />
                <span>Budget: {campaign.budget}</span>
              </div>
            </div>
          </div>
          <div className="flex space-x-2">
            <button className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors">
              <Edit className="h-4 w-4" />
              <span>Edit Campaign</span>
            </button>
            {campaign.status !== 'Completed' && (
              <button className="bg-dark-700 hover:bg-dark-600 px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors">
                <CheckCircle className="h-4 w-4 text-green-400" />
                <span>Mark as Completed</span>
              </button>
            )}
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
              <h3 className="text-xl font-bold">{campaign.influencers}</h3>
              <p className="text-dark-400 text-sm">Influencers</p>
            </div>
          </div>
        </div>
        
        <div className="bg-dark-800 rounded-lg p-4 border border-dark-700">
          <div className="flex items-center space-x-3">
            <div className="bg-green-500/20 p-2 rounded-lg">
              <Eye className="h-5 w-5 text-green-400" />
            </div>
            <div>
              <h3 className="text-xl font-bold">{campaign.reach}</h3>
              <p className="text-dark-400 text-sm">Total Reach</p>
            </div>
          </div>
        </div>
        
        <div className="bg-dark-800 rounded-lg p-4 border border-dark-700">
          <div className="flex items-center space-x-3">
            <div className="bg-purple-500/20 p-2 rounded-lg">
              <Heart className="h-5 w-5 text-purple-400" />
            </div>
            <div>
              <h3 className="text-xl font-bold">{campaign.engagement}</h3>
              <p className="text-dark-400 text-sm">Engagement</p>
            </div>
          </div>
        </div>
        
        <div className="bg-dark-800 rounded-lg p-4 border border-dark-700">
          <div className="flex items-center space-x-3">
            <div className="bg-orange-500/20 p-2 rounded-lg">
              <DollarSign className="h-5 w-5 text-orange-400" />
            </div>
            <div>
              <h3 className="text-xl font-bold">{campaign.spent}</h3>
              <p className="text-dark-400 text-sm">Spent</p>
            </div>
          </div>
        </div>
      </div>

      {/* Campaign Goals */}
      {campaign.goals && (
        <div className="bg-dark-800 rounded-lg p-6 border border-dark-700">
          <h3 className="text-lg font-semibold mb-4">Campaign Goals</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <div className="mb-4">
                <h4 className="text-sm font-medium text-dark-400 mb-1">Primary Goal</h4>
                <p className="font-medium">{campaign.goals.primary}</p>
              </div>
              {campaign.goals.secondary && (
                <div>
                  <h4 className="text-sm font-medium text-dark-400 mb-1">Secondary Goal</h4>
                  <p className="font-medium">{campaign.goals.secondary}</p>
                </div>
              )}
            </div>
            <div>
              <h4 className="text-sm font-medium text-dark-400 mb-2">Key Metrics</h4>
              <div className="flex flex-wrap gap-2">
                {campaign.goals.metrics.map((metric, index) => (
                  <span key={index} className="bg-dark-700 px-3 py-1 rounded-full text-sm">
                    {metric}
                  </span>
                ))}
              </div>
              {campaign.goals.targetROI && (
                <div className="mt-4">
                  <h4 className="text-sm font-medium text-dark-400 mb-1">Target ROI</h4>
                  <p className="font-medium text-green-400">{campaign.goals.targetROI}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Target Audience */}
      {campaign.targetAudience && (
        <div className="bg-dark-800 rounded-lg p-6 border border-dark-700">
          <h3 className="text-lg font-semibold mb-4">Target Audience</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <h4 className="text-sm font-medium text-dark-400 mb-2">Age Range</h4>
              <div className="flex flex-wrap gap-2">
                {campaign.targetAudience.ageRange.map((age, index) => (
                  <span key={index} className="bg-dark-700 px-3 py-1 rounded-full text-sm">
                    {age}
                  </span>
                ))}
              </div>
            </div>
            
            <div>
              <h4 className="text-sm font-medium text-dark-400 mb-2">Gender</h4>
              <div className="flex flex-wrap gap-2">
                {campaign.targetAudience.gender.map((gender, index) => (
                  <span key={index} className="bg-dark-700 px-3 py-1 rounded-full text-sm">
                    {gender}
                  </span>
                ))}
              </div>
            </div>
            
            <div>
              <h4 className="text-sm font-medium text-dark-400 mb-2">Locations</h4>
              <div className="flex flex-wrap gap-2">
                {campaign.targetAudience.locations.map((location, index) => (
                  <span key={index} className="bg-dark-700 px-3 py-1 rounded-full text-sm">
                    {location}
                  </span>
                ))}
              </div>
            </div>
            
            <div>
              <h4 className="text-sm font-medium text-dark-400 mb-2">Interests</h4>
              <div className="flex flex-wrap gap-2">
                {campaign.targetAudience.interests.map((interest, index) => (
                  <span key={index} className="bg-dark-700 px-3 py-1 rounded-full text-sm">
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Content Requirements */}
      {campaign.contentRequirements && (
        <div className="bg-dark-800 rounded-lg p-6 border border-dark-700">
          <h3 className="text-lg font-semibold mb-4">Content Requirements</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="text-sm font-medium text-dark-400 mb-2">Content Types</h4>
              <div className="flex flex-wrap gap-2 mb-4">
                {campaign.contentRequirements.contentTypes.map((type, index) => (
                  <span key={index} className="bg-dark-700 px-3 py-1 rounded-full text-sm">
                    {type}
                  </span>
                ))}
              </div>
              
              <h4 className="text-sm font-medium text-dark-400 mb-2">Guidelines</h4>
              <p className="text-sm mb-4">{campaign.contentRequirements.guidelines}</p>
              
              <h4 className="text-sm font-medium text-dark-400 mb-2">Approval Process</h4>
              <p className="text-sm">{campaign.contentRequirements.approvalProcess}</p>
            </div>
            
            <div>
              <h4 className="text-sm font-medium text-dark-400 mb-2">Hashtags</h4>
              <div className="flex flex-wrap gap-2 mb-4">
                {campaign.contentRequirements.hashtags.map((hashtag, index) => (
                  <span key={index} className="bg-dark-700 px-3 py-1 rounded-full text-sm">
                    {hashtag}
                  </span>
                ))}
              </div>
              
              <h4 className="text-sm font-medium text-dark-400 mb-2">Mentions</h4>
              <div className="flex flex-wrap gap-2">
                {campaign.contentRequirements.mentions.map((mention, index) => (
                  <span key={index} className="bg-dark-700 px-3 py-1 rounded-full text-sm">
                    {mention}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );

  const renderInfluencers = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold">Campaign Influencers</h3>
        <button className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors">
          <Plus className="h-4 w-4" />
          <span>Add Influencers</span>
        </button>
      </div>
      
      {influencers.length === 0 ? (
        <div className="bg-dark-800 rounded-lg p-6 border border-dark-700 text-center">
          <h3 className="text-lg font-semibold mb-2">No Influencers Yet</h3>
          <p className="text-dark-400 mb-4">This campaign doesn't have any influencers assigned yet.</p>
          <button className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors mx-auto">
            <Plus className="h-4 w-4" />
            <span>Add Influencers</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {influencers.map((influencer) => (
            <div key={influencer.id} className="bg-dark-800 rounded-lg p-6 border border-dark-700">
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                  {influencer.avatar}
                </div>
                <div className="flex-1">
                  <div className="flex items-center space-x-2">
                    <h3 className="font-semibold">{influencer.name}</h3>
                    {influencer.verified && (
                      <div className="w-4 h-4 bg-blue-500 rounded-full flex items-center justify-center">
                        <div className="w-2 h-2 bg-white rounded-full"></div>
                      </div>
                    )}
                  </div>
                  <p className="text-dark-400 text-sm">{influencer.username}</p>
                </div>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-dark-400">Followers</span>
                  <span className="font-medium">{influencer.followers}</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-dark-400">Engagement</span>
                  <span className="font-medium text-green-400">{influencer.engagement}</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-dark-400">Rate</span>
                  <span className="font-medium">{influencer.rate}</span>
                </div>
                
                <div className="flex items-center justify-between pt-2 border-t border-dark-700">
                  <span className="text-sm text-dark-400">Status</span>
                  <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-yellow-500/20 text-yellow-400">
                    Pending
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  const renderAnalytics = () => {
    if (!analytics) return <div>Loading analytics...</div>;
    
    return (
      <div className="space-y-8">
        {/* Performance Chart */}
        <div className="bg-dark-800 rounded-lg p-6 border border-dark-700">
          <h3 className="text-lg font-semibold mb-4">Performance Trends</h3>
          <div className="h-64">
            <Chart />
          </div>
        </div>
        
        {/* Influencer Performance */}
        <div className="bg-dark-800 rounded-lg p-6 border border-dark-700">
          <h3 className="text-lg font-semibold mb-4">Influencer Performance</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-dark-700">
                <tr>
                  <th className="px-4 py-2 text-left text-xs font-medium text-dark-400 uppercase tracking-wider">Influencer</th>
                  <th className="px-4 py-2 text-left text-xs font-medium text-dark-400 uppercase tracking-wider">Reach</th>
                  <th className="px-4 py-2 text-left text-xs font-medium text-dark-400 uppercase tracking-wider">Engagement</th>
                  <th className="px-4 py-2 text-left text-xs font-medium text-dark-400 uppercase tracking-wider">Posts</th>
                  <th className="px-4 py-2 text-left text-xs font-medium text-dark-400 uppercase tracking-wider">Performance</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-dark-700">
                {analytics.influencerPerformance.map((item: any, index: number) => (
                  <tr key={index} className="hover:bg-dark-750">
                    <td className="px-4 py-3">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-xs">
                          {item.name.split(' ').map((n: string) => n[0]).join('')}
                        </div>
                        <div>
                          <div className="font-medium">{item.name}</div>
                          <div className="text-xs text-dark-400">{item.username}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">{item.reach}</td>
                    <td className="px-4 py-3 text-green-400">{item.engagement}</td>
                    <td className="px-4 py-3">{item.posts}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center space-x-2">
                        <div className="w-24 bg-dark-600 rounded-full h-2">
                          <div 
                            className="bg-blue-500 h-2 rounded-full" 
                            style={{ width: `${item.performance}%` }}
                          ></div>
                        </div>
                        <span className="text-xs">{item.performance}%</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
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
                  <th className="px-4 py-2 text-left text-xs font-medium text-dark-400 uppercase tracking-wider">Engagement</th>
                  <th className="px-4 py-2 text-left text-xs font-medium text-dark-400 uppercase tracking-wider">Conversion</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-dark-700">
                {analytics.contentBreakdown.map((item: any, index: number) => (
                  <tr key={index} className="hover:bg-dark-750">
                    <td className="px-4 py-3">{item.type}</td>
                    <td className="px-4 py-3">{item.count}</td>
                    <td className="px-4 py-3 text-green-400">{item.engagement}</td>
                    <td className="px-4 py-3 text-blue-400">{item.conversion}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        
        {/* ROI Analysis */}
        <div className="bg-dark-800 rounded-lg p-6 border border-dark-700">
          <h3 className="text-lg font-semibold mb-4">ROI Analysis</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <div className="bg-dark-750 rounded-lg p-4 text-center">
                <h4 className="text-sm font-medium text-dark-400 mb-1">Overall Campaign ROI</h4>
                <div className="text-3xl font-bold text-green-400">{analytics.roi.total}</div>
              </div>
            </div>
            <div>
              <h4 className="text-sm font-medium text-dark-400 mb-3">ROI by Platform</h4>
              <div className="space-y-3">
                {analytics.roi.byPlatform.map((platform: any, index: number) => (
                  <div key={index} className="flex justify-between items-center">
                    <span>{platform.platform}</span>
                    <span className="text-green-400 font-medium">{platform.roi}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderContent = () => (
    <div className="bg-dark-800 rounded-lg p-6 border border-dark-700">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-semibold">Campaign Content</h3>
        <button className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors">
          <Plus className="h-4 w-4" />
          <span>Add Content</span>
        </button>
      </div>
      
      <div className="space-y-6">
        {/* Content items would go here */}
        <div className="text-center text-dark-400 py-8">
          No content has been added to this campaign yet.
        </div>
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
        <span>Back to Campaigns</span>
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
            activeTab === 'influencers' 
              ? 'text-blue-500 border-b-2 border-blue-500' 
              : 'text-dark-400 hover:text-white'
          }`}
          onClick={() => setActiveTab('influencers')}
        >
          Influencers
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
            activeTab === 'content' 
              ? 'text-blue-500 border-b-2 border-blue-500' 
              : 'text-dark-400 hover:text-white'
          }`}
          onClick={() => setActiveTab('content')}
        >
          Content
        </button>
      </div>
      
      {/* Tab Content */}
      {activeTab === 'overview' && renderOverview()}
      {activeTab === 'influencers' && renderInfluencers()}
      {activeTab === 'analytics' && renderAnalytics()}
      {activeTab === 'content' && renderContent()}
    </div>
  );
};

export default CampaignDetails;
