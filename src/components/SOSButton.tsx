import { useState, useCallback, useRef } from "react";
import { cn } from "@/lib/utils";

interface SOSButtonProps {
  onTrigger: () => void;
  isTriggering?: boolean;
  label: string;
  holdLabel: string;
  releaseLabel: string;
  sendingLabel: string;
}

export function SOSButton({
  onTrigger,
  isTriggering = false,
  label,
  holdLabel,
  releaseLabel,
  sendingLabel,
}: SOSButtonProps) {
  const [isHolding, setIsHolding] = useState(false);
  const [holdProgress, setHoldProgress] = useState(0);
  const holdTimerRef = useRef<NodeJS.Timeout | null>(null);
  const progressIntervalRef = useRef<NodeJS.Timeout | null>(null);

  const HOLD_DURATION = 2000; // 2 seconds to trigger
  const PROGRESS_INTERVAL = 50;

  const startHold = useCallback(() => {
    if (isTriggering) return;
    
    setIsHolding(true);
    setHoldProgress(0);

    progressIntervalRef.current = setInterval(() => {
      setHoldProgress((prev) => Math.min(prev + (PROGRESS_INTERVAL / HOLD_DURATION) * 100, 100));
    }, PROGRESS_INTERVAL);

    holdTimerRef.current = setTimeout(() => {
      setIsHolding(false);
      setHoldProgress(0);
      if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);
      onTrigger();
    }, HOLD_DURATION);
  }, [onTrigger, isTriggering]);

  const endHold = useCallback(() => {
    setIsHolding(false);
    setHoldProgress(0);
    if (holdTimerRef.current) clearTimeout(holdTimerRef.current);
    if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);
  }, []);

  const getButtonText = () => {
    if (isTriggering) return sendingLabel;
    if (isHolding && holdProgress > 50) return releaseLabel;
    if (isHolding) return holdLabel;
    return label;
  };

  return (
    <div className="relative flex flex-col items-center gap-6">
      {/* Outer glow ring */}
      <div
        className={cn(
          "absolute w-72 h-72 rounded-full transition-all duration-300",
          isHolding
            ? "bg-primary/30 scale-110"
            : isTriggering
            ? "bg-primary/50 animate-ping"
            : "bg-primary/10"
        )}
      />

      {/* Progress ring */}
      <svg
        className="absolute w-64 h-64 -rotate-90"
        viewBox="0 0 100 100"
      >
        <circle
          cx="50"
          cy="50"
          r="45"
          fill="none"
          stroke="hsl(var(--border))"
          strokeWidth="4"
        />
        <circle
          cx="50"
          cy="50"
          r="45"
          fill="none"
          stroke="hsl(var(--primary))"
          strokeWidth="4"
          strokeLinecap="round"
          strokeDasharray={`${holdProgress * 2.83} 283`}
          className="transition-all duration-100"
        />
      </svg>

      {/* Main SOS Button */}
      <button
        className={cn(
          "relative z-10 w-56 h-56 rounded-full",
          "bg-gradient-to-b from-primary to-destructive",
          "flex flex-col items-center justify-center gap-2",
          "text-primary-foreground font-bold",
          "shadow-2xl shadow-primary/50",
          "touch-manipulation select-none",
          "transition-transform duration-150",
          "active:scale-95",
          isHolding ? "scale-105" : "sos-breathe",
          isTriggering && "sos-pulse"
        )}
        onMouseDown={startHold}
        onMouseUp={endHold}
        onMouseLeave={endHold}
        onTouchStart={startHold}
        onTouchEnd={endHold}
        onTouchCancel={endHold}
        disabled={isTriggering}
        aria-label="SOS Emergency Button"
      >
        <span className="text-6xl font-black tracking-wider">SOS</span>
        <span className="text-sm opacity-90 px-4 text-center">
          {getButtonText()}
        </span>
      </button>

      {/* Instruction text */}
      <p className="text-muted-foreground text-center text-sm mt-4">
        {isHolding ? releaseLabel : holdLabel}
      </p>
    </div>
  );
}
