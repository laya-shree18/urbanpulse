interface AlertFeedProps {
  crowdAlerts: number;
  floodRisk: number;
  trafficCongestion: number;
  airQuality: number;
}

export default function AlertFeed({ crowdAlerts, floodRisk, trafficCongestion, airQuality }: AlertFeedProps) {
  const alerts = [];

  // Generate alerts based on thresholds
  if (crowdAlerts > 0) {
    alerts.push({
      id: 'crowd',
      type: 'warning',
      icon: '👥',
      title: 'Crowd Density Alert',
      message: `${crowdAlerts} location(s) showing anomalous crowd patterns`,
      time: new Date().toLocaleTimeString(),
      color: 'yellow'
    });
  }

  if (floodRisk > 70) {
    alerts.push({
      id: 'flood',
      type: 'critical',
      icon: '🌊',
      title: 'High Flood Risk',
      message: `Flood risk at ${Math.round(floodRisk)}% - Monitor drainage systems`,
      time: new Date().toLocaleTimeString(),
      color: 'red'
    });
  }

  if (trafficCongestion > 80) {
    alerts.push({
      id: 'traffic',
      type: 'warning',
      icon: '🚗',
      title: 'Heavy Traffic Congestion',
      message: `Traffic congestion at ${trafficCongestion}% - Consider route optimization`,
      time: new Date().toLocaleTimeString(),
      color: 'orange'
    });
  }

  if (airQuality > 150) {
    alerts.push({
      id: 'air',
      type: 'critical',
      icon: '🌬️',
      title: 'Poor Air Quality',
      message: `AQI at ${airQuality} - Health advisory in effect`,
      time: new Date().toLocaleTimeString(),
      color: 'red'
    });
  }

  // Add some positive alerts
  if (alerts.length === 0) {
    alerts.push({
      id: 'all_clear',
      type: 'info',
      icon: '✅',
      title: 'All Systems Normal',
      message: 'No critical alerts detected across city systems',
      time: new Date().toLocaleTimeString(),
      color: 'green'
    });
  }

  const getAlertColor = (color: string) => {
    switch (color) {
      case 'red': return 'border-red-500 bg-red-500/20 text-red-300';
      case 'yellow': return 'border-yellow-500 bg-yellow-500/20 text-yellow-300';
      case 'orange': return 'border-orange-500 bg-orange-500/20 text-orange-300';
      case 'green': return 'border-green-500 bg-green-500/20 text-green-300';
      default: return 'border-cyan-500 bg-cyan-500/20 text-cyan-300';
    }
  };

  return (
    <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-cyan-500/20 p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-gradient-to-r from-red-500 to-orange-500 rounded-lg flex items-center justify-center">
            <span className="text-white text-sm">🚨</span>
          </div>
          <h3 className="text-lg font-semibold text-white">Alert Feed</h3>
        </div>
        
        <div className="flex items-center space-x-2 text-xs text-red-300">
          <div className="w-2 h-2 bg-red-400 rounded-full animate-pulse"></div>
          <span>Live Monitoring</span>
        </div>
      </div>

      <div className="space-y-3 max-h-64 overflow-y-auto">
        {alerts.map((alert) => (
          <div key={alert.id} className={`border rounded-lg p-3 ${getAlertColor(alert.color)}`}>
            <div className="flex items-start space-x-3">
              <span className="text-lg">{alert.icon}</span>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <h4 className="text-sm font-medium text-white truncate">{alert.title}</h4>
                  <span className="text-xs text-slate-400 ml-2">{alert.time}</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">{alert.message}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Alert Summary */}
      <div className="mt-4 pt-4 border-t border-slate-700">
        <div className="grid grid-cols-2 gap-4 text-xs">
          <div className="text-center">
            <div className="text-lg font-bold text-red-400">
              {alerts.filter(a => a.type === 'critical').length}
            </div>
            <div className="text-slate-400">Critical</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-bold text-yellow-400">
              {alerts.filter(a => a.type === 'warning').length}
            </div>
            <div className="text-slate-400">Warnings</div>
          </div>
        </div>
      </div>
    </div>
  );
}
