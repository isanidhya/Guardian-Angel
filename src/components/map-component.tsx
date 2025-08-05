
"use client";

import { useState, useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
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

const safeIcon = new L.Icon({
  iconUrl: 'https://img.icons8.com/plasticine/100/marker.png',
  iconSize: [40, 40],
  iconAnchor: [20, 40],
  popupAnchor: [0, -40],
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
  shadowSize: [41, 41]
});

const unsafeIcon = new L.Icon({
  iconUrl: 'https://img.icons8.com/fluency/48/location-off.png',
  iconSize: [40, 40],
  iconAnchor: [20, 40],
  popupAnchor: [0, -40],
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
  shadowSize: [41, 41]
});

const userIcon = L.divIcon({
  html: `<div class="relative flex items-center justify-center">
          <div class="absolute w-8 h-8 rounded-full bg-primary/30 animate-ping"></div>
          <div class="relative w-4 h-4 rounded-full bg-primary border-2 border-white shadow-md"></div>
         </div>`,
  className: '',
  iconSize: [24, 24],
  iconAnchor: [12, 12],
});


function MapUpdater({ onMapClick, location }: { onMapClick: (e: L.LeafletMouseEvent) => void, location: Coordinates | null }) {
  const map = useMap();

  useEffect(() => {
    map.on('click', onMapClick);
    return () => {
      map.off('click', onMapClick);
    };
  }, [map, onMapClick]);
  
  useEffect(() => {
    if (location) {
      map.setView([location.lat, location.lng], map.getZoom() || 15);
    }
  }, [location, map]);

  return location ? (
    <Marker position={[location.lat, location.lng]} icon={userIcon}>
      <Popup>Your Location</Popup>
    </Marker>
  ) : null;
}

export function MapComponent() {
  const { location, error } = useLocation();
  const [zones, setZones] = useState<Zone[]>(initialZones);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [newZoneCoords, setNewZoneCoords] = useState<Coordinates | null>(null);
  const [newZoneSafety, setNewZoneSafety] = useState<'safe' | 'unsafe'>('safe');
  const [newZoneReview, setNewZoneReview] = useState('');
  const mapRef = useRef<L.Map | null>(null);

  useEffect(() => {
    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
      }
    };
  }, []);

  const handleMapClick = (e: L.LeafletMouseEvent) => {
    setNewZoneCoords({ lat: e.latlng.lat, lng: e.latlng.lng });
    setDialogOpen(true);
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
    <div className="h-full w-full rounded-lg overflow-hidden shadow-md relative">
      <MapContainer
        whenCreated={(mapInstance) => { mapRef.current = mapInstance; }}
        center={[location.lat, location.lng]}
        zoom={15}
        scrollWheelZoom={true}
        style={{ height: '100%', width: '100%' }}
        className="z-0"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <MapUpdater onMapClick={handleMapClick} location={location} />

        {zones.map((zone) => (
          <Marker
            key={zone.id}
            position={[zone.lat, zone.lng]}
            icon={zone.safetyLevel === 'safe' ? safeIcon : unsafeIcon}
          >
            <Popup>
                <Card className="border-none shadow-none">
                    <CardContent className="p-2 space-y-2">
                        <p className="font-bold text-sm">{zone.safetyLevel === 'safe' ? 'Safe Zone' : 'Unsafe Zone'}</p>
                        <p className="text-xs">{zone.review}</p>
                        <p className="text-xs text-muted-foreground flex items-center gap-1"><User className="size-3" /> {zone.user}</p>
                    </CardContent>
                </Card>
            </Popup>
          </Marker>
        ))}
      </MapContainer>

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
      <div className="absolute bottom-4 left-4 bg-background/80 p-2 rounded-lg shadow-lg text-xs z-10">
        Click on the map to mark a new safe or unsafe zone.
      </div>
    </div>
  );
}
