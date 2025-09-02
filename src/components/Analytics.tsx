import React, { useState } from 'react';
import { Calendar, Download, TrendingUp, Eye, Heart, MessageCircle, Share2 } from 'lucide-react';
import Chart from './Chart';

const Analytics: React.FC = () => {
  const [timeRange, setTimeRange] = useState('30d');

  const metrics = [
    { label: 'Total Reach', value: '2.4M', change: '+15%', icon: Eye },
    { label: 'Engagement Rate', value: '8.4%', change: '+3.2%', icon: Heart },
    { label: 'Click-through Rate', value: '2.8%', change: '+0.8%', icon: MessageCircle },
    { label: 'Conversion Rate', value: '4.2%', change: '+1.1%', icon: Share2 },
  ];

  const topInfluencers = [
    { name: 'Sarah Johnson', engagement: '12.4%', reach: '125K', conversions: 45 },
    { name: 'Mike Chen', engagement: '10.8%', reach: '89K', conversions: 38 },
    { name: 'Emma Wilson', engagement: '9.2%', reach: '156K', conversions: 52 },
    { name: 'Alex Rodriguez', engagement: '11.5%', reach: '203K', conversions: 67 },
  ];

  const campaignPerformance = [
    { name: 'Summer Fashion 2024', spend: '$3,240', reach: '1.2M', roas: '4.2x' },
    { name: 'Tech Review Series', spend: '$3,500', reach: '890K', roas: '3.8x' },
    { name: 'Fitness Challenge', spend: '$2,100', reach: '2.1M', roas: '5.1x' },
    { name: 'Beauty Essentials', spend: '$1,850', reach: '780K', roas: '3.5x' },
  ];

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold mb-2">Analytics Dashboard</h1>
          <p className="text-dark-400">Track performance and optimize your influencer campaigns.</p>
        </div>
        
        <div className="flex items-center space-x-4">
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="bg-dark-700 border border-dark-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-500"
          >
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
            <option value="1y">Last year</option>
          </select>
          
          <button className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors">
            <Download className="h-4 w-4" />
            <span>Export Report</span>
          </button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {metrics.map((metric, index) => {
          const Icon = metric.icon;
          return (
            <div key={index} className="bg-dark-800 rounded-lg p-6 border border-dark-700">
              <div className="flex items-center justify-between mb-4">
                <Icon className="h-8 w-8 text-blue-500" />
                <span className="text-green-400 text-sm font-medium">{metric.change}</span>
              </div>
              <h3 className="text-2xl font-bold mb-1">{metric.value}</h3>
              <p className="text-dark-400 text-sm">{metric.label}</p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Performance Chart */}
        <div className="bg-dark-800 rounded-lg p-6 border border-dark-700">
          <h3 className="text-xl font-semibold mb-4">Performance Trends</h3>
          <Chart />
        </div>

        {/* Top Performing Influencers */}
        <div className="bg-dark-800 rounded-lg p-6 border border-dark-700">
          <h3 className="text-xl font-semibold mb-4">Top Performing Influencers</h3>
          <div className="space-y-4">
            {topInfluencers.map((influencer, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-dark-700 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                    {influencer.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <h4 className="font-medium">{influencer.name}</h4>
                    <p className="text-sm text-dark-400">{influencer.reach} reach</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-green-400 font-medium">{influencer.engagement}</div>
                  <div className="text-sm text-dark-400">{influencer.conversions} conversions</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Campaign Performance Table */}
      <div className="bg-dark-800 rounded-lg border border-dark-700 overflow-hidden">
        <div className="px-6 py-4 border-b border-dark-700">
          <h3 className="text-xl font-semibold">Campaign Performance</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-dark-700">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-dark-300 uppercase tracking-wider">Campaign</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-dark-300 uppercase tracking-wider">Spend</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-dark-300 uppercase tracking-wider">Reach</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-dark-300 uppercase tracking-wider">ROAS</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-dark-300 uppercase tracking-wider">Performance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-dark-700">
              {campaignPerformance.map((campaign, index) => (
                <tr key={index} className="hover:bg-dark-750">
                  <td className="px-6 py-4 text-sm font-medium">{campaign.name}</td>
                  <td className="px-6 py-4 text-sm">{campaign.spend}</td>
                  <td className="px-6 py-4 text-sm">{campaign.reach}</td>
                  <td className="px-6 py-4 text-sm">
                    <span className="text-green-400 font-medium">{campaign.roas}</span>
                  </td>
                  <td className="px-6 py-4 text-sm">
                    <div className="flex items-center space-x-2">
                      <div className="w-32 bg-dark-600 rounded-full h-2">
                        <div 
                          className="bg-blue-500 h-2 rounded-full" 
                          style={{ width: `${Math.random() * 80 + 20}%` }}
                        ></div>
                      </div>
                      <span className="text-xs text-dark-400">
                        {Math.floor(Math.random() * 40 + 60)}%
                      </span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Analytics;