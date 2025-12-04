import React from 'react';
import { useApp } from '../../navigation/AppContext';
import History from '../../screens/History';
import Login from '../../screens/Login';

export default function Page() {
  const { isAuthenticated } = useApp();

  if (!isAuthenticated) {
    return <Login />;
  }

  return <History />;
}
