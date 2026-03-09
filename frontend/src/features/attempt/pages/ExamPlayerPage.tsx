import { useState, useEffect, useRef, useCallback } from "react";
import {
  Stack,
  CircularProgress,
} from "@mui/material";
import toast from "react-hot-toast";
import { useParams } from "react-router-dom";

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
import { useWebcamMonitor } from "../../proctor/hooks/useWebcamMonitor";
import { useNotifications } from "../../notifications/NotificationContext";

import ExamScoreView from "../components/ExamScoreView";
import ExamStartView from "../components/ExamStartView";
import ExamActiveView from "../components/ExamActiveView";
import { Answer } from "../types/attempt.types";

const styles = {
  loadingStack: { alignItems: "center", mt: 8 },
};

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

  const { cameraBlocked, cameraReady, videoRef, cameraError, retry } = useWebcamMonitor({ 
    attemptId: undefined, 
    enabled: isCamProtoEnabled && !attemptId 
  });

  const { notifyResult } = useNotifications();
  const submitExamRef = useRef<() => Promise<void>>(async () => {});
  const isFinishedRef = useRef(false);
  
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
    if (!attemptId || submitted) return;

    const handleVisibility = async () => {
      if (!document.hidden || isFinishedRef.current) return;
      isFinishedRef.current = true;
      toast.error("🚫 Tab switch detected — auto-submitting exam!");
      await submitExamRef.current();
    };

    const handlePopState = async () => {
      if (isFinishedRef.current) return;
      isFinishedRef.current = true;
      toast.error("🚫 Navigation detected — auto-submitting exam!");
      await submitExamRef.current();
    };

    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (isFinishedRef.current) return;
      e.preventDefault();
      e.returnValue = "Leaving will auto-submit your exam. Are you sure?";
    };

    const handleFullscreenChange = async () => {
      if (document.fullscreenElement || isFinishedRef.current) return; 
      toast.error("⚠️ Fullscreen exited — logging violation.");
      try {
        const result = await logViolation({ attemptId, type: "SCREEN_EXIT" }).unwrap();
        setViolationCount(result.violations);
        if (result.terminateExam) {
          isFinishedRef.current = true;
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
  }, [attemptId, submitted, logViolation]);

  const startExam = async () => {
    setStartError(null);

    
    if (isCamProtoEnabled && cameraBlocked) {
      setStartError(
        cameraError || "Camera access is required to take this exam. Please allow camera access in your browser and reload the page."
      );
      return;
    }

    
    if (isCamProtoEnabled && !cameraReady) {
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
    if (!attemptId || submitted || isFinishedRef.current) return;
    isFinishedRef.current = true;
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
      <Stack sx={styles.loadingStack}>
        <CircularProgress />
      </Stack>
    );
  }

  
  if (score !== null) {
    return <ExamScoreView score={score} totalMarks={exam?.totalMarks ?? "?"} />;
  }

  
  if (!attemptId) {
    return (
      <ExamStartView
        exam={exam}
        questionsLength={questions.length}
        isCamProtoEnabled={isCamProtoEnabled}
        preCheckBlocked={cameraBlocked}
        preCheckReady={cameraReady}
        videoRef={videoRef}
        cameraError={cameraError}
        onRetryCamera={retry}
        startError={startError}
        hasNotStarted={hasNotStarted}
        hasEnded={hasEnded}
        onStartExam={startExam}
      />
    );
  }

  return (
    <ExamActiveView
      exam={exam}
      questions={questions}
      attemptId={attemptId}
      attemptStartedAt={attemptData?.attempt?.startedAt}
      answers={answers}
      review={review}
      violationCount={violationCount}
      current={current}
      submitted={submitted}
      submitOpen={submitOpen}
      isCamProtoEnabled={isCamProtoEnabled}
      setCurrent={setCurrent}
      setSubmitOpen={setSubmitOpen}
      submitExam={submitExam}
      answerQuestion={answerQuestion}
      toggleReview={toggleReview}
      goToPrev={goToPrev}
      goToNext={goToNext}
    />
  );
}