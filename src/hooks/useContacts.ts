import { useState, useEffect, useCallback } from "react";
import { EmergencyContact } from "@/types";

const STORAGE_KEY = "sos_emergency_contacts";

export function useContacts() {
  const [contacts, setContacts] = useState<EmergencyContact[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        setContacts(JSON.parse(stored));
      } catch (e) {
        console.error("Failed to parse contacts", e);
      }
    }
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(contacts));
    }
  }, [contacts, isLoaded]);

  const addContact = useCallback((contact: Omit<EmergencyContact, "id">) => {
    const newContact: EmergencyContact = {
      ...contact,
      id: crypto.randomUUID(),
    };
    setContacts((prev) => [...prev, newContact]);
    return newContact;
  }, []);

  const updateContact = useCallback((id: string, updates: Partial<EmergencyContact>) => {
    setContacts((prev) =>
      prev.map((c) => (c.id === id ? { ...c, ...updates } : c))
    );
  }, []);

  const deleteContact = useCallback((id: string) => {
    setContacts((prev) => prev.filter((c) => c.id !== id));
  }, []);

  const setPrimaryContact = useCallback((id: string) => {
    setContacts((prev) =>
      prev.map((c) => ({ ...c, isPrimary: c.id === id }))
    );
  }, []);

  const getPrimaryContact = useCallback(() => {
    return contacts.find((c) => c.isPrimary) || contacts[0] || null;
  }, [contacts]);

  return {
    contacts,
    isLoaded,
    addContact,
    updateContact,
    deleteContact,
    setPrimaryContact,
    getPrimaryContact,
  };
}
