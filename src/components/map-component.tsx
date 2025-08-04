"use client";

import { useState } from 'react';
import { Map, AdvancedMarker, Pin, InfoWindow } from '@vis.gl/react-google-maps';
import { useLocation, type Coordinates } from '@/hooks/use-location';
import type { Zone } from '@/types';
import { Button } from './ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from './ui/dialog';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Loader2, User } from 'lucide-react';
import { Card, CardContent } from './ui/card';

const initialZones: Zone[] = [
    { id: '1', lat: 34.055, lng: -118.245, safetyLevel: 'safe', review: 'Well-lit park with security patrol.', user: 'Jane D.' },
    { id: '2', lat: 34.050, lng: -118.250, safetyLevel: 'unsafe', review: 'Poorly lit alley, avoid at night.', user: 'Sarah K.' },
];

export function MapComponent() {
  const { location, error } = useLocation();
  const [zones, setZones] = useState<Zone[]>(initialZones);
  const [selectedZone, setSelectedZone] = useState<Zone | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [newZoneCoords, setNewZoneCoords] = useState<Coordinates | null>(null);
  const [newZoneSafety, setNewZoneSafety] = useState<'safe' | 'unsafe'>('safe');
  const [newZoneReview, setNewZoneReview] = useState('');

  const handleMapClick = (e: google.maps.MapMouseEvent) => {
    if (e.detail.latLng) {
      setNewZoneCoords({ lat: e.detail.latLng.lat, lng: e.detail.latLng.lng });
      setDialogOpen(true);
    }
  };

  const handleAddZone = () => {
    if (newZoneCoords && newZoneReview) {
      const newZone: Zone = {
        id: new Date().toISOString(),
        ...newZoneCoords,
        safetyLevel: newZoneSafety,
        review: newZoneReview,
        user: 'You'
      };
      setZones([...zones, newZone]);
      setDialogOpen(false);
      setNewZoneReview('');
    }
  };

  if (error) {
    return <div className="flex h-full items-center justify-center rounded-lg bg-muted text-destructive">{error}</div>;
  }
  if (!location) {
    return (
      <div className="flex h-full items-center justify-center rounded-lg bg-muted">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <p className="ml-2">Getting your location...</p>
      </div>
    );
  }

  return (
    <div className="h-full w-full rounded-lg overflow-hidden shadow-md">
      <Map
        mapId="guardian-angel-map"
        style={{ width: '100%', height: '100%' }}
        defaultCenter={location}
        defaultZoom={15}
        gestureHandling={'greedy'}
        disableDefaultUI={true}
        onClick={handleMapClick}
      >
        <AdvancedMarker position={location} title="Your Location">
          <div className="relative">
            <div className="absolute -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-primary/30 animate-ping"></div>
            <div className="relative w-4 h-4 rounded-full bg-primary border-2 border-white shadow-md"></div>
          </div>
        </AdvancedMarker>

        {zones.map((zone) => (
          <AdvancedMarker
            key={zone.id}
            position={{ lat: zone.lat, lng: zone.lng }}
            onClick={() => setSelectedZone(zone)}
          >
            <Pin background={zone.safetyLevel === 'safe' ? '#42B72A' : '#FF3B30'} glyphColor={'#fff'} borderColor={'#fff'} />
          </AdvancedMarker>
        ))}

        {selectedZone && (
          <InfoWindow position={{ lat: selectedZone.lat, lng: selectedZone.lng }} onCloseClick={() => setSelectedZone(null)}>
            <Card className="border-none shadow-none">
                <CardContent className="p-2 space-y-2">
                    <p className="font-bold text-sm">{selectedZone.safetyLevel === 'safe' ? 'Safe Zone' : 'Unsafe Zone'}</p>
                    <p className="text-xs">{selectedZone.review}</p>
                    <p className="text-xs text-muted-foreground flex items-center gap-1"><User className="size-3" /> {selectedZone.user}</p>
                </CardContent>
            </Card>
          </InfoWindow>
        )}
      </Map>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Mark a Zone</DialogTitle>
            <DialogDescription>
              Add a review for this location to help others stay safe.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label>Safety Level</Label>
              <RadioGroup defaultValue="safe" value={newZoneSafety} onValueChange={(val: 'safe' | 'unsafe') => setNewZoneSafety(val)}>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="safe" id="safe" />
                  <Label htmlFor="safe">Safe</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="unsafe" id="unsafe" />
                  <Label htmlFor="unsafe">Unsafe</Label>
                </div>
              </RadioGroup>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="review">Review</Label>
              <Textarea id="review" placeholder="e.g., This street is well-lit and has cameras." value={newZoneReview} onChange={(e) => setNewZoneReview(e.target.value)} />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDialogOpen(false)}>Cancel</Button>
            <Button onClick={handleAddZone}>Add Zone</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <div className="absolute bottom-4 left-4 bg-background/80 p-2 rounded-lg shadow-lg text-xs">
        Click on the map to mark a new safe or unsafe zone.
      </div>
    </div>
  );
}
