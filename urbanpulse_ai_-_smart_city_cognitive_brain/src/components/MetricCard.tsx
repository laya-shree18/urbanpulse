interface MetricCardProps {
  title: string;
  value: string;
  subtitle: string;
  trend: "up" | "down";
  color: "blue" | "cyan" | "green" | "purple" | "red" | "yellow";
  icon: string;
}

export default function MetricCard({ title, value, subtitle, trend, color, icon }: MetricCardProps) {
  const colorClasses = {
    blue: "from-blue-500/20 to-blue-600/20 border-blue-500/30 text-blue-300",
    cyan: "from-cyan-500/20 to-cyan-600/20 border-cyan-500/30 text-cyan-300",
    green: "from-green-500/20 to-green-600/20 border-green-500/30 text-green-300",
    purple: "from-purple-500/20 to-purple-600/20 border-purple-500/30 text-purple-300",
    red: "from-red-500/20 to-red-600/20 border-red-500/30 text-red-300",
    yellow: "from-yellow-500/20 to-yellow-600/20 border-yellow-500/30 text-yellow-300",
  };

  const trendIcon = trend === "up" ? "📈" : "📉";
  const trendColor = trend === "up" ? "text-green-400" : "text-red-400";

  return (
    <div className={`bg-gradient-to-br ${colorClasses[color]} backdrop-blur-sm rounded-xl border p-6 hover:scale-105 transition-transform duration-200`}>
      <div className="flex items-center justify-between mb-4">
        <div className="text-2xl">{icon}</div>
        <div className={`text-xs ${trendColor} flex items-center space-x-1`}>
          <span>{trendIcon}</span>
        </div>
      </div>
      
      <div className="space-y-1">
        <h3 className="text-slate-300 text-sm font-medium">{title}</h3>
        <div className="text-2xl font-bold text-white">{value}</div>
        <p className="text-xs text-slate-400">{subtitle}</p>
      </div>
    </div>
  );
}
