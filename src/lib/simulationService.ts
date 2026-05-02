/**
 * Service to fetch and format V-GRID simulation data for the dashboard
 */

const SIMULATION_API_BASE = "http://127.0.0.1:5000/api/simulation";

export interface Position {
  x: number;
  y: number;
}

export interface Robot {
  id: string;
  name: string;
  position: Position;
  target: Position | null;
  status: "ACTIVE" | "CHARGING" | "RETURNING" | "IDLE";
  thermalLoad: number;
  battery: number;
  lastDock?: number;
  energyDeposited?: number;
  dockEfficiency?: number;
  tripsToday?: number;
  energyDelivered?: number;
  distanceTraveled?: number;
}

export interface Machine {
  id: string;
  name: string;
  type: string;
  position: Position;
  heatOutput: number;
  status: "ACTIVE" | "IDLE" | "MAINTENANCE";
  efficiency: number;
  alerts?: string[];
}

export interface SimulationData {
  robots: Robot[];
  machines: Machine[];
  metrics?: {
    total_energy_collected: number;
    movement_energy_used: number;
    net_energy_saved: number;
    estimated_cost_saved_rm: number;
    estimated_co2_reduced_kg: number;
  };
}

/**
 * Convert simulation grid coordinates to dashboard percentages
 * Grid is 0-10 for x and 0-8 for y
 * Dashboard expects 0-100 percentages
 */
function convertCoordinates(x: number, y: number, gridWidth = 10, gridHeight = 8): Position {
  return {
    x: (x / gridWidth) * 100,
    y: (y / gridHeight) * 100,
  };
}

/**
 * Map simulation robot status to dashboard status
 */
function mapRobotStatus(
  simStatus: string
): "ACTIVE" | "CHARGING" | "RETURNING" | "IDLE" {
  const statusMap: Record<string, "ACTIVE" | "CHARGING" | "RETURNING" | "IDLE"> = {
    idle: "IDLE",
    moving_to_hotspot: "ACTIVE",
    soaking: "ACTIVE",
    returning_to_hub: "RETURNING",
    discharging: "CHARGING",
    // Also handle capitalized versions for backwards compatibility
    IDLE: "IDLE",
    MOVING_TO_HOTSPOT: "ACTIVE",
    SOAKING: "ACTIVE",
    RETURNING_TO_HUB: "RETURNING",
    DISCHARGING: "CHARGING",
  };
  return statusMap[simStatus] || "IDLE";
}

/**
 * Format simulation snapshot data for the dashboard
 */
function formatSimulationData(snapshot: any): SimulationData {
  // Extract robots from snapshot
  const robots: Robot[] = (snapshot.robots || []).map((robot: any) => {
    // Robots have x, y as direct fields, not nested in position
    const position = convertCoordinates(robot.x || 0, robot.y || 0);
    
    // Calculate target from the robot's path
    // Robots have a path array with [x, y] coordinates
    let target: Position | null = null;
    if (robot.path && robot.path.length > 0) {
      // Use the next waypoint in the path as the target
      const nextWaypoint = robot.path[0];
      if (nextWaypoint && nextWaypoint.length >= 2) {
        target = convertCoordinates(nextWaypoint[0] || 0, nextWaypoint[1] || 0);
      }
    }

    return {
      id: robot.id || `robot-${Math.random()}`,
      name: robot.id || `Robot`,
      position,
      target,
      status: mapRobotStatus(robot.status || "idle"),
      thermalLoad: Math.min((robot.stored_heat || 0), 1), // Cap at 100%
      battery: Math.min((robot.battery || 0), 1), // Cap at 100%
      energyDeposited: 0,
      distanceTraveled: 0,
      tripsToday: 0,
    };
  });

  // Extract hotspots as machines from snapshot
  const machines: Machine[] = (snapshot.hotspots || []).map((hotspot: any) => {
    // Hotspots have x, y as direct fields
    const position = convertCoordinates(hotspot.x || 0, hotspot.y || 0);

    return {
      id: hotspot.id || `hotspot-${Math.random()}`,
      name: hotspot.name || "Hotspot",
      type: "Hotspot",
      position,
      heatOutput: hotspot.temperature || 0,
      status: (hotspot.temperature || 0) > 60 ? "ACTIVE" : "IDLE",
      efficiency: ((hotspot.temperature || 0) / 100) * 100, // Normalized efficiency
    };
  });

  return {
    robots,
    machines,
    metrics: snapshot.metrics,
  };
}

/**
 * Start the simulation server
 */
export async function startSimulation(): Promise<void> {
  try {
    const response = await fetch(`${SIMULATION_API_BASE}/start`, {
      method: "POST",
    });
    if (!response.ok) {
      throw new Error(`Failed to start simulation: ${response.statusText}`);
    }
    console.log("Simulation started");
  } catch (error) {
    console.error("Error starting simulation:", error);
    throw error;
  }
}

/**
 * Stop the simulation server
 */
export async function stopSimulation(): Promise<void> {
  try {
    const response = await fetch(`${SIMULATION_API_BASE}/stop`, {
      method: "POST",
    });
    if (!response.ok) {
      throw new Error(`Failed to stop simulation: ${response.statusText}`);
    }
    console.log("Simulation stopped");
  } catch (error) {
    console.error("Error stopping simulation:", error);
    throw error;
  }
}

/**
 * Get current simulation status
 */
export async function getSimulationStatus(): Promise<any> {
  try {
    const response = await fetch(`${SIMULATION_API_BASE}/status`);
    if (!response.ok) {
      throw new Error(`Failed to get status: ${response.statusText}`);
    }
    return response.json();
  } catch (error) {
    console.error("Error getting status:", error);
    throw error;
  }
}

/**
 * Fetch current simulation snapshot and format for dashboard
 */
export async function fetchSimulationData(): Promise<SimulationData> {
  try {
    const response = await fetch(`${SIMULATION_API_BASE}/snapshot`);
    if (!response.ok) {
      throw new Error(`Failed to fetch snapshot: ${response.statusText}`);
    }
    const snapshot = await response.json();
    
    // Ensure snapshot has the expected structure
    if (!snapshot || typeof snapshot !== 'object') {
      console.warn('Invalid snapshot format, returning empty data');
      return { robots: [], machines: [] };
    }
    
    return formatSimulationData(snapshot);
  } catch (error) {
    console.error("Error fetching simulation data:", error);
    // Return empty data instead of throwing, allows dashboard to handle gracefully
    return { robots: [], machines: [] };
  }
}

/**
 * Check if simulation API is available
 */
export async function checkSimulationHealth(): Promise<boolean> {
  try {
    const response = await fetch(`${SIMULATION_API_BASE}/health`);
    return response.ok;
  } catch (error) {
    console.error("Simulation API health check failed:", error);
    return false;
  }
}
