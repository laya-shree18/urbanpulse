import { useState } from "react";
import { useAction } from "convex/react";
import { api } from "../../convex/_generated/api";

export default function WhatIfSimulator() {
  const [scenario, setScenario] = useState("");
  const [parameters, setParameters] = useState({
    severity: 50,
    duration: 60,
    affectedArea: "downtown",
  });
  const [simulation, setSimulation] = useState<any>(null);
  const [isRunning, setIsRunning] = useState(false);
  
  const runSimulation = useAction(api.aiPredictions.runWhatIfSimulation);

  const predefinedScenarios = [
    {
      id: "heavy_rain",
      title: "Heavy Rainfall Event",
      description: "Simulate impact of intense rainfall on city systems",
      icon: "🌧️",
      defaultParams: { severity: 80, duration: 120, affectedArea: "citywide" }
    },
    {
      id: "traffic_incident",
      title: "Major Traffic Incident",
      description: "Highway closure affecting traffic flow",
      icon: "🚧",
      defaultParams: { severity: 70, duration: 90, affectedArea: "highway" }
    },
    {
      id: "air_pollution",
      title: "Air Quality Emergency",
      description: "Industrial pollution spike scenario",
      icon: "🏭",
      defaultParams: { severity: 90, duration: 180, affectedArea: "industrial" }
    },
    {
      id: "power_outage",
      title: "Grid Power Outage",
      description: "Electrical grid failure simulation",
      icon: "⚡",
      defaultParams: { severity: 85, duration: 240, affectedArea: "residential" }
    },
    {
      id: "crowd_event",
      title: "Large Crowd Gathering",
      description: "Major event causing crowd density issues",
      icon: "🎉",
      defaultParams: { severity: 60, duration: 300, affectedArea: "downtown" }
    },
  ];

  const handleRunSimulation = async () => {
    if (!scenario) return;
    
    setIsRunning(true);
    try {
      const result = await runSimulation({
        scenario,
        parameters,
      });
      setSimulation(result);
    } catch (error) {
      console.error("Simulation error:", error);
    } finally {
      setIsRunning(false);
    }
  };

  const selectScenario = (scenarioData: any) => {
    setScenario(scenarioData.title);
    setParameters(scenarioData.defaultParams);
  };

  const getImpactColor = (impact: number) => {
    if (impact <= 30) return "text-green-400";
    if (impact <= 60) return "text-yellow-400";
    return "text-red-400";
  };

  const getImpactBg = (impact: number) => {
    if (impact <= 30) return "from-green-500/20 to-green-600/20 border-green-500/30";
    if (impact <= 60) return "from-yellow-500/20 to-yellow-600/20 border-yellow-500/30";
    return "from-red-500/20 to-red-600/20 border-red-500/30";
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-cyan-500/20 p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-r from-orange-500 to-red-500 rounded-lg flex items-center justify-center">
              <span className="text-white text-sm">🧪</span>
            </div>
            <h3 className="text-lg font-semibold text-white">What-If Scenario Engine</h3>
          </div>
          
          <div className="flex items-center space-x-2 text-xs text-orange-300">
            <div className="w-2 h-2 bg-orange-400 rounded-full animate-pulse"></div>
            <span>Simulation Ready</span>
          </div>
        </div>

        {/* Predefined Scenarios */}
        <div className="mb-6">
          <h4 className="text-sm font-medium text-cyan-300 mb-3">Select Scenario</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {predefinedScenarios.map((scenarioData) => (
              <button
                key={scenarioData.id}
                onClick={() => selectScenario(scenarioData)}
                className={`p-4 rounded-lg border transition-all duration-200 text-left ${
                  scenario === scenarioData.title
                    ? "border-orange-500 bg-orange-500/20 text-orange-300"
                    : "border-slate-600 bg-slate-700/50 text-slate-300 hover:border-slate-500"
                }`}
              >
                <div className="flex items-center space-x-3 mb-2">
                  <span className="text-xl">{scenarioData.icon}</span>
                  <h5 className="font-medium">{scenarioData.title}</h5>
                </div>
                <p className="text-xs text-slate-400">{scenarioData.description}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Custom Scenario Input */}
        <div className="mb-6">
          <h4 className="text-sm font-medium text-cyan-300 mb-3">Custom Scenario</h4>
          <textarea
            value={scenario}
            onChange={(e) => setScenario(e.target.value)}
            placeholder="Describe your custom scenario (e.g., 'Major earthquake affecting downtown infrastructure')"
            className="w-full p-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:border-cyan-500 focus:outline-none resize-none"
            rows={3}
          />
        </div>

        {/* Parameters */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium text-cyan-300">Severity</label>
              <span className="text-xs text-slate-400">{parameters.severity}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={parameters.severity}
              onChange={(e) => setParameters({...parameters, severity: Number(e.target.value)})}
              className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer"
            />
            <div className="text-xs text-slate-400 flex justify-between">
              <span>Minor</span>
              <span>Catastrophic</span>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium text-cyan-300">Duration</label>
              <span className="text-xs text-slate-400">{parameters.duration} min</span>
            </div>
            <input
              type="range"
              min="15"
              max="480"
              value={parameters.duration}
              onChange={(e) => setParameters({...parameters, duration: Number(e.target.value)})}
              className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer"
            />
            <div className="text-xs text-slate-400 flex justify-between">
              <span>15 min</span>
              <span>8 hours</span>
            </div>
          </div>

          <div className="space-y-3">
            <label className="text-sm font-medium text-cyan-300">Affected Area</label>
            <select
              value={parameters.affectedArea}
              onChange={(e) => setParameters({...parameters, affectedArea: e.target.value})}
              className="w-full p-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:border-cyan-500 focus:outline-none"
            >
              <option value="downtown">Downtown</option>
              <option value="residential">Residential Areas</option>
              <option value="industrial">Industrial Zone</option>
              <option value="highway">Highway Network</option>
              <option value="citywide">Citywide</option>
            </select>
          </div>
        </div>

        {/* Run Simulation Button */}
        <div className="flex justify-center">
          <button
            onClick={handleRunSimulation}
            disabled={isRunning || !scenario}
            className="px-6 py-3 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 disabled:from-slate-600 disabled:to-slate-600 text-white rounded-lg font-medium transition-all duration-200 flex items-center space-x-2"
          >
            {isRunning ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                <span>Running Simulation...</span>
              </>
            ) : (
              <>
                <span>🧪</span>
                <span>Run What-If Simulation</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Simulation Results */}
      {simulation && (
        <div className={`bg-gradient-to-br ${getImpactBg(simulation.impactScore)} backdrop-blur-sm rounded-xl border p-6`}>
          <div className="flex items-center space-x-3 mb-6">
            <div className="w-8 h-8 bg-gradient-to-r from-orange-500 to-red-500 rounded-lg flex items-center justify-center">
              <span className="text-white text-sm">📊</span>
            </div>
            <h3 className="text-lg font-semibold text-white">Simulation Results</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
            <div className="text-center">
              <div className={`text-3xl font-bold ${getImpactColor(simulation.impactScore)}`}>
                {simulation.impactScore}/100
              </div>
              <div className="text-slate-300 text-sm">Impact Score</div>
            </div>
            
            <div className="text-center">
              <div className="text-3xl font-bold text-cyan-400">
                {simulation.timeToImpact}
              </div>
              <div className="text-slate-300 text-sm">Minutes to Impact</div>
            </div>
            
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-400">
                {simulation.affectedAreas?.length || 0}
              </div>
              <div className="text-slate-300 text-sm">Affected Areas</div>
            </div>
            
            <div className="text-center">
              <div className="text-3xl font-bold text-green-400">
                {simulation.confidence}%
              </div>
              <div className="text-slate-300 text-sm">Confidence</div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="text-cyan-300 font-medium mb-3">Affected Areas</h4>
              <div className="space-y-2">
                {simulation.affectedAreas?.map((area: string, index: number) => (
                  <div key={index} className="flex items-center space-x-2 text-sm">
                    <div className={`w-2 h-2 rounded-full ${getImpactColor(simulation.impactScore).replace('text-', 'bg-')}`}></div>
                    <span className="text-slate-300">{area}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div>
              <h4 className="text-cyan-300 font-medium mb-3">Recommended Actions</h4>
              <div className="space-y-2">
                {simulation.recommendations?.map((rec: string, index: number) => (
                  <div key={index} className="flex items-start space-x-2 text-sm">
                    <span className="text-cyan-400 mt-1">•</span>
                    <span className="text-slate-300">{rec}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {simulation.explanation && (
            <div className="mt-6 pt-4 border-t border-slate-700">
              <h4 className="text-cyan-300 font-medium mb-2">AI Analysis</h4>
              <p className="text-slate-300 text-sm leading-relaxed">
                {simulation.explanation}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
