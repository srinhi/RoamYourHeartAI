// data/mock.ts
import type { Badge, Route, Session, User } from '../theme/types';

export const mockRoutes: Route[] = [
  { 
    id: 'r1', 
    name: 'Campus Loop', 
    distance: 3.0, 
    elevation: 120, 
    safety: 'Safe', 
    tags: ['Loop', 'Well-lit', 'Low traffic', '< 10 min'] 
  },
  { 
    id: 'r2', 
    name: 'Riverwalk', 
    distance: 5.2, 
    elevation: 240, 
    safety: 'Moderate', 
    tags: ['No loop', 'Scenic', '15–30 min'] 
  },
  { 
    id: 'r3', 
    name: 'Quick Mile', 
    distance: 1.0, 
    elevation: 30, 
    safety: 'Safe', 
    tags: ['Loop', 'Well-lit', '< 10 min'] 
  },
  { 
    id: 'r4', 
    name: 'Park Circuit', 
    distance: 2.5, 
    elevation: 80, 
    safety: 'Safe', 
    tags: ['Loop', 'Scenic', '10–15 min'] 
  },
  { 
    id: 'r5', 
    name: 'Downtown Dash', 
    distance: 4.0, 
    elevation: 150, 
    safety: 'Moderate', 
    tags: ['No loop', 'Well-lit', '15–30 min'] 
  },
  { 
    id: 'r6', 
    name: 'Hillside Trail', 
    distance: 6.5, 
    elevation: 520, 
    safety: 'Caution', 
    tags: ['Loop', 'Scenic', '> 30 min'] 
  },
];

export const mockSessions: Session[] = [
  { 
    id: 's1', 
    routeId: 'r1', 
    name: 'Campus Loop', 
    date: '2024-12-03', 
    distance: 3.0, 
    duration: 32, 
    calories: 280, 
    notes: 'Felt great.' 
  },
  { 
    id: 's2', 
    routeId: 'r2', 
    name: 'Riverwalk', 
    date: '2024-12-02', 
    distance: 5.2, 
    duration: 58, 
    calories: 470, 
    notes: 'Windy.' 
  },
  { 
    id: 's3', 
    routeId: 'r3', 
    name: 'Quick Mile', 
    date: '2024-12-01', 
    distance: 1.0, 
    duration: 11, 
    calories: 95, 
    notes: 'Short and sweet.' 
  },
  { 
    id: 's4', 
    routeId: 'r4', 
    name: 'Park Circuit', 
    date: '2024-11-30', 
    distance: 2.5, 
    duration: 26, 
    calories: 210, 
    notes: 'Nice shade.' 
  },
  { 
    id: 's5', 
    routeId: 'r5', 
    name: 'Downtown Dash', 
    date: '2024-11-29', 
    distance: 4.0, 
    duration: 42, 
    calories: 350, 
    notes: 'Busy sidewalks.' 
  },
  { 
    id: 's6', 
    routeId: 'r6', 
    name: 'Hillside Trail', 
    date: '2024-11-28', 
    distance: 6.5, 
    duration: 78, 
    calories: 620, 
    notes: 'Leg burner!' 
  },
];

export const mockProfile: User = { 
  id: 'u1', 
  name: 'Srinidhi', 
  email: 'srinidhi@example.com'
};

export const mockBadges: Badge[] = [
  { id: 'b1', name: 'First 3 mi', icon: '🎉', earned: true, description: 'Complete your first 3 mile route' },
  { id: 'b2', name: 'Explorer I', icon: '🗺️', earned: false, description: 'Complete 10 unique routes' },
  { id: 'b3', name: 'Weekly Streak', icon: '🔥', earned: true, description: 'Walk 7 days in a row' },
  { id: 'b4', name: 'Century Club', icon: '💯', earned: false, description: 'Walk 100 total miles' },
];

export const mockStats = { 
  uniqueRoutes: 6, 
  totalRoutes: 28, 
  longest: 6.5 
};