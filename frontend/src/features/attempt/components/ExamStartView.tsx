import { Stack, Paper, Typography, Chip, Alert, Button, Box } from "@mui/material";
import VideocamOffIcon from "@mui/icons-material/VideocamOff";
import { Exam } from "../../exam/types/exam.types";

interface ExamStartViewProps {
  exam?: Exam;
  questionsLength: number;
  isCamProtoEnabled: boolean;
  preCheckBlocked: boolean;
  preCheckReady: boolean;
  videoRef: React.RefObject<HTMLVideoElement | null>;
  cameraError: string | null;
  onRetryCamera: () => void;
  startError: string | null;
  hasNotStarted: boolean;
  hasEnded: boolean;
  onStartExam: () => void;
}

const styles = {
  startStack: { spacing: 4, alignItems: "center", mt: 8 },
  startPaper: {
    p: 5,
    borderRadius: 3,
    maxWidth: 520,
    width: "100%",
    textAlign: "center",
    boxShadow: 4,
  },
  alertLeft: { mb: 2, textAlign: "left" },
  alertInfo: { mb: 2 },
  startBtn: {
    px: 5,
    py: 1.5,
    borderRadius: 2,
    fontWeight: 700,
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
  },
  retryBtn: { mt: 1, fontWeight: 600 },
  videoBox: {
    width: "100%",
    maxWidth: 240,
    height: 180,
    bgcolor: "black",
    borderRadius: 2,
    mx: "auto",
    mb: 3,
    overflow: "hidden",
    border: "2px solid",
    borderColor: "success.main",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  video: { width: "100%", height: "100%", objectFit: "cover" } as React.CSSProperties,
};

export default function ExamStartView({
  exam,
  questionsLength,
  isCamProtoEnabled,
  preCheckBlocked,
  preCheckReady,
  videoRef,
  cameraError,
  onRetryCamera,
  startError,
  hasNotStarted,
  hasEnded,
  onStartExam,
}: ExamStartViewProps) {
  const startTime = exam?.startTime ? new Date(exam.startTime) : null;
  const endTime = exam?.endTime ? new Date(exam.endTime) : null;

  return (
    <Stack sx={styles.startStack}>
      <Paper sx={styles.startPaper}>
        <Typography variant="h4" fontWeight={700} mb={1}>
          {exam?.title ?? "Exam"}
        </Typography>
        {exam?.description && (
          <Typography color="text.secondary" mb={2}>
            {exam.description}
          </Typography>
        )}
        <Stack direction="row" spacing={2} justifyContent="center" mb={3} flexWrap="wrap">
          <Chip label={`${exam?.duration ?? "?"} min`} color="primary" variant="outlined" />
          <Chip label={`${exam?.totalMarks ?? "?"} marks`} color="secondary" variant="outlined" />
          <Chip label={`${questionsLength} questions`} variant="outlined" />
        </Stack>

        {isCamProtoEnabled && preCheckBlocked && (
          <Alert severity="error" sx={styles.alertLeft} icon={<VideocamOffIcon />}>
            <strong>Camera Required</strong>
            <br />
            {cameraError || "Camera access was denied. You cannot start this exam without camera access."}
            <br />
            <Button 
              size="small" 
              color="inherit" 
              variant="outlined" 
              onClick={onRetryCamera}
              sx={styles.retryBtn}
            >
              Retry Camera Check
            </Button>
          </Alert>
        )}
        {isCamProtoEnabled && !preCheckBlocked && !preCheckReady && (
          <Alert severity="info" sx={styles.alertLeft}>
            Waiting for camera permission… Please allow access in your browser's dialog.
          </Alert>
        )}
        {isCamProtoEnabled && preCheckReady && (
          <>
            <Box sx={styles.videoBox}>
              <video 
                ref={videoRef} 
                autoPlay 
                muted 
                playsInline 
                style={styles.video} 
              />
            </Box>
            <Alert severity="success" sx={styles.alertLeft}>
              ✅ Camera is ready. You can start the exam.
            </Alert>
          </>
        )}

        {startError && (
          <Alert severity="error" sx={styles.alertInfo}>
            {startError}
          </Alert>
        )}
        {hasNotStarted && startTime && (
          <Alert severity="info" sx={styles.alertInfo}>
            This exam starts on {startTime.toLocaleString()}. You cannot start it early.
          </Alert>
        )}
        {hasEnded && endTime && (
          <Alert severity="warning" sx={styles.alertInfo}>
            This exam concluded on {endTime.toLocaleString()}. It is no longer accessible.
          </Alert>
        )}

        <Button
          variant="contained"
          size="large"
          onClick={onStartExam}
          disabled={hasNotStarted || hasEnded || (isCamProtoEnabled && preCheckBlocked)}
          sx={styles.startBtn}
        >
          Start Exam
        </Button>
      </Paper>
    </Stack>
  );
}
