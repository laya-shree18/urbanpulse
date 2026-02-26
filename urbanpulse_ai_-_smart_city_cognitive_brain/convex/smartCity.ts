import { query, mutation, action } from "./_generated/server";
import { v } from "convex/values";
import { api } from "./_generated/api";

// Generate simulated smart city data
export const generateSimulatedData = mutation({
  args: {},
  handler: async (ctx) => {
    const now = Date.now();
    
    // Generate traffic data for 10 sensors
    const trafficSensors = [
      { id: "T001", name: "Downtown Main St", lat: 40.7589, lng: -73.9851 },
      { id: "T002", name: "Highway 101 North", lat: 40.7614, lng: -73.9776 },
      { id: "T003", name: "Central Park West", lat: 40.7829, lng: -73.9654 },
      { id: "T004", name: "Brooklyn Bridge", lat: 40.7061, lng: -73.9969 },
      { id: "T005", name: "Times Square", lat: 40.7580, lng: -73.9855 },
    ];

    for (const sensor of trafficSensors) {
      const baseTraffic = Math.random() * 100;
      const timeOfDay = new Date().getHours();
      const rushHourMultiplier = (timeOfDay >= 7 && timeOfDay <= 9) || (timeOfDay >= 17 && timeOfDay <= 19) ? 1.5 : 1;
      
      await ctx.db.insert("trafficData", {
        sensorId: sensor.id,
        location: { lat: sensor.lat, lng: sensor.lng, name: sensor.name },
        vehicleCount: Math.floor(baseTraffic * rushHourMultiplier),
        avgSpeed: Math.max(10, 60 - (baseTraffic * rushHourMultiplier * 0.5)),
        congestionLevel: Math.min(100, baseTraffic * rushHourMultiplier),
        timestamp: now,
      });
    }

    // Generate flood monitoring data
    const floodZones = [
      { id: "F001", name: "Lower Manhattan", lat: 40.7074, lng: -74.0113 },
      { id: "F002", name: "Queens Waterfront", lat: 40.7282, lng: -73.7949 },
      { id: "F003", name: "Staten Island Coast", lat: 40.5795, lng: -74.1502 },
    ];

    for (const zone of floodZones) {
      const rainfall = Math.random() * 50; // mm/hour
      const drainageCapacity = 30 + Math.random() * 20;
      const floodRisk = Math.max(0, Math.min(100, (rainfall / drainageCapacity) * 100));
      
      await ctx.db.insert("floodData", {
        zoneId: zone.id,
        location: { lat: zone.lat, lng: zone.lng, name: zone.name },
        rainfallIntensity: rainfall,
        drainageCapacity,
        waterLevel: Math.random() * 10,
        floodRisk,
        timestamp: now,
      });
    }

    // Generate air quality data
    const aqiStations = [
      { id: "A001", name: "Manhattan Central", lat: 40.7831, lng: -73.9712 },
      { id: "A002", name: "Brooklyn Heights", lat: 40.6962, lng: -73.9441 },
      { id: "A003", name: "Queens Industrial", lat: 40.7282, lng: -73.7949 },
    ];

    for (const station of aqiStations) {
      const baseAqi = 50 + Math.random() * 100;
      
      await ctx.db.insert("airQualityData", {
        stationId: station.id,
        location: { lat: station.lat, lng: station.lng, name: station.name },
        aqi: Math.floor(baseAqi),
        pm25: Math.random() * 50,
        pm10: Math.random() * 100,
        no2: Math.random() * 80,
        o3: Math.random() * 120,
        timestamp: now,
      });
    }

    // Generate energy grid data
    const energyGrids = [
      { id: "E001", name: "Financial District", lat: 40.7074, lng: -74.0113 },
      { id: "E002", name: "Midtown Grid", lat: 40.7549, lng: -73.9840 },
      { id: "E003", name: "Upper East Side", lat: 40.7736, lng: -73.9566 },
    ];

    for (const grid of energyGrids) {
      const baseConsumption = 1000 + Math.random() * 2000;
      const efficiency = 70 + Math.random() * 30;
      
      await ctx.db.insert("energyData", {
        gridId: grid.id,
        location: { lat: grid.lat, lng: grid.lng, name: grid.name },
        consumption: baseConsumption,
        efficiency,
        streetlightStatus: Math.random() * 100,
        co2Reduction: Math.random() * 500,
        timestamp: now,
      });
    }

    // Generate crowd density data
    const cameras = [
      { id: "C001", name: "Times Square Cam", lat: 40.7580, lng: -73.9855 },
      { id: "C002", name: "Central Park Cam", lat: 40.7829, lng: -73.9654 },
      { id: "C003", name: "Brooklyn Bridge Cam", lat: 40.7061, lng: -73.9969 },
    ];

    for (const camera of cameras) {
      const crowdDensity = Math.random() * 10; // people per sq meter
      const riskLevel = crowdDensity > 7 ? 80 + Math.random() * 20 : Math.random() * 50;
      
      await ctx.db.insert("crowdData", {
        cameraId: camera.id,
        location: { lat: camera.lat, lng: camera.lng, name: camera.name },
        crowdDensity,
        riskLevel,
        anomalyDetected: riskLevel > 70,
        timestamp: now,
      });
    }

    return { success: true, message: "Simulated data generated successfully" };
  },
});

