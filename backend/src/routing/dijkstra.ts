import { RouteGraph, GraphNode } from './graphBuilder';
import * as turf from '@turf/turf';

interface PathNode {
  node: GraphNode;
  distance: number;
  weight: number;
  previous: PathNode | null;
}

export function findRoute(
  graph: RouteGraph,
  startLat: number,
  startLon: number,
  targetDistanceKm: number
): Array<{ lat: number; lon: number }> {
  
  const nodes = graph.getConnectedNodes();
  
  if (nodes.length === 0) {
    console.log('⚠️ No connected nodes in graph');
    return [];
  }

  console.log(`🔍 Searching among ${nodes.length} connected nodes`);

  const startNode = findNearestNode(nodes, startLat, startLon);
  if (!startNode) {
    console.log('⚠️ Could not find start node');
    return [];
  }

  console.log(`🎯 Starting from node ${startNode.id} (${startNode.edges.length} edges)`);
  console.log(`📏 Target distance: ${targetDistanceKm.toFixed(2)} km`);

  const unvisited = new Map<string, PathNode>();
  const visited = new Set<string>();
  
  unvisited.set(startNode.id, {
    node: startNode,
    distance: 0,
    weight: 0,
    previous: null
  });

  let bestEndNode: PathNode | null = null;
  let longestPath: PathNode | null = null;
  let iterations = 0;
  const maxIterations = 50000;

  while (unvisited.size > 0 && iterations < maxIterations) {
    iterations++;

    const current = Array.from(unvisited.values())
      .sort((a, b) => a.weight - b.weight)[0];
    
    if (!current) {
      console.log(`⚠️ No current node at iteration ${iterations}`);
      break;
    }

    // Track longest path found
    if (!longestPath || current.distance > longestPath.distance) {
      longestPath = current;
    }

    // DEBUG: First 10 iterations
    if (iterations <= 10) {
      console.log(`  Iter ${iterations}: node ${current.node.id}, dist: ${current.distance.toFixed(3)} km, edges: ${current.node.edges.length}, unvisited: ${unvisited.size}`);
    }

    unvisited.delete(current.node.id);
    visited.add(current.node.id);

    // Log progress
    if (iterations % 1000 === 0) {
      console.log(`⏳ ${iterations} iterations, distance: ${current.distance.toFixed(2)} km, unvisited: ${unvisited.size}`);
    }

    // Update best node if in reasonable range
    if (current.distance >= targetDistanceKm * 0.5) {
      if (!bestEndNode || 
          Math.abs(current.distance - targetDistanceKm) < Math.abs(bestEndNode.distance - targetDistanceKm)) {
        bestEndNode = current;
        
        const accuracy = 1 - Math.abs(current.distance - targetDistanceKm) / targetDistanceKm;
        if (accuracy >= 0.8) {
          console.log(`✅ Found route with ${(accuracy * 100).toFixed(1)}% accuracy!`);
          break;
        }
      }
    }

    // Try loop completion
    if (current.distance >= targetDistanceKm * 0.7 && 
        current.distance <= targetDistanceKm * 1.3) {
      const loopNode = tryCompleteLoop(current, startNode, graph, visited);
      if (loopNode) {
        console.log(`🔄 Loop completed at ${loopNode.distance.toFixed(2)} km`);
        bestEndNode = loopNode;
        break;
      }
    }

    // Explore neighbors
    let neighborsAdded = 0;
    for (const edge of current.node.edges) {
      if (visited.has(edge.targetNodeId)) {
        continue;
      }

      const neighbor = graph.getNode(edge.targetNodeId);
      if (!neighbor) {
        console.log(`  ⚠️ Edge points to non-existent node: ${edge.targetNodeId}`);
        continue;
      }

      const newDistance = current.distance + edge.distance;
      
      if (newDistance > targetDistanceKm * 2) continue;

      const newWeight = current.weight + edge.weight;

      const existing = unvisited.get(edge.targetNodeId);
      
      if (!existing || newWeight < existing.weight) {
        unvisited.set(edge.targetNodeId, {
          node: neighbor,
          distance: newDistance,
          weight: newWeight,
          previous: current
        });
        neighborsAdded++;
      }
    }
    
    if (iterations <= 10) {
      console.log(`    → Added ${neighborsAdded} neighbors to unvisited`);
    }
  }

  console.log(`🔄 Processed ${iterations} iterations`);
  console.log(`📏 Longest path found: ${longestPath?.distance.toFixed(2) || 0} km`);
  
  if (bestEndNode) {
    const accuracy = 1 - Math.abs(bestEndNode.distance - targetDistanceKm) / targetDistanceKm;
    console.log(`✅ Best route: ${bestEndNode.distance.toFixed(2)} km (target: ${targetDistanceKm.toFixed(2)} km, accuracy: ${(accuracy * 100).toFixed(1)}%)`);
  } else if (longestPath && longestPath.distance > 0.1) {
    console.log(`⚠️ No perfect route, but returning longest path: ${longestPath.distance.toFixed(2)} km`);
    bestEndNode = longestPath;
  } else {
    console.log(`⚠️ No route found`);
  }

  return reconstructPath(bestEndNode);
}

function findNearestNode(
  nodes: GraphNode[],
  lat: number,
  lon: number
): GraphNode | null {
  let nearest: GraphNode | null = null;
  let minDist = Infinity;

  for (const node of nodes) {
    const dist = turf.distance(
      turf.point([lon, lat]),
      turf.point([node.lon, node.lat]),
      { units: 'kilometers' }
    );
    
    if (dist < minDist) {
      minDist = dist;
      nearest = node;
    }
  }

  return nearest;
}

function tryCompleteLoop(
  current: PathNode,
  startNode: GraphNode,
  graph: RouteGraph,
  visited: Set<string>
): PathNode | null {
  for (const edge of current.node.edges) {
    if (visited.has(edge.targetNodeId)) continue;
    
    const neighbor = graph.getNode(edge.targetNodeId);
    if (!neighbor) continue;

    const distToStart = turf.distance(
      turf.point([neighbor.lon, neighbor.lat]),
      turf.point([startNode.lon, startNode.lat]),
      { units: 'kilometers' }
    );

    if (distToStart < 0.2) {
      return {
        node: neighbor,
        distance: current.distance + edge.distance,
        weight: current.weight + edge.weight,
        previous: current
      };
    }
  }
  return null;
}

function reconstructPath(endNode: PathNode | null): Array<{ lat: number; lon: number }> {
  if (!endNode) {
    console.log('⚠️ No end node to reconstruct path from');
    return [];
  }

  const path: Array<{ lat: number; lon: number }> = [];
  let current: PathNode | null = endNode;

  while (current) {
    path.unshift({ lat: current.node.lat, lon: current.node.lon });
    current = current.previous;
  }

  console.log(`📍 Reconstructed path with ${path.length} points`);
  return path;
}
