import { useNavigate, Link } from "react-router-dom";
import {
  Stack,
  Typography,
  Button,
  Paper,
  Chip,
  Box,
  Divider,
} from "@mui/material";
import DashboardIcon from "@mui/icons-material/Dashboard";
import SchoolIcon from "@mui/icons-material/School";
import AdminPanelSettingsIcon from "@mui/icons-material/AdminPanelSettings";
import AssessmentIcon from "@mui/icons-material/Assessment";

import { useAppDispatch, useAppSelector } from "../app/hooks";
import { logout } from "../features/auth/authSlice";
import { useLogoutMutation } from "../features/auth/api/authApi";

const styles = {
  stackContainer: { mt: 4, maxWidth: 800, mx: "auto", alignItems: "center" },
  headerBox: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 1.5,
    mb: 1,
  },
  headerTitle: { fontWeight: 800, letterSpacing: "-0.5px", textAlign: "center" },
  userPaper: {
    p: { xs: 3, md: 4 },
    borderRadius: 3,
    background: "rgba(255, 255, 255, 0.9)",
    backdropFilter: "blur(20px)",
    border: "1px solid rgba(0,0,0,0.05)",
    boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.05)",
    maxWidth: 680,
    width: "100%",
    textAlign: "center" as const,
  },
  roleChip: { fontWeight: 800, letterSpacing: "0.5px", borderRadius: 1.5, mt: { xs: 2, sm: 0 } },
  userName: { fontWeight: 800, color: "text.primary", mb: 0.5 },
  buttonStack: { mt: 2, justifyContent: "center" },
  actionBtn: {
    borderRadius: 2,
    px: 3,
    py: 1.5,
    fontWeight: 700,
  },
  logoutBtn: {
    borderRadius: 2,
    px: 3,
    py: 1.5,
    fontWeight: 700,
    color: "error.main",
    borderColor: "error.light",
    "&:hover": {
      bgcolor: "error.light",
      color: "error.dark",
    },
  },
};

export default function Dashboard() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const user = useAppSelector((state) => state.auth.user);
  const isAdmin = user?.role === "ADMIN";

  const [logoutApi, { isLoading }] = useLogoutMutation();

  const handleLogout = async () => {
    try {
      await logoutApi().unwrap();
    } finally {
      dispatch(logout());
      navigate("/login", { replace: true });
    }
  };

  return (
    <Stack spacing={4} sx={styles.stackContainer}>
      <Box sx={styles.headerBox}>
        <DashboardIcon color="primary" fontSize="large" />
        <Typography variant="h4" sx={styles.headerTitle}>
          Dashboard
        </Typography>
      </Box>

      {user && (
        <Paper elevation={0} sx={styles.userPaper}>
          <Stack spacing={3}>
            <Stack direction={{ xs: "column", sm: "row" }} justifyContent="space-between" alignItems="center">
              <Box>
                <Typography variant="h5" sx={styles.userName}>
                  {user?.name}
                </Typography>
                <Typography color="text.secondary" variant="body1">
                  {user?.email}
                </Typography>
              </Box>
              <Chip
                icon={isAdmin ? <AdminPanelSettingsIcon fontSize="small" /> : <SchoolIcon fontSize="small" />}
                label={user?.role}
                color={isAdmin ? "primary" : "default"}
                variant={isAdmin ? "filled" : "outlined"}
                sx={styles.roleChip}
              />
            </Stack>

            <Divider sx={{ opacity: 0.5 }} />

            <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.6 }}>
              {isAdmin
                ? "You have administrative privileges. You can orchestrate new exams, govern user questions, and view global analytics from your dedicated portals."
                : "Welcome back! Browse available assessments, track your active scores, and pick up right where you left off on your learning journey."}
            </Typography>
          </Stack>
        </Paper>
      )}

      <Stack direction="row" spacing={2} flexWrap="wrap" useFlexGap sx={styles.buttonStack}>
        {isAdmin ? (
          <>
            <Button
              component={Link}
              to="/exams"
              variant="contained"
              size="large"
              startIcon={<AdminPanelSettingsIcon />}
              disableElevation
              sx={styles.actionBtn}
            >
              Manage Exams
            </Button>
            <Button
              component={Link}
              to="/admin"
              variant="outlined"
              size="large"
              startIcon={<AssessmentIcon />}
              sx={styles.actionBtn}
            >
              Analytics Portal
            </Button>
          </>
        ) : (
          <>
            <Button
              component={Link}
              to="/exams"
              variant="contained"
              size="large"
              disableElevation
              startIcon={<SchoolIcon />}
              sx={styles.actionBtn}
            >
              Browse Exams
            </Button>

            <Button
              component={Link}
              to="/results"
              variant="outlined"
              size="large"
              sx={styles.actionBtn}
            >
              My Results
            </Button>
          </>
        )}

        <Button
          variant="outlined"
          color="inherit"
          size="large"
          onClick={handleLogout}
          disabled={isLoading}
          sx={styles.logoutBtn}
        >
          {isLoading ? "Logging out..." : "Logout"}
        </Button>
      </Stack>
    </Stack>
  );
}