// Get latest city overview data
export const getCityOverview = query({
  args: {},
  handler: async (ctx) => {
    const now = Date.now();
    const oneHourAgo = now - 60 * 60 * 1000;

    // Get latest data from each subsystem
    const latestTraffic = await ctx.db
      .query("trafficData")
      .withIndex("by_timestamp")
      .filter((q) => q.gte(q.field("timestamp"), oneHourAgo))
      .order("desc")
      .take(10);

    const latestFlood = await ctx.db
      .query("floodData")
      .withIndex("by_timestamp")
      .filter((q) => q.gte(q.field("timestamp"), oneHourAgo))
      .order("desc")
      .take(10);

    const latestAirQuality = await ctx.db
      .query("airQualityData")
      .withIndex("by_timestamp")
      .filter((q) => q.gte(q.field("timestamp"), oneHourAgo))
      .order("desc")
      .take(10);

    const latestEnergy = await ctx.db
      .query("energyData")
      .withIndex("by_timestamp")
      .filter((q) => q.gte(q.field("timestamp"), oneHourAgo))
      .order("desc")
      .take(10);

    const latestCrowd = await ctx.db
      .query("crowdData")
      .withIndex("by_timestamp")
      .filter((q) => q.gte(q.field("timestamp"), oneHourAgo))
      .order("desc")
      .take(10);

    const latestRiskIndex = await ctx.db
      .query("cityRiskIndex")
      .withIndex("by_timestamp")
      .order("desc")
      .first();

    return {
      traffic: latestTraffic,
      flood: latestFlood,
      airQuality: latestAirQuality,
      energy: latestEnergy,
      crowd: latestCrowd,
      riskIndex: latestRiskIndex,
      lastUpdated: now,
    };
  },
});

// Get historical data for predictions
export const getHistoricalData = query({
  args: { 
    type: v.string(),
    hours: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const now = Date.now();
    const hoursBack = args.hours || 24;
    const timeAgo = now - (hoursBack * 60 * 60 * 1000);

    switch (args.type) {
      case "traffic":
        return await ctx.db
          .query("trafficData")
          .withIndex("by_timestamp")
          .filter((q) => q.gte(q.field("timestamp"), timeAgo))
          .order("desc")
          .take(100);
      
      case "flood":
        return await ctx.db
          .query("floodData")
          .withIndex("by_timestamp")
          .filter((q) => q.gte(q.field("timestamp"), timeAgo))
          .order("desc")
          .take(100);
      
      case "airQuality":
        return await ctx.db
          .query("airQualityData")
          .withIndex("by_timestamp")
          .filter((q) => q.gte(q.field("timestamp"), timeAgo))
          .order("desc")
          .take(100);
      
      case "energy":
        return await ctx.db
          .query("energyData")
          .withIndex("by_timestamp")
          .filter((q) => q.gte(q.field("timestamp"), timeAgo))
          .order("desc")
          .take(100);
      
      case "crowd":
        return await ctx.db
          .query("crowdData")
          .withIndex("by_timestamp")
          .filter((q) => q.gte(q.field("timestamp"), timeAgo))
          .order("desc")
          .take(100);
      
      default:
        return [];
    }
  },
});

// Update simulation parameters
export const updateSimulation = mutation({
  args: {
    rainfall: v.optional(v.number()),
    trafficMultiplier: v.optional(v.number()),
    pollutionLevel: v.optional(v.number()),
    crowdSize: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    // Deactivate previous simulations
    const activeSimulations = await ctx.db
      .query("simulations")
      .withIndex("by_active")
      .filter((q) => q.eq(q.field("isActive"), true))
      .collect();

    for (const sim of activeSimulations) {
      await ctx.db.patch(sim._id, { isActive: false });
    }

    // Create new simulation
    const simulationId = await ctx.db.insert("simulations", {
      name: "Live Simulation",
      type: "manual",
      parameters: {
        rainfall: args.rainfall,
        trafficMultiplier: args.trafficMultiplier,
        pollutionLevel: args.pollutionLevel,
        crowdSize: args.crowdSize,
      },
      timestamp: Date.now(),
      isActive: true,
    });

    return simulationId;
  },
});

// Get active simulation
export const getActiveSimulation = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db
      .query("simulations")
      .withIndex("by_active")
      .filter((q) => q.eq(q.field("isActive"), true))
      .first();
  },
});
