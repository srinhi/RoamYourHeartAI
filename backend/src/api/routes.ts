import express from 'express';
import { queryRoadsInRadius } from '../osm/overpassClient';
import { RouteGraph } from '../routing/graphBuilder';
import { findRoute } from '../routing/dijkstra';

const router = express.Router();

router.post('/generate-route', async (req, res) => {
  try {
    const { lat, lon, distanceMiles } = req.body;

    if (!lat || !lon || !distanceMiles) {
      return res.status(400).json({ 
        success: false, 
        error: 'Missing required fields: lat, lon, distanceMiles' 
      });
    }

    const distanceKm = distanceMiles * 1.60934;
    const radiusMeters = Math.round(distanceKm * 1000 * 1.5);

    console.log(`\n${'='.repeat(50)}`);
    console.log(`🚀 GENERATING ROUTE`);
    console.log(`${'='.repeat(50)}`);
    console.log(`📍 Location: ${lat}, ${lon}`);
    console.log(`📏 Target: ${distanceMiles} mi (${distanceKm.toFixed(2)} km)`);

    const osmWays = await queryRoadsInRadius(lat, lon, radiusMeters);

    if (osmWays.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'No roads found in this area'
      });
    }

    console.log(`🏗️ Building graph...`);
    const graph = new RouteGraph();
    graph.buildFromOSM(osmWays);

    const routeCoords = findRoute(graph, lat, lon, distanceKm);

    if (routeCoords.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Could not generate route'
      });
    }

    const actualDistanceKm = calculateTotalDistance(routeCoords);
    const actualDistanceMiles = actualDistanceKm * 0.621371;

    console.log(`✅ Route generated!`);
    console.log(`${'='.repeat(50)}\n`);

    return res.json({
      success: true,
      route: {
        coordinates: routeCoords,
        distance: actualDistanceMiles,
        distanceKm: actualDistanceKm,
        estimatedTime: Math.round(actualDistanceMiles * 12),
        metadata: {
          nodesProcessed: graph.getNodes().length,
          osmWaysUsed: osmWays.length,
          pointsInRoute: routeCoords.length
        }
      }
    });

  } catch (error: any) {
    console.error('❌ Error:', error);
    return res.status(500).json({ 
      success: false, 
      error: error.message 
    });
  }
});

function calculateTotalDistance(coords: Array<{ lat: number; lon: number }>): number {
  let total = 0;
  for (let i = 1; i < coords.length; i++) {
    const prev = coords[i - 1];
    const curr = coords[i];
    if (!prev || !curr) continue;
    
    const dist = Math.hypot(
      (curr.lat - prev.lat) * 111,
      (curr.lon - prev.lon) * 111 * Math.cos(curr.lat * Math.PI / 180)
    );
    total += dist;
  }
  return total;
}

export default router;
