import { useState } from "react";

interface CityMapProps {
  cityOverview: any;
}

export default function CityMap({ cityOverview }: CityMapProps) {
  const [selectedZone, setSelectedZone] = useState<any>(null);

  if (!cityOverview) return null;

  // Combine all location data
  const allLocations = [
    ...(cityOverview.traffic || []).map((t: any) => ({ ...t, type: "traffic", risk: t.congestionLevel })),
    ...(cityOverview.flood || []).map((f: any) => ({ ...f, type: "flood", risk: f.floodRisk })),
    ...(cityOverview.airQuality || []).map((a: any) => ({ ...a, type: "air", risk: (a.aqi / 300) * 100 })),
    ...(cityOverview.energy || []).map((e: any) => ({ ...e, type: "energy", risk: 100 - e.efficiency })),
    ...(cityOverview.crowd || []).map((c: any) => ({ ...c, type: "crowd", risk: c.riskLevel })),
  ];

  const getRiskColor = (risk: number) => {
    if (risk <= 30) return "bg-green-500";
    if (risk <= 60) return "bg-yellow-500";
    return "bg-red-500";
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "traffic": return "🚗";
      case "flood": return "🌊";
      case "air": return "🌬️";
      case "energy": return "⚡";
      case "crowd": return "👥";
      default: return "📍";
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "traffic": return "border-blue-500 bg-blue-500/20";
      case "flood": return "border-cyan-500 bg-cyan-500/20";
      case "air": return "border-green-500 bg-green-500/20";
      case "energy": return "border-purple-500 bg-purple-500/20";
      case "crowd": return "border-yellow-500 bg-yellow-500/20";
      default: return "border-slate-500 bg-slate-500/20";
    }
  };

  return (
    <div className="space-y-6">
      {/* Map Header */}
      <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-cyan-500/20 p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-lg flex items-center justify-center">
              <span className="text-white text-sm">🗺️</span>
            </div>
            <h3 className="text-lg font-semibold text-white">Digital Twin City Map</h3>
          </div>
          
          <div className="flex items-center space-x-4 text-xs">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <span className="text-slate-300">Safe (0-30)</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
              <span className="text-slate-300">Moderate (31-60)</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-red-500 rounded-full"></div>
              <span className="text-slate-300">Critical (61-100)</span>
            </div>
          </div>
        </div>

        {/* Interactive City Map */}
        <div className="relative bg-gradient-to-br from-slate-900 to-blue-900 rounded-lg border border-slate-700 h-96 overflow-hidden">
          {/* Grid Background */}
          <div className="absolute inset-0 opacity-20">
            <svg className="w-full h-full">
              <defs>
                <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                  <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgb(148 163 184)" strokeWidth="0.5"/>
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />
            </svg>
          </div>

          {/* City Zones */}
          {allLocations.map((location, index) => {
            const x = ((location.location.lng + 74.1) * 2000) % 100;
            const y = ((location.location.lat - 40.6) * 2000) % 100;
            
            return (
              <div
                key={`${location.type}-${index}`}
                className={`absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-all duration-200 hover:scale-110 ${getTypeColor(location.type)} rounded-lg border-2 p-2`}
                style={{
                  left: `${Math.max(10, Math.min(90, x))}%`,
                  top: `${Math.max(10, Math.min(90, y))}%`,
                }}
                onClick={() => setSelectedZone(location)}
              >
                <div className="flex items-center space-x-1">
                  <span className="text-sm">{getTypeIcon(location.type)}</span>
                  <div className={`w-2 h-2 rounded-full ${getRiskColor(location.risk)} animate-pulse`}></div>
                </div>
              </div>
            );
          })}

          {/* Legend */}
          <div className="absolute bottom-4 left-4 bg-slate-800/80 backdrop-blur-sm rounded-lg p-3 space-y-2">
            <h4 className="text-xs font-semibold text-white mb-2">System Types</h4>
            {["traffic", "flood", "air", "energy", "crowd"].map((type) => (
              <div key={type} className="flex items-center space-x-2 text-xs">
                <span>{getTypeIcon(type)}</span>
                <span className="text-slate-300 capitalize">{type === "air" ? "Air Quality" : type}</span>
              </div>
            ))}
          </div>

          {/* Real-time Status */}
          <div className="absolute top-4 right-4 bg-slate-800/80 backdrop-blur-sm rounded-lg p-3">
            <div className="flex items-center space-x-2 text-xs text-cyan-300">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span>Real-time Monitoring</span>
            </div>
            <div className="text-xs text-slate-400 mt-1">
              {allLocations.length} Active Sensors
            </div>
          </div>
        </div>
      </div>

      {/* Zone Details Panel */}
      {selectedZone && (
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-cyan-500/20 p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <span className="text-2xl">{getTypeIcon(selectedZone.type)}</span>
              <div>
                <h3 className="text-lg font-semibold text-white">{selectedZone.location.name}</h3>
                <p className="text-sm text-slate-400 capitalize">{selectedZone.type} Monitoring Station</p>
              </div>
            </div>
            <button
              onClick={() => setSelectedZone(null)}
              className="text-slate-400 hover:text-white transition-colors"
            >
              ✕
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <h4 className="text-sm font-medium text-cyan-300">Risk Level</h4>
              <div className="flex items-center space-x-2">
                <div className={`w-4 h-4 rounded-full ${getRiskColor(selectedZone.risk)}`}></div>
                <span className="text-white font-semibold">{Math.round(selectedZone.risk)}/100</span>
              </div>
            </div>

            <div className="space-y-2">
              <h4 className="text-sm font-medium text-cyan-300">Location</h4>
              <p className="text-sm text-slate-300">
                {selectedZone.location.lat.toFixed(4)}, {selectedZone.location.lng.toFixed(4)}
              </p>
            </div>

            <div className="space-y-2">
              <h4 className="text-sm font-medium text-cyan-300">Last Updated</h4>
              <p className="text-sm text-slate-300">
                {new Date(selectedZone.timestamp).toLocaleTimeString()}
              </p>
            </div>
          </div>

          {/* Type-specific details */}
          <div className="mt-4 pt-4 border-t border-slate-700">
            {selectedZone.type === "traffic" && (
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-slate-400">Vehicle Count:</span>
                  <span className="text-white ml-2">{selectedZone.vehicleCount}</span>
                </div>
                <div>
                  <span className="text-slate-400">Avg Speed:</span>
                  <span className="text-white ml-2">{Math.round(selectedZone.avgSpeed)} km/h</span>
                </div>
              </div>
            )}
            
            {selectedZone.type === "flood" && (
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-slate-400">Rainfall:</span>
                  <span className="text-white ml-2">{selectedZone.rainfallIntensity.toFixed(1)} mm/h</span>
                </div>
                <div>
                  <span className="text-slate-400">Water Level:</span>
                  <span className="text-white ml-2">{selectedZone.waterLevel.toFixed(1)} m</span>
                </div>
              </div>
            )}
            
            {selectedZone.type === "air" && (
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-slate-400">AQI:</span>
                  <span className="text-white ml-2">{Math.round(selectedZone.aqi)}</span>
                </div>
                <div>
                  <span className="text-slate-400">PM2.5:</span>
                  <span className="text-white ml-2">{selectedZone.pm25.toFixed(1)} μg/m³</span>
                </div>
              </div>
            )}
            
            {selectedZone.type === "energy" && (
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-slate-400">Consumption:</span>
                  <span className="text-white ml-2">{Math.round(selectedZone.consumption)} kWh</span>
                </div>
                <div>
                  <span className="text-slate-400">Efficiency:</span>
                  <span className="text-white ml-2">{Math.round(selectedZone.efficiency)}%</span>
                </div>
              </div>
            )}
            
            {selectedZone.type === "crowd" && (
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-slate-400">Density:</span>
                  <span className="text-white ml-2">{selectedZone.crowdDensity.toFixed(1)} people/m²</span>
                </div>
                <div>
                  <span className="text-slate-400">Anomaly:</span>
                  <span className={`ml-2 ${selectedZone.anomalyDetected ? 'text-red-400' : 'text-green-400'}`}>
                    {selectedZone.anomalyDetected ? 'Detected' : 'Normal'}
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
