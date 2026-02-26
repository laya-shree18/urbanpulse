import { useState, useEffect } from "react";
import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";

interface PresentationModeProps {
  onExit: () => void;
}

export default function PresentationMode({ onExit }: PresentationModeProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const cityOverview = useQuery(api.smartCity.getCityOverview);

  const slides = [
    {
      title: "UrbanPulse AI",
      subtitle: "Smart City Cognitive Brain",
      content: "Real-time monitoring and AI-powered predictions for urban infrastructure",
      icon: "🌆",
      color: "from-cyan-500 to-blue-500"
    },
    {
      title: "Traffic Intelligence",
      subtitle: "Predictive Flow Management",
      content: "AI algorithms analyze traffic patterns and predict congestion 30 minutes ahead",
      icon: "🚗",
      color: "from-blue-500 to-purple-500"
    },
    {
      title: "Flood Risk Monitoring",
      subtitle: "Early Warning System",
      content: "Real-time rainfall and drainage analysis with flood risk predictions",
      icon: "🌊",
      color: "from-cyan-500 to-teal-500"
    },
    {
      title: "Air Quality Intelligence",
      subtitle: "Environmental Health Tracking",
      content: "Continuous monitoring of air pollutants with health advisory recommendations",
      icon: "🌬️",
      color: "from-green-500 to-emerald-500"
    },
    {
      title: "Energy Grid Optimization",
      subtitle: "Smart Power Management",
      content: "AI-driven energy efficiency optimization reducing CO₂ emissions",
      icon: "⚡",
      color: "from-purple-500 to-pink-500"
    },
    {
      title: "Crowd Density Analysis",
      subtitle: "Public Safety Monitoring",
      content: "Computer vision analysis of crowd patterns with anomaly detection",
      icon: "👥",
      color: "from-yellow-500 to-orange-500"
    },
    {
      title: "City Risk Index",
      subtitle: "Unified Risk Assessment",
      content: "AI-powered cognitive analysis combining all city systems into a single risk score",
      icon: "🎯",
      color: "from-red-500 to-pink-500"
    },
  ];

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') {
        setCurrentSlide((prev) => (prev + 1) % slides.length);
      } else if (e.key === 'ArrowLeft') {
        setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
      } else if (e.key === 'Escape') {
        onExit();
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [onExit, slides.length]);

  const currentSlideData = slides[currentSlide];

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 z-50 flex items-center justify-center">
      {/* Exit Button */}
      <button
        onClick={onExit}
        className="absolute top-6 right-6 text-white/60 hover:text-white text-2xl z-10"
      >
        ✕
      </button>

      {/* Slide Navigation */}
      <div className="absolute top-6 left-6 flex space-x-2 z-10">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-200 ${
              index === currentSlide ? 'bg-white' : 'bg-white/30'
            }`}
          />
        ))}
      </div>

      {/* Main Slide Content */}
      <div className="text-center max-w-4xl mx-auto px-8">
        {/* Icon */}
        <div className={`w-32 h-32 mx-auto mb-8 bg-gradient-to-r ${currentSlideData.color} rounded-full flex items-center justify-center text-6xl shadow-2xl`}>
          {currentSlideData.icon}
        </div>

        {/* Title */}
        <h1 className="text-6xl font-bold text-white mb-4">
          {currentSlideData.title}
        </h1>

        {/* Subtitle */}
        <h2 className={`text-3xl font-medium bg-gradient-to-r ${currentSlideData.color} bg-clip-text text-transparent mb-8`}>
          {currentSlideData.subtitle}
        </h2>

        {/* Content */}
        <p className="text-xl text-slate-300 leading-relaxed mb-12 max-w-3xl mx-auto">
          {currentSlideData.content}
        </p>

        {/* Live Data Display */}
        {cityOverview && currentSlide === 0 && (
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6 mt-12">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-400">
                {cityOverview.traffic?.length || 0}
              </div>
              <div className="text-slate-400">Traffic Sensors</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-cyan-400">
                {cityOverview.flood?.length || 0}
              </div>
              <div className="text-slate-400">Flood Zones</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-400">
                {cityOverview.airQuality?.length || 0}
              </div>
              <div className="text-slate-400">Air Stations</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-400">
                {cityOverview.energy?.length || 0}
              </div>
              <div className="text-slate-400">Energy Grids</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-yellow-400">
                {cityOverview.crowd?.length || 0}
              </div>
              <div className="text-slate-400">Cameras</div>
            </div>
          </div>
        )}

        {/* Risk Index Display */}
        {cityOverview?.riskIndex && currentSlide === 6 && (
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 mt-12 border border-cyan-500/20">
            <div className="text-center">
              <div className="text-8xl font-bold text-red-400 mb-4">
                {cityOverview.riskIndex.overallRisk}
              </div>
              <div className="text-2xl text-slate-300 mb-6">
                Current Risk Level: <span className="text-red-400 font-semibold">{cityOverview.riskIndex.riskLevel}</span>
              </div>
              <div className="grid grid-cols-5 gap-4 text-sm">
                <div>
                  <div className="text-lg font-semibold text-blue-400">{cityOverview.riskIndex.trafficRisk}</div>
                  <div className="text-slate-400">Traffic</div>
                </div>
                <div>
                  <div className="text-lg font-semibold text-cyan-400">{cityOverview.riskIndex.floodRisk}</div>
                  <div className="text-slate-400">Flood</div>
                </div>
                <div>
                  <div className="text-lg font-semibold text-green-400">{cityOverview.riskIndex.airQualityRisk}</div>
                  <div className="text-slate-400">Air Quality</div>
                </div>
                <div>
                  <div className="text-lg font-semibold text-purple-400">{cityOverview.riskIndex.energyRisk}</div>
                  <div className="text-slate-400">Energy</div>
                </div>
                <div>
                  <div className="text-lg font-semibold text-yellow-400">{cityOverview.riskIndex.crowdRisk}</div>
                  <div className="text-slate-400">Crowd</div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={() => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)}
        className="absolute left-8 top-1/2 transform -translate-y-1/2 text-white/60 hover:text-white text-4xl"
      >
        ←
      </button>
      <button
        onClick={() => setCurrentSlide((prev) => (prev + 1) % slides.length)}
        className="absolute right-8 top-1/2 transform -translate-y-1/2 text-white/60 hover:text-white text-4xl"
      >
        →
      </button>

      {/* Instructions */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 text-slate-400 text-sm text-center">
        <p>Use arrow keys or click to navigate • Press ESC to exit</p>
      </div>
    </div>
  );
}
