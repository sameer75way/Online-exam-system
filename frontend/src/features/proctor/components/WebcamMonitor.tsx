import { useRef } from "react";
import { Box, Chip, Tooltip } from "@mui/material";
import VideocamIcon from "@mui/icons-material/Videocam";
import VideocamOffIcon from "@mui/icons-material/VideocamOff";
import { useWebcamMonitor } from "../hooks/useWebcamMonitor";

const styles = {
  container: {
    position: "fixed",
    top: 80,
    right: 20,
    zIndex: 1300,
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-end",
    gap: 0.5,
  },
  chip: { fontWeight: 600, fontSize: "0.7rem" },
  videoBox: (cameraReady: boolean) => ({
    width: 160,
    height: 120,
    borderRadius: 2,
    overflow: "hidden",
    border: "2px solid",
    borderColor: cameraReady ? "success.main" : "error.main",
    backgroundColor: "black",
    boxShadow: 4,
  }),
  video: { width: "100%", height: "100%", objectFit: "cover" } as React.CSSProperties,
};

interface WebcamMonitorProps {
  attemptId: string;
  enabled: boolean;
}

export default function WebcamMonitor({ attemptId, enabled }: WebcamMonitorProps) {
  const { videoRef, canvasRef, cameraReady } = useWebcamMonitor({ attemptId, enabled });
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <>
      <canvas ref={canvasRef} style={{ display: "none" }} />
      <Box
        ref={containerRef}
        sx={styles.container}
      >
        <Tooltip title={cameraReady ? "Webcam is being monitored" : "Camera not active"}>
          <Chip
            icon={cameraReady ? <VideocamIcon /> : <VideocamOffIcon />}
            label={cameraReady ? "Monitored" : "No Camera"}
            size="small"
            color={cameraReady ? "success" : "error"}
            sx={styles.chip}
          />
        </Tooltip>

        <Box
          sx={styles.videoBox(cameraReady)}
        >
          <video
            ref={videoRef}
            autoPlay
            muted
            playsInline
            style={styles.video}
          />
        </Box>
      </Box>
    </>
  );
}
