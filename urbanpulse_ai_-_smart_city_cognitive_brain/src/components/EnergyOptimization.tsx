interface EnergyOptimizationProps {
  data: any[] | undefined;
}

export default function EnergyOptimization({ data }: EnergyOptimizationProps) {
  if (!data || data.length === 0) {
    return (
      <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-cyan-500/20 p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Energy Grid Optimization</h3>
        <div className="h-32 flex items-center justify-center text-slate-400">
          <div className="text-center">
            <div className="w-8 h-8 border-2 border-cyan-500/30 border-t-cyan-500 rounded-full animate-spin mx-auto mb-2"></div>
            <p className="text-sm">Loading energy data...</p>
          </div>
        </div>
      </div>
    );
  }

  // Calculate metrics
  const totalConsumption = data.reduce((sum, grid) => sum + grid.consumption, 0);
  const avgEfficiency = Math.round(data.reduce((sum, grid) => sum + grid.efficiency, 0) / data.length);
  const totalCO2Saved = Math.round(data.reduce((sum, grid) => sum + grid.co2Reduction, 0));
  const avgStreetlightStatus = Math.round(data.reduce((sum, grid) => sum + grid.streetlightStatus, 0) / data.length);

  const getEfficiencyColor = (efficiency: number) => {
    if (efficiency >= 80) return "text-green-400";
    if (efficiency >= 60) return "text-yellow-400";
    return "text-red-400";
  };

  return (
    <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-cyan-500/20 p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
            <span className="text-white text-sm">⚡</span>
          </div>
          <h3 className="text-lg font-semibold text-white">Energy Grid Optimization</h3>
        </div>
        
        <div className="flex items-center space-x-2 text-xs text-purple-300">
          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
          <span>AI Optimizing</span>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="text-center">
          <div className="text-2xl font-bold text-purple-400">
            {Math.round(totalConsumption / 1000)}k
          </div>
          <div className="text-xs text-slate-400">kWh Total</div>
        </div>
        <div className="text-center">
          <div className={`text-2xl font-bold ${getEfficiencyColor(avgEfficiency)}`}>
            {avgEfficiency}%
          </div>
          <div className="text-xs text-slate-400">Avg Efficiency</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-green-400">
            {totalCO2Saved}
          </div>
          <div className="text-xs text-slate-400">kg CO₂ Saved</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-cyan-400">
            {avgStreetlightStatus}%
          </div>
          <div className="text-xs text-slate-400">Streetlights</div>
        </div>
      </div>

      {/* Grid Status */}
      <div className="space-y-3">
        <h4 className="text-sm font-medium text-cyan-300">Grid Performance</h4>
        {data.map((grid, index) => (
          <div key={index} className="bg-slate-900/50 rounded-lg p-3">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center space-x-2">
                <span className="text-sm">⚡</span>
                <span className="text-sm font-medium text-white">{grid.location.name}</span>
              </div>
              <div className={`text-sm font-semibold ${getEfficiencyColor(grid.efficiency)}`}>
                {Math.round(grid.efficiency)}%
              </div>
            </div>
            
            {/* Efficiency Bar */}
            <div className="w-full bg-slate-700 rounded-full h-2 mb-2">
              <div
                className={`h-2 rounded-full ${
                  grid.efficiency >= 80 ? 'bg-green-400' : 
                  grid.efficiency >= 60 ? 'bg-yellow-400' : 'bg-red-400'
                }`}
                style={{ width: `${grid.efficiency}%` }}
              ></div>
            </div>
            
            <div className="grid grid-cols-3 gap-2 text-xs text-slate-400">
              <div>
                <span>Consumption: </span>
                <span className="text-white">{Math.round(grid.consumption)} kWh</span>
              </div>
              <div>
                <span>Lights: </span>
                <span className="text-white">{Math.round(grid.streetlightStatus)}%</span>
              </div>
              <div>
                <span>CO₂ Saved: </span>
                <span className="text-green-400">{Math.round(grid.co2Reduction)} kg</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* AI Optimization Suggestions */}
      <div className="mt-6 pt-4 border-t border-slate-700">
        <div className="flex items-center space-x-2 mb-3">
          <span className="text-xs">🤖</span>
          <span className="text-xs font-medium text-cyan-300">AI Optimization Recommendations</span>
        </div>
        <div className="space-y-2 text-xs text-slate-300">
          {avgEfficiency < 70 && (
            <div className="flex items-start space-x-2">
              <span className="text-yellow-400 mt-1">•</span>
              <span>Consider load balancing optimization for improved efficiency</span>
            </div>
          )}
          {avgStreetlightStatus > 80 && (
            <div className="flex items-start space-x-2">
              <span className="text-green-400 mt-1">•</span>
              <span>Streetlight dimming during low-traffic hours could save 15% energy</span>
            </div>
          )}
          <div className="flex items-start space-x-2">
            <span className="text-cyan-400 mt-1">•</span>
            <span>Predictive maintenance scheduled for {data[0]?.location.name} next week</span>
          </div>
        </div>
      </div>
    </div>
  );
}
