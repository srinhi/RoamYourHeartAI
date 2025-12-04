// types.ts
export type Route = { id: string; name: string; distance: number; elevation: number; safety: 'Safe' | 'Moderate' | 'Caution'; tags: string[]; };
export type Session = { id: string; routeId?: string; name: string; date: string; distance: number; duration: number; calories: number; notes?: string; };
export type Badge = { id: string; name: string; achieved: boolean; };
export type User = { id: string; name: string; avatar: string; };
