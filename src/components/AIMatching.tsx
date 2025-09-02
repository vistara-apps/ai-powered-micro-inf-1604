import React, { useState, useEffect } from 'react';
import { 
  Sparkles, 
  Filter, 
  Users, 
  Target, 
  Percent, 
  Check, 
  X, 
  ChevronDown, 
  ChevronUp,
  Zap
} from 'lucide-react';
import { aiMatchingAPI } from '../services/api';
import { AIMatchingCriteria, AIMatchResult, Influencer } from '../types';

const AIMatching: React.FC = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [matchResults, setMatchResults] = useState<AIMatchResult[]>([]);
  const [selectedInfluencers, setSelectedInfluencers] = useState<number[]>([]);
  const [showCriteria, setShowCriteria] = useState(true);
  const [criteria, setCriteria] = useState<AIMatchingCriteria>({
    campaignId: 1, // Default to first campaign
    targetAudience: {
      ageRange: ['18-24', '25-34'],
      gender: ['All'],
      locations: ['United States', 'Canada', 'United Kingdom'],
      interests: ['Fashion', 'Beauty', 'Lifestyle'],
      platforms: ['Instagram', 'TikTok']
    },
    contentTypes: ['Photos', 'Videos', 'Stories'],
    budget: {
      total: 5000,
      perInfluencer: {
        min: 300,
        max: 800
      }
    },
    brandValues: ['Authentic', 'Sustainable', 'Inclusive'],
    preferredCategories: ['Fashion', 'Beauty', 'Lifestyle'],
    excludedCategories: [],
    minEngagementRate: 5,
    minFollowers: 10000,
    maxFollowers: 500000,
    preferredLocations: ['United States', 'Canada', 'United Kingdom']
  });

  const handleFindMatches = async () => {
    setIsLoading(true);
    try {
      const results = await aiMatchingAPI.findMatches(criteria);
      setMatchResults(results);
    } catch (error) {
      console.error('Error finding matches:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const toggleInfluencerSelection = (influencerId: number) => {
    setSelectedInfluencers(prev => 
      prev.includes(influencerId) 
        ? prev.filter(id => id !== influencerId)
        : [...prev, influencerId]
    );
  };

  const handleCriteriaChange = (field: string, value: any) => {
    setCriteria(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleTargetAudienceChange = (field: string, value: any) => {
    setCriteria(prev => ({
      ...prev,
      targetAudience: {
        ...prev.targetAudience,
        [field]: value
      }
    }));
  };

  const handleBudgetChange = (field: string, value: any) => {
    if (field === 'total') {
      setCriteria(prev => ({
        ...prev,
        budget: {
          ...prev.budget,
          total: parseInt(value)
        }
      }));
    } else if (field === 'min' || field === 'max') {
      setCriteria(prev => ({
        ...prev,
        budget: {
          ...prev.budget,
          perInfluencer: {
            ...prev.budget.perInfluencer,
            [field]: parseInt(value)
          }
        }
      }));
    }
  };

  useEffect(() => {
    // Load initial matches when component mounts
    handleFindMatches();
  }, []);

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">AI Influencer Matching</h1>
        <p className="text-dark-400">Find the perfect influencers for your campaign using our AI matching algorithm.</p>
      </div>

      {/* Matching Criteria */}
      <div className="bg-dark-800 rounded-lg border border-dark-700 mb-8">
        <div 
          className="px-6 py-4 border-b border-dark-700 flex justify-between items-center cursor-pointer"
          onClick={() => setShowCriteria(!showCriteria)}
        >
          <div className="flex items-center space-x-2">
            <Sparkles className="h-5 w-5 text-blue-500" />
            <h3 className="text-xl font-semibold">Matching Criteria</h3>
          </div>
          {showCriteria ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
        </div>
        
        {showCriteria && (
          <div className="p-6 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Target Audience */}
              <div className="space-y-4">
                <h4 className="font-medium flex items-center space-x-2">
                  <Users className="h-4 w-4 text-blue-500" />
                  <span>Target Audience</span>
                </h4>
                
                <div>
                  <label className="block text-sm text-dark-400 mb-1">Age Ranges</label>
                  <select 
                    multiple 
                    className="w-full bg-dark-700 border border-dark-600 rounded-lg p-2 text-sm"
                    value={criteria.targetAudience.ageRange}
                    onChange={(e) => {
                      const values = Array.from(e.target.selectedOptions, option => option.value);
                      handleTargetAudienceChange('ageRange', values);
                    }}
                  >
                    <option value="13-17">13-17</option>
                    <option value="18-24">18-24</option>
                    <option value="25-34">25-34</option>
                    <option value="35-44">35-44</option>
                    <option value="45-54">45-54</option>
                    <option value="55+">55+</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm text-dark-400 mb-1">Interests</label>
                  <select 
                    multiple 
                    className="w-full bg-dark-700 border border-dark-600 rounded-lg p-2 text-sm"
                    value={criteria.targetAudience.interests}
                    onChange={(e) => {
                      const values = Array.from(e.target.selectedOptions, option => option.value);
                      handleTargetAudienceChange('interests', values);
                    }}
                  >
                    <option value="Fashion">Fashion</option>
                    <option value="Beauty">Beauty</option>
                    <option value="Fitness">Fitness</option>
                    <option value="Technology">Technology</option>
                    <option value="Gaming">Gaming</option>
                    <option value="Food">Food</option>
                    <option value="Travel">Travel</option>
                    <option value="Lifestyle">Lifestyle</option>
                    <option value="Finance">Finance</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm text-dark-400 mb-1">Platforms</label>
                  <select 
                    multiple 
                    className="w-full bg-dark-700 border border-dark-600 rounded-lg p-2 text-sm"
                    value={criteria.targetAudience.platforms}
                    onChange={(e) => {
                      const values = Array.from(e.target.selectedOptions, option => option.value);
                      handleTargetAudienceChange('platforms', values);
                    }}
                  >
                    <option value="Instagram">Instagram</option>
                    <option value="TikTok">TikTok</option>
                    <option value="YouTube">YouTube</option>
                    <option value="Twitter">Twitter</option>
                    <option value="Facebook">Facebook</option>
                    <option value="LinkedIn">LinkedIn</option>
                    <option value="Pinterest">Pinterest</option>
                    <option value="Twitch">Twitch</option>
                  </select>
                </div>
              </div>
              
              {/* Content Requirements */}
              <div className="space-y-4">
                <h4 className="font-medium flex items-center space-x-2">
                  <Target className="h-4 w-4 text-blue-500" />
                  <span>Campaign Requirements</span>
                </h4>
                
                <div>
                  <label className="block text-sm text-dark-400 mb-1">Content Types</label>
                  <select 
                    multiple 
                    className="w-full bg-dark-700 border border-dark-600 rounded-lg p-2 text-sm"
                    value={criteria.contentTypes}
                    onChange={(e) => {
                      const values = Array.from(e.target.selectedOptions, option => option.value);
                      handleCriteriaChange('contentTypes', values);
                    }}
                  >
                    <option value="Photos">Photos</option>
                    <option value="Videos">Videos</option>
                    <option value="Stories">Stories</option>
                    <option value="Reels">Reels</option>
                    <option value="Live Streams">Live Streams</option>
                    <option value="Reviews">Reviews</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm text-dark-400 mb-1">Preferred Categories</label>
                  <select 
                    multiple 
                    className="w-full bg-dark-700 border border-dark-600 rounded-lg p-2 text-sm"
                    value={criteria.preferredCategories}
                    onChange={(e) => {
                      const values = Array.from(e.target.selectedOptions, option => option.value);
                      handleCriteriaChange('preferredCategories', values);
                    }}
                  >
                    <option value="Fashion">Fashion</option>
                    <option value="Beauty">Beauty</option>
                    <option value="Fitness">Fitness</option>
                    <option value="Technology">Technology</option>
                    <option value="Gaming">Gaming</option>
                    <option value="Food & Travel">Food & Travel</option>
                    <option value="Lifestyle">Lifestyle</option>
                    <option value="Finance">Finance</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm text-dark-400 mb-1">Brand Values</label>
                  <select 
                    multiple 
                    className="w-full bg-dark-700 border border-dark-600 rounded-lg p-2 text-sm"
                    value={criteria.brandValues}
                    onChange={(e) => {
                      const values = Array.from(e.target.selectedOptions, option => option.value);
                      handleCriteriaChange('brandValues', values);
                    }}
                  >
                    <option value="Authentic">Authentic</option>
                    <option value="Sustainable">Sustainable</option>
                    <option value="Inclusive">Inclusive</option>
                    <option value="Innovative">Innovative</option>
                    <option value="Luxury">Luxury</option>
                    <option value="Affordable">Affordable</option>
                    <option value="Ethical">Ethical</option>
                  </select>
                </div>
              </div>
              
              {/* Performance Metrics */}
              <div className="space-y-4">
                <h4 className="font-medium flex items-center space-x-2">
                  <Percent className="h-4 w-4 text-blue-500" />
                  <span>Performance & Budget</span>
                </h4>
                
                <div>
                  <label className="block text-sm text-dark-400 mb-1">Minimum Engagement Rate (%)</label>
                  <input 
                    type="range" 
                    min="1" 
                    max="20" 
                    step="0.5"
                    value={criteria.minEngagementRate}
                    onChange={(e) => handleCriteriaChange('minEngagementRate', parseFloat(e.target.value))}
                    className="w-full"
                  />
                  <div className="flex justify-between text-sm text-dark-400">
                    <span>1%</span>
                    <span>{criteria.minEngagementRate}%</span>
                    <span>20%</span>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm text-dark-400 mb-1">Follower Range</label>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <input 
                        type="number" 
                        placeholder="Min"
                        value={criteria.minFollowers}
                        onChange={(e) => handleCriteriaChange('minFollowers', parseInt(e.target.value))}
                        className="w-full bg-dark-700 border border-dark-600 rounded-lg px-3 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <input 
                        type="number" 
                        placeholder="Max"
                        value={criteria.maxFollowers}
                        onChange={(e) => handleCriteriaChange('maxFollowers', parseInt(e.target.value))}
                        className="w-full bg-dark-700 border border-dark-600 rounded-lg px-3 py-2 text-sm"
                      />
                    </div>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm text-dark-400 mb-1">Budget</label>
                  <div className="space-y-2">
                    <div>
                      <label className="block text-xs text-dark-400">Total Budget ($)</label>
                      <input 
                        type="number" 
                        value={criteria.budget.total}
                        onChange={(e) => handleBudgetChange('total', e.target.value)}
                        className="w-full bg-dark-700 border border-dark-600 rounded-lg px-3 py-2 text-sm"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-xs text-dark-400">Min Per Influencer ($)</label>
                        <input 
                          type="number" 
                          value={criteria.budget.perInfluencer.min}
                          onChange={(e) => handleBudgetChange('min', e.target.value)}
                          className="w-full bg-dark-700 border border-dark-600 rounded-lg px-3 py-2 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-dark-400">Max Per Influencer ($)</label>
                        <input 
                          type="number" 
                          value={criteria.budget.perInfluencer.max}
                          onChange={(e) => handleBudgetChange('max', e.target.value)}
                          className="w-full bg-dark-700 border border-dark-600 rounded-lg px-3 py-2 text-sm"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex justify-end">
              <button 
                onClick={handleFindMatches}
                disabled={isLoading}
                className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors"
              >
                <Sparkles className="h-5 w-5" />
                <span>{isLoading ? 'Finding Matches...' : 'Find Matches'}</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Match Results */}
      <div className="bg-dark-800 rounded-lg border border-dark-700">
        <div className="px-6 py-4 border-b border-dark-700 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <Zap className="h-5 w-5 text-yellow-500" />
            <h3 className="text-xl font-semibold">AI Match Results</h3>
          </div>
          
          {selectedInfluencers.length > 0 && (
            <button className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors">
              <Users className="h-4 w-4" />
              <span>Add to Campaign ({selectedInfluencers.length})</span>
            </button>
          )}
        </div>
        
        <div className="p-6">
          {isLoading ? (
            <div className="flex justify-center items-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {matchResults.map((result) => (
                <div 
                  key={result.influencerId}
                  className={`bg-dark-750 rounded-lg p-6 border transition-all cursor-pointer ${
                    selectedInfluencers.includes(result.influencerId)
                      ? 'border-blue-500 bg-blue-500/10'
                      : 'border-dark-700 hover:border-dark-600'
                  }`}
                  onClick={() => toggleInfluencerSelection(result.influencerId)}
                >
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                        {result.influencerId <= 8 ? 
                          ['SJ', 'MC', 'EW', 'AR', 'JL', 'DK', 'OM', 'RT'][result.influencerId - 1] : 
                          'AI'
                        }
                      </div>
                      <div>
                        <h4 className="font-medium">
                          {result.influencerId <= 8 ? 
                            ['Sarah Johnson', 'Mike Chen', 'Emma Wilson', 'Alex Rodriguez', 'Jessica Lee', 'David Kim', 'Olivia Martinez', 'Ryan Thompson'][result.influencerId - 1] : 
                            `Influencer #${result.influencerId}`
                          }
                        </h4>
                        <p className="text-sm text-dark-400">
                          {result.influencerId <= 8 ? 
                            ['@sarahstyle', '@techreviews', '@fitnessemma', '@foodietravel', '@beautybyjessy', '@gamingdave', '@lifestyleolivia', '@financeryan'][result.influencerId - 1] : 
                            `@influencer${result.influencerId}`
                          }
                        </p>
                      </div>
                    </div>
                    <div className="bg-dark-700 rounded-full px-3 py-1 text-sm font-medium flex items-center space-x-1">
                      <Sparkles className="h-3 w-3 text-yellow-500" />
                      <span className={result.matchScore >= 85 ? 'text-green-400' : result.matchScore >= 70 ? 'text-yellow-400' : 'text-orange-400'}>
                        {result.matchScore}% Match
                      </span>
                    </div>
                  </div>
                  
                  <div className="space-y-3 mb-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-dark-400">Predicted Engagement</span>
                      <span className="font-medium text-green-400">{result.predictedEngagement}</span>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-dark-400">Predicted Reach</span>
                      <span className="font-medium">{result.predictedReach}</span>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-dark-400">Recommended Rate</span>
                      <span className="font-medium text-green-400">{result.recommendedRate}</span>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-dark-400">Audience Overlap</span>
                      <span className="font-medium">{result.audienceOverlap}%</span>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <h5 className="text-sm font-medium">Match Reasons:</h5>
                    <ul className="space-y-1">
                      {result.matchReasons.map((reason, index) => (
                        <li key={index} className="text-xs text-dark-300 flex items-start space-x-1">
                          <Check className="h-3 w-3 text-green-400 mt-0.5 flex-shrink-0" />
                          <span>{reason}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AIMatching;
