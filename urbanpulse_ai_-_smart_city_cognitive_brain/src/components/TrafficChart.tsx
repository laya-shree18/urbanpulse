interface TrafficChartProps {
  data: any[] | undefined;
}

export default function TrafficChart({ data }: TrafficChartProps) {
  if (!data || data.length === 0) {
    return (
      <div className="h-48 flex items-center justify-center text-slate-400">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-cyan-500/30 border-t-cyan-500 rounded-full animate-spin mx-auto mb-2"></div>
          <p className="text-sm">Loading traffic data...</p>
        </div>
      </div>
    );
  }

  // Process data for visualization
  const chartData = data.slice(0, 20).reverse().map((item, index) => ({
    time: new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    congestion: item.congestionLevel,
    speed: item.avgSpeed,
    predicted: item.congestionLevel + (Math.random() - 0.5) * 10, // Simulated prediction
  }));

  const maxCongestion = Math.max(...chartData.map(d => Math.max(d.congestion, d.predicted)));
  const maxSpeed = Math.max(...chartData.map(d => d.speed));

  return (
    <div className="space-y-4">
      {/* Chart */}
      <div className="relative h-48 bg-slate-900/50 rounded-lg p-4">
        <svg className="w-full h-full" viewBox="0 0 400 160">
          {/* Grid lines */}
          {[0, 25, 50, 75, 100].map((y) => (
            <line
              key={y}
              x1="40"
              y1={140 - (y * 1.2)}
              x2="380"
              y2={140 - (y * 1.2)}
              stroke="rgb(51 65 85)"
              strokeWidth="0.5"
              opacity="0.5"
            />
          ))}
          
          {/* Y-axis labels */}
          {[0, 25, 50, 75, 100].map((y) => (
            <text
              key={y}
              x="35"
              y={145 - (y * 1.2)}
              fill="rgb(148 163 184)"
              fontSize="10"
              textAnchor="end"
            >
              {y}
            </text>
          ))}

          {/* Congestion line (actual) */}
          <polyline
            points={chartData.map((d, i) => 
              `${50 + (i * (330 / (chartData.length - 1)))},${140 - (d.congestion * 1.2)}`
            ).join(' ')}
            fill="none"
            stroke="rgb(34 197 94)"
            strokeWidth="2"
            className="drop-shadow-sm"
          />

          {/* Predicted congestion line */}
          <polyline
            points={chartData.map((d, i) => 
              `${50 + (i * (330 / (chartData.length - 1)))},${140 - (d.predicted * 1.2)}`
            ).join(' ')}
            fill="none"
            stroke="rgb(59 130 246)"
            strokeWidth="2"
            strokeDasharray="4,4"
            className="drop-shadow-sm"
          />

          {/* Data points */}
          {chartData.map((d, i) => (
            <g key={i}>
              <circle
                cx={50 + (i * (330 / (chartData.length - 1)))}
                cy={140 - (d.congestion * 1.2)}
                r="3"
                fill="rgb(34 197 94)"
                className="drop-shadow-sm"
              />
              <circle
                cx={50 + (i * (330 / (chartData.length - 1)))}
                cy={140 - (d.predicted * 1.2)}
                r="3"
                fill="rgb(59 130 246)"
                className="drop-shadow-sm"
              />
            </g>
          ))}
        </svg>

        {/* Legend */}
        <div className="absolute top-2 right-2 space-y-1 text-xs">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-0.5 bg-green-400"></div>
            <span className="text-slate-300">Current</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-0.5 bg-blue-400 border-dashed"></div>
            <span className="text-slate-300">Predicted</span>
          </div>
        </div>
      </div>

      {/* Traffic Insights */}
      <div className="grid grid-cols-3 gap-4 text-sm">
        <div className="text-center">
          <div className="text-lg font-semibold text-green-400">
            {Math.round(chartData[chartData.length - 1]?.congestion || 0)}%
          </div>
          <div className="text-slate-400">Current Congestion</div>
        </div>
        <div className="text-center">
          <div className="text-lg font-semibold text-blue-400">
            {Math.round(chartData[chartData.length - 1]?.predicted || 0)}%
          </div>
          <div className="text-slate-400">30min Prediction</div>
        </div>
        <div className="text-center">
          <div className="text-lg font-semibold text-cyan-400">
            {Math.round(chartData[chartData.length - 1]?.speed || 0)} km/h
          </div>
          <div className="text-slate-400">Avg Speed</div>
        </div>
      </div>

      {/* AI Explanation */}
      <div className="bg-slate-900/50 rounded-lg p-3">
        <div className="flex items-center space-x-2 mb-2">
          <span className="text-xs">🤖</span>
          <span className="text-xs font-medium text-cyan-300">AI Analysis</span>
        </div>
        <p className="text-xs text-slate-300 leading-relaxed">
          {chartData[chartData.length - 1]?.predicted > chartData[chartData.length - 1]?.congestion 
            ? "Traffic congestion is predicted to increase in the next 30 minutes. Consider alternative routes or traffic signal optimization."
            : "Traffic flow is expected to improve. Current optimization algorithms are effectively managing congestion levels."
          }
        </p>
      </div>
    </div>
  );
}
