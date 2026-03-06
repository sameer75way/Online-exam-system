import { Stack, Typography, Paper, CircularProgress, Chip } from "@mui/material";
import { useGetAdminAnalyticsQuery } from "../api/adminApi";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import PeopleIcon from "@mui/icons-material/People";
import QuizIcon from "@mui/icons-material/Quiz";
import AssignmentTurnedInIcon from "@mui/icons-material/AssignmentTurnedIn";
import StarIcon from "@mui/icons-material/Star";

export default function AdminAnalyticsPage() {
  const { data, isLoading } = useGetAdminAnalyticsQuery();

  if (isLoading) {
    return (
      <Stack alignItems="center" mt={8}>
        <CircularProgress />
      </Stack>
    );
  }

  const a = data?.analytics;

  const stats = [
    { label: "Total Exams", value: a?.totalExams ?? 0, icon: <QuizIcon />, color: "#667eea" },
    { label: "Total Users", value: a?.totalUsers ?? 0, icon: <PeopleIcon />, color: "#22c55e" },
    { label: "Submissions", value: a?.totalAttempts ?? 0, icon: <AssignmentTurnedInIcon />, color: "#f59e0b" },
    { label: "Avg Score", value: a?.averageScore ?? 0, icon: <StarIcon />, color: "#ec4899" },
  ];

  return (
    <Stack spacing={4} mt={2}>
      <Typography variant="h4" fontWeight={700}>
        Admin Analytics
      </Typography>

      <Stack direction="row" spacing={3} flexWrap="wrap" useFlexGap>
        {stats.map((stat) => (
          <Paper
            key={stat.label}
            sx={{
              p: 3,
              borderRadius: 3,
              boxShadow: 3,
              borderTop: `4px solid ${stat.color}`,
              flex: "1 1 200px",
              minWidth: 180,
            }}
          >
            <Stack direction="row" justifyContent="space-between" alignItems="center">
              <Typography variant="h3" fontWeight={800} color={stat.color}>
                {stat.value}
              </Typography>
              <Stack sx={{ color: stat.color, opacity: 0.7 }}>{stat.icon}</Stack>
            </Stack>
            <Typography variant="body2" color="text.secondary">
              {stat.label}
            </Typography>
          </Paper>
        ))}
      </Stack>

      {a?.topPerformer && (
        <Paper sx={{ p: 3, borderRadius: 3, boxShadow: 2 }}>
          <Stack direction="row" alignItems="center" spacing={1} mb={2}>
            <EmojiEventsIcon sx={{ color: "#f59e0b" }} />
            <Typography variant="h6" fontWeight={700}>
              Top Performer
            </Typography>
          </Stack>
          <Stack direction="row" spacing={2} alignItems="center" flexWrap="wrap">
            <Typography fontWeight={600}>{a.topPerformer.name}</Typography>
            <Chip label={`Score: ${a.topPerformer.score}`} color="success" size="small" />
            <Chip label={a.topPerformer.exam} variant="outlined" size="small" />
          </Stack>
        </Paper>
      )}
    </Stack>
  );
}
