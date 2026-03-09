import { Stack, Box, Typography, LinearProgress, Alert, Button } from "@mui/material";
import WebcamMonitor from "../../proctor/components/WebcamMonitor";
import Timer from "./Timer";
import QuestionCard from "./QuestionCard";
import QuestionNavigator from "./QuestionNavigator";
import SubmitExamModal from "./SubmitExamModal";
import { Exam } from "../../exam/types/exam.types";

interface ExamActiveViewProps {
  exam?: Exam;
  questions: { _id: string; question: string; options?: string[]; type: string; marks: number }[];
  attemptId: string | undefined;
  attemptStartedAt?: string;
  answers: Record<string, string>;
  review: Record<string, boolean>;
  violationCount: number;
  current: number;
  submitted: boolean;
  submitOpen: boolean;
  isCamProtoEnabled: boolean;
  setCurrent: (idx: number) => void;
  setSubmitOpen: (open: boolean) => void;
  submitExam: () => void;
  answerQuestion: (qId: string, answer: string) => void;
  toggleReview: (qId: string) => void;
  goToPrev: () => void;
  goToNext: () => void;
}

const styles = {
  mainStack: { spacing: 4, mt: 4, maxWidth: 900, mx: "auto", px: { xs: 2, md: 0 } },
  violationAlert: { fontWeight: 600, borderRadius: 2 },
  progressBar: { borderRadius: 2, height: 8 },
  submitBtn: { alignSelf: "flex-end", borderRadius: 2, px: 4, py: 1.5, fontWeight: 700 },
};

export default function ExamActiveView({
  exam,
  questions,
  attemptId,
  attemptStartedAt,
  answers,
  review,
  violationCount,
  current,
  submitted,
  submitOpen,
  isCamProtoEnabled,
  setCurrent,
  setSubmitOpen,
  submitExam,
  answerQuestion,
  toggleReview,
  goToPrev,
  goToNext
}: ExamActiveViewProps) {
  const q = questions[current];
  const answeredCount = Object.keys(answers).length;
  const progress = questions.length > 0 ? (answeredCount / questions.length) * 100 : 0;

  return (
    <Stack sx={styles.mainStack}>
      {!submitted && isCamProtoEnabled && attemptId && (
        <WebcamMonitor attemptId={attemptId} enabled={true} />
      )}

      {violationCount > 0 && (
        <Alert severity={violationCount >= 3 ? "error" : "warning"} sx={styles.violationAlert}>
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
          startedAt={attemptStartedAt}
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
          sx={styles.progressBar}
        />
      </Box>

      {q && (
        <QuestionCard
          question={q}
          currentIndex={current}
          selectedAnswer={answers[q._id]}
          isReviewMarked={!!review[q._id]}
          isFirst={current === 0}
          isLast={current === questions.length - 1}
          onAnswer={answerQuestion}
          onToggleReview={toggleReview}
          onPrev={goToPrev}
          onNext={goToNext}
        />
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
        sx={styles.submitBtn}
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
