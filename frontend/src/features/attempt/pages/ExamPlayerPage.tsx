import { useState, useCallback, useEffect, useRef } from "react";
import {
  Stack,
  Typography,
  Button,
  Paper,
  Box,
  Chip,
  LinearProgress,
  CircularProgress,
  Alert,
  Divider,
} from "@mui/material";
import VideocamOffIcon from "@mui/icons-material/VideocamOff";
import toast from "react-hot-toast";
import { useParams, useNavigate } from "react-router-dom";

import {
  useStartAttemptMutation,
  useSaveAnswerMutation,
  useSubmitAttemptMutation,
  useGetAttemptByExamQuery,
} from "../api/attemptApi";
import { FetchBaseQueryError } from "@reduxjs/toolkit/query";

import { useGetQuestionsByExamQuery } from "../../question/api/questionApi";
import { useGetExamByIdQuery } from "../../exam/api/examApi";
import { useLogViolationMutation } from "../../proctor/api/proctorApi";
import WebcamMonitor from "../../proctor/components/WebcamMonitor";
import { useWebcamMonitor } from "../../proctor/hooks/useWebcamMonitor";
import { useNotifications } from "../../notifications/NotificationContext";

import Timer from "../components/Timer";
import QuestionNavigator from "../components/QuestionNavigator";
import SubmitExamModal from "../components/SubmitExamModal";
import { Answer } from "../types/attempt.types";

function extractErrorMessage(err: object | Error | FetchBaseQueryError | null): string {
  if (
    typeof err === "object" &&
    err !== null &&
    "data" in err &&
    typeof (err as { data?: object | null }).data === "object"
  ) {
    const data = (err as { data?: { message?: string } }).data;
    if (typeof data?.message === "string") return data.message;
  }
  return "An unexpected error occurred.";
}


