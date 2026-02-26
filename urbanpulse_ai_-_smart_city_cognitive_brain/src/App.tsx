import { Authenticated, Unauthenticated, useQuery, useMutation } from "convex/react";
import { api } from "../convex/_generated/api";
import { SignInForm } from "./SignInForm";
import { SignOutButton } from "./SignOutButton";
import { Toaster } from "sonner";
import { useState, useEffect } from "react";
import Dashboard from "./components/Dashboard";
import CityMap from "./components/CityMap";
import RiskMeter from "./components/RiskMeter";
import SimulationControls from "./components/SimulationControls";
import PredictionPanel from "./components/PredictionPanel";
import WhatIfSimulator from "./components/WhatIfSimulator";
import PresentationMode from "./components/PresentationMode";

export default function App() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [isPresentationMode, setIsPresentationMode] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      {isPresentationMode ? (
        <PresentationMode onExit={() => setIsPresentationMode(false)} />
      ) : (
        <>
          <header className="sticky top-0 z-50 bg-slate-900/90 backdrop-blur-sm border-b border-cyan-500/20">
            <div className="flex justify-between items-center px-6 py-4">
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold text-sm">🌆</span>
                  </div>
                  <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                    UrbanPulse AI
                  </h1>
                </div>
                <div className="hidden md:flex items-center space-x-1 text-xs text-cyan-300">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  <span>Cognitive Brain Active</span>
                </div>
              </div>
              
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => setIsPresentationMode(true)}
                  className="px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all duration-200 text-sm font-medium"
                >
                  🎤 Presentation Mode
                </button>
                <SignOutButton />
              </div>
            </div>
            
            <nav className="px-6 pb-4">
              <div className="flex space-x-1">
                {[
                  { id: "dashboard", label: "🏙️ Dashboard", icon: "📊" },
                  { id: "map", label: "🗺️ City Map", icon: "🌍" },
                  { id: "predictions", label: "🔮 AI Predictions", icon: "🤖" },
                  { id: "simulation", label: "⚡ What-If Engine", icon: "🧪" },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                      activeTab === tab.id
                        ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/30"
                        : "text-slate-400 hover:text-cyan-300 hover:bg-slate-800/50"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </nav>
          </header>

          <main className="flex-1">
            <Authenticated>
              <Content activeTab={activeTab} />
            </Authenticated>
            <Unauthenticated>
              <div className="flex items-center justify-center min-h-[80vh]">
                <div className="w-full max-w-md mx-auto p-8">
                  <div className="text-center mb-8">
                    <h2 className="text-4xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent mb-4">
                      Access UrbanPulse AI
                    </h2>
                    <p className="text-slate-400 text-lg">
                      Sign in to access the smart city cognitive brain
                    </p>
                  </div>
                  <SignInForm />
                </div>
              </div>
            </Unauthenticated>
          </main>
        </>
      )}
      <Toaster />
    </div>
  );
}

function Content({ activeTab }: { activeTab: string }) {
  const cityOverview = useQuery(api.smartCity.getCityOverview);
  const generateData = useMutation(api.smartCity.generateSimulatedData);
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    if (!isInitialized && cityOverview?.traffic?.length === 0) {
      generateData().then(() => setIsInitialized(true));
    }
  }, [cityOverview, generateData, isInitialized]);

  if (!cityOverview) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-cyan-500/30 border-t-cyan-500 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-cyan-300 text-lg">Initializing UrbanPulse AI...</p>
          <p className="text-slate-400 text-sm mt-2">Connecting to city sensors</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      {/* City Risk Index - Always visible */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-1">
          <RiskMeter riskIndex={cityOverview.riskIndex} />
        </div>
        <div className="lg:col-span-3">
          <SimulationControls />
        </div>
      </div>

      {/* Tab Content */}
      {activeTab === "dashboard" && <Dashboard cityOverview={cityOverview} />}
      {activeTab === "map" && <CityMap cityOverview={cityOverview} />}
      {activeTab === "predictions" && <PredictionPanel />}
      {activeTab === "simulation" && <WhatIfSimulator />}
    </div>
  );
}
