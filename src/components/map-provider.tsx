'use client';

import { APIProvider } from '@vis.gl/react-google-maps';
import type { ReactNode } from 'react';

export function MapProvider({ children }: { children: ReactNode }) {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

  if (!apiKey) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-background text-foreground">
        <div className="text-center">
          <h2 className="text-2xl font-bold">Google Maps API Key Missing</h2>
          <p className="text-muted-foreground">
            Please add your Google Maps API key to your environment variables.
          </p>
          <p className="mt-2 text-sm text-muted-foreground">
            Create a <code className="font-mono text-primary">.env.local</code> file in the root directory and add:
          </p>
          <pre className="mt-2 rounded-md bg-muted p-4 text-left">
            <code>NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=YOUR_API_KEY_HERE</code>
          </pre>
        </div>
      </div>
    );
  }

  return <APIProvider apiKey={apiKey}>{children}</APIProvider>;
}
