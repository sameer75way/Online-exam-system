import { useParams } from "react-router-dom";
import { useGetResultQuery } from "../api/resultApi";
import { Stack, Typography, Paper, CircularProgress } from "@mui/material";

export default function ResultDetailPage() {
  const { attemptId } = useParams<{ attemptId: string }>();

  const { data, isLoading, error } = useGetResultQuery(attemptId!);

  if (isLoading) {
    return (
      <Stack alignItems="center" mt={8}>
        <CircularProgress />
      </Stack>
    );
  }

  if (error) {
    return (
      <Stack alignItems="center" mt={8} spacing={2}>
        <Typography color="error" variant="h6">Failed to load result.</Typography>
        <Typography color="text.secondary">The examination data couldn't be requested. The exam might have been deleted.</Typography>
      </Stack>
    );
  }

  const result = data?.result;

  if (!result) {
    return (
      <Stack alignItems="center" mt={8}>
        <Typography variant="h6">Result not found.</Typography>
      </Stack>
    );
  }

  return (
    <Stack spacing={3} mt={4}>
      <Typography variant="h4">{result.examTitle}</Typography>

      <Typography variant="h6">
        Score: {result.score} / {result.totalMarks}
      </Typography>

      {}
      <Paper sx={{ p: 2 }}>
        <Typography variant="subtitle1" fontWeight={600} mb={1}>
          Performance Summary
        </Typography>

        <Typography>
          Correct: {result.analytics.correct}
        </Typography>

        <Typography>
          Incorrect: {result.analytics.incorrect}
        </Typography>

        <Typography>
          Unanswered: {result.analytics.unanswered}
        </Typography>

        <Typography>
          Accuracy: {result.analytics.accuracy}%
        </Typography>
      </Paper>

      {}
      {result.answers.map((a) => (
        <Paper key={a.questionId} sx={{ p: 2 }}>
          <Typography fontWeight={600}>{a.question}</Typography>

          <Typography>
            Your answer: {a.selectedAnswer ?? "Not answered"}
          </Typography>

          <Typography>
            Correct answer: {a.correctAnswer}
          </Typography>

          <Typography
            color={a.isCorrect ? "success.main" : "error.main"}
          >
            {a.isCorrect ? "Correct" : "Incorrect"}
          </Typography>
        </Paper>
      ))}
    </Stack>
  );
}