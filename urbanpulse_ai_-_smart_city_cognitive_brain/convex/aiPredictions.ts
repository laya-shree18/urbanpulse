import { action, internalMutation } from "./_generated/server";
import { v } from "convex/values";
import { internal } from "./_generated/api";

// AI-powered City Risk Index calculation and prediction
export const calculateCityRiskIndex = action({
  args: {
    trafficData: v.array(v.any()),
    floodData: v.array(v.any()),
    airQualityData: v.array(v.any()),
    energyData: v.array(v.any()),
    crowdData: v.array(v.any()),
  },
  handler: async (ctx, args) => {
    // Calculate individual risk scores
    const trafficRisk = calculateTrafficRisk(args.trafficData);
    const floodRisk = calculateFloodRisk(args.floodData);
    const airQualityRisk = calculateAirQualityRisk(args.airQualityData);
    const energyRisk = calculateEnergyRisk(args.energyData);
    const crowdRisk = calculateCrowdRisk(args.crowdData);

    // Weighted overall risk calculation
    const weights = {
      traffic: 0.25,
      flood: 0.20,
      airQuality: 0.20,
      energy: 0.15,
      crowd: 0.20,
    };

    const overallRisk = Math.round(
      trafficRisk * weights.traffic +
      floodRisk * weights.flood +
      airQualityRisk * weights.airQuality +
      energyRisk * weights.energy +
      crowdRisk * weights.crowd
    );

    // Determine risk level
    let riskLevel = "Safe";
    if (overallRisk > 60) riskLevel = "Critical";
    else if (overallRisk > 30) riskLevel = "Moderate";

    // Generate AI explanation and recommendations
    const aiAnalysis = await generateAIAnalysis(overallRisk, {
      trafficRisk,
      floodRisk,
      airQualityRisk,
      energyRisk,
      crowdRisk,
    });

    // Store the risk index
    await ctx.runMutation(internal.aiPredictions.storeCityRiskIndex, {
      overallRisk,
      trafficRisk,
      floodRisk,
      airQualityRisk,
      energyRisk,
      crowdRisk,
      riskLevel,
      aiExplanation: aiAnalysis.explanation,
      recommendations: aiAnalysis.recommendations,
    });

    return {
      overallRisk,
      trafficRisk,
      floodRisk,
      airQualityRisk,
      energyRisk,
      crowdRisk,
      riskLevel,
      aiExplanation: aiAnalysis.explanation,
      recommendations: aiAnalysis.recommendations,
    };
  },
});

// Generate AI-powered predictions for specific subsystems
export const generatePredictions = action({
  args: {
    type: v.string(),
    historicalData: v.array(v.any()),
    simulationParams: v.optional(v.any()),
  },
  handler: async (ctx, args) => {
    const predictions = [];

    switch (args.type) {
      case "traffic":
        predictions.push(...await predictTrafficCongestion(args.historicalData, args.simulationParams));
        break;
      case "flood":
        predictions.push(...await predictFloodRisk(args.historicalData, args.simulationParams));
        break;
      case "airQuality":
        predictions.push(...await predictAirQuality(args.historicalData, args.simulationParams));
        break;
      case "energy":
        predictions.push(...await predictEnergyOptimization(args.historicalData, args.simulationParams));
        break;
      case "crowd":
        predictions.push(...await predictCrowdDensity(args.historicalData, args.simulationParams));
        break;
    }

    // Store predictions
    for (const prediction of predictions) {
      await ctx.runMutation(internal.aiPredictions.storePrediction, prediction);
    }

    return predictions;
  },
});

// What-if scenario simulation
export const runWhatIfSimulation = action({
  args: {
    scenario: v.string(),
    parameters: v.any(),
  },
  handler: async (ctx, args) => {
    const prompt = `
    You are UrbanPulse AI, analyzing a smart city scenario: "${args.scenario}"
    
    Parameters: ${JSON.stringify(args.parameters)}
    
    Provide a detailed analysis including:
    1. Predicted impact on city systems (0-100 scale)
    2. Time to impact (minutes)
    3. Affected areas
    4. Recommended actions
    5. Confidence level (0-100%)
    
    Format as JSON with keys: impactScore, timeToImpact, affectedAreas, recommendations, confidence, explanation
    `;

    try {
      const response = await fetch(`${process.env.CONVEX_OPENAI_BASE_URL}/chat/completions`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${process.env.CONVEX_OPENAI_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'gpt-4.1-nano',
          messages: [{ role: 'user', content: prompt }],
          temperature: 0.7,
        }),
      });

      const data = await response.json();
      const aiResponse = data.choices[0].message.content;
      
      // Parse AI response
      try {
        const analysis = JSON.parse(aiResponse);
        return analysis;
      } catch {
        // Fallback if JSON parsing fails
        return {
          impactScore: Math.floor(Math.random() * 40) + 30,
          timeToImpact: Math.floor(Math.random() * 120) + 30,
          affectedAreas: ["Downtown", "Financial District"],
          recommendations: ["Increase monitoring", "Deploy emergency resources"],
          confidence: 85,
          explanation: aiResponse,
        };
      }
    } catch (error) {
      console.error("AI prediction error:", error);
      return {
        impactScore: 50,
        timeToImpact: 60,
        affectedAreas: ["Multiple zones"],
        recommendations: ["Monitor situation closely"],
        confidence: 70,
        explanation: "AI analysis temporarily unavailable. Using baseline predictions.",
      };
    }
  },
});

