import { useEffect, useRef, useState, RefObject, useCallback } from "react";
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
  cameraError: string | null;
  retry: () => Promise<void>;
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
  const [cameraError, setCameraError] = useState<string | null>(null);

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
    if (!enabled) return;
    setCameraError(null);
    try {
      let stream: MediaStream;
      try {
        // Use ideal constraints instead of strict ones, and remove facingMode
        // to support virtual cameras (like Camo, EpocCam) that don't specify facingMode.
        stream = await navigator.mediaDevices.getUserMedia({
          video: { 
            width: { ideal: 320 }, 
            height: { ideal: 240 } 
          },
          audio: false,
        });
      } catch (e) {
        console.warn("Retrying with minimal constraints...", e);
        
        // If that fails, let's try enumerating devices to explicitly grab the first video input
        try {
          const devices = await navigator.mediaDevices.enumerateDevices();
          const videoDevices = devices.filter(d => d.kind === 'videoinput');
          
          if (videoDevices.length > 0) {
             stream = await navigator.mediaDevices.getUserMedia({
                video: { deviceId: { exact: videoDevices[0].deviceId } },
                audio: false
             });
          } else {
             // Absolute fallback
             stream = await navigator.mediaDevices.getUserMedia({
               video: true,
               audio: false,
             });
          }
        } catch (enumerationError) {
             console.warn("Enumeration fallback failed", enumerationError);
             stream = await navigator.mediaDevices.getUserMedia({
               video: true,
               audio: false,
             });
        }
      }

      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }
      setCameraReady(true);
      setCameraBlocked(false);
      setCameraError(null);
      
      if (attemptId) {
        intervalRef.current = setInterval(captureSnapshot, SNAPSHOT_INTERVAL_MS);
      }
    } catch (err) {
      console.error("Webcam access error:", err);
      let errorMsg = "Failed to access camera.";
      const blocked = true;

      if (err instanceof DOMException) {
        if (err.name === "NotAllowedError" || err.name === "PermissionDeniedError") {
          errorMsg = "Camera access was denied. Please check your browser's site permissions.";
        } else if (err.name === "NotFoundError" || err.name === "DevicesNotFoundError") {
          errorMsg = "No camera found on this device.";
        } else if (err.name === "NotReadableError" || err.name === "TrackStartError") {
          errorMsg = "Camera hardware is already in use by another application.";
        } else if (err.name === "OverconstrainedError") {
          errorMsg = "Camera hardware does not support the required resolution.";
        } else if (err.name === "SecurityError") {
          errorMsg = "Webcam access is restricted (check if you are on HTTPS).";
        }
      }

      setCameraBlocked(blocked);
      setCameraReady(false);
      setCameraError(errorMsg);

      if (blocked && attemptId) {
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
    if (enabled && active) {
      setTimeout(() => {
        if (active) void startCamera();
      }, 0);
    }
    return () => {
      active = false;
      stopCamera();
    };
  }, [enabled, attemptId, startCamera, stopCamera]);

  return { videoRef, canvasRef, cameraReady, cameraBlocked, cameraError, retry: startCamera };
}
