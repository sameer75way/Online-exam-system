import { Outlet, Link, useNavigate } from "react-router-dom";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  Container,
  Chip,
  Stack,
  IconButton,
  Tooltip,
} from "@mui/material";
import LogoutIcon from "@mui/icons-material/Logout";
import DashboardIcon from "@mui/icons-material/Dashboard";
import SchoolIcon from "@mui/icons-material/School";
import AssessmentIcon from "@mui/icons-material/Assessment";
import AssignmentIcon from "@mui/icons-material/Assignment";

import { useAppDispatch, useAppSelector } from "../app/hooks";
import { logout } from "../features/auth/authSlice";
import { useLogoutMutation } from "../features/auth/api/authApi";

const styles = {
  boxContainer: { minHeight: "100vh", bgcolor: "background.default" },
  appBar: {
    background: "rgba(255, 255, 255, 0.8)",
    backdropFilter: "blur(12px)",
    borderBottom: "1px solid rgba(0,0,0,0.05)",
  },
  logoText: {
    color: "primary.main",
    textDecoration: "none",
    letterSpacing: "-0.5px",
    mr: 4,
    "&:hover": { opacity: 0.85 },
  },
  navButton: {
    color: "text.secondary",
    "&:hover": { bgcolor: "rgba(0,0,0,0.04)", color: "primary.main" },
    borderRadius: 2,
    textTransform: "none",
    fontWeight: 600,
    px: 2,
  },
  navButtonAdmin: {
    color: "secondary.main",
    "&:hover": { bgcolor: "rgba(237, 4, 139, 0.04)" },
    borderRadius: 2,
    textTransform: "none",
    fontWeight: 600,
    px: 2,
  },
  userNameChip: {
    bgcolor: "rgba(79, 70, 229, 0.08)",
    color: "primary.main",
    fontWeight: 700,
    "& .MuiChip-label": { px: 1.5 },
  },
  adminChip: {
    bgcolor: "rgba(237, 4, 139, 0.08)",
    color: "secondary.main",
    fontWeight: 800,
    fontSize: "0.7rem",
    border: "none",
  },
  logoutIconButton: {
    color: "text.secondary",
    "&:hover": { bgcolor: "rgba(239, 68, 68, 0.08)", color: "error.main" },
  },
  loginBtn: {
    color: "primary.main",
    textTransform: "none",
    "&:hover": { bgcolor: "rgba(79, 70, 229, 0.04)" },
    borderRadius: 2,
    fontWeight: 600,
  },
  registerBtn: {
    textTransform: "none",
    borderRadius: 2,
    fontWeight: 600,
  },
  outletContainer: { py: 4 },
  flexSpacer: { flexGrow: 1 }
};

export default function MainLayout() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const user = useAppSelector((state) => state.auth.user);
  const isAdmin = user?.role === "ADMIN";

  const [logoutApi] = useLogoutMutation();

  const handleLogout = async () => {
    try {
      await logoutApi().unwrap();
    } finally {
      dispatch(logout());
      navigate("/login", { replace: true });
    }
  };

  return (
    <Box sx={styles.boxContainer}>
      <AppBar
        position="sticky"
        elevation={0}
        sx={styles.appBar}
      >
        <Container maxWidth="xl">
          <Toolbar disableGutters>
            <Typography
              component={Link}
              to={user ? "/dashboard" : "/"}
              variant="h5"
              fontWeight={800}
              sx={styles.logoText}
            >
              ExamPro
            </Typography>

            {user && (
              <Stack direction="row" spacing={0.5} flex={1} ml={2}>
                <Button
                  component={Link}
                  to="/dashboard"
                  startIcon={<DashboardIcon />}
                  sx={styles.navButton}
                >
                  Dashboard
                </Button>

                <Button
                  component={Link}
                  to="/exams"
                  startIcon={<SchoolIcon />}
                  sx={styles.navButton}
                >
                  Exams
                </Button>
                
                <Button
                  component={Link}
                  to="/results"
                  startIcon={<AssignmentIcon />}
                  sx={styles.navButton}
                >
                  Results
                </Button>

                {isAdmin && (
                  <Button
                    component={Link}
                    to="/admin"
                    startIcon={<AssessmentIcon />}
                    sx={styles.navButtonAdmin}
                  >
                    Analytics
                  </Button>
                )}
              </Stack>
            )}

            <Box sx={styles.flexSpacer} />

            {user ? (
              <Stack direction="row" alignItems="center" spacing={2}>
                <Chip
                  label={user.name}
                  sx={styles.userNameChip}
                />
                {isAdmin && (
                  <Chip
                    label="ADMIN"
                    size="small"
                    sx={styles.adminChip}
                  />
                )}
                <Tooltip title="Logout" arrow>
                  <IconButton
                    onClick={handleLogout}
                    sx={styles.logoutIconButton}
                  >
                    <LogoutIcon fontSize="small" />
                  </IconButton>
                </Tooltip>
              </Stack>
            ) : (
              <Stack direction="row" spacing={1.5}>
                <Button
                  component={Link}
                  to="/login"
                  sx={styles.loginBtn}
                >
                  Login
                </Button>
                <Button
                  component={Link}
                  to="/register"
                  variant="contained"
                  disableElevation
                  sx={styles.registerBtn}
                >
                  Get Started
                </Button>
              </Stack>
            )}
          </Toolbar>
        </Container>
      </AppBar>

      <Container maxWidth="xl" sx={styles.outletContainer}>
        <Outlet />
      </Container>
    </Box>
  );
}