import { Redirect } from 'expo-router';
import { useConvexAuth } from 'convex/react';
import { Loading } from '@/components/Loading';

export default function Index() {
  const { isAuthenticated, isLoading } = useConvexAuth();

  if (isLoading) {
    return <Loading message="Carregando..." />;
  }

  if (isAuthenticated) {
    return <Redirect href="/(tabs)" />;
  }

  return <Redirect href="/login" />;
}
