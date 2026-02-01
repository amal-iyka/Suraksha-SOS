import { Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Language, languageNames } from "@/lib/translations";

interface QuickLanguageSelectorProps {
  currentLanguage: Language;
  onSelect: (language: Language) => void;
}

const languages: Language[] = ["en", "hi", "ta", "te", "bn"];

export function QuickLanguageSelector({
  currentLanguage,
  onSelect,
}: QuickLanguageSelectorProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="sm"
          className="h-9 px-3 gap-2 text-muted-foreground hover:text-foreground"
        >
          <Globe className="w-4 h-4" />
          <span className="text-sm font-medium">
            {languageNames[currentLanguage]}
          </span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-32">
        {languages.map((lang) => (
          <DropdownMenuItem
            key={lang}
            onClick={() => onSelect(lang)}
            className={`text-base py-3 ${
              currentLanguage === lang ? "bg-primary/10 text-primary" : ""
            }`}
          >
            {languageNames[lang]}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
