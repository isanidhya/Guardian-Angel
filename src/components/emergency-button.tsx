"use client";

import { useToast } from "@/hooks/use-toast";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Siren } from "lucide-react";

export function EmergencyButton() {
  const { toast } = useToast();

  const handleAlert = () => {
    // In a real app, this would trigger a Firebase Function
    // to send SMS via Twilio.
    console.log("Emergency Alert Triggered!");
    toast({
      title: "Emergency Alert Sent",
      description: "Your emergency contacts have been notified with your current location.",
      variant: "destructive",
    });
  };

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button variant="destructive" className="flex items-center gap-2 font-bold shadow-lg animate-pulse">
          <Siren className="h-5 w-5" />
          <span className="hidden sm:inline">SOS</span>
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Confirm Emergency Alert</AlertDialogTitle>
          <AlertDialogDescription>
            This will immediately send an SMS with your current location to your
            emergency contacts. Are you sure you want to proceed?
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction
            onClick={handleAlert}
            className="bg-destructive hover:bg-destructive/90"
          >
            Yes, Send Alert
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
