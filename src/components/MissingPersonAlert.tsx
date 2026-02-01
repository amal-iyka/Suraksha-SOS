import { useState } from "react";
import { AlertTriangle, Share2, User, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { toast } from "sonner";

interface MissingPersonAlertProps {
  translations: {
    missingPerson: string;
    reportMissing: string;
    personName: string;
    age: string;
    description: string;
    lastSeenLocation: string;
    contactNumber: string;
    shareAlert: string;
    alertShared: string;
    fillDetails: string;
    quickAlert: string;
  };
  currentLocation: { latitude: number; longitude: number } | null;
}

interface MissingPersonData {
  name: string;
  age: string;
  description: string;
  lastLocation: string;
  contactNumber: string;
}

export function MissingPersonAlert({
  translations,
  currentLocation,
}: MissingPersonAlertProps) {
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState<MissingPersonData>({
    name: "",
    age: "",
    description: "",
    lastLocation: "",
    contactNumber: "",
  });

  const handleShare = async () => {
    if (!formData.name || !formData.contactNumber) {
      toast.error(translations.fillDetails);
      return;
    }

    const locationString = currentLocation
      ? `https://maps.google.com/?q=${currentLocation.latitude},${currentLocation.longitude}`
      : formData.lastLocation || "Unknown";

    const alertMessage = `🚨 MISSING PERSON ALERT 🚨

Name: ${formData.name}
Age: ${formData.age || "Not specified"}
Description: ${formData.description || "Not provided"}
Last Known Location: ${locationString}
Contact: ${formData.contactNumber}

Please share this alert and contact immediately if found!`;

    // Try Web Share API first
    if (navigator.share) {
      try {
        await navigator.share({
          title: "Missing Person Alert",
          text: alertMessage,
        });
        toast.success(translations.alertShared);
        setOpen(false);
        return;
      } catch (error) {
        console.log("Share cancelled or failed");
      }
    }

    // Fallback to SMS
    const smsBody = encodeURIComponent(alertMessage);
    window.location.href = `sms:?body=${smsBody}`;
    toast.success(translations.alertShared);
    setOpen(false);
  };

  const handleQuickAlert = async () => {
    const locationString = currentLocation
      ? `https://maps.google.com/?q=${currentLocation.latitude},${currentLocation.longitude}`
      : "Location unavailable";

    const quickMessage = `🚨 URGENT: Person missing from this location: ${locationString}. Please help!`;

    if (navigator.share) {
      try {
        await navigator.share({
          title: "Missing Person Alert",
          text: quickMessage,
        });
        toast.success(translations.alertShared);
        return;
      } catch (error) {
        console.log("Share cancelled");
      }
    }

    // Fallback to SMS
    const smsBody = encodeURIComponent(quickMessage);
    window.location.href = `sms:?body=${smsBody}`;
    toast.success(translations.alertShared);
  };

  return (
    <div className="space-y-4">
      {/* Quick Alert Button */}
      <Button
        onClick={handleQuickAlert}
        variant="outline"
        className="w-full h-16 text-lg border-2 border-warning-yellow bg-warning-yellow/10 hover:bg-warning-yellow/20 text-foreground"
      >
        <AlertTriangle className="w-6 h-6 mr-3 text-warning-yellow" />
        {translations.quickAlert}
      </Button>

      {/* Detailed Report Dialog */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>
          <Button
            variant="outline"
            className="w-full h-14 text-base border-border"
          >
            <User className="w-5 h-5 mr-2" />
            {translations.reportMissing}
          </Button>
        </DialogTrigger>
        <DialogContent className="max-w-sm mx-4">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-warning-yellow" />
              {translations.missingPerson}
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-4 mt-4">
            <div className="space-y-2">
              <Label htmlFor="name" className="flex items-center gap-2">
                <User className="w-4 h-4" />
                {translations.personName} *
              </Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, name: e.target.value }))
                }
                placeholder="Enter name"
                className="h-12 text-base"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="age">{translations.age}</Label>
              <Input
                id="age"
                value={formData.age}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, age: e.target.value }))
                }
                placeholder="e.g., 25"
                className="h-12 text-base"
                type="number"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">{translations.description}</Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    description: e.target.value,
                  }))
                }
                placeholder="Clothing, appearance..."
                className="min-h-20 text-base"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="location" className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                {translations.lastSeenLocation}
              </Label>
              <Input
                id="location"
                value={formData.lastLocation}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    lastLocation: e.target.value,
                  }))
                }
                placeholder="Where last seen"
                className="h-12 text-base"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="contact" className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                {translations.contactNumber} *
              </Label>
              <Input
                id="contact"
                value={formData.contactNumber}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    contactNumber: e.target.value,
                  }))
                }
                placeholder="Contact phone"
                className="h-12 text-base"
                type="tel"
              />
            </div>

            <Button
              onClick={handleShare}
              className="w-full h-14 text-lg bg-primary hover:bg-primary/90"
            >
              <Share2 className="w-5 h-5 mr-2" />
              {translations.shareAlert}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
