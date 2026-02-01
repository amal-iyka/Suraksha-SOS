import { Home, Users, Settings, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Tab = "home" | "missing" | "contacts" | "settings";

interface BottomNavProps {
  activeTab: Tab;
  onTabChange: (tab: Tab) => void;
  labels: {
    home: string;
    missing: string;
    contacts: string;
    settings: string;
  };
}

export function BottomNav({ activeTab, onTabChange, labels }: BottomNavProps) {
  const tabs: { key: Tab; icon: typeof Home; label: string }[] = [
    { key: "home", icon: Home, label: labels.home },
    { key: "missing", icon: AlertTriangle, label: labels.missing },
    { key: "contacts", icon: Users, label: labels.contacts },
    { key: "settings", icon: Settings, label: labels.settings },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-card border-t border-border safe-area-pb">
      <div className="flex justify-around items-center h-16 max-w-lg mx-auto">
        {tabs.map(({ key, icon: Icon, label }) => (
          <Button
            key={key}
            variant="ghost"
            className={cn(
              "flex-1 flex flex-col items-center gap-1 h-full rounded-none",
              activeTab === key
                ? "text-primary bg-primary/10"
                : "text-muted-foreground"
            )}
            onClick={() => onTabChange(key)}
          >
            <Icon className="w-5 h-5" />
            <span className="text-xs font-medium truncate max-w-[60px]">{label}</span>
          </Button>
        ))}
      </div>
    </nav>
  );
}
