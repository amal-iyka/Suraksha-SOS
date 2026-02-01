import { useCallback } from "react";
import { SOSLog } from "@/types";

const STORAGE_KEY = "sos_logs";
const MAX_LOGS = 50;

export function useSOSLog() {
  const getLogs = useCallback((): SOSLog[] => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch (e) {
        console.error("Failed to parse SOS logs", e);
      }
    }
    return [];
  }, []);

  const addLog = useCallback((log: Omit<SOSLog, "id">) => {
    const logs = getLogs();
    const newLog: SOSLog = {
      ...log,
      id: crypto.randomUUID(),
    };
    
    // Keep only the last MAX_LOGS entries
    const updatedLogs = [newLog, ...logs].slice(0, MAX_LOGS);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedLogs));
    
    return newLog;
  }, [getLogs]);

  const clearLogs = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  return {
    getLogs,
    addLog,
    clearLogs,
  };
}
