import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";
import { authTables } from "@convex-dev/auth/server";

const applicationTables = {
  // Traffic Intelligence Data
  trafficData: defineTable({
    sensorId: v.string(),
    location: v.object({
      lat: v.number(),
      lng: v.number(),
      name: v.string(),
    }),
    vehicleCount: v.number(),
    avgSpeed: v.number(),
    congestionLevel: v.number(), // 0-100
    timestamp: v.number(),
    predictedCongestion: v.optional(v.number()),
  }).index("by_timestamp", ["timestamp"])
    .index("by_sensor", ["sensorId"]),

  // Flood Risk Monitoring
  floodData: defineTable({
    zoneId: v.string(),
    location: v.object({
      lat: v.number(),
      lng: v.number(),
      name: v.string(),
    }),
    rainfallIntensity: v.number(), // mm/hour
    drainageCapacity: v.number(),
    waterLevel: v.number(),
    floodRisk: v.number(), // 0-100
    timestamp: v.number(),
    predictedRisk: v.optional(v.number()),
  }).index("by_timestamp", ["timestamp"])
    .index("by_zone", ["zoneId"]),

  // Air Quality Monitoring
  airQualityData: defineTable({
    stationId: v.string(),
    location: v.object({
      lat: v.number(),
      lng: v.number(),
      name: v.string(),
    }),
    aqi: v.number(),
    pm25: v.number(),
    pm10: v.number(),
    no2: v.number(),
    o3: v.number(),
    timestamp: v.number(),
    predictedAqi: v.optional(v.number()),
    healthAdvisory: v.optional(v.string()),
  }).index("by_timestamp", ["timestamp"])
    .index("by_station", ["stationId"]),

  // Energy Grid Data
  energyData: defineTable({
    gridId: v.string(),
    location: v.object({
      lat: v.number(),
      lng: v.number(),
      name: v.string(),
    }),
    consumption: v.number(), // kWh
    efficiency: v.number(), // 0-100
    streetlightStatus: v.number(), // 0-100 brightness
    co2Reduction: v.number(),
    timestamp: v.number(),
    optimizedConsumption: v.optional(v.number()),
  }).index("by_timestamp", ["timestamp"])
    .index("by_grid", ["gridId"]),

  // Crowd Density Monitoring
  crowdData: defineTable({
    cameraId: v.string(),
    location: v.object({
      lat: v.number(),
      lng: v.number(),
      name: v.string(),
    }),
    crowdDensity: v.number(), // people per sq meter
    riskLevel: v.number(), // 0-100
    anomalyDetected: v.boolean(),
    timestamp: v.number(),
    alertMessage: v.optional(v.string()),
  }).index("by_timestamp", ["timestamp"])
    .index("by_camera", ["cameraId"]),

  // City Risk Index
  cityRiskIndex: defineTable({
    overallRisk: v.number(), // 0-100
    trafficRisk: v.number(),
    floodRisk: v.number(),
    airQualityRisk: v.number(),
    energyRisk: v.number(),
    crowdRisk: v.number(),
    riskLevel: v.string(), // "Safe", "Moderate", "Critical"
    aiExplanation: v.string(),
    recommendations: v.array(v.string()),
    timestamp: v.number(),
  }).index("by_timestamp", ["timestamp"]),

  // Simulation Scenarios
  simulations: defineTable({
    name: v.string(),
    type: v.string(), // "weather", "event", "emergency"
    parameters: v.object({
      rainfall: v.optional(v.number()),
      trafficMultiplier: v.optional(v.number()),
      pollutionLevel: v.optional(v.number()),
      crowdSize: v.optional(v.number()),
    }),
    results: v.optional(v.object({
      predictedRisk: v.number(),
      impactAreas: v.array(v.string()),
      timeToImpact: v.number(),
    })),
    timestamp: v.number(),
    isActive: v.boolean(),
  }).index("by_timestamp", ["timestamp"])
    .index("by_active", ["isActive"]),

  // AI Predictions Log
  predictions: defineTable({
    type: v.string(), // "traffic", "flood", "air", "energy", "crowd"
    location: v.string(),
    prediction: v.number(),
    confidence: v.number(),
    explanation: v.string(),
    timestamp: v.number(),
    actualValue: v.optional(v.number()),
  }).index("by_timestamp", ["timestamp"])
    .index("by_type", ["type"]),
};

export default defineSchema({
  ...authTables,
  ...applicationTables,
});
