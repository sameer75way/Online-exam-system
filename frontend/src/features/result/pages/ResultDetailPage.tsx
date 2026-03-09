import { useParams } from "react-router-dom";
import { useGetResultQuery } from "../api/resultApi";
import { Stack, Typography, Paper, CircularProgress, Box } from "@mui/material";

const styles = {
  loadingStack: { alignItems: "center", mt: 8 },
  errorStack: { alignItems: "center", mt: 8, spacing: 2 },
  notFoundStack: { alignItems: "center", mt: 8 },
  mainStack: { maxWidth: 800, mx: "auto", mt: 4 },
  headerBox: { textAlign: "center" as const, mb: 4 },
  examTitle: { fontWeight: 800, letterSpacing: "-0.5px", mb: 1 },
  scoreText: { fontWeight: 700, color: "primary.main" },
  summaryPaper: {
    p: { xs: 3, md: 4 },
    borderRadius: 4,
    border: "1px solid rgba(0,0,0,0.03)",
    boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.05)",
    background: "linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(99, 102, 241, 0.05) 100%)",
    backdropFilter: "blur(20px)",
    mb: 4,
  },
  summaryTitle: { fontWeight: 800, mb: 3, letterSpacing: "-0.5px" },
  statBox: { p: 2, borderRadius: 3, bgcolor: "rgba(255,255,255,0.6)", flex: 1, textAlign: "center" as const },
  statValue: { fontWeight: 800, fontSize: "1.5rem" },
  statLabel: { color: "text.secondary", fontSize: "0.85rem", fontWeight: 600, textTransform: "uppercase" as const },
  answerPaper: {
    p: 3,
    borderRadius: 4,
    border: "1px solid rgba(0,0,0,0.03)",
    boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.05)",
    mb: 2,
  },
};

export default function ResultDetailPage() {
  const { attemptId } = useParams<{ attemptId: string }>();

  const { data, isLoading, error } = useGetResultQuery(attemptId!);

  if (isLoading) {
    return (
      <Stack sx={styles.loadingStack}>
        <CircularProgress />
      </Stack>
    );
  }

  if (error) {
    return (
      <Stack sx={styles.errorStack}>
        <Typography color="error" variant="h6">Failed to load result.</Typography>
        <Typography color="text.secondary">The examination data couldn't be requested. The exam might have been deleted.</Typography>
      </Stack>
    );
  }

  const result = data?.result;

  if (!result) {
    return (
      <Stack sx={styles.notFoundStack}>
        <Typography variant="h6">Result not found.</Typography>
      </Stack>
    );
  }

  return (
    <Stack spacing={4} sx={styles.mainStack}>
      <Box sx={styles.headerBox}>
        <Typography variant="h3" sx={styles.examTitle}>{result.examTitle}</Typography>
        <Typography variant="h5" sx={styles.scoreText}>
          Score: {result.score} / {result.totalMarks}
        </Typography>
      </Box>

      <Paper elevation={0} sx={styles.summaryPaper}>
        <Typography variant="h5" sx={styles.summaryTitle}>
          Performance Analytics
        </Typography>

        <Stack direction={{ xs: "column", sm: "row" }} spacing={2} useFlexGap flexWrap="wrap">
          <Box sx={styles.statBox}>
            <Typography sx={{ ...styles.statValue, color: "success.main" }}>{result.analytics.correct}</Typography>
            <Typography sx={styles.statLabel}>Correct</Typography>
          </Box>
          <Box sx={styles.statBox}>
            <Typography sx={{ ...styles.statValue, color: "error.main" }}>{result.analytics.incorrect}</Typography>
            <Typography sx={styles.statLabel}>Incorrect</Typography>
          </Box>
          <Box sx={styles.statBox}>
            <Typography sx={{ ...styles.statValue, color: "warning.main" }}>{result.analytics.unanswered}</Typography>
            <Typography sx={styles.statLabel}>Unanswered</Typography>
          </Box>
          <Box sx={styles.statBox}>
            <Typography sx={{ ...styles.statValue, color: "primary.main" }}>{result.analytics.accuracy}%</Typography>
            <Typography sx={styles.statLabel}>Accuracy</Typography>
          </Box>
        </Stack>
      </Paper>

      <Stack spacing={3}>
        <Typography variant="h5" fontWeight={800} letterSpacing="-0.5px">Question Breakdown</Typography>
        {result.answers.map((answer, index) => (
          <Paper key={answer.questionId} elevation={0} sx={{ 
            ...styles.answerPaper,
            borderLeft: `4px solid ${answer.isCorrect ? "#22c55e" : "#ef4444"}` 
          }}>
            <Typography variant="h6" fontWeight={700} mb={2}>
              {index + 1}. {answer.question}
            </Typography>

            <Stack spacing={1.5} direction={{ xs: "column", sm: "row" }} justifyContent="space-between" alignItems={{ xs: "flex-start", sm: "center" }}>
              <Box>
                <Typography variant="body2" color="text.secondary">Your Answer:</Typography>
                <Typography fontWeight={600} color={answer.isCorrect ? "success.main" : "error.main"}>
                  {answer.selectedAnswer ?? "Not answered"}
                </Typography>
              </Box>

              {!answer.isCorrect && (
                <Box>
                  <Typography variant="body2" color="text.secondary">Correct Answer:</Typography>
                  <Typography fontWeight={600} color="success.main">
                    {answer.correctAnswer}
                  </Typography>
                </Box>
              )}
            </Stack>
          </Paper>
        ))}
      </Stack>
    </Stack>
  );
}