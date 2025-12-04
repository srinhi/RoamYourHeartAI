import React from 'react';
import { useApp } from '../../navigation/AppContext';
import Home from '../../screens/Home';
import Login from '../../screens/Login';

export default function Page() {
  const { isAuthenticated } = useApp();

  // Show login screen if not authenticated, otherwise show home content
  if (!isAuthenticated) {
    return <Login />;
  }

  return <Home />;
}
