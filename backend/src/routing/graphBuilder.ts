import * as turf from '@turf/turf';
import { OSMWay } from '../osm/overpassClient';

export interface GraphNode {
  id: string;
  lat: number;
  lon: number;
  edges: GraphEdge[];
  originalNodeId?: number;
}

export interface GraphEdge {
  targetNodeId: string;
  distance: number;
  weight: number;
  tags: Record<string, string>;
}

export class RouteGraph {
  private nodes: Map<string, GraphNode> = new Map();
  private nodesByLocation: Map<string, string[]> = new Map();

  addNode(id: string, lat: number, lon: number, originalNodeId?: number): void {
    if (!this.nodes.has(id)) {
      this.nodes.set(id, { id, lat, lon, edges: [], originalNodeId });
      
      const locKey = `${lat.toFixed(6)},${lon.toFixed(6)}`;
      if (!this.nodesByLocation.has(locKey)) {
        this.nodesByLocation.set(locKey, []);
      }
      this.nodesByLocation.get(locKey)!.push(id);
    }
  }

  addEdge(fromId: string, toId: string, tags: Record<string, string>): void {
    const from = this.nodes.get(fromId);
    const to = this.nodes.get(toId);
    
    if (!from || !to) return;

    const distance = turf.distance(
      turf.point([from.lon, from.lat]),
      turf.point([to.lon, to.lat]),
      { units: 'kilometers' }
    );

    if (distance < 0.001) return;

    const weight = this.calculateWeight(distance, tags);

    from.edges.push({
      targetNodeId: toId,
      distance,
      weight,
      tags
    });
  }

  private calculateWeight(distance: number, tags: Record<string, string>): number {
    let weight = distance;

    if (tags.scenic === 'yes' || tags.natural) weight *= 0.8;
    if (tags.highway === 'motorway' || tags.highway === 'trunk') weight *= 2.0;
    if (tags.lit === 'yes') weight *= 0.9;
    if (tags.surface === 'paved') weight *= 0.95;
    if (tags.highway === 'cycleway' || tags.highway === 'path') weight *= 0.7;

    return weight;
  }

  buildFromOSM(osmWays: OSMWay[]): void {
    let totalEdges = 0;
    
    osmWays.forEach(way => {
      if (!way.geometry || way.geometry.length < 2) return;

      for (let i = 0; i < way.geometry.length; i++) {
        const node = way.geometry[i];
        if (!node) continue;
        
        const nodeId = `${way.id}-${i}`;
        const originalNodeId = way.nodes?.[i];
        this.addNode(nodeId, node.lat, node.lon, originalNodeId);
      }
    });

    osmWays.forEach(way => {
      if (!way.geometry || way.geometry.length < 2) return;

      for (let i = 1; i < way.geometry.length; i++) {
        const prevNodeId = `${way.id}-${i-1}`;
        const nodeId = `${way.id}-${i}`;
        
        this.addEdge(prevNodeId, nodeId, way.tags || {});
        this.addEdge(nodeId, prevNodeId, way.tags || {});
        totalEdges += 2;
      }
    });

    console.log(`🔗 Connecting intersections...`);
    let intersectionEdges = 0;
    
    this.nodesByLocation.forEach((nodeIds, _locKey) => {
      if (nodeIds.length > 1) {
        for (let i = 0; i < nodeIds.length; i++) {
          for (let j = i + 1; j < nodeIds.length; j++) {
            const node1 = this.nodes.get(nodeIds[i]!);
            const node2 = this.nodes.get(nodeIds[j]!);
            
            if (node1 && node2) {
              node1.edges.push({
                targetNodeId: node2.id,
                distance: 0,
                weight: 0,
                tags: {}
              });
              node2.edges.push({
                targetNodeId: node1.id,
                distance: 0,
                weight: 0,
                tags: {}
              });
              intersectionEdges += 2;
            }
          }
        }
      }
    });
    
    console.log(`📊 Graph built: ${this.nodes.size} nodes, ${totalEdges + intersectionEdges} edges`);
    console.log(`   └─ ${totalEdges} way edges, ${intersectionEdges} intersection edges`);
    
    let connectedNodes = 0;
    this.nodes.forEach(node => {
      if (node.edges.length > 0) connectedNodes++;
    });
    console.log(`🔗 ${connectedNodes} connected nodes (${((connectedNodes/this.nodes.size)*100).toFixed(1)}%)`);
  }

  getNodes(): GraphNode[] {
    return Array.from(this.nodes.values());
  }

  getNode(id: string): GraphNode | undefined {
    return this.nodes.get(id);
  }
  
  getConnectedNodes(): GraphNode[] {
    return Array.from(this.nodes.values()).filter(node => node.edges.length > 0);
  }
}