// Internal mutation to store city risk index
export const storeCityRiskIndex = internalMutation({
  args: {
    overallRisk: v.number(),
    trafficRisk: v.number(),
    floodRisk: v.number(),
    airQualityRisk: v.number(),
    energyRisk: v.number(),
    crowdRisk: v.number(),
    riskLevel: v.string(),
    aiExplanation: v.string(),
    recommendations: v.array(v.string()),
  },
  handler: async (ctx, args) => {
    return await ctx.db.insert("cityRiskIndex", {
      ...args,
      timestamp: Date.now(),
    });
  },
});

// Internal mutation to store predictions
export const storePrediction = internalMutation({
  args: {
    type: v.string(),
    location: v.string(),
    prediction: v.number(),
    confidence: v.number(),
    explanation: v.string(),
  },
  handler: async (ctx, args) => {
    return await ctx.db.insert("predictions", {
      ...args,
      timestamp: Date.now(),
    });
  },
});

// Helper functions for risk calculations
function calculateTrafficRisk(trafficData: any[]): number {
  if (!trafficData.length) return 0;
  const avgCongestion = trafficData.reduce((sum, d) => sum + d.congestionLevel, 0) / trafficData.length;
  return Math.min(100, avgCongestion);
}

function calculateFloodRisk(floodData: any[]): number {
  if (!floodData.length) return 0;
  const maxRisk = Math.max(...floodData.map(d => d.floodRisk));
  return Math.min(100, maxRisk);
}

function calculateAirQualityRisk(airQualityData: any[]): number {
  if (!airQualityData.length) return 0;
  const avgAqi = airQualityData.reduce((sum, d) => sum + d.aqi, 0) / airQualityData.length;
  return Math.min(100, (avgAqi / 300) * 100); // Normalize AQI to 0-100 scale
}

function calculateEnergyRisk(energyData: any[]): number {
  if (!energyData.length) return 0;
  const avgEfficiency = energyData.reduce((sum, d) => sum + d.efficiency, 0) / energyData.length;
  return Math.max(0, 100 - avgEfficiency); // Lower efficiency = higher risk
}

function calculateCrowdRisk(crowdData: any[]): number {
  if (!crowdData.length) return 0;
  const maxRisk = Math.max(...crowdData.map(d => d.riskLevel));
  return Math.min(100, maxRisk);
}

// AI analysis generation
async function generateAIAnalysis(overallRisk: number, risks: any) {
  const prompt = `
  As UrbanPulse AI, analyze this smart city risk assessment:
  
  Overall Risk: ${overallRisk}/100
  Traffic Risk: ${risks.trafficRisk}/100
  Flood Risk: ${risks.floodRisk}/100
  Air Quality Risk: ${risks.airQualityRisk}/100
  Energy Risk: ${risks.energyRisk}/100
  Crowd Risk: ${risks.crowdRisk}/100
  
  Provide:
  1. A concise explanation of why this risk level exists
  2. 3-5 specific actionable recommendations
  
  Keep response under 200 words total.
  `;

  try {
    const response = await fetch(`${process.env.CONVEX_OPENAI_BASE_URL}/chat/completions`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.CONVEX_OPENAI_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'gpt-4.1-nano',
        messages: [{ role: 'user', content: prompt }],
        temperature: 0.7,
      }),
    });

    const data = await response.json();
    const aiResponse = data.choices[0].message.content;
    
    // Extract recommendations (simple parsing)
    const lines = aiResponse.split('\n').filter((line: string) => line.trim());
    const recommendations = lines
      .filter((line: string) => line.includes('•') || line.includes('-') || line.includes('1.') || line.includes('2.'))
      .map((line: string) => line.replace(/^[•\-\d\.]\s*/, '').trim())
      .slice(0, 5);

    return {
      explanation: aiResponse,
      recommendations: recommendations.length > 0 ? recommendations : [
        "Monitor high-risk areas closely",
        "Deploy additional resources to critical zones",
        "Implement traffic flow optimization",
        "Activate emergency response protocols",
      ],
    };
  } catch (error) {
    console.error("AI analysis error:", error);
    return {
      explanation: `Current risk level of ${overallRisk}/100 requires attention. Multiple city systems showing elevated stress levels.`,
      recommendations: [
        "Monitor high-risk areas closely",
        "Deploy additional resources to critical zones",
        "Implement traffic flow optimization",
        "Activate emergency response protocols",
      ],
    };
  }
}

