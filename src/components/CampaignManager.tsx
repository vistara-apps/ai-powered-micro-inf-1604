import React, { useState } from 'react';
import { Plus, Calendar, DollarSign, Users, TrendingUp, Edit, Trash2, Eye } from 'lucide-react';

interface Campaign {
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
}

interface CampaignManagerProps {
  onViewCampaign: (id: number) => void;
}

const CampaignManager: React.FC<CampaignManagerProps> = ({ onViewCampaign }) => {
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newCampaign, setNewCampaign] = useState({
    name: '',
    budget: '',
    startDate: '',
    endDate: '',
    description: '',
  });

  const campaigns: Campaign[] = [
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
    },
  ];

  const handleCreateCampaign = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Creating campaign:', newCampaign);
    setShowCreateForm(false);
    setNewCampaign({
      name: '',
      budget: '',
      startDate: '',
      endDate: '',
      description: '',
    });
  };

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

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold mb-2">Campaign Management</h1>
          <p className="text-dark-400">Create, manage, and track your influencer campaigns.</p>
        </div>
        <button
          onClick={() => setShowCreateForm(true)}
          className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors"
        >
          <Plus className="h-5 w-5" />
          <span>New Campaign</span>
        </button>
      </div>

      {/* Campaign Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-dark-800 rounded-lg p-6 border border-dark-700">
          <div className="flex items-center space-x-4">
            <div className="bg-blue-500/20 p-3 rounded-lg">
              <TrendingUp className="h-6 w-6 text-blue-400" />
            </div>
            <div>
              <h3 className="text-2xl font-bold">25</h3>
              <p className="text-dark-400 text-sm">Total Campaigns</p>
            </div>
          </div>
        </div>
        
        <div className="bg-dark-800 rounded-lg p-6 border border-dark-700">
          <div className="flex items-center space-x-4">
            <div className="bg-green-500/20 p-3 rounded-lg">
              <DollarSign className="h-6 w-6 text-green-400" />
            </div>
            <div>
              <h3 className="text-2xl font-bold">$45K</h3>
              <p className="text-dark-400 text-sm">Total Spent</p>
            </div>
          </div>
        </div>
        
        <div className="bg-dark-800 rounded-lg p-6 border border-dark-700">
          <div className="flex items-center space-x-4">
            <div className="bg-purple-500/20 p-3 rounded-lg">
              <Users className="h-6 w-6 text-purple-400" />
            </div>
            <div>
              <h3 className="text-2xl font-bold">147</h3>
              <p className="text-dark-400 text-sm">Influencers</p>
            </div>
          </div>
        </div>
        
        <div className="bg-dark-800 rounded-lg p-6 border border-dark-700">
          <div className="flex items-center space-x-4">
            <div className="bg-orange-500/20 p-3 rounded-lg">
              <TrendingUp className="h-6 w-6 text-orange-400" />
            </div>
            <div>
              <h3 className="text-2xl font-bold">8.4%</h3>
              <p className="text-dark-400 text-sm">Avg Engagement</p>
            </div>
          </div>
        </div>
      </div>

      {/* Campaigns Table */}
      <div className="bg-dark-800 rounded-lg border border-dark-700 overflow-hidden">
        <div className="px-6 py-4 border-b border-dark-700">
          <h3 className="text-xl font-semibold">Active Campaigns</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-dark-700">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-dark-300 uppercase tracking-wider">Campaign</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-dark-300 uppercase tracking-wider">Budget</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-dark-300 uppercase tracking-wider">Duration</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-dark-300 uppercase tracking-wider">Influencers</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-dark-300 uppercase tracking-wider">Performance</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-dark-300 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-dark-300 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-dark-700">
              {campaigns.map((campaign) => (
                <tr key={campaign.id} className="hover:bg-dark-750">
                  <td className="px-6 py-4">
                    <div>
                      <div className="text-sm font-medium">{campaign.name}</div>
                      <div className="text-sm text-dark-400">Spent: {campaign.spent}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm">{campaign.budget}</td>
                  <td className="px-6 py-4 text-sm">
                    <div>{campaign.startDate}</div>
                    <div className="text-dark-400">to {campaign.endDate}</div>
                  </td>
                  <td className="px-6 py-4 text-sm">{campaign.influencers}</td>
                  <td className="px-6 py-4 text-sm">
                    <div>Reach: {campaign.reach}</div>
                    <div className="text-dark-400">Engagement: {campaign.engagement}</div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(campaign.status)}`}>
                      {campaign.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm">
                    <div className="flex space-x-2">
                      <button 
                        className="text-green-400 hover:text-green-300"
                        onClick={() => onViewCampaign(campaign.id)}
                        title="View Campaign"
                      >
                        <Eye className="h-4 w-4" />
                      </button>
                      <button className="text-blue-400 hover:text-blue-300" title="Edit Campaign">
                        <Edit className="h-4 w-4" />
                      </button>
                      <button className="text-red-400 hover:text-red-300" title="Delete Campaign">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Create Campaign Modal */}
      {showCreateForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-dark-800 rounded-lg p-6 w-full max-w-md border border-dark-700">
            <h3 className="text-xl font-semibold mb-4">Create New Campaign</h3>
            <form onSubmit={handleCreateCampaign} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Campaign Name</label>
                <input
                  type="text"
                  value={newCampaign.name}
                  onChange={(e) => setNewCampaign({ ...newCampaign, name: e.target.value })}
                  className="w-full px-3 py-2 bg-dark-700 border border-dark-600 rounded-lg text-white focus:outline-none focus:border-blue-500"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">Budget</label>
                <input
                  type="text"
                  value={newCampaign.budget}
                  onChange={(e) => setNewCampaign({ ...newCampaign, budget: e.target.value })}
                  placeholder="$5,000"
                  className="w-full px-3 py-2 bg-dark-700 border border-dark-600 rounded-lg text-white focus:outline-none focus:border-blue-500"
                  required
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Start Date</label>
                  <input
                    type="date"
                    value={newCampaign.startDate}
                    onChange={(e) => setNewCampaign({ ...newCampaign, startDate: e.target.value })}
                    className="w-full px-3 py-2 bg-dark-700 border border-dark-600 rounded-lg text-white focus:outline-none focus:border-blue-500"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">End Date</label>
                  <input
                    type="date"
                    value={newCampaign.endDate}
                    onChange={(e) => setNewCampaign({ ...newCampaign, endDate: e.target.value })}
                    className="w-full px-3 py-2 bg-dark-700 border border-dark-600 rounded-lg text-white focus:outline-none focus:border-blue-500"
                    required
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">Description</label>
                <textarea
                  value={newCampaign.description}
                  onChange={(e) => setNewCampaign({ ...newCampaign, description: e.target.value })}
                  rows={3}
                  className="w-full px-3 py-2 bg-dark-700 border border-dark-600 rounded-lg text-white focus:outline-none focus:border-blue-500"
                  placeholder="Campaign description..."
                />
              </div>
              
              <div className="flex space-x-4 pt-4">
                <button
                  type="button"
                  onClick={() => setShowCreateForm(false)}
                  className="flex-1 px-4 py-2 bg-dark-700 text-white rounded-lg hover:bg-dark-600 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Create Campaign
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default CampaignManager;
