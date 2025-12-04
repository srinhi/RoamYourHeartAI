import axios from 'axios';

const OVERPASS_URL = 'https://overpass-api.de/api/interpreter';

export interface OSMNode {
  id: number;
  lat: number;
  lon: number;
}

export interface OSMWay {
  id: number;
  type: string;
  nodes: number[];
  tags: Record<string, string>;
  geometry?: Array<{ lat: number; lon: number }>;
}

export async function queryRoadsInRadius(
  lat: number,
  lon: number,
  radiusMeters: number
): Promise<OSMWay[]> {
  // Simpler, faster query focusing on walkable roads
  const query = `
    [out:json][timeout:60];
    (
      way["highway"~"^(residential|cycleway|path|footway|pedestrian)$"]
        (around:${radiusMeters},${lat},${lon});
    );
    out geom;
  `;

  const maxRetries = 3;
  let lastError: Error | null = null;

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      console.log(`📍 Querying Overpass API (attempt ${attempt}/${maxRetries}): ${radiusMeters}m radius`);
      
      const response = await axios.post(OVERPASS_URL, query, {
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        timeout: 60000 // 60 seconds
      });
      
      console.log(`✅ Found ${response.data.elements.length} road segments`);
      return response.data.elements;
      
    } catch (error: any) {
      lastError = error;
      console.error(`❌ Attempt ${attempt} failed: ${error.message}`);
      
      if (attempt < maxRetries) {
        const waitTime = attempt * 2000; // 2s, 4s, 6s
        console.log(`⏳ Waiting ${waitTime}ms before retry...`);
        await new Promise(resolve => setTimeout(resolve, waitTime));
      }
    }
  }

  // If all retries failed, throw error
  throw new Error(`OSM query failed after ${maxRetries} attempts: ${lastError?.message}`);
}
