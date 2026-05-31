import React, { useState } from 'react';
import Layout from '../components/layout/Layout';
import DemandChart from '../components/forecasting/DemandChart';
import ForecastControls from '../components/forecasting/ForecastControls';
import ModelSelector from '../components/forecasting/ModelSelector';
import AccuracyMetrics from '../components/forecasting/AccuracyMetrics';
import { forecastService } from '../services/forecastService';
import toast from 'react-hot-toast';

const DemandForecast = () => {
  const [forecastData, setForecastData] = useState(null);
  const [historicalData, setHistoricalData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [selectedModel, setSelectedModel] = useState('auto');

  const handleGenerate = async (periods, model) => {
    setLoading(true);
    try {
      const result = await forecastService.generateForecast(1, 1, periods, model);
      setForecastData(result);
      toast.success('Forecast generated successfully!');
    } catch (error) {
      toast.error('Failed to generate forecast');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Demand Forecasting</h1>
          <p className="text-gray-500 mt-1">AI-powered demand prediction for optimal inventory</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-3">
            <DemandChart historicalData={historicalData} forecastData={forecastData} />
          </div>
          <div className="space-y-6">
            <ForecastControls onGenerate={handleGenerate} loading={loading} />
            <ModelSelector selected={selectedModel} onSelect={setSelectedModel} />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <AccuracyMetrics />
        </div>
      </div>
    </Layout>
  );
};

export default DemandForecast;