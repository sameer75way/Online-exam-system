import { Stack, Typography, Paper, Button, Box } from "@mui/material";
import { useGetMyResultsQuery } from "../api/resultApi";
import { useNavigate } from "react-router-dom";

const styles = {
  mainStack: { maxWidth: 800, mx: "auto", mt: 4 },
  headerBox: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    textAlign: "center" as const,
    mb: 3,
  },
  title: { fontWeight: 800, letterSpacing: "-0.5px" },
  subtitle: { color: "text.secondary", fontSize: "0.95rem" },
  resultPaper: {
    p: { xs: 2.5, md: 3 },
    borderRadius: 4,
    border: "1px solid rgba(0,0,0,0.03)",
    boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.05)",
    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
    "&:hover": { 
      boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.08)", 
      transform: "translateY(-4px)" 
    },
  },
  btnRadius: { borderRadius: 2, fontWeight: 600 },
};

export default function ResultsPage() {
  const { data } = useGetMyResultsQuery();
  const navigate = useNavigate();

  const results = data?.results ?? [];

  return (
    <Stack spacing={4} sx={styles.mainStack}>
      <Stack sx={styles.headerBox}>
        <Typography variant="h4" sx={styles.title}>Your Results Hub</Typography>
        <Typography variant="body1" sx={styles.subtitle}>Review your performance history and leaderboard rankings.</Typography>
      </Stack>

      {results.length === 0 && (
        <Paper elevation={0} sx={{ p: 6, textAlign: "center", borderRadius: 4, background: "rgba(255, 255, 255, 0.4)", border: "1px dashed rgba(0,0,0,0.1)" }}>
          <Typography variant="h6" color="text.secondary" fontWeight={600}>
            You haven't completed any exams yet.
          </Typography>
        </Paper>
      )}

      <Stack spacing={2.5}>
        {results.map((resultItem) => (
          <Paper key={resultItem.attemptId} sx={styles.resultPaper}>
            <Stack direction={{ xs: "column", sm: "row" }} justifyContent="space-between" alignItems={{ xs: "flex-start", sm: "center" }} spacing={2}>
              <Box>
                <Typography variant="h6" fontWeight={800} letterSpacing="-0.5px" mb={0.5}>{resultItem.examTitle}</Typography>
                <Typography variant="body2" color="text.secondary" fontWeight={600}>
                  Score: <Typography component="span" fontWeight={800} color="primary">{resultItem.score}</Typography> / {resultItem.totalMarks}
                </Typography>
              </Box>

              <Stack direction="row" spacing={1.5}>
                <Button
                  variant="outlined"
                  color="warning"
                  onClick={() => navigate(`/leaderboard/${resultItem.examId}`)}
                  size="small"
                  sx={styles.btnRadius}
                >
                  Leaderboard
                </Button>
                <Button
                  variant="contained"
                  onClick={() => navigate(`/results/${resultItem.attemptId}`)}
                  size="small"
                  disableElevation
                  sx={styles.btnRadius}
                >
                  View Details
                </Button>
              </Stack>
            </Stack>
          </Paper>
        ))}
      </Stack>
    </Stack>
  );
}