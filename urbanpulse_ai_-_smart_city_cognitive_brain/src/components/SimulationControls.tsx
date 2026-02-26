import { useState } from "react";
import { useMutation, useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";

export default function SimulationControls() {
  const [rainfall, setRainfall] = useState(25);
  const [trafficMultiplier, setTrafficMultiplier] = useState(1);
  const [pollutionLevel, setPollutionLevel] = useState(50);
  const [crowdSize, setCrowdSize] = useState(5);
  
  const updateSimulation = useMutation(api.smartCity.updateSimulation);
  const activeSimulation = useQuery(api.smartCity.getActiveSimulation);

  const handleUpdateSimulation = async () => {
    await updateSimulation({
      rainfall,
      trafficMultiplier,
      pollutionLevel,
      crowdSize,
    });
  };

  const resetSimulation = async () => {
    setRainfall(25);
    setTrafficMultiplier(1);
    setPollutionLevel(50);
    setCrowdSize(5);
    
    await updateSimulation({
      rainfall: 25,
      trafficMultiplier: 1,
      pollutionLevel: 50,
      crowdSize: 5,
    });
  };

  return (
    <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-cyan-500/20 p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
            <span className="text-white text-sm">⚡</span>
          </div>
          <h3 className="text-lg font-semibold text-white">Live Simulation Engine</h3>
        </div>
        
        <div className="flex items-center space-x-2 text-xs text-purple-300">
          <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse"></div>
          <span>Dynamic Modeling Active</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Rainfall Intensity */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium text-cyan-300 flex items-center space-x-2">
              <span>🌧️</span>
              <span>Rainfall</span>
            </label>
            <span className="text-xs text-slate-400">{rainfall} mm/h</span>
          </div>
          <input
            type="range"
            min="0"
            max="100"
            value={rainfall}
            onChange={(e) => setRainfall(Number(e.target.value))}
            className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer slider-cyan"
          />
          <div className="text-xs text-slate-400 flex justify-between">
            <span>Dry</span>
            <span>Heavy Rain</span>
          </div>
        </div>

        {/* Traffic Multiplier */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium text-blue-300 flex items-center space-x-2">
              <span>🚗</span>
              <span>Traffic</span>
            </label>
            <span className="text-xs text-slate-400">{trafficMultiplier.toFixed(1)}x</span>
          </div>
          <input
            type="range"
            min="0.5"
            max="3"
            step="0.1"
            value={trafficMultiplier}
            onChange={(e) => setTrafficMultiplier(Number(e.target.value))}
            className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer slider-blue"
          />
          <div className="text-xs text-slate-400 flex justify-between">
            <span>Light</span>
            <span>Heavy</span>
          </div>
        </div>

        {/* Pollution Level */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium text-green-300 flex items-center space-x-2">
              <span>🌬️</span>
              <span>Pollution</span>
            </label>
            <span className="text-xs text-slate-400">{pollutionLevel} AQI</span>
          </div>
          <input
            type="range"
            min="0"
            max="300"
            value={pollutionLevel}
            onChange={(e) => setPollutionLevel(Number(e.target.value))}
            className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer slider-green"
          />
          <div className="text-xs text-slate-400 flex justify-between">
            <span>Clean</span>
            <span>Hazardous</span>
          </div>
        </div>

        {/* Crowd Size */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium text-yellow-300 flex items-center space-x-2">
              <span>👥</span>
              <span>Crowd</span>
            </label>
            <span className="text-xs text-slate-400">{crowdSize}/m²</span>
          </div>
          <input
            type="range"
            min="0"
            max="15"
            value={crowdSize}
            onChange={(e) => setCrowdSize(Number(e.target.value))}
            className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer slider-yellow"
          />
          <div className="text-xs text-slate-400 flex justify-between">
            <span>Sparse</span>
            <span>Dense</span>
          </div>
        </div>
      </div>

      {/* Control Buttons */}
      <div className="flex items-center justify-between mt-6 pt-4 border-t border-slate-700">
        <div className="text-xs text-slate-400">
          {activeSimulation ? (
            <span className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span>Simulation Active</span>
            </span>
          ) : (
            <span>No active simulation</span>
          )}
        </div>
        
        <div className="flex space-x-3">
          <button
            onClick={resetSimulation}
            className="px-4 py-2 bg-slate-700 hover:bg-slate-600 text-slate-300 rounded-lg text-sm font-medium transition-colors duration-200"
          >
            Reset
          </button>
          <button
            onClick={handleUpdateSimulation}
            className="px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white rounded-lg text-sm font-medium transition-all duration-200"
          >
            Apply Changes
          </button>
        </div>
      </div>
    </div>
  );
}
