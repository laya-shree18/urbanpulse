import { useQuery, useAction } from "convex/react";
import { api } from "../../convex/_generated/api";
import { useState } from "react";

export default function PredictionPanel() {
  const [selectedType, setSelectedType] = useState("traffic");
  const historicalData = useQuery(api.smartCity.getHistoricalData, { type: selectedType, hours: 24 });
  const generatePredictions = useAction(api.aiPredictions.generatePredictions);
  const [predictions, setPredictions] = useState<any[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGeneratePredictions = async () => {
    if (!historicalData) return;
    
    setIsGenerating(true);
    try {
      const result = await generatePredictions({
        type: selectedType,
        historicalData,
      });
      setPredictions(result);
    } catch (error) {
      console.error("Error generating predictions:", error);
    } finally {
      setIsGenerating(false);
    }
  };

  const predictionTypes = [
    { id: "traffic", label: "Traffic Flow", icon: "🚗", color: "blue" },
    { id: "flood", label: "Flood Risk", icon: "🌊", color: "cyan" },
    { id: "airQuality", label: "Air Quality", icon: "🌬️", color: "green" },
    { id: "energy", label: "Energy Grid", icon: "⚡", color: "purple" },
    { id: "crowd", label: "Crowd Density", icon: "👥", color: "yellow" },
  ];

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 80) return "text-green-400";
    if (confidence >= 60) return "text-yellow-400";
    return "text-red-400";
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-cyan-500/20 p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
              <span className="text-white text-sm">🔮</span>
            </div>
            <h3 className="text-lg font-semibold text-white">AI Prediction Engine</h3>
          </div>
          
          <div className="flex items-center space-x-2 text-xs text-purple-300">
            <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse"></div>
            <span>Neural Network Active</span>
          </div>
        </div>

        {/* Prediction Type Selector */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-6">
          {predictionTypes.map((type) => (
            <button
              key={type.id}
              onClick={() => setSelectedType(type.id)}
              className={`p-3 rounded-lg border transition-all duration-200 ${
                selectedType === type.id
                  ? `border-${type.color}-500 bg-${type.color}-500/20 text-${type.color}-300`
                  : "border-slate-600 bg-slate-700/50 text-slate-400 hover:border-slate-500"
              }`}
            >
              <div className="text-lg mb-1">{type.icon}</div>
              <div className="text-xs font-medium">{type.label}</div>
            </button>
          ))}
        </div>

        {/* Generate Button */}
        <div className="flex justify-center">
          <button
            onClick={handleGeneratePredictions}
            disabled={isGenerating || !historicalData}
            className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 disabled:from-slate-600 disabled:to-slate-600 text-white rounded-lg font-medium transition-all duration-200 flex items-center space-x-2"
          >
            {isGenerating ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                <span>Generating Predictions...</span>
              </>
            ) : (
              <>
                <span>🤖</span>
                <span>Generate AI Predictions</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Predictions Results */}
      {predictions.length > 0 && (
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-cyan-500/20 p-6">
          <h4 className="text-lg font-semibold text-white mb-4">
            Prediction Results for {predictionTypes.find(t => t.id === selectedType)?.label}
          </h4>
          
          <div className="space-y-4">
            {predictions.map((prediction, index) => (
              <div key={index} className="bg-slate-900/50 rounded-lg p-4 border border-slate-700">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <span className="text-lg">{predictionTypes.find(t => t.id === selectedType)?.icon}</span>
                    <div>
                      <h5 className="font-medium text-white">{prediction.location}</h5>
                      <p className="text-xs text-slate-400">Prediction Target</p>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <div className="text-xl font-bold text-cyan-400">
                      {Math.round(prediction.prediction)}
                      {selectedType === "traffic" && "%"}
                      {selectedType === "flood" && "%"}
                      {selectedType === "airQuality" && " AQI"}
                      {selectedType === "energy" && "%"}
                      {selectedType === "crowd" && "%"}
                    </div>
                    <div className={`text-xs ${getConfidenceColor(prediction.confidence)}`}>
                      {Math.round(prediction.confidence)}% confidence
                    </div>
                  </div>
                </div>
                
                <div className="bg-slate-800/50 rounded p-3">
                  <div className="flex items-center space-x-2 mb-2">
                    <span className="text-xs">🤖</span>
                    <span className="text-xs font-medium text-cyan-300">AI Analysis</span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {prediction.explanation}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Historical Data Visualization */}
      {historicalData && historicalData.length > 0 && (
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-cyan-500/20 p-6">
          <h4 className="text-lg font-semibold text-white mb-4">Historical Data Trends</h4>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-400">
                {historicalData.length}
              </div>
              <div className="text-slate-400">Data Points</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-400">
                {new Date(Math.max(...historicalData.map(d => d.timestamp))).toLocaleDateString()}
              </div>
              <div className="text-slate-400">Latest Update</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-400">
                24h
              </div>
              <div className="text-slate-400">Time Range</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
