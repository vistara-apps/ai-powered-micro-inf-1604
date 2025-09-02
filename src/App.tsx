import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import InfluencerSearch from './components/InfluencerSearch';
import CampaignManager from './components/CampaignManager';
import Analytics from './components/Analytics';
import AIMatching from './components/AIMatching';
import InfluencerProfile from './components/InfluencerProfile';
import CampaignDetails from './components/CampaignDetails';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedInfluencerId, setSelectedInfluencerId] = useState<number | null>(null);
  const [selectedCampaignId, setSelectedCampaignId] = useState<number | null>(null);

  const handleViewInfluencer = (id: number) => {
    setSelectedInfluencerId(id);
  };

  const handleViewCampaign = (id: number) => {
    setSelectedCampaignId(id);
  };

  const handleBackToInfluencers = () => {
    setSelectedInfluencerId(null);
  };

  const handleBackToCampaigns = () => {
    setSelectedCampaignId(null);
  };

  const renderContent = () => {
    // If an influencer is selected, show the influencer profile
    if (selectedInfluencerId !== null && activeTab === 'influencers') {
      return <InfluencerProfile influencerId={selectedInfluencerId} onBack={handleBackToInfluencers} />;
    }

    // If a campaign is selected, show the campaign details
    if (selectedCampaignId !== null && activeTab === 'campaigns') {
      return <CampaignDetails campaignId={selectedCampaignId} onBack={handleBackToCampaigns} />;
    }

    // Otherwise, show the main tab content
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'influencers':
        return <InfluencerSearch onViewInfluencer={handleViewInfluencer} />;
      case 'campaigns':
        return <CampaignManager onViewCampaign={handleViewCampaign} />;
      case 'analytics':
        return <Analytics />;
      case 'ai-matching':
        return <AIMatching />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen bg-dark-950 text-white">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="flex-1 overflow-auto">
        {renderContent()}
      </main>
    </div>
  );
}

export default App;