export default function ExamPlayerPage() {
  const { examId } = useParams<{ examId: string }>();
  const navigate = useNavigate();

  const { data: examData, isLoading: examLoading } = useGetExamByIdQuery(examId!);
  const { data: questionsData, isLoading: questionsLoading } = useGetQuestionsByExamQuery(examId!);
  const { data: attemptData, isLoading: attemptLoading } = useGetAttemptByExamQuery(examId!);

  const exam = examData?.exam;
  const questions = questionsData?.questions ?? [];

  const [startAttempt] = useStartAttemptMutation();
  const [saveAnswer] = useSaveAnswerMutation();
  const [submitAttempt] = useSubmitAttemptMutation();
  const [logViolation] = useLogViolationMutation();

  const [attemptId, setAttemptId] = useState<string | undefined>();
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [review, setReview] = useState<Record<string, boolean>>({});
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState<number | null>(null);
  const [startError, setStartError] = useState<string | null>(null);
  const [submitOpen, setSubmitOpen] = useState(false);
  const [violationCount, setViolationCount] = useState(0);

  
  const isCamProtoEnabled = import.meta.env.VITE_CAM_PROTO?.toLowerCase() === "true";

  const {
    cameraBlocked: preCheckBlocked,
    cameraReady: preCheckReady,
  } = useWebcamMonitor({ attemptId: undefined, enabled: isCamProtoEnabled ? !attemptId : false });

  const { notifyResult } = useNotifications();
  const submitExamRef = useRef<() => Promise<void>>(async () => {});

  
  const [lastSyncedAttemptId, setLastSyncedAttemptId] = useState<string | undefined>();
  
  if (attemptData?.attempt && attemptData.attempt._id !== lastSyncedAttemptId) {
    const a = attemptData.attempt;
    setLastSyncedAttemptId(a._id);
    setAttemptId(a._id);

    const restored: Record<string, string> = {};
    a.answers.forEach((ans: Answer) => {
      if (ans.selectedAnswer) {
        const qId =
          typeof ans.questionId === "string" ? ans.questionId : ans.questionId._id;
        restored[qId] = ans.selectedAnswer;
      }
    });
    setAnswers(restored);
  }

  
  useEffect(() => {
    if (!attemptId) return;

    const handleVisibility = async () => {
      
      if (!document.hidden) return;

      toast.error("🚫 Tab switch detected — auto-submitting exam!");
      await submitExamRef.current();
    };

    const handlePopState = async () => {
      toast.error("🚫 Navigation detected — auto-submitting exam!");
      await submitExamRef.current();
    };

    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = "Leaving will auto-submit your exam. Are you sure?";
    };

    const handleFullscreenChange = async () => {
      if (document.fullscreenElement) return; 
      toast.error("⚠️ Fullscreen exited — logging violation.");
      try {
        const result = await logViolation({ attemptId, type: "SCREEN_EXIT" }).unwrap();
        setViolationCount(result.violations);
        if (result.terminateExam) {
          toast.error("Too many violations — exam will be auto-submitted.");
          await submitExamRef.current();
        } else {
          document.documentElement.requestFullscreen().catch(() => {});
        }
      } catch {
        document.documentElement.requestFullscreen().catch(() => {});
      }
    };

    window.history.pushState(null, "", window.location.href);
    document.addEventListener("visibilitychange", handleVisibility);
    window.addEventListener("popstate", handlePopState);
    window.addEventListener("beforeunload", handleBeforeUnload);
    document.addEventListener("fullscreenchange", handleFullscreenChange);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibility);
      window.removeEventListener("popstate", handlePopState);
      window.removeEventListener("beforeunload", handleBeforeUnload);
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
    };
  }, [attemptId, logViolation]);

  const startExam = async () => {
    setStartError(null);

    
    if (isCamProtoEnabled && preCheckBlocked) {
      setStartError(
        "Camera access is required to take this exam. Please allow camera access in your browser and reload the page."
      );
      return;
    }

    
    if (isCamProtoEnabled && !preCheckReady) {
      setStartError(
        "Waiting for camera access. Please allow camera access in your browser's permission dialog."
      );
      return;
    }

    try {
      if (attemptData?.attempt) {
        setAttemptId(attemptData.attempt._id);
        return;
      }
      try {
        await document.documentElement.requestFullscreen();
      } catch (e) {
        console.error("Fullscreen request failed", e);
      }
      const res = await startAttempt({ examId: examId! }).unwrap();
      setAttemptId(res.attempt._id);
    } catch (err) {
      setStartError(extractErrorMessage(err as Error) ?? "Failed to start exam. Please try again.");
    }
  };


  const answerQuestion = async (questionId: string, answer: string) => {
    if (!attemptId) return;
    setAnswers((prev) => ({ ...prev, [questionId]: answer }));
    try {
      await saveAnswer({
        attemptId,
        questionId,
        selectedAnswer: answer,
        markedForReview: review[questionId] ?? false,
      });
    } catch {
      toast.error("Failed to save answer. Please try again.");
    }
  };

  const toggleReview = (questionId: string) => {
    setReview((prev) => ({ ...prev, [questionId]: !prev[questionId] }));
  };

  const submitExam = useCallback(async () => {
    if (!attemptId || submitted) return;
    setSubmitted(true);
    setSubmitOpen(false);
    try {
      const result = await submitAttempt({ attemptId }).unwrap();
      setScore(result.score);
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      }
      toast.success("Exam submitted successfully!");
      notifyResult(exam?.title ?? "Exam", result.score, exam?.totalMarks ?? 0);
    } catch {
      toast.error("Failed to submit exam. Please try again.");
      setSubmitted(false);
    }
  }, [attemptId, submitted, submitAttempt, notifyResult, exam]);

  useEffect(() => {
    submitExamRef.current = submitExam;
  }, [submitExam]);

  const goToPrev = () => setCurrent((c) => Math.max(0, c - 1));
  const goToNext = () => setCurrent((c) => Math.min(questions.length - 1, c + 1));

  const now = new Date();
  const startTime = exam?.startTime ? new Date(exam.startTime) : null;
  const endTime = exam?.endTime ? new Date(exam.endTime) : null;

  const hasNotStarted = Boolean(startTime && now < startTime);
  const hasEnded = Boolean(endTime && now > endTime);

  const isLoading = examLoading || questionsLoading || attemptLoading;

  if (isLoading) {
    return (
      <Stack alignItems="center" mt={8}>
        <CircularProgress />
      </Stack>
    );
  }

  
  if (score !== null) {
    return (
      <Stack spacing={3} alignItems="center" mt={8}>
        <Paper
          sx={{
            p: 5,
            textAlign: "center",
            borderRadius: 3,
            background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
            color: "#fff",
            minWidth: 320,
          }}
        >
          <Typography variant="h4" fontWeight={700} mb={1}>
            Exam Submitted!
          </Typography>
          <Typography variant="h2" fontWeight={800}>
            {score}
          </Typography>
          <Typography variant="body1" sx={{ opacity: 0.85 }}>
            out of {exam?.totalMarks ?? "?"} marks
          </Typography>
        </Paper>
        <Stack direction="row" spacing={2}>
          <Button variant="outlined" onClick={() => navigate("/results")}>
            View My Results
          </Button>
          <Button variant="contained" onClick={() => navigate("/dashboard")}>
            Back to Dashboard
          </Button>
        </Stack>
      </Stack>
    );
  }

  
  if (!attemptId) {
    return (
      <Stack spacing={4} alignItems="center" mt={8}>
        <Paper
          sx={{
            p: 5,
            borderRadius: 3,
            maxWidth: 520,
            width: "100%",
            textAlign: "center",
            boxShadow: 4,
          }}
        >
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
            <Chip label={`${questions.length} questions`} variant="outlined" />
          </Stack>

          {}
          {isCamProtoEnabled && preCheckBlocked && (
            <Alert severity="error" sx={{ mb: 2, textAlign: "left" }} icon={<VideocamOffIcon />}>
              <strong>Camera Required</strong>
              <br />
              Camera access was denied. You cannot start this exam without camera access. Please
              allow camera access in your browser settings and reload the page.
            </Alert>
          )}
          {isCamProtoEnabled && !preCheckBlocked && !preCheckReady && (
            <Alert severity="info" sx={{ mb: 2, textAlign: "left" }}>
              Waiting for camera permission… Please allow access in your browser's dialog.
            </Alert>
          )}
          {isCamProtoEnabled && preCheckReady && (
            <Alert severity="success" sx={{ mb: 2, textAlign: "left" }}>
              ✅ Camera is ready. You can start the exam.
            </Alert>
          )}

          {startError && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {startError}
            </Alert>
          )}
          {hasNotStarted && startTime && (
            <Alert severity="info" sx={{ mb: 2 }}>
              This exam starts on {startTime.toLocaleString()}. You cannot start it early.
            </Alert>
          )}
          {hasEnded && endTime && (
            <Alert severity="warning" sx={{ mb: 2 }}>
              This exam concluded on {endTime.toLocaleString()}. It is no longer accessible.
            </Alert>
          )}

          <Button
            variant="contained"
            size="large"
            onClick={startExam}
            disabled={hasNotStarted || hasEnded || (isCamProtoEnabled && preCheckBlocked)}
            sx={{
              px: 5,
              py: 1.5,
              borderRadius: 2,
              fontWeight: 700,
              background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
            }}
          >
            Start Exam
          </Button>
        </Paper>
      </Stack>
    );
  }

  const q = questions[current];
  const answeredCount = Object.keys(answers).length;
  const progress = questions.length > 0 ? (answeredCount / questions.length) * 100 : 0;
  const isTrueFalse = q?.type === "TRUE_FALSE";
  const options = isTrueFalse ? ["True", "False"] : (q?.options ?? []);

  return (
    <Stack spacing={3} mt={2}>

      {/* Live webcam monitor — floating in top-right */}
      {!submitted && isCamProtoEnabled && (
        <WebcamMonitor attemptId={attemptId} enabled={true} />
      )}

      {violationCount > 0 && (
        <Alert severity={violationCount >= 3 ? "error" : "warning"} sx={{ fontWeight: 600 }}>
          ⚠️ Violation {violationCount}/5 —{" "}
          {violationCount >= 3
            ? "One more violation will auto-submit your exam!"
            : "Tab switching and navigation are strictly not allowed."}
        </Alert>
      )}

      <Stack direction="row" justifyContent="space-between" alignItems="center">
        <Typography variant="h5" fontWeight={700}>
          {exam?.title}
        </Typography>
        <Timer
          duration={exam?.duration ?? 30}
          startedAt={attemptData?.attempt?.startedAt}
          onExpire={submitExam}
        />
      </Stack>

      <Box>
        <Stack direction="row" justifyContent="space-between" mb={0.5}>
          <Typography variant="caption" color="text.secondary">
            {answeredCount} / {questions.length} answered
          </Typography>
          <Typography variant="caption" color="text.secondary">
            Q{current + 1} of {questions.length}
          </Typography>
        </Stack>
        <LinearProgress
          variant="determinate"
          value={progress}
          sx={{ borderRadius: 2, height: 6 }}
        />
      </Box>

      {q && (
        <Paper sx={{ p: 3, borderRadius: 3, boxShadow: 2 }}>
          <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
            <Typography variant="body2" color="text.secondary">
              Question {current + 1} ·{" "}
              {q.type === "TRUE_FALSE" ? "True / False" : "MCQ"} · {q.marks}{" "}
              mark{q.marks !== 1 ? "s" : ""}
            </Typography>
            {review[q._id] && (
              <Chip label="Marked for Review" color="warning" size="small" />
            )}
          </Stack>

          <Typography variant="h6" fontWeight={600} mb={3}>
            {q.question}
          </Typography>

          <Stack spacing={1.5}>
            {options.map((opt) => {
              const isSelected = answers[q._id] === opt;
              return (
                <Paper
                  key={opt}
                  onClick={() => answerQuestion(q._id, opt)}
                  elevation={isSelected ? 4 : 1}
                  sx={{
                    p: 2,
                    display: "flex",
                    alignItems: "center",
                    gap: 2,
                    cursor: "pointer",
                    borderRadius: 2,
                    border: "2px solid",
                    borderColor: isSelected ? "primary.main" : "transparent",
                    background: isSelected
                      ? "linear-gradient(90deg, rgba(102,126,234,0.12) 0%, rgba(118,75,162,0.08) 100%)"
                      : "background.paper",
                    transition: "all 0.2s ease",
                    "&:hover": {
                      borderColor: "primary.light",
                      transform: "translateX(4px)",
                    },
                  }}
                >
                  <Box
                    sx={{
                      width: 28,
                      height: 28,
                      borderRadius: "50%",
                      border: "2px solid",
                      borderColor: isSelected ? "primary.main" : "grey.400",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    {isSelected && (
                      <Box
                        sx={{ width: 12, height: 12, borderRadius: "50%", bgcolor: "primary.main" }}
                      />
                    )}
                  </Box>
                  <Typography fontWeight={isSelected ? 600 : 400}>{opt}</Typography>
                </Paper>
              );
            })}
          </Stack>

          <Divider sx={{ my: 2 }} />

          <Stack direction="row" justifyContent="space-between" alignItems="center">
            <Stack direction="row" spacing={1}>
              <Button
                variant="outlined"
                disabled={current === 0}
                onClick={goToPrev}
                size="small"
              >
                ← Previous
              </Button>
              <Button
                variant="outlined"
                disabled={current === questions.length - 1}
                onClick={goToNext}
                size="small"
              >
                Next →
              </Button>
            </Stack>
            <Button
              variant={review[q._id] ? "contained" : "outlined"}
              color="warning"
              size="small"
              onClick={() => toggleReview(q._id)}
            >
              {review[q._id] ? "Unmark Review" : "Mark for Review"}
            </Button>
          </Stack>
        </Paper>
      )}

      <QuestionNavigator
        total={questions.length}
        current={current}
        setCurrent={setCurrent}
        answeredSet={answers}
        reviewSet={review}
        questionIds={questions.map((question) => question._id)}
      />

      <Button
        variant="contained"
        color="error"
        size="large"
        onClick={() => setSubmitOpen(true)}
        disabled={submitted}
        sx={{ alignSelf: "flex-end", borderRadius: 2, px: 4 }}
      >
        {submitted ? "Submitting..." : "Submit Exam"}
      </Button>

      <SubmitExamModal
        open={submitOpen}
        onClose={() => setSubmitOpen(false)}
        onSubmit={submitExam}
        total={questions.length}
        answered={answeredCount}
      />
    </Stack>
  );
}