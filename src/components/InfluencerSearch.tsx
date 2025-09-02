import React, { useState } from 'react';
import { Search, Filter, MapPin, Users, Heart, MessageCircle } from 'lucide-react';

interface Influencer {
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
}

interface InfluencerSearchProps {
  onViewInfluencer: (id: number) => void;
}

const InfluencerSearch: React.FC<InfluencerSearchProps> = ({ onViewInfluencer }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedInfluencers, setSelectedInfluencers] = useState<number[]>([]);

  const influencers: Influencer[] = [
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
    },
  ];

  const categories = ['all', 'Fashion', 'Technology', 'Fitness', 'Food & Travel', 'Beauty', 'Lifestyle'];

  const filteredInfluencers = influencers.filter(influencer => {
    const matchesSearch = influencer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         influencer.username.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || influencer.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const toggleSelection = (id: number) => {
    setSelectedInfluencers(prev => 
      prev.includes(id) 
        ? prev.filter(influencerId => influencerId !== id)
        : [...prev, id]
    );
  };

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Influencer Discovery</h1>
        <p className="text-dark-400">Find and connect with the perfect micro-influencers for your campaigns.</p>
      </div>

      {/* Search and Filters */}
      <div className="bg-dark-800 rounded-lg p-6 border border-dark-700 mb-6">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-dark-400" />
            <input
              type="text"
              placeholder="Search influencers..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-dark-700 border border-dark-600 rounded-lg text-white placeholder-dark-400 focus:outline-none focus:border-blue-500"
            />
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Filter className="h-5 w-5 text-dark-400" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="bg-dark-700 border border-dark-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-500"
              >
                {categories.map(category => (
                  <option key={category} value={category}>
                    {category === 'all' ? 'All Categories' : category}
                  </option>
                ))}
              </select>
            </div>
            
            {selectedInfluencers.length > 0 && (
              <button className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg transition-colors">
                Create Campaign ({selectedInfluencers.length})
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Influencer Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredInfluencers.map((influencer) => (
          <div
            key={influencer.id}
            className={`bg-dark-800 rounded-lg p-6 border transition-all ${
              selectedInfluencers.includes(influencer.id)
                ? 'border-blue-500 bg-blue-500/10'
                : 'border-dark-700 hover:border-dark-600'
            }`}
          >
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
                <span className="text-sm text-dark-400">Category</span>
                <span className="text-sm bg-dark-700 px-2 py-1 rounded">{influencer.category}</span>
              </div>
              
              <div className="flex items-center space-x-2 text-sm text-dark-400">
                <MapPin className="h-4 w-4" />
                <span>{influencer.location}</span>
              </div>
              
              <div className="flex items-center justify-between pt-2 border-t border-dark-700">
                <span className="text-sm text-dark-400">Rate per post</span>
                <span className="font-medium text-green-400">{influencer.rate}</span>
              </div>
              
              <div className="flex justify-between mt-4 pt-2 border-t border-dark-700">
                <button 
                  onClick={() => onViewInfluencer(influencer.id)}
                  className="text-blue-500 hover:text-blue-400 text-sm font-medium"
                >
                  View Profile
                </button>
                <button 
                  onClick={() => toggleSelection(influencer.id)}
                  className={`text-sm font-medium ${
                    selectedInfluencers.includes(influencer.id)
                      ? 'text-red-500 hover:text-red-400'
                      : 'text-green-500 hover:text-green-400'
                  }`}
                >
                  {selectedInfluencers.includes(influencer.id) ? 'Deselect' : 'Select'}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default InfluencerSearch;
