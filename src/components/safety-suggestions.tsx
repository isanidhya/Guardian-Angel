"use client";

import { useState } from 'react';
import { useLocation } from '@/hooks/use-location';
import { getSafetySuggestionsAction } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Loader2, ShieldCheck, Info } from 'lucide-react';
import type { GetSafetySuggestionsOutput } from '@/ai/flows/safety-suggestions';
import { Alert, AlertDescription } from './ui/alert';

export function SafetySuggestions() {
  const { location, error: locationError } = useLocation();
  const [loading, setLoading] = useState(false);
  const [suggestions, setSuggestions] = useState<GetSafetySuggestionsOutput | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGetSuggestions = async () => {
    if (!location) {
      setError("Could not retrieve your location. Please enable location services.");
      return;
    }
    setLoading(true);
    setError(null);
    setSuggestions(null);
    const result = await getSafetySuggestionsAction(location.lat, location.lng);
    if (result.success && result.data) {
      setSuggestions(result.data);
    } else {
      setError(result.error || 'An unknown error occurred.');
    }
    setLoading(false);
  };

  return (
    <Card className="flex h-full flex-col">
      <CardHeader>
        <CardTitle>AI Safety Assistant</CardTitle>
        <CardDescription>Get AI-powered safety suggestions for your current area.</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow">
        {locationError && <Alert variant="destructive"><AlertDescription>{locationError}</AlertDescription></Alert>}
        
        {suggestions ? (
          <div className="space-y-4">
            <div>
              <h3 className="font-semibold flex items-center gap-2 mb-2"><ShieldCheck className="text-green-500"/> Safe Places Nearby</h3>
              <ul className="list-disc list-inside space-y-1 text-sm">
                {suggestions.safePlaces.map((place, index) => <li key={index}>{place}</li>)}
              </ul>
            </div>
            <Separator />
            <div>
              <h3 className="font-semibold flex items-center gap-2 mb-2"><Info className="text-primary"/> Additional Help</h3>
              <p className="text-sm">{suggestions.additionalHelp}</p>
            </div>
          </div>
        ) : (
          <div className="text-center text-muted-foreground py-8">
            <p>Click the button to get personalized safety tips based on your location and crowd-sourced data.</p>
          </div>
        )}
        
        {error && <Alert variant="destructive" className="mt-4"><AlertDescription>{error}</AlertDescription></Alert>}
      </CardContent>
      <CardFooter>
        <Button onClick={handleGetSuggestions} disabled={loading || !location} className="w-full">
          {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
          {loading ? 'Analyzing...' : 'Get Safety Suggestions'}
        </Button>
      </CardFooter>
    </Card>
  );
}
