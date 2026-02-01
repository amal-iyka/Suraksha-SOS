import { useEffect, useState } from "react";
import { MapPin, Navigation, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface LocationMapProps {
  latitude: number | null;
  longitude: number | null;
  isLoading: boolean;
  error: string | null;
  onRefresh: () => void;
  translations: {
    yourLocation: string;
    refreshLocation: string;
    locationError: string;
    gettingLocation: string;
  };
}

export function LocationMap({
  latitude,
  longitude,
  isLoading,
  error,
  onRefresh,
  translations,
}: LocationMapProps) {
  const [mapUrl, setMapUrl] = useState<string | null>(null);

  useEffect(() => {
    if (latitude && longitude) {
      // Use OpenStreetMap static image
      const zoom = 15;
      setMapUrl(
        `https://staticmap.openstreetmap.de/staticmap.php?center=${latitude},${longitude}&zoom=${zoom}&size=400x200&markers=${latitude},${longitude},red`
      );
    }
  }, [latitude, longitude]);

  return (
    <div className="w-full rounded-xl overflow-hidden border border-border bg-card">
      {/* Map Header */}
      <div className="flex items-center justify-between p-3 border-b border-border">
        <div className="flex items-center gap-2 text-foreground">
          <MapPin className="w-5 h-5 text-primary" />
          <span className="font-medium text-sm">{translations.yourLocation}</span>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={onRefresh}
          disabled={isLoading}
          className="h-8 w-8 p-0"
        >
          <RefreshCw className={cn("w-4 h-4", isLoading && "animate-spin")} />
        </Button>
      </div>

      {/* Map Content */}
      <div className="relative h-48 bg-muted">
        {isLoading && (
          <div className="absolute inset-0 flex items-center justify-center bg-muted">
            <div className="flex flex-col items-center gap-2">
              <Navigation className="w-8 h-8 text-primary animate-pulse" />
              <span className="text-sm text-muted-foreground">
                {translations.gettingLocation}
              </span>
            </div>
          </div>
        )}

        {error && !isLoading && (
          <div className="absolute inset-0 flex items-center justify-center bg-muted">
            <div className="flex flex-col items-center gap-2 px-4 text-center">
              <MapPin className="w-8 h-8 text-destructive" />
              <span className="text-sm text-destructive">
                {translations.locationError}
              </span>
              <Button variant="outline" size="sm" onClick={onRefresh}>
                {translations.refreshLocation}
              </Button>
            </div>
          </div>
        )}

        {mapUrl && !isLoading && !error && (
          <div className="relative w-full h-full">
            <img
              src={mapUrl}
              alt="Your location map"
              className="w-full h-full object-cover"
              onError={() => setMapUrl(null)}
            />
            {/* Fallback marker if image fails */}
            {!mapUrl && latitude && longitude && (
              <div className="absolute inset-0 flex items-center justify-center bg-muted">
                <div className="flex flex-col items-center gap-1">
                  <MapPin className="w-10 h-10 text-primary" />
                  <span className="text-xs text-muted-foreground">
                    {latitude.toFixed(4)}, {longitude.toFixed(4)}
                  </span>
                </div>
              </div>
            )}
          </div>
        )}

        {!mapUrl && !isLoading && !error && latitude && longitude && (
          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-b from-muted to-muted/80">
            <div className="flex flex-col items-center gap-2">
              <div className="relative">
                <div className="w-16 h-16 rounded-full bg-primary/20 animate-ping absolute" />
                <div className="w-16 h-16 rounded-full bg-primary/30 flex items-center justify-center relative">
                  <MapPin className="w-8 h-8 text-primary" />
                </div>
              </div>
              <span className="text-xs text-muted-foreground font-mono">
                {latitude.toFixed(6)}, {longitude.toFixed(6)}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Coordinates Footer */}
      {latitude && longitude && !isLoading && (
        <div className="p-2 bg-muted/50 border-t border-border">
          <p className="text-xs text-center text-muted-foreground font-mono">
            📍 {latitude.toFixed(6)}, {longitude.toFixed(6)}
          </p>
        </div>
      )}
    </div>
  );
}
