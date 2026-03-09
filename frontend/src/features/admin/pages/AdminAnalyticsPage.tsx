import { Stack, Typography, Paper, CircularProgress, Chip, Box } from "@mui/material";
import { useGetAdminAnalyticsQuery } from "../api/adminApi";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import PeopleIcon from "@mui/icons-material/People";
import QuizIcon from "@mui/icons-material/Quiz";
import AssignmentTurnedInIcon from "@mui/icons-material/AssignmentTurnedIn";
import StarIcon from "@mui/icons-material/Star";

const styles = {
  mainStack: { maxWidth: 1000, mx: "auto", mt: 6 },
  headerTitle: { fontWeight: 800, letterSpacing: "-0.5px", textAlign: "center" as const, mb: 2 },
  headerSubtitle: { color: "text.secondary", textAlign: "center" as const, mb: 4 },
  statPaper: (color: string) => ({
    p: { xs: 3, md: 4 },
    borderRadius: 4,
    boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.05), 0 4px 6px -2px rgba(0, 0, 0, 0.025)",
    border: "1px solid rgba(0,0,0,0.03)",
    borderTop: `5px solid ${color}`,
    background: "linear-gradient(to bottom, rgba(255,255,255,0.95), rgba(255,255,255,0.8))",
    backdropFilter: "blur(20px)",
    height: "100%",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
    "&:hover": {
      transform: "translateY(-6px)",
      boxShadow: "0 22px 30px -6px rgba(0, 0, 0, 0.08)",
    },
  }),
  iconStack: (color: string) => ({ 
    color, 
    p: 1.5,
    borderRadius: "12px",
    background: `linear-gradient(135deg, ${color}15 0%, ${color}05 100%)`,
    display: "flex",
    alignItems: "center",
    justifyContent: "center"
  }),
  statValue: {
    fontWeight: 800,
    color: "text.primary",
    mt: 2,
    mb: 0.5,
  },
  statLabel: {
    fontWeight: 700,
    letterSpacing: "0.5px",
    textTransform: "uppercase" as const,
    fontSize: "0.75rem",
    color: "text.secondary"
  },
  topPerformerPaper: { 
    p: { xs: 3, md: 4 }, 
    borderRadius: 4, 
    boxShadow: "0 12px 24px -4px rgba(245, 158, 11, 0.1)",
    border: "1px solid rgba(245, 158, 11, 0.15)",
    background: "linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(245, 158, 11, 0.08) 100%)",
  },
  topPerformerIcon: { 
    color: "#f59e0b",
    fontSize: "2.5rem"
  },
  topTitle: { fontWeight: 800, letterSpacing: "-0.5px" },
};

export default function AdminAnalyticsPage() {
  const { data, isLoading } = useGetAdminAnalyticsQuery();

  if (isLoading) {
    return (
      <Stack alignItems="center" mt={8}>
        <CircularProgress />
      </Stack>
    );
  }

  const analyticsData = data?.analytics;

  const stats = [
    { label: "Total Exams", value: analyticsData?.totalExams ?? 0, icon: <QuizIcon />, color: "#4F46E5" },
    { label: "Total Users", value: analyticsData?.totalUsers ?? 0, icon: <PeopleIcon />, color: "#10B981" },
    { label: "Submissions", value: analyticsData?.totalAttempts ?? 0, icon: <AssignmentTurnedInIcon />, color: "#F59E0B" },
    { label: "Avg Score", value: analyticsData?.averageScore ?? 0, icon: <StarIcon />, color: "#EC4899" },
  ];

  return (
    <Stack spacing={5} sx={styles.mainStack}>
      <Stack>
        <Typography variant="h3" sx={styles.headerTitle}>
          Admin Analytics
        </Typography>
        <Typography variant="body1" sx={styles.headerSubtitle}>
          System-wide performance metrics and engagement overviews.
        </Typography>
      </Stack>

      <Stack
        direction="row"
        flexWrap="wrap"
        useFlexGap
        spacing={3}
        justifyContent="center"
      >
        {stats.map((stat) => (
          <Paper
            key={stat.label}
            elevation={0}
            sx={{
              ...styles.statPaper(stat.color),
              flex: "1 1 200px",
              minWidth: 220,
            }}
          >
            <Stack direction="row" justifyContent="space-between" alignItems="flex-start" mb={1}>
              <Stack sx={styles.iconStack(stat.color)}>{stat.icon}</Stack>
            </Stack>
            <Box>
              <Typography variant="h3" sx={styles.statValue}>
                {stat.value}
              </Typography>
              <Typography sx={styles.statLabel}>
                {stat.label}
              </Typography>
            </Box>
          </Paper>
        ))}
      </Stack>

      {analyticsData?.topPerformer && (
        <Paper elevation={0} sx={styles.topPerformerPaper}>
          <Stack direction="row" alignItems="center" spacing={2} mb={3}>
            <EmojiEventsIcon sx={styles.topPerformerIcon} />
            <Box>
              <Typography variant="h4" sx={styles.topTitle}>
                Top Performer
              </Typography>
              <Typography variant="body2" color="text.secondary" fontWeight={500}>
                Highest score achieved across recent assessments
              </Typography>
            </Box>
          </Stack>
          <Stack direction="row" spacing={2} alignItems="center" flexWrap="wrap">
            <Typography variant="h5" fontWeight={800} color="text.primary">
              {analyticsData.topPerformer.name}
            </Typography>
            <Chip 
              icon={<StarIcon fontSize="small" />}
              label={`Score: ${analyticsData.topPerformer.score}`} 
              color="warning" 
              variant="filled"
              sx={{ fontWeight: 800, borderRadius: 2, px: 0.5 }} 
            />
            <Chip 
              label={`Exam: ${analyticsData.topPerformer.exam}`} 
              variant="outlined" 
              sx={{ fontWeight: 700, borderRadius: 2, borderColor: "rgba(0,0,0,0.1)" }} 
            />
          </Stack>
        </Paper>
      )}
    </Stack>
  );
}
