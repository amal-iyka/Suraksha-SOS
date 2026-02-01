import { Phone, Ambulance, Shield, Flame } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Translations } from "@/lib/translations";

interface EmergencyNumbersProps {
  translations: Translations;
}

const emergencyServices = [
  { key: "police", number: "100", icon: Shield },
  { key: "ambulance", number: "102", icon: Ambulance },
  { key: "women", number: "1091", icon: Phone },
  { key: "fire", number: "101", icon: Flame },
] as const;

export function EmergencyNumbers({ translations }: EmergencyNumbersProps) {
  const handleCall = (number: string) => {
    window.location.href = `tel:${number}`;
  };

  return (
    <div className="space-y-3">
      <h3 className="text-lg font-semibold text-foreground mb-4">
        {translations.emergencyNumbers}
      </h3>
      
      <div className="grid grid-cols-2 gap-3">
        {emergencyServices.map(({ key, number, icon: Icon }) => (
          <Button
            key={key}
            variant="outline"
            className="h-20 flex flex-col gap-2 border-2 hover:border-primary hover:bg-primary/10"
            onClick={() => handleCall(number)}
          >
            <Icon className="w-6 h-6" />
            <div className="text-center">
              <div className="text-xs text-muted-foreground">
                {translations[key as keyof Translations] as string}
              </div>
              <div className="font-bold text-lg">{number}</div>
            </div>
          </Button>
        ))}
      </div>
    </div>
  );
}
