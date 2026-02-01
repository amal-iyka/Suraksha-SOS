import { Phone, Trash2, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { EmergencyContact } from "@/types";
import { cn } from "@/lib/utils";

interface ContactCardProps {
  contact: EmergencyContact;
  onDelete: (id: string) => void;
  onSetPrimary: (id: string) => void;
  deleteLabel: string;
}

export function ContactCard({ contact, onDelete, onSetPrimary, deleteLabel }: ContactCardProps) {
  const handleCall = () => {
    window.location.href = `tel:${contact.phone}`;
  };

  return (
    <Card className="p-4 flex items-center gap-4 bg-card border-border">
      {/* Avatar/Initial */}
      <div
        className={cn(
          "w-14 h-14 rounded-full flex items-center justify-center text-xl font-bold shrink-0",
          contact.isPrimary
            ? "bg-primary text-primary-foreground"
            : "bg-secondary text-secondary-foreground"
        )}
      >
        {contact.name.charAt(0).toUpperCase()}
      </div>

      {/* Contact Info */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <h3 className="font-semibold text-foreground truncate">{contact.name}</h3>
          {contact.isPrimary && (
            <Star className="w-4 h-4 text-warning-yellow fill-current shrink-0" />
          )}
        </div>
        <p className="text-muted-foreground text-sm">{contact.phone}</p>
      </div>

      {/* Actions */}
      <div className="flex gap-2 shrink-0">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => onSetPrimary(contact.id)}
          className={cn(
            "h-10 w-10",
            contact.isPrimary && "text-warning-yellow"
          )}
          aria-label="Set as primary contact"
        >
          <Star className={cn("w-5 h-5", contact.isPrimary && "fill-current")} />
        </Button>
        
        <Button
          variant="outline"
          size="icon"
          onClick={handleCall}
          className="h-10 w-10 border-safe-green text-safe-green hover:bg-safe-green hover:text-foreground"
          aria-label="Call contact"
        >
          <Phone className="w-5 h-5" />
        </Button>
        
        <Button
          variant="ghost"
          size="icon"
          onClick={() => onDelete(contact.id)}
          className="h-10 w-10 text-destructive hover:bg-destructive/20"
          aria-label={deleteLabel}
        >
          <Trash2 className="w-5 h-5" />
        </Button>
      </div>
    </Card>
  );
}
