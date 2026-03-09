import { Box, Paper, Typography } from "@mui/material";

import LoginForm from "../features/auth/components/LoginForm";

const styles = {
  container: {
    minHeight: "calc(100vh - 80px)",
    display: "flex",
    alignItems: "center",
  },
  paper: {
    p: { xs: 3, md: 5 },
    borderRadius: 3,
    width: "100%",
    maxWidth: 440,
    mx: "auto",
    boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.05)",
    border: "1px solid rgba(255,255,255,0.5)",
    backdropFilter: "blur(20px)",
    background: "rgba(255, 255, 255, 0.9)",
  },
  headerBox: { mb: 4, textAlign: "center" as const },
  title: { fontWeight: 800, mb: 1, color: "text.primary" },
  subtitle: { color: "text.secondary", fontSize: "0.95rem" },
};

export default function LoginPage() {
  return (
    <Box sx={styles.container}>
      <Paper elevation={0} sx={styles.paper}>
        <Box sx={styles.headerBox}>
          <Typography variant="h4" sx={styles.title}>
            Welcome Back
          </Typography>
          <Typography variant="body1" sx={styles.subtitle}>
            Enter your credentials to access your account.
          </Typography>
        </Box>
        <LoginForm />
      </Paper>
    </Box>
  );
}