interface RiskMeterProps {
  riskIndex: any;
}

export default function RiskMeter({ riskIndex }: RiskMeterProps) {
  const risk = riskIndex?.overallRisk || 0;
  const riskLevel = riskIndex?.riskLevel || "Safe";
  
  // Calculate the rotation for the needle (0-180 degrees)
  const needleRotation = (risk / 100) * 180;
  
  // Color based on risk level
  const getRiskColor = () => {
    if (risk <= 30) return "text-green-400";
    if (risk <= 60) return "text-yellow-400";
    return "text-red-400";
  };

  const getRiskBgColor = () => {
    if (risk <= 30) return "from-green-500/20 to-green-600/20 border-green-500/30";
    if (risk <= 60) return "from-yellow-500/20 to-yellow-600/20 border-yellow-500/30";
    return "from-red-500/20 to-red-600/20 border-red-500/30";
  };

  return (
    <div className={`bg-gradient-to-br ${getRiskBgColor()} backdrop-blur-sm rounded-xl border p-6`}>
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-white mb-1">City Risk Index</h3>
        <p className="text-xs text-slate-400">Real-time Cognitive Assessment</p>
      </div>

      {/* Risk Meter Visualization */}
      <div className="relative w-48 h-24 mx-auto mb-4">
        {/* Meter Background */}
        <svg className="w-full h-full" viewBox="0 0 200 100">
          {/* Background Arc */}
          <path
            d="M 20 80 A 80 80 0 0 1 180 80"
            fill="none"
            stroke="rgb(51 65 85)"
            strokeWidth="8"
            className="opacity-30"
          />
          
          {/* Risk Zones */}
          <path
            d="M 20 80 A 80 80 0 0 1 73.33 20"
            fill="none"
            stroke="rgb(34 197 94)"
            strokeWidth="8"
            className="opacity-60"
          />
          <path
            d="M 73.33 20 A 80 80 0 0 1 126.67 20"
            fill="none"
            stroke="rgb(234 179 8)"
            strokeWidth="8"
            className="opacity-60"
          />
          <path
            d="M 126.67 20 A 80 80 0 0 1 180 80"
            fill="none"
            stroke="rgb(239 68 68)"
            strokeWidth="8"
            className="opacity-60"
          />
          
          {/* Needle */}
          <line
            x1="100"
            y1="80"
            x2="100"
            y2="30"
            stroke="white"
            strokeWidth="3"
            strokeLinecap="round"
            transform={`rotate(${needleRotation - 90} 100 80)`}
            className="drop-shadow-lg"
          />
          
          {/* Center Dot */}
          <circle cx="100" cy="80" r="4" fill="white" />
        </svg>
        
        {/* Risk Labels */}
        <div className="absolute bottom-0 left-0 text-xs text-green-400 font-medium">Safe</div>
        <div className="absolute bottom-0 right-0 text-xs text-red-400 font-medium">Critical</div>
      </div>

      {/* Risk Value and Level */}
      <div className="text-center space-y-2">
        <div className={`text-4xl font-bold ${getRiskColor()}`}>
          {risk}
        </div>
        <div className="text-sm text-slate-300">
          Risk Level: <span className={`font-semibold ${getRiskColor()}`}>{riskLevel}</span>
        </div>
        
        {/* Individual Risk Breakdown */}
        {riskIndex && (
          <div className="mt-4 space-y-1 text-xs">
            <div className="flex justify-between text-slate-400">
              <span>Traffic:</span>
              <span className="text-blue-300">{riskIndex.trafficRisk}/100</span>
            </div>
            <div className="flex justify-between text-slate-400">
              <span>Flood:</span>
              <span className="text-cyan-300">{riskIndex.floodRisk}/100</span>
            </div>
            <div className="flex justify-between text-slate-400">
              <span>Air Quality:</span>
              <span className="text-green-300">{riskIndex.airQualityRisk}/100</span>
            </div>
            <div className="flex justify-between text-slate-400">
              <span>Energy:</span>
              <span className="text-purple-300">{riskIndex.energyRisk}/100</span>
            </div>
            <div className="flex justify-between text-slate-400">
              <span>Crowd:</span>
              <span className="text-yellow-300">{riskIndex.crowdRisk}/100</span>
            </div>
          </div>
        )}
      </div>

      {/* Last Updated */}
      <div className="mt-4 text-center">
        <div className="flex items-center justify-center space-x-2 text-xs text-slate-400">
          <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>
          <span>Live Update</span>
        </div>
      </div>
    </div>
  );
}
