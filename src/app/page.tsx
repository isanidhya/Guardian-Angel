import { MapComponent } from '@/components/map-component';
import { SafetySuggestions } from '@/components/safety-suggestions';

export default function Home() {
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
