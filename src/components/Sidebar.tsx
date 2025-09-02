import React from 'react';
import { 
  BarChart3, 
  Users, 
  Target, 
  TrendingUp, 
  Settings,
  Home,
  Sparkles
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const menuItems = [
    { id: 'dashboard', icon: Home, label: 'Dashboard' },
    { id: 'influencers', icon: Users, label: 'Influencers' },
    { id: 'campaigns', icon: Target, label: 'Campaigns' },
    { id: 'analytics', icon: BarChart3, label: 'Analytics' },
    { id: 'ai-matching', icon: Sparkles, label: 'AI Matching' },
  ];

  return (
    <div className="w-64 bg-dark-900 border-r border-dark-700">
      <div className="p-6">
        <div className="flex items-center space-x-2">
          <TrendingUp className="h-8 w-8 text-blue-500" />
          <h1 className="text-xl font-bold">InfluenceAI</h1>
        </div>
      </div>
      
      <nav className="mt-8">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center space-x-3 px-6 py-3 text-left hover:bg-dark-800 transition-colors ${
                activeTab === item.id ? 'bg-dark-800 border-r-2 border-blue-500' : ''
              }`}
            >
              <Icon className="h-5 w-5" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>
      
      <div className="absolute bottom-0 w-64 p-6">
        <button className="flex items-center space-x-3 text-dark-400 hover:text-white transition-colors">
          <Settings className="h-5 w-5" />
          <span>Settings</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
