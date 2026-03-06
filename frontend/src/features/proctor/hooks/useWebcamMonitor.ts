import { useEffect, useRef, useCallback, useState, RefObject } from "react";
import { useLogViolationMutation, useUploadSnapshotMutation } from "../api/proctorApi";

const SNAPSHOT_INTERVAL_MS = 30_000;

interface UseWebcamMonitorOptions {
  attemptId: string | undefined;
  enabled: boolean;
}

interface UseWebcamMonitorReturn {
  videoRef: RefObject<HTMLVideoElement | null>;
  canvasRef: RefObject<HTMLCanvasElement | null>;
  cameraReady: boolean;
  cameraBlocked: boolean;
}

export function useWebcamMonitor({
  attemptId,
  enabled,
}: UseWebcamMonitorOptions): UseWebcamMonitorReturn {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const [cameraReady, setCameraReady] = useState(false);
  const [cameraBlocked, setCameraBlocked] = useState(false);

  const [logViolation] = useLogViolationMutation();
  const [uploadSnapshot] = useUploadSnapshotMutation();

  const captureSnapshot = useCallback(async () => {
    if (!attemptId || !videoRef.current || !canvasRef.current) return;
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (video.readyState < 2) return;

    canvas.width = 320;
    canvas.height = 240;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.drawImage(video, 0, 0, 320, 240);
    const snapshotUrl = canvas.toDataURL("image/jpeg", 0.5);

    try {
      await uploadSnapshot({ attemptId, snapshotUrl });
    } catch (err) {
      console.error("Failed to upload snapshot", err);
    }
  }, [attemptId, uploadSnapshot]);

  const startCamera = useCallback(async () => {
    if (!enabled || !attemptId) return;
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: 320, height: 240, facingMode: "user" },
        audio: false,
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }
      setCameraReady(true);
      setCameraBlocked(false);
      intervalRef.current = setInterval(captureSnapshot, SNAPSHOT_INTERVAL_MS);
    } catch (err) {
      const isDenied =
        err instanceof DOMException &&
        (err.name === "NotAllowedError" || err.name === "PermissionDeniedError");

      setCameraBlocked(true);
      setCameraReady(false);

      if (isDenied) {
        try {
          await logViolation({ attemptId, type: "WEBCAM_MISSING" });
        } catch (err) {
          console.error("Failed to log violation", err);
        }
      }
    }
  }, [enabled, attemptId, logViolation, captureSnapshot]);

  const stopCamera = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    setCameraReady(false);
  }, []);

  useEffect(() => {
    let active = true;
    if (enabled && attemptId && active) {
      setTimeout(() => {
        if (active) void startCamera();
      }, 0);
    }
    return () => {
      active = false;
      stopCamera();
    };
  }, [enabled, attemptId, startCamera, stopCamera]);

  return { videoRef, canvasRef, cameraReady, cameraBlocked };
}
