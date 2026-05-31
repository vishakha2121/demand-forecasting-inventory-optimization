import React from 'react';
import Layout from '../components/layout/Layout';
import GeminiChat from '../components/ai-insights/GeminiChat';
import RecommendationList from '../components/ai-insights/RecommendationList';
import AnomalyAlert from '../components/ai-insights/AnomalyAlert';
import InsightCard from '../components/ai-insights/InsightCard';
import toast from 'react-hot-toast';

const AIInsights = () => {
  const handleChat = async (message) => {
    await new Promise(resolve => setTimeout(resolve, 1000));
    return "Based on your inventory data, I recommend increasing safety stock for high-demand products by 15% before the upcoming season. This will help prevent stockouts during peak demand periods.";
  };

  return (
    <Layout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">AI-Powered Insights</h1>
          <p className="text-gray-500 mt-1">Intelligent recommendations from Google Gemini AI</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <GeminiChat onSend={handleChat} />
          </div>
          <div>
            <RecommendationList />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <AnomalyAlert />
          <InsightCard insight={{
            title: 'Demand Spike Detected',
            description: 'AI predicts 35% increase in electronics demand next month based on historical patterns.',
            type: 'warning',
            action: 'Review inventory levels'
          }} />
        </div>
      </div>
    </Layout>
  );
};

export default AIInsights;