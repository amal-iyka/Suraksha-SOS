import { Check, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Language, languageNames } from "@/lib/translations";
import { cn } from "@/lib/utils";

interface LanguageSelectorProps {
  currentLanguage: Language;
  onSelect: (language: Language) => void;
}

const languages: Language[] = ["en", "hi", "ta", "te", "bn"];

export function LanguageSelector({ currentLanguage, onSelect }: LanguageSelectorProps) {
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 text-muted-foreground mb-4">
        <Globe className="w-5 h-5" />
        <span className="font-medium">Select Language</span>
      </div>
      
      <div className="grid gap-2">
        {languages.map((lang) => (
          <Button
            key={lang}
            variant={currentLanguage === lang ? "default" : "outline"}
            className={cn(
              "w-full justify-between h-14 text-lg",
              currentLanguage === lang && "bg-primary"
            )}
            onClick={() => onSelect(lang)}
          >
            <span>{languageNames[lang]}</span>
            {currentLanguage === lang && <Check className="w-5 h-5" />}
          </Button>
        ))}
      </div>
    </div>
  );
}
