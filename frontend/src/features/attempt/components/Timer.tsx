import { useEffect, useState, useCallback } from "react";
import { Chip } from "@mui/material";
import AccessTimeIcon from "@mui/icons-material/AccessTime";

interface TimerProps {
  duration: number; 
  startedAt?: string;
  onExpire?: () => void;
}

export default function Timer({ duration, startedAt, onExpire }: TimerProps) {
  const calculateRemaining = useCallback(() => {
    if (!startedAt) return duration * 60;
    const start = new Date(startedAt).getTime();
    const now = Date.now();
    const elapsed = Math.floor((now - start) / 1000);
    const total = duration * 60;
    return Math.max(total - elapsed, 0);
  }, [duration, startedAt]);

  const [timeLeft, setTimeLeft] = useState(calculateRemaining);
  const [prevStartedAt, setPrevStartedAt] = useState(startedAt);
  const [prevDuration, setPrevDuration] = useState(duration);

  if (startedAt !== prevStartedAt || duration !== prevDuration) {
    setPrevStartedAt(startedAt);
    setPrevDuration(duration);
    setTimeLeft(calculateRemaining());
  }

  useEffect(() => {
    if (timeLeft <= 0) {
      onExpire?.();
      return;
    }

    const interval = setInterval(() => {
      setTimeLeft((t: number) => {
        if (t <= 1) {
          clearInterval(interval);
          onExpire?.();
          return 0;
        }
        return t - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [timeLeft, onExpire]);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  const isUrgent = timeLeft < 60;

  return (
    <Chip
      icon={<AccessTimeIcon fontSize="small" />}
      label={`${minutes}:${seconds.toString().padStart(2, "0")}`}
      color={isUrgent ? "error" : "primary"}
      variant={isUrgent ? "filled" : "outlined"}
      sx={{
        fontWeight: 700,
        fontSize: "0.95rem",
        px: 1,
        animation: isUrgent ? "pulse 1s infinite" : "none",
        "@keyframes pulse": {
          "0%": { opacity: 1 },
          "50%": { opacity: 0.6 },
          "100%": { opacity: 1 },
        },
      }}
    />
  );
}