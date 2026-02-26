import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import MetricCard from "./MetricCard";
import TrafficChart from "./TrafficChart";
import AirQualityGauge from "./AirQualityGauge";
import EnergyOptimization from "./EnergyOptimization";
import AlertFeed from "./AlertFeed";

interface DashboardProps {
  cityOverview: any;
}

export default function Dashboard({ cityOverview }: DashboardProps) {
  const trafficHistory = useQuery(api.smartCity.getHistoricalData, { type: "traffic", hours: 6 });
  const airQualityHistory = useQuery(api.smartCity.getHistoricalData, { type: "airQuality", hours: 24 });

  if (!cityOverview) return null;

  // Calculate summary metrics
  const avgTrafficCongestion = cityOverview.traffic?.length > 0 
    ? Math.round(cityOverview.traffic.reduce((sum: number, t: any) => sum + t.congestionLevel, 0) / cityOverview.traffic.length)
    : 0;

  const maxFloodRisk = cityOverview.flood?.length > 0
    ? Math.max(...cityOverview.flood.map((f: any) => f.floodRisk))
    : 0;

  const avgAQI = cityOverview.airQuality?.length > 0
    ? Math.round(cityOverview.airQuality.reduce((sum: number, a: any) => sum + a.aqi, 0) / cityOverview.airQuality.length)
    : 0;

  const avgEnergyEfficiency = cityOverview.energy?.length > 0
    ? Math.round(cityOverview.energy.reduce((sum: number, e: any) => sum + e.efficiency, 0) / cityOverview.energy.length)
    : 0;

  const totalCO2Reduction = cityOverview.energy?.length > 0
    ? Math.round(cityOverview.energy.reduce((sum: number, e: any) => sum + e.co2Reduction, 0))
    : 0;

  const crowdAlerts = cityOverview.crowd?.filter((c: any) => c.anomalyDetected).length || 0;

  return (
    <div className="space-y-6">
      {/* Key Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Traffic Flow"
          value={`${100 - avgTrafficCongestion}%`}
          subtitle="Efficiency"
          trend={avgTrafficCongestion < 50 ? "up" : "down"}
          color="blue"
          icon="🚗"
        />
        <MetricCard
          title="Flood Risk"
          value={`${Math.round(maxFloodRisk)}%`}
          subtitle="Max Zone Risk"
          trend={maxFloodRisk < 30 ? "up" : "down"}
          color="cyan"
          icon="🌊"
        />
        <MetricCard
          title="Air Quality"
          value={avgAQI.toString()}
          subtitle="AQI Index"
          trend={avgAQI < 100 ? "up" : "down"}
          color="green"
          icon="🌬️"
        />
        <MetricCard
          title="Energy Saved"
          value={`${totalCO2Reduction}`}
          subtitle="kg CO₂ Today"
          trend="up"
          color="purple"
          icon="⚡"
        />
      </div>

      {/* Charts and Visualizations */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Traffic Prediction Chart */}
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-cyan-500/20 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-white">Traffic Intelligence</h3>
            <div className="flex items-center space-x-2 text-xs text-cyan-300">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span>Live Prediction</span>
            </div>
          </div>
          <TrafficChart data={trafficHistory} />
        </div>

        {/* Air Quality Gauge */}
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-cyan-500/20 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-white">Air Quality Monitor</h3>
            <div className="text-xs text-slate-400">
              Updated {new Date().toLocaleTimeString()}
            </div>
          </div>
          <AirQualityGauge data={cityOverview.airQuality} />
        </div>
      </div>

      {/* Energy Optimization and Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <EnergyOptimization data={cityOverview.energy} />
        </div>
        <div>
          <AlertFeed 
            crowdAlerts={crowdAlerts}
            floodRisk={maxFloodRisk}
            trafficCongestion={avgTrafficCongestion}
            airQuality={avgAQI}
          />
        </div>
      </div>

      {/* AI Insights Panel */}
      {cityOverview.riskIndex && (
        <div className="bg-gradient-to-r from-slate-800/50 to-blue-900/30 backdrop-blur-sm rounded-xl border border-cyan-500/20 p-6">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-8 h-8 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-lg flex items-center justify-center">
              <span className="text-white text-sm">🤖</span>
            </div>
            <h3 className="text-lg font-semibold text-white">AI Cognitive Analysis</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="text-cyan-300 font-medium mb-2">Current Assessment</h4>
              <p className="text-slate-300 text-sm leading-relaxed">
                {cityOverview.riskIndex.aiExplanation}
              </p>
            </div>
            
            <div>
              <h4 className="text-cyan-300 font-medium mb-2">Recommended Actions</h4>
              <ul className="space-y-1">
                {cityOverview.riskIndex.recommendations?.map((rec: string, index: number) => (
                  <li key={index} className="text-slate-300 text-sm flex items-start space-x-2">
                    <span className="text-cyan-400 mt-1">•</span>
                    <span>{rec}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
