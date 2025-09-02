import React from 'react';
import { 
  Users, 
  Target, 
  DollarSign, 
  TrendingUp,
  Eye,
  Heart,
  MessageCircle,
  Share2
} from 'lucide-react';
import Chart from './Chart';

const Dashboard: React.FC = () => {
  const stats = [
    { label: 'Active Campaigns', value: '24', change: '+12%', icon: Target },
    { label: 'Total Influencers', value: '1,247', change: '+8%', icon: Users },
    { label: 'Revenue', value: '$45,234', change: '+23%', icon: DollarSign },
    { label: 'Engagement Rate', value: '8.4%', change: '+3.2%', icon: TrendingUp },
  ];

  const recentCampaigns = [
    { name: 'Summer Fashion 2024', influencer: 'Sarah Johnson', reach: '125K', engagement: '8.2%', status: 'Active' },
    { name: 'Tech Review Series', influencer: 'Mike Chen', reach: '89K', engagement: '12.1%', status: 'Completed' },
    { name: 'Fitness Challenge', influencer: 'Emma Wilson', reach: '156K', engagement: '6.8%', status: 'Active' },
    { name: 'Food & Travel', influencer: 'Alex Rodriguez', reach: '203K', engagement: '9.5%', status: 'Pending' },
  ];

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
        <p className="text-dark-400">Welcome back! Here's what's happening with your campaigns.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-dark-800 rounded-lg p-6 border border-dark-700">
              <div className="flex items-center justify-between mb-4">
                <Icon className="h-8 w-8 text-blue-500" />
                <span className="text-green-400 text-sm font-medium">{stat.change}</span>
              </div>
              <h3 className="text-2xl font-bold mb-1">{stat.value}</h3>
              <p className="text-dark-400 text-sm">{stat.label}</p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Performance Chart */}
        <div className="bg-dark-800 rounded-lg p-6 border border-dark-700">
          <h3 className="text-xl font-semibold mb-4">Campaign Performance</h3>
          <Chart />
        </div>

        {/* Recent Campaigns */}
        <div className="bg-dark-800 rounded-lg p-6 border border-dark-700">
          <h3 className="text-xl font-semibold mb-4">Recent Campaigns</h3>
          <div className="space-y-4">
            {recentCampaigns.map((campaign, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-dark-700 rounded-lg">
                <div>
                  <h4 className="font-medium">{campaign.name}</h4>
                  <p className="text-sm text-dark-400">{campaign.influencer}</p>
                </div>
                <div className="text-right">
                  <div className="flex items-center space-x-4 text-sm">
                    <span className="flex items-center space-x-1">
                      <Eye className="h-4 w-4" />
                      <span>{campaign.reach}</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <Heart className="h-4 w-4" />
                      <span>{campaign.engagement}</span>
                    </span>
                  </div>
                  <span className={`inline-block px-2 py-1 rounded-full text-xs mt-1 ${
                    campaign.status === 'Active' ? 'bg-green-500/20 text-green-400' :
                    campaign.status === 'Completed' ? 'bg-blue-500/20 text-blue-400' :
                    'bg-yellow-500/20 text-yellow-400'
                  }`}>
                    {campaign.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;