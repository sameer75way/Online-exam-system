import { Typography, Button, Stack, Box, Container, Paper } from "@mui/material";
import { Link } from "react-router-dom";
import SecurityIcon from "@mui/icons-material/Security";
import TimelineIcon from "@mui/icons-material/Timeline";
import AutoFixHighIcon from "@mui/icons-material/AutoFixHigh";
import RocketLaunchIcon from "@mui/icons-material/RocketLaunch";

const styles = {
  heroSection: {
    pt: { xs: 8, md: 15 },
    pb: { xs: 10, md: 20 },
    textAlign: "center",
    background: "radial-gradient(circle at 50% 50%, rgba(79, 70, 229, 0.05) 0%, transparent 50%)",
  },
  heroTitle: {
    fontSize: { xs: "2.5rem", md: "4.5rem" },
    fontWeight: 900,
    lineHeight: 1.1,
    letterSpacing: "-0.03em",
    mb: 3,
    background: "linear-gradient(135deg, #1e293b 0%, #475569 100%)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
  },
  heroSubtitle: {
    fontSize: { xs: "1.1rem", md: "1.4rem" },
    color: "text.secondary",
    maxWidth: 700,
    mx: "auto",
    mb: 6,
    lineHeight: 1.6,
  },
  ctaStack: {
    justifyContent: "center",
    flexDirection: { xs: "column", sm: "row" },
    gap: 2,
  },
  primaryBtn: {
    px: 5,
    py: 2,
    fontSize: "1.1rem",
    fontWeight: 700,
    borderRadius: 3,
    textTransform: "none",
    boxShadow: "0 10px 15px -3px rgba(79, 70, 229, 0.3)",
  },
  secondaryBtn: {
    px: 5,
    py: 2,
    fontSize: "1.1rem",
    fontWeight: 700,
    borderRadius: 3,
    textTransform: "none",
    border: "2px solid",
    "&:hover": { border: "2px solid", bgcolor: "rgba(0,0,0,0.02)" },
  },
  featuresSection: {
    py: 10,
    bgcolor: "rgba(248, 250, 252, 0.5)",
    borderTop: "1px solid rgba(0,0,0,0.03)",
    borderBottom: "1px solid rgba(0,0,0,0.03)",
  },
  featureCard: {
    p: 4,
    height: "100%",
    borderRadius: 5,
    border: "1px solid rgba(0,0,0,0.05)",
    transition: "transform 0.3s ease, box-shadow 0.3s ease",
    "&:hover": {
      transform: "translateY(-8px)",
      boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1)",
    },
  },
  iconBox: (color: string) => ({
    width: 56,
    height: 56,
    borderRadius: 3,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    mb: 3,
    background: `linear-gradient(135deg, ${color}15 0%, ${color}30 100%)`,
    color: color,
  }),
};

const features = [
  {
    title: "Military-Grade Security",
    desc: "Advanced proctoring with webcam and screen monitoring to ensure exam integrity.",
    icon: <SecurityIcon fontSize="large" />,
    color: "#6366f1",
  },
  {
    title: "Real-time Analytics",
    desc: "Deep insights into student performance with interactive charts and leaderboards.",
    icon: <TimelineIcon fontSize="large" />,
    color: "#ec4899",
  },
  {
    title: "AI-Powered Grading",
    desc: "Automated scoring and instant feedback generation to save educators hours of work.",
    icon: <AutoFixHighIcon fontSize="large" />,
    color: "#f59e0b",
  },
];

export default function LandingPage() {
  return (
    <Box>
      {/* Hero Section */}
      <Container maxWidth="lg" sx={styles.heroSection}>
        <Stack alignItems="center">
          <Box
            sx={{
              display: "inline-flex",
              alignItems: "center",
              gap: 1,
              px: 2,
              py: 1,
              mb: 4,
              borderRadius: 10,
              bgcolor: "primary.main",
              color: "white",
            }}
          >
            <RocketLaunchIcon sx={{ fontSize: "1rem" }} />
            <Typography variant="caption" fontWeight={800} sx={{ letterSpacing: 1 }}>
              THE FUTURE OF ASSESSMENTS
            </Typography>
          </Box>
          <Typography variant="h1" sx={styles.heroTitle}>
            Run Secure Exams <br /> at Any Scale.
          </Typography>
          <Typography variant="body1" sx={styles.heroSubtitle}>
            Transform your evaluation process with our all-in-one secure examination platform. 
            Build, manage, and analyze assessments with ease and confidence.
          </Typography>
          <Stack sx={styles.ctaStack}>
            <Button
              component={Link}
              to="/register"
              variant="contained"
              size="large"
              sx={styles.primaryBtn}
            >
              Get Started Free
            </Button>
            <Button
              component={Link}
              to="/login"
              variant="outlined"
              size="large"
              sx={styles.secondaryBtn}
            >
              Explore Exams
            </Button>
          </Stack>
        </Stack>
      </Container>

      {/* Features Section */}
      <Box sx={styles.featuresSection}>
        <Container maxWidth="lg">
          <Box
            sx={{
              display: "flex",
              flexWrap: "wrap",
              gap: 4,
              justifyContent: "center",
            }}
          >
            {features.map((feature, idx) => (
              <Box
                key={idx}
                sx={{
                  flex: { xs: "1 1 100%", md: "1 1 calc(33.333% - 32px)" },
                  maxWidth: { xs: "100%", md: "calc(33.333% - 32px)" },
                }}
              >
                <Paper elevation={0} sx={styles.featureCard}>
                  <Box sx={styles.iconBox(feature.color)}>
                    {feature.icon}
                  </Box>
                  <Typography variant="h5" fontWeight={800} mb={2}>
                    {feature.title}
                  </Typography>
                  <Typography color="text.secondary" lineHeight={1.6}>
                    {feature.desc}
                  </Typography>
                </Paper>
              </Box>
            ))}
          </Box>
        </Container>
      </Box>

      {/* Footer-ish CTA */}
      <Container maxWidth="md" sx={{ py: 15, textAlign: "center" }}>
        <Typography variant="h3" fontWeight={800} mb={3}>
          Ready to elevate your standards?
        </Typography>
        <Typography variant="body1" color="text.secondary" mb={5}>
          Join thousands of institutions delivering professional grade exams today.
        </Typography>
        <Button
          component={Link}
          to="/register"
          variant="contained"
          size="large"
          sx={styles.primaryBtn}
        >
          Create Your First Exam
        </Button>
      </Container>
    </Box>
  );
}