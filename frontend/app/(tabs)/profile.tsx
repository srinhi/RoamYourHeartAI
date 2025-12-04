import React from 'react';
import { useApp } from '../../navigation/AppContext';
import Login from '../../screens/Login';
import Profile from '../../screens/Profile';

export default function Page() {
  const { isAuthenticated } = useApp();

  if (!isAuthenticated) {
    return <Login />;
  }

  return <Profile />;
}
