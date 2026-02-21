import { useEffect } from 'react';
import { AppNavigator } from '@/shared/navigation/AppNavigator';
import { initDatabase } from '@/core/db/database';

export default function App() {
  useEffect(() => {
    initDatabase();
  }, []);

  return <AppNavigator />;
}
