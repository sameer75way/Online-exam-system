import { Stack, Typography, Paper, Button } from "@mui/material";
import { useGetMyResultsQuery } from "../api/resultApi";
import { useNavigate } from "react-router-dom";

export default function ResultsPage() {
  const { data } = useGetMyResultsQuery();
  const navigate = useNavigate();

  const results = data?.results ?? [];

  return (
    <Stack spacing={3} mt={4}>
      <Typography variant="h4">My Results</Typography>

      {results.map((r) => (
        <Paper key={r.attemptId} sx={{ p: 2 }}>
          <Stack direction="row" justifyContent="space-between" alignItems="center">
            <Typography fontWeight={600}>{r.examTitle}</Typography>

            <Typography>
              {r.score} / {r.totalMarks}
            </Typography>

            <Stack direction="row" spacing={1}>
              <Button
                variant="outlined"
                color="warning"
                onClick={() => navigate(`/leaderboard/${r.examId}`)}
                size="small"
              >
                Leaderboard
              </Button>
              <Button
                variant="contained"
                onClick={() => navigate(`/results/${r.attemptId}`)}
                size="small"
              >
                View Details
              </Button>
            </Stack>
          </Stack>
        </Paper>
      ))}
    </Stack>
  );
}