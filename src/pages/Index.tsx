import { useState, useCallback, useEffect } from "react";
import { SOSButton } from "@/components/SOSButton";
import { EmergencyNumbers } from "@/components/EmergencyNumbers";
import { BottomNav } from "@/components/BottomNav";
import { ContactCard } from "@/components/ContactCard";
import { AddContactDialog } from "@/components/AddContactDialog";
import { QuickLanguageSelector } from "@/components/QuickLanguageSelector";
import { LocationMap } from "@/components/LocationMap";
import { MissingPersonAlert } from "@/components/MissingPersonAlert";
import { Onboarding } from "@/components/Onboarding";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Plus, VolumeX, Volume2, Bell, BellOff } from "lucide-react";
import { useContacts } from "@/hooks/useContacts";
import { usePreferences } from "@/hooks/usePreferences";
import { useGeolocation } from "@/hooks/useGeolocation";
import { useSOSLog } from "@/hooks/useSOSLog";
import { useSOSSound } from "@/hooks/useSOSSound";
import { translations } from "@/lib/translations";
import { toast } from "sonner";

type Tab = "home" | "missing" | "contacts" | "settings";

const Index = () => {
  const [activeTab, setActiveTab] = useState<Tab>("home");
  const [isTriggering, setIsTriggering] = useState(false);
  const [showAddContact, setShowAddContact] = useState(false);

  const { contacts, isLoaded: contactsLoaded, addContact, deleteContact, setPrimaryContact, getPrimaryContact } = useContacts();
  const { preferences, isLoaded: prefsLoaded, setLanguage, toggleSilentMode, completeOnboarding, updatePreferences } = usePreferences();
  const { latitude, longitude, error: locationError, isLoading: locationLoading, getCurrentPosition } = useGeolocation();
  const { addLog } = useSOSLog();
  const { playSOSSound, stopSOSSound } = useSOSSound();

  const t = translations[preferences.language];

  // Get location on mount
  useEffect(() => {
    getCurrentPosition();
  }, [getCurrentPosition]);

  const triggerSOS = useCallback(async () => {
    setIsTriggering(true);

    // Play SOS sound if not in silent mode
    if (!preferences.silentMode) {
      playSOSSound();
    }

    try {
      // Get current location
      const location = await getCurrentPosition();
      const locationUrl = location
        ? `https://maps.google.com/?q=${location.latitude},${location.longitude}`
        : "Location unavailable";

      // Get primary contact
      const primaryContact = getPrimaryContact();

      if (primaryContact) {
        // Create SMS message
        const message = encodeURIComponent(
          `🚨 EMERGENCY SOS!\nI need help urgently!\nMy location: ${locationUrl}`
        );

        // Open SMS with pre-filled message
        window.location.href = `sms:${primaryContact.phone}?body=${message}`;

        toast.success(t.sosTriggered, {
          description: t.sendingSMS,
        });

        // Log the SOS trigger
        addLog({
          timestamp: Date.now(),
          location,
          contactsCalled: [primaryContact.id],
          smsSent: true,
        });

        // After a short delay, initiate call
        setTimeout(() => {
          window.location.href = `tel:${primaryContact.phone}`;
        }, 1500);
      } else {
        // No contacts - call emergency number
        toast.warning(t.noContacts, {
          description: t.addFirstContact,
        });
        window.location.href = "tel:112";
      }
    } catch (error) {
      console.error("SOS trigger error:", error);
      // Fallback to emergency number
      window.location.href = "tel:112";
    } finally {
      setTimeout(() => {
        setIsTriggering(false);
        stopSOSSound();
      }, 2000);
    }
  }, [getCurrentPosition, getPrimaryContact, addLog, t, preferences.silentMode, playSOSSound, stopSOSSound]);

  const handleAddContact = (name: string, phone: string) => {
    addContact({ name, phone, isPrimary: contacts.length === 0 });
    toast.success(t.save);
  };

  // Show loading state
  if (!contactsLoaded || !prefsLoaded) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  // Show onboarding for new users
  if (!preferences.hasCompletedOnboarding) {
    return <Onboarding translations={t} onComplete={completeOnboarding} />;
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <header className="sticky top-0 bg-background/95 backdrop-blur border-b border-border z-40 safe-area-pt">
        <div className="max-w-lg mx-auto px-4 py-3 flex items-center justify-between">
          <h1 className="text-xl font-bold text-foreground">{t.appName}</h1>
          <div className="flex items-center gap-2">
            {preferences.silentMode && (
              <VolumeX className="w-5 h-5 text-warning-yellow" />
            )}
            <QuickLanguageSelector
              currentLanguage={preferences.language}
              onSelect={setLanguage}
            />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-lg mx-auto px-4 py-6">
        {/* Home Tab */}
        {activeTab === "home" && (
          <div className="flex flex-col items-center space-y-6">
            {/* SOS Button */}
            <div className="py-4">
              <SOSButton
                onTrigger={triggerSOS}
                isTriggering={isTriggering}
                label={t.sos}
                holdLabel={t.holdForSOS}
                releaseLabel={t.release}
                sendingLabel={t.sending}
              />
            </div>

            {/* Location Map */}
            <div className="w-full">
              <LocationMap
                latitude={latitude}
                longitude={longitude}
                isLoading={locationLoading}
                error={locationError}
                onRefresh={getCurrentPosition}
                translations={{
                  yourLocation: t.yourLocation,
                  refreshLocation: t.refreshLocation,
                  locationError: t.locationError,
                  gettingLocation: t.gettingLocation,
                }}
              />
            </div>

            {/* Emergency Numbers */}
            <div className="w-full">
              <EmergencyNumbers translations={t} />
            </div>
          </div>
        )}

        {/* Missing People Tab */}
        {activeTab === "missing" && (
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-foreground">
              {t.missingPerson}
            </h2>
            
            <MissingPersonAlert
              translations={{
                missingPerson: t.missingPerson,
                reportMissing: t.reportMissing,
                personName: t.personName,
                age: t.age,
                description: t.description,
                lastSeenLocation: t.lastSeenLocation,
                contactNumber: t.contactNumber,
                shareAlert: t.shareAlert,
                alertShared: t.alertShared,
                fillDetails: t.fillDetails,
                quickAlert: t.quickAlert,
              }}
              currentLocation={latitude && longitude ? { latitude, longitude } : null}
            />

            {/* Location for missing person context */}
            <div className="mt-6">
              <LocationMap
                latitude={latitude}
                longitude={longitude}
                isLoading={locationLoading}
                error={locationError}
                onRefresh={getCurrentPosition}
                translations={{
                  yourLocation: t.yourLocation,
                  refreshLocation: t.refreshLocation,
                  locationError: t.locationError,
                  gettingLocation: t.gettingLocation,
                }}
              />
            </div>
          </div>
        )}

        {/* Contacts Tab */}
        {activeTab === "contacts" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-foreground">
                {t.emergencyContacts}
              </h2>
              <Button onClick={() => setShowAddContact(true)} size="icon" className="h-12 w-12">
                <Plus className="w-6 h-6" />
              </Button>
            </div>

            {contacts.length === 0 ? (
              <div className="text-center py-12">
                <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-muted flex items-center justify-center">
                  <Plus className="w-10 h-10 text-muted-foreground" />
                </div>
                <p className="text-muted-foreground mb-4">{t.noContacts}</p>
                <Button onClick={() => setShowAddContact(true)}>
                  {t.addFirstContact}
                </Button>
              </div>
            ) : (
              <div className="space-y-3">
                {contacts.map((contact) => (
                  <ContactCard
                    key={contact.id}
                    contact={contact}
                    onDelete={deleteContact}
                    onSetPrimary={setPrimaryContact}
                    deleteLabel={t.delete}
                  />
                ))}
              </div>
            )}

            <AddContactDialog
              open={showAddContact}
              onOpenChange={setShowAddContact}
              onSave={handleAddContact}
              translations={t}
            />
          </div>
        )}

        {/* Settings Tab */}
        {activeTab === "settings" && (
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-foreground">{t.settings}</h2>

            {/* Silent Mode */}
            <div className="flex items-center justify-between p-4 bg-card rounded-lg border border-border">
              <div className="flex items-center gap-3">
                {preferences.silentMode ? (
                  <VolumeX className="w-6 h-6 text-warning-yellow" />
                ) : (
                  <Volume2 className="w-6 h-6 text-muted-foreground" />
                )}
                <div>
                  <Label className="text-base font-medium">{t.silentMode}</Label>
                  <p className="text-sm text-muted-foreground">{t.silentModeDesc}</p>
                </div>
              </div>
              <Switch
                checked={preferences.silentMode}
                onCheckedChange={toggleSilentMode}
              />
            </div>

            {/* SOS Sound Toggle (inverse of silent mode for clarity) */}
            <div className="flex items-center justify-between p-4 bg-card rounded-lg border border-border">
              <div className="flex items-center gap-3">
                {!preferences.silentMode ? (
                  <Bell className="w-6 h-6 text-primary" />
                ) : (
                  <BellOff className="w-6 h-6 text-muted-foreground" />
                )}
                <div>
                  <Label className="text-base font-medium">{t.sosSound}</Label>
                  <p className="text-sm text-muted-foreground">{t.sosSoundDesc}</p>
                </div>
              </div>
              <Switch
                checked={!preferences.silentMode}
                onCheckedChange={() => toggleSilentMode()}
              />
            </div>
          </div>
        )}
      </main>

      {/* Bottom Navigation */}
      <BottomNav
        activeTab={activeTab}
        onTabChange={setActiveTab}
        labels={{
          home: t.home,
          missing: t.missing,
          contacts: t.contacts,
          settings: t.settings,
        }}
      />
    </div>
  );
};

export default Index;
