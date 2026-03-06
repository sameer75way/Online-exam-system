import { useParams } from "react-router-dom";
import { useGetLeaderboardQuery, LeaderboardEntry } from "../api/leaderboardApi";
import { useAppSelector } from "../../../app/hooks";

import {
  Stack,
  Typography,
  Paper,
  CircularProgress,
} from "@mui/material";

export default function LeaderboardPage() {
  const { examId } = useParams<{ examId: string }>();

  const user = useAppSelector((state) => state.auth.user);

  const { data, isLoading } = useGetLeaderboardQuery(examId!);

  if (isLoading) {
    return (
      <Stack alignItems="center" mt={8}>
        <CircularProgress />
      </Stack>
    );
  }

  const leaderboard = data?.data.leaderboard ?? [];

  return (
    <Stack spacing={3} mt={4}>
      <Typography variant="h4">Leaderboard</Typography>

      {leaderboard.map((entry: LeaderboardEntry) => (
        <Paper
          key={entry.userId}
          sx={{
            p: 2,
            backgroundColor:
              entry.userId === user?.id ? "#e3f2fd" : "white",
          }}
        >
          <Stack direction="row" justifyContent="space-between">
            <Typography>#{entry.rank}</Typography>

            <Typography>{entry.name}</Typography>

            <Typography>{entry.score}</Typography>
          </Stack>
        </Paper>
      ))}
    </Stack>
  );
}