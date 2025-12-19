'use client';

import { Map, Grid3X3 } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface MapToggleProps {
  isMapView: boolean;
  onToggle: () => void;
}

export default function MapToggle({ isMapView, onToggle }: MapToggleProps) {
  return (
    <Button
      onClick={onToggle}
      className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 rounded-full shadow-lg hover:shadow-xl transition-all duration-200 px-6 py-6 bg-foreground text-background hover:bg-foreground/90"
    >
      {isMapView ? (
        <>
          <Grid3X3 className="h-5 w-5 mr-2" />
          <span className="font-semibold">Show list</span>
        </>
      ) : (
        <>
          <Map className="h-5 w-5 mr-2" />
          <span className="font-semibold">Show map</span>
        </>
      )}
    </Button>
  );
}
