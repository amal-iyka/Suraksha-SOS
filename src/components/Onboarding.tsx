import { useState } from "react";
import { Shield, Users, MapPin, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Translations } from "@/lib/translations";

interface OnboardingProps {
  translations: Translations;
  onComplete: () => void;
}

export function Onboarding({ translations, onComplete }: OnboardingProps) {
  const [step, setStep] = useState(0);

  const steps = [
    {
      icon: Shield,
      title: translations.onboarding.welcome,
      description: translations.onboarding.step1,
    },
    {
      icon: Users,
      title: translations.emergencyContacts,
      description: translations.onboarding.step2,
    },
    {
      icon: MapPin,
      title: translations.shareLocation,
      description: translations.onboarding.step3,
    },
  ];

  const handleNext = () => {
    if (step < steps.length - 1) {
      setStep(step + 1);
    } else {
      onComplete();
    }
  };

  const currentStep = steps[step];
  const Icon = currentStep.icon;

  return (
    <div className="fixed inset-0 bg-background z-50 flex flex-col items-center justify-center p-6">
      {/* Progress dots */}
      <div className="flex gap-2 mb-12">
        {steps.map((_, index) => (
          <div
            key={index}
            className={`w-3 h-3 rounded-full transition-colors ${
              index === step ? "bg-primary" : "bg-muted"
            }`}
          />
        ))}
      </div>

      {/* Icon */}
      <div className="w-32 h-32 rounded-full bg-primary/20 flex items-center justify-center mb-8">
        <Icon className="w-16 h-16 text-primary" />
      </div>

      {/* Content */}
      <div className="text-center max-w-sm mb-12">
        <h1 className="text-2xl font-bold text-foreground mb-4">
          {currentStep.title}
        </h1>
        <p className="text-muted-foreground text-lg">
          {currentStep.description}
        </p>
      </div>

      {/* Actions */}
      <div className="flex flex-col gap-3 w-full max-w-xs">
        <Button
          size="lg"
          onClick={handleNext}
          className="h-14 text-lg"
        >
          {step === steps.length - 1
            ? translations.onboarding.getStarted
            : translations.onboarding.next}
          <ChevronRight className="w-5 h-5 ml-2" />
        </Button>
        
        {step < steps.length - 1 && (
          <Button
            variant="ghost"
            onClick={onComplete}
            className="h-12 text-muted-foreground"
          >
            {translations.onboarding.skip}
          </Button>
        )}
      </div>
    </div>
  );
}
