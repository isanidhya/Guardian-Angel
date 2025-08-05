'use client';

import { SafetySuggestions } from '@/components/safety-suggestions';
import { Skeleton } from '@/components/ui/skeleton';
import dynamic from 'next/dynamic';

const MapComponent = dynamic(() => import('@/components/map-component').then(mod => mod.MapComponent), {
  ssr: false,
  loading: () => <Skeleton className="h-full w-full" />,
});

export default function DashboardPage() {
  return (
    <div className="grid h-[calc(100vh-8rem)] grid-cols-1 gap-6 lg:grid-cols-4">
      <div className="lg:col-span-3">
        <MapComponent />
      </div>
      <div className="lg:col-span-1">
        <SafetySuggestions />
      </div>
    </div>
  );
}
