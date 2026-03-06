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
    <Box sx={{ minHeight: "100vh", bgcolor: "background.default" }}>
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
          borderBottom: "1px solid rgba(255,255,255,0.1)",
        }}
      >
        <Toolbar>
          <Typography
            component={Link}
            to={user ? "/dashboard" : "/"}
            variant="h6"
            fontWeight={800}
            sx={{
              color: "#fff",
              textDecoration: "none",
              letterSpacing: 0.5,
              mr: 4,
              "&:hover": { opacity: 0.85 },
            }}
          >
            ExamPro
          </Typography>

          {user && (
            <Stack direction="row" spacing={1} flex={1}>
              <Button
                component={Link}
                to="/dashboard"
                startIcon={<DashboardIcon />}
                sx={{
                  color: "rgba(255,255,255,0.9)",
                  "&:hover": { bgcolor: "rgba(255,255,255,0.15)" },
                  borderRadius: 2,
                  textTransform: "none",
                  fontWeight: 500,
                }}
              >
                Dashboard
              </Button>

              <Button
                component={Link}
                to="/exams"
                startIcon={<SchoolIcon />}
                sx={{
                  color: "rgba(255,255,255,0.9)",
                  "&:hover": { bgcolor: "rgba(255,255,255,0.15)" },
                  borderRadius: 2,
                  textTransform: "none",
                  fontWeight: 500,
                }}
              >
                Exams
              </Button>
              
              <Button
                component={Link}
                to="/results"
                startIcon={<AssignmentIcon />}
                sx={{
                  color: "rgba(255,255,255,0.9)",
                  "&:hover": { bgcolor: "rgba(255,255,255,0.15)" },
                  borderRadius: 2,
                  textTransform: "none",
                  fontWeight: 500,
                }}
              >
                Results
              </Button>

              {isAdmin && (
                <Button
                  component={Link}
                  to="/admin"
                  startIcon={<AssessmentIcon />}
                  sx={{
                    color: "rgba(255,255,255,0.9)",
                    "&:hover": { bgcolor: "rgba(255,255,255,0.15)" },
                    borderRadius: 2,
                    textTransform: "none",
                    fontWeight: 500,
                  }}
                >
                  Analytics
                </Button>
              )}
            </Stack>
          )}

          <Box sx={{ flexGrow: 1 }} />

          {user ? (
            <Stack direction="row" alignItems="center" spacing={1.5}>
              <Chip
                label={user.name}
                sx={{
                  bgcolor: "rgba(255,255,255,0.2)",
                  color: "#fff",
                  fontWeight: 600,
                  "& .MuiChip-label": { px: 1.5 },
                }}
              />
              {isAdmin && (
                <Chip
                  label="ADMIN"
                  size="small"
                  sx={{
                    bgcolor: "rgba(255,220,50,0.25)",
                    color: "#ffe066",
                    fontWeight: 700,
                    fontSize: "0.7rem",
                    border: "1px solid rgba(255,220,50,0.5)",
                  }}
                />
              )}
              <Tooltip title="Logout" arrow>
                <IconButton
                  onClick={handleLogout}
                  sx={{
                    color: "rgba(255,255,255,0.9)",
                    "&:hover": { bgcolor: "rgba(255,255,255,0.15)" },
                  }}
                >
                  <LogoutIcon fontSize="small" />
                </IconButton>
              </Tooltip>
            </Stack>
          ) : (
            <Stack direction="row" spacing={1}>
              <Button
                component={Link}
                to="/login"
                sx={{
                  color: "rgba(255,255,255,0.9)",
                  textTransform: "none",
                  "&:hover": { bgcolor: "rgba(255,255,255,0.15)" },
                  borderRadius: 2,
                }}
              >
                Login
              </Button>
              <Button
                component={Link}
                to="/register"
                variant="outlined"
                sx={{
                  color: "#fff",
                  borderColor: "rgba(255,255,255,0.5)",
                  textTransform: "none",
                  borderRadius: 2,
                  "&:hover": {
                    borderColor: "#fff",
                    bgcolor: "rgba(255,255,255,0.1)",
                  },
                }}
              >
                Register
              </Button>
            </Stack>
          )}
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Outlet />
      </Container>
    </Box>
  );
}