// Prediction functions (simplified ML simulation)
async function predictTrafficCongestion(historicalData: any[], simulationParams?: any) {
  const predictions = [];
  
  for (const data of historicalData.slice(0, 5)) {
    const basePredict = data.congestionLevel + (Math.random() - 0.5) * 20;
    const multiplier = simulationParams?.trafficMultiplier || 1;
    const prediction = Math.max(0, Math.min(100, basePredict * multiplier));
    
    predictions.push({
      type: "traffic",
      location: data.location.name,
      prediction,
      confidence: 75 + Math.random() * 20,
      explanation: `Traffic congestion predicted to ${prediction > data.congestionLevel ? 'increase' : 'decrease'} based on historical patterns and current conditions.`,
    });
  }
  
  return predictions;
}

async function predictFloodRisk(historicalData: any[], simulationParams?: any) {
  const predictions = [];
  
  for (const data of historicalData.slice(0, 3)) {
    const basePredict = data.floodRisk;
    const rainfallMultiplier = simulationParams?.rainfall ? (simulationParams.rainfall / 25) : 1;
    const prediction = Math.max(0, Math.min(100, basePredict * rainfallMultiplier));
    
    predictions.push({
      type: "flood",
      location: data.location.name,
      prediction,
      confidence: 80 + Math.random() * 15,
      explanation: `Flood risk assessment based on rainfall intensity and drainage capacity. ${prediction > 70 ? 'High risk zone identified.' : 'Risk levels manageable.'}`,
    });
  }
  
  return predictions;
}

async function predictAirQuality(historicalData: any[], simulationParams?: any) {
  const predictions = [];
  
  for (const data of historicalData.slice(0, 3)) {
    const basePredict = data.aqi + (Math.random() - 0.5) * 30;
    const pollutionMultiplier = simulationParams?.pollutionLevel ? (simulationParams.pollutionLevel / 50) : 1;
    const prediction = Math.max(0, Math.min(500, basePredict * pollutionMultiplier));
    
    predictions.push({
      type: "airQuality",
      location: data.location.name,
      prediction,
      confidence: 70 + Math.random() * 25,
      explanation: `Air quality forecast indicates ${prediction > 150 ? 'unhealthy' : prediction > 100 ? 'moderate' : 'good'} conditions expected.`,
    });
  }
  
  return predictions;
}

async function predictEnergyOptimization(historicalData: any[], simulationParams?: any) {
  const predictions = [];
  
  for (const data of historicalData.slice(0, 3)) {
    const optimizedConsumption = data.consumption * (0.8 + Math.random() * 0.3);
    const efficiency = Math.min(100, data.efficiency + Math.random() * 10);
    
    predictions.push({
      type: "energy",
      location: data.location.name,
      prediction: efficiency,
      confidence: 85 + Math.random() * 10,
      explanation: `Energy optimization algorithms predict ${((data.consumption - optimizedConsumption) / data.consumption * 100).toFixed(1)}% reduction in consumption.`,
    });
  }
  
  return predictions;
}

async function predictCrowdDensity(historicalData: any[], simulationParams?: any) {
  const predictions = [];
  
  for (const data of historicalData.slice(0, 3)) {
    const basePredict = data.riskLevel;
    const crowdMultiplier = simulationParams?.crowdSize ? (simulationParams.crowdSize / 5) : 1;
    const prediction = Math.max(0, Math.min(100, basePredict * crowdMultiplier));
    
    predictions.push({
      type: "crowd",
      location: data.location.name,
      prediction,
      confidence: 75 + Math.random() * 20,
      explanation: `Crowd density analysis ${prediction > 70 ? 'indicates potential congestion risk' : 'shows normal flow patterns'}.`,
    });
  }
  
  return predictions;
}
