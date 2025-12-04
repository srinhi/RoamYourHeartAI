// navigation/AppContext.tsx
import React, { createContext, useContext, useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { mockBadges, mockProfile, mockRoutes, mockSessions, mockStats } from '../data/mock';
import type { Badge, Route as RouteType, Session, User } from '../theme/types';

type AppState = {
  routes: RouteType[];
  sessions: Session[];
  profile: User;
  badges: Badge[];
  stats: typeof mockStats;
  isAuthenticated: boolean;
  login: (username: string, password: string) => Promise<void>;
  logout: () => void;
  startRoute: (routeId: string) => void;
  endRoute: (routeId: string | undefined, overrides?: Partial<Session>) => void;
  addSession: (session: Session) => void;
  updateProfile: (p: Partial<User>) => void;
};

const AppContext = createContext<AppState | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [routes] = useState<RouteType[]>(mockRoutes);
  const [sessions, setSessions] = useState<Session[]>(mockSessions);
  const [profile, setProfile] = useState<User>(mockProfile);
  const [badges, setBadges] = useState<Badge[]>(mockBadges);
  const [stats, setStats] = useState(mockStats);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);

  const addSession = (session: Session) => {
    setSessions((s) => [session, ...s]);
    // update mock stats quickly
    setStats((st: typeof mockStats) => ({
      ...st,
      totalRoutes: st.totalRoutes + 1,
      uniqueRoutes: st.uniqueRoutes + (sessions.some(x => x.routeId === session.routeId) ? 0 : 1),
      longest: Math.max(st.longest, session.distance),
    }));
  };

  const startRoute = (routeId?: string) => {
    // in a real app we'd set an active route; here we just no-op / placeholder
    // TODO: implement active route UI via context flag
    // For now just a Haptic TODO and mock console
    console.log('Starting route', routeId);
  };

  const endRoute = (routeId?: string, overrides?: Partial<Session>) => {
    // Create a mock session and add
    const route = routes.find(r => r.id === routeId);
    const distance = overrides?.distance ?? (route?.distance ?? 1.0);
    const duration = overrides?.duration ?? Math.round(distance * 10 + Math.random() * 20);
    const calories = overrides?.calories ?? Math.round(distance * 70 + Math.random() * 80);
    const name = overrides?.name ?? (route?.name ?? 'Route');
    const session: Session = {
      id: uuidv4(),
      routeId,
      name,
      date: new Date().toISOString().slice(0, 10),
      distance,
      duration,
      calories,
      notes: overrides?.notes ?? '',
    };
    addSession(session);
  };

  const updateProfile = (p: Partial<User>) => setProfile(pr => ({ ...pr, ...p }));

  // Authentication functions
  const login = async (username: string, password: string) => {
    // Simple hardcoded authentication
    if (username.trim() === 'Srinidhi' && password === 'password') {
      setIsAuthenticated(true);
    } else {
      throw new Error('Invalid username or password');
    }
  };

  const logout = () => {
    // TODO: Implement logout logic here
    // Example:
    // await authApi.logout();
    setIsAuthenticated(false);
  };

  return (
    <AppContext.Provider value={{ 
      routes, 
      sessions, 
      profile, 
      badges, 
      stats, 
      isAuthenticated,
      login,
      logout,
      startRoute, 
      endRoute, 
      addSession, 
      updateProfile 
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
};
