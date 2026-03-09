import { useParams } from "react-router-dom";
import { useGetLeaderboardQuery, LeaderboardEntry } from "../api/leaderboardApi";
import { useAppSelector } from "../../../app/hooks";

import {
  Stack,
  Typography,
  Paper,
  CircularProgress,
  Box
} from "@mui/material";

const styles = {
  mainStack: { maxWidth: 800, mx: "auto", mt: 6, mb: 10 },
  headerTitle: { fontWeight: 800, letterSpacing: "-0.5px", textAlign: "center" as const, mb: 2 },
  paper: (isUser: boolean, rank: number) => ({
    p: { xs: 2.5, md: 3 },
    borderRadius: 3,
    background: isUser ? "linear-gradient(135deg, #e0e7ff 0%, #ede9fe 100%)" : "rgba(255, 255, 255, 0.9)",
    backdropFilter: "blur(20px)",
    border: "1px solid",
    borderColor: isUser ? "primary.light" : "rgba(0,0,0,0.05)",
    boxShadow: isUser ? "0 10px 15px -3px rgba(99, 102, 241, 0.2)" : "0 4px 6px -1px rgba(0, 0, 0, 0.05)",
    transform: "translateY(0)",
    transition: "all 0.2s ease",
    "&:hover": {
      transform: "translateY(-2px)",
      boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
    },
    ...(rank === 1 && {
      background: "linear-gradient(135deg, #fffbeb 0%, #fef3c7 100%)",
      borderColor: "#fcd34d",
      boxShadow: "0 10px 20px -5px rgba(245, 158, 11, 0.3)",
    }),
    ...(rank === 2 && {
      background: "linear-gradient(135deg, #f1f5f9 0%, #e2e8f0 100%)",
      borderColor: "#cbd5e1",
    }),
    ...(rank === 3 && {
      background: "linear-gradient(135deg, #fff7ed 0%, #ffedd5 100%)",
      borderColor: "#fed7aa",
    })
  }),
  rankText: (rank: number) => ({
    fontWeight: 800,
    fontSize: "1.25rem",
    color: rank === 1 ? "#d97706" : rank === 2 ? "#475569" : rank === 3 ? "#c2410c" : "text.secondary",
    width: 60
  }),
  nameText: { fontWeight: 700, fontSize: "1.1rem" },
  scoreBox: { textAlign: "right" as const },
  scoreNumber: { fontWeight: 800, color: "primary.main", fontSize: "1.25rem" },
  scoreLabel: { fontSize: "0.75rem", color: "text.secondary", textTransform: "uppercase" as const, fontWeight: 700 }
};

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

  const leaderboard = data?.leaderboard ?? [];

  return (
    <Stack spacing={2} sx={styles.mainStack}>
      <Typography variant="h3" sx={styles.headerTitle}>
        Leaderboard
      </Typography>

      {leaderboard.map((entry: LeaderboardEntry, index: number) => (
        <Paper
          key={entry.userId}
          elevation={0}
          sx={styles.paper(entry.userId === user?.id, index + 1)}
        >
          <Stack direction="row" justifyContent="space-between" alignItems="center">
            <Stack direction="row" alignItems="center" spacing={2}>
              <Typography sx={styles.rankText(index + 1)}>
                #{entry.rank}
              </Typography>
              <Typography sx={styles.nameText}>
                {entry.name} {entry.userId === user?.id && "(You)"}
              </Typography>
            </Stack>

            <Box sx={styles.scoreBox}>
              <Typography sx={styles.scoreNumber}>{entry.score}</Typography>
              <Typography sx={styles.scoreLabel}>Score</Typography>
            </Box>
          </Stack>
        </Paper>
      ))}
    </Stack>
  );
}