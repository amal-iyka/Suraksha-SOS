import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Translations } from "@/lib/translations";

interface AddContactDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave: (name: string, phone: string) => void;
  translations: Translations;
}

export function AddContactDialog({ open, onOpenChange, onSave, translations }: AddContactDialogProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  const handleSave = () => {
    if (name.trim() && phone.trim()) {
      onSave(name.trim(), phone.trim());
      setName("");
      setPhone("");
      onOpenChange(false);
    }
  };

  const handleClose = () => {
    setName("");
    setPhone("");
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-xl">{translations.addContact}</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="name" className="text-base">{translations.name}</Label>
            <Input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="John Doe"
              className="h-12 text-lg"
              autoComplete="name"
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="phone" className="text-base">{translations.phone}</Label>
            <Input
              id="phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91 98765 43210"
              className="h-12 text-lg"
              autoComplete="tel"
            />
          </div>
        </div>
        
        <DialogFooter className="gap-2">
          <Button variant="outline" onClick={handleClose} className="h-12">
            {translations.cancel}
          </Button>
          <Button 
            onClick={handleSave} 
            disabled={!name.trim() || !phone.trim()}
            className="h-12"
          >
            {translations.save}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
