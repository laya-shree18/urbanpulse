interface AirQualityGaugeProps {
  data: any[] | undefined;
}

export default function AirQualityGauge({ data }: AirQualityGaugeProps) {
  if (!data || data.length === 0) {
    return (
      <div className="h-48 flex items-center justify-center text-slate-400">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-cyan-500/30 border-t-cyan-500 rounded-full animate-spin mx-auto mb-2"></div>
          <p className="text-sm">Loading air quality data...</p>
        </div>
      </div>
    );
  }

  // Calculate average AQI
  const avgAQI = Math.round(data.reduce((sum, station) => sum + station.aqi, 0) / data.length);
  
  // Determine AQI category and color
  const getAQIInfo = (aqi: number) => {
    if (aqi <= 50) return { category: "Good", color: "text-green-400", bgColor: "from-green-500/20 to-green-600/20" };
    if (aqi <= 100) return { category: "Moderate", color: "text-yellow-400", bgColor: "from-yellow-500/20 to-yellow-600/20" };
    if (aqi <= 150) return { category: "Unhealthy for Sensitive", color: "text-orange-400", bgColor: "from-orange-500/20 to-orange-600/20" };
    if (aqi <= 200) return { category: "Unhealthy", color: "text-red-400", bgColor: "from-red-500/20 to-red-600/20" };
    if (aqi <= 300) return { category: "Very Unhealthy", color: "text-purple-400", bgColor: "from-purple-500/20 to-purple-600/20" };
    return { category: "Hazardous", color: "text-red-600", bgColor: "from-red-600/20 to-red-700/20" };
  };

  const aqiInfo = getAQIInfo(avgAQI);
  const gaugeRotation = Math.min((avgAQI / 300) * 180, 180);

  return (
    <div className="space-y-4">
      {/* AQI Gauge */}
      <div className="relative w-48 h-24 mx-auto">
        <svg className="w-full h-full" viewBox="0 0 200 100">
          {/* Background Arc */}
          <path
            d="M 20 80 A 80 80 0 0 1 180 80"
            fill="none"
            stroke="rgb(51 65 85)"
            strokeWidth="8"
            className="opacity-30"
          />
          
          {/* AQI Color Zones */}
          <path d="M 20 80 A 80 80 0 0 1 50 35" fill="none" stroke="rgb(34 197 94)" strokeWidth="8" className="opacity-60" />
          <path d="M 50 35 A 80 80 0 0 1 80 20" fill="none" stroke="rgb(234 179 8)" strokeWidth="8" className="opacity-60" />
          <path d="M 80 20 A 80 80 0 0 1 120 20" fill="none" stroke="rgb(249 115 22)" strokeWidth="8" className="opacity-60" />
          <path d="M 120 20 A 80 80 0 0 1 150 35" fill="none" stroke="rgb(239 68 68)" strokeWidth="8" className="opacity-60" />
          <path d="M 150 35 A 80 80 0 0 1 180 80" fill="none" stroke="rgb(147 51 234)" strokeWidth="8" className="opacity-60" />
          
          {/* Needle */}
          <line
            x1="100"
            y1="80"
            x2="100"
            y2="30"
            stroke="white"
            strokeWidth="3"
            strokeLinecap="round"
            transform={`rotate(${gaugeRotation - 90} 100 80)`}
            className="drop-shadow-lg"
          />
          
          {/* Center Dot */}
          <circle cx="100" cy="80" r="4" fill="white" />
        </svg>
        
        {/* AQI Labels */}
        <div className="absolute bottom-0 left-0 text-xs text-green-400 font-medium">0</div>
        <div className="absolute bottom-0 right-0 text-xs text-purple-400 font-medium">300+</div>
      </div>

      {/* AQI Value and Category */}
      <div className="text-center space-y-2">
        <div className={`text-4xl font-bold ${aqiInfo.color}`}>
          {avgAQI}
        </div>
        <div className="text-sm text-slate-300">
          Air Quality: <span className={`font-semibold ${aqiInfo.color}`}>{aqiInfo.category}</span>
        </div>
      </div>

      {/* Station Details */}
      <div className="space-y-2">
        <h4 className="text-sm font-medium text-cyan-300">Monitoring Stations</h4>
        {data.map((station, index) => {
          const stationInfo = getAQIInfo(station.aqi);
          return (
            <div key={index} className="bg-slate-900/50 rounded-lg p-3">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center space-x-2">
                  <span className="text-sm">🌬️</span>
                  <span className="text-sm font-medium text-white">{station.location.name}</span>
                </div>
                <div className={`text-sm font-semibold ${stationInfo.color}`}>
                  {Math.round(station.aqi)}
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-2 text-xs text-slate-400">
                <div>
                  <span>PM2.5: </span>
                  <span className="text-white">{station.pm25.toFixed(1)} μg/m³</span>
                </div>
                <div>
                  <span>PM10: </span>
                  <span className="text-white">{station.pm10.toFixed(1)} μg/m³</span>
                </div>
                <div>
                  <span>NO₂: </span>
                  <span className="text-white">{station.no2.toFixed(1)} ppb</span>
                </div>
                <div>
                  <span>O₃: </span>
                  <span className="text-white">{station.o3.toFixed(1)} ppb</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Health Advisory */}
      <div className={`bg-gradient-to-r ${aqiInfo.bgColor} rounded-lg p-3 border border-slate-700`}>
        <div className="flex items-center space-x-2 mb-2">
          <span className="text-xs">💡</span>
          <span className="text-xs font-medium text-cyan-300">Health Advisory</span>
        </div>
        <p className="text-xs text-slate-300 leading-relaxed">
          {avgAQI <= 50 && "Air quality is satisfactory. Ideal for outdoor activities."}
          {avgAQI > 50 && avgAQI <= 100 && "Air quality is acceptable for most people. Sensitive individuals should consider limiting prolonged outdoor exertion."}
          {avgAQI > 100 && avgAQI <= 150 && "Members of sensitive groups may experience health effects. The general public is less likely to be affected."}
          {avgAQI > 150 && avgAQI <= 200 && "Some members of the general public may experience health effects. Sensitive groups should avoid outdoor activities."}
          {avgAQI > 200 && "Health alert: The risk of health effects is increased for everyone. Avoid outdoor activities."}
        </p>
      </div>
    </div>
  );
}
