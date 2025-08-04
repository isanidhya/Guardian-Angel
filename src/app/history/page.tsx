'use client';

import { useState } from 'react';
import type { Alert } from '@/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { format } from 'date-fns';

const initialAlerts: Alert[] = [
  { id: '1', timestamp: new Date(2023, 10, 15, 21, 30), location: { lat: 34.0522, lng: -118.2437 } },
  { id: '2', timestamp: new Date(2023, 9, 2, 14, 0), location: { lat: 40.7128, lng: -74.0060 } },
];

export default function HistoryPage() {
  const [alerts] = useState<Alert[]>(initialAlerts);

  return (
    <div className="space-y-6">
       <h1 className="text-3xl font-bold font-headline">Alert History</h1>
      <Card>
        <CardHeader>
          <CardTitle>Past Alerts</CardTitle>
          <CardDescription>A log of all emergency alerts you have sent.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date & Time</TableHead>
                <TableHead>Location (Lat, Lng)</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {alerts.map((alert) => (
                <TableRow key={alert.id}>
                  <TableCell className="font-medium">{format(alert.timestamp, "PPP p")}</TableCell>
                  <TableCell>{`${alert.location.lat.toFixed(4)}, ${alert.location.lng.toFixed(4)}`}</TableCell>
                </TableRow>
              ))}
               {alerts.length === 0 && (
                <TableRow>
                    <TableCell colSpan={2} className="h-24 text-center">
                    No alert history found.
                    </TableCell>
                </TableRow>
                )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
