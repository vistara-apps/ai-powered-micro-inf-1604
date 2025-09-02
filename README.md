# InfluenceAI - AI-Powered Micro-Influencer Matching Platform

InfluenceAI is a comprehensive platform for managing micro-influencer marketing campaigns with AI-powered matching capabilities. This application helps brands find the perfect influencers for their campaigns, manage campaign execution, and analyze performance metrics.

## Features

### 1. Dashboard
- Overview of active campaigns, total influencers, revenue, and engagement rates
- Campaign performance charts
- Recent campaign activity

### 2. Influencer Discovery
- Search and filter influencers by various criteria
- View detailed influencer profiles with engagement metrics
- Platform-specific analytics for each influencer
- Audience demographics and content performance

### 3. Campaign Management
- Create and manage marketing campaigns
- Set campaign goals, target audience, and content requirements
- Track campaign performance and ROI
- Manage influencer relationships

### 4. AI Matching
- AI-powered algorithm to match influencers with campaigns
- Match scores based on audience overlap, content performance, and brand alignment
- Predicted engagement and reach metrics
- Recommended rates for each influencer

### 5. Analytics
- Comprehensive performance metrics
- Engagement rate tracking
- ROI analysis
- Content performance by type
- Platform-specific analytics

## Technical Stack

- **Frontend**: React with TypeScript
- **UI Framework**: TailwindCSS
- **Charts**: Chart.js with react-chartjs-2
- **Icons**: Lucide React
- **Build Tool**: Vite

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone https://github.com/vistara-apps/ai-powered-micro-inf-1604.git
cd ai-powered-micro-inf-1604
```

2. Install dependencies
```bash
npm install
# or
yarn
```

3. Start the development server
```bash
npm run dev
# or
yarn dev
```

4. Open your browser and navigate to `http://localhost:5173`

## Project Structure

```
src/
├── components/         # React components
│   ├── Dashboard.tsx   # Dashboard component
│   ├── InfluencerSearch.tsx  # Influencer discovery
│   ├── InfluencerProfile.tsx # Detailed influencer view
│   ├── CampaignManager.tsx   # Campaign management
│   ├── CampaignDetails.tsx   # Detailed campaign view
│   ├── AIMatching.tsx        # AI matching component
│   ├── Analytics.tsx         # Analytics dashboard
│   ├── Chart.tsx             # Chart component
│   └── Sidebar.tsx           # Navigation sidebar
├── services/           # API services
│   └── api.ts          # API service functions
├── types/              # TypeScript type definitions
│   └── index.ts        # Type definitions
├── App.tsx             # Main application component
├── main.tsx            # Application entry point
└── index.css           # Global styles
```

## API Documentation

The application uses a RESTful API for data operations. The API endpoints are organized into the following categories:

### Influencer API

- `GET /api/influencers` - Get all influencers
- `GET /api/influencers/:id` - Get influencer by ID
- `GET /api/influencers/search` - Search influencers by criteria
- `GET /api/influencers/:id/analytics` - Get influencer analytics

### Campaign API

- `GET /api/campaigns` - Get all campaigns
- `GET /api/campaigns/:id` - Get campaign by ID
- `POST /api/campaigns` - Create a new campaign
- `PUT /api/campaigns/:id` - Update a campaign
- `DELETE /api/campaigns/:id` - Delete a campaign
- `GET /api/campaigns/:id/analytics` - Get campaign analytics

### AI Matching API

- `POST /api/ai/match` - Find matching influencers based on criteria

### Analytics API

- `GET /api/analytics` - Get overall analytics data

## Future Enhancements

1. **Content Management**: Add ability to manage and approve influencer content
2. **Payment Integration**: Integrate payment processing for influencer compensation
3. **Contract Management**: Digital contract creation and signing
4. **Messaging System**: In-app messaging between brands and influencers
5. **Mobile App**: Companion mobile application for influencers
6. **Advanced AI Features**: Sentiment analysis and content performance prediction

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgments

- This project was created as part of the Vistara Apps platform
- Project ID: b2219e5e-8ec9-47a5-b893-cd0012b76baa
