import { useParams } from "react-router-dom";
import { useGetLeaderboardQuery } from "../api/leaderboardApi";

import { Stack, Typography, Paper } from "@mui/material";

export default function LeaderboardPage() {
  const { examId } = useParams();

  const { data } = useGetLeaderboardQuery(examId!);

  const leaderboard = data?.data.leaderboard ?? [];

  return (
    <Stack spacing={3}>
      <Typography variant="h4">Leaderboard</Typography>

      {leaderboard.map((item, index) => (
        <Paper key={index} sx={{ p: 2 }}>
          {index + 1}. {item.name} — Score: {item.score}
        </Paper>
      ))}
    </Stack>
  );
}