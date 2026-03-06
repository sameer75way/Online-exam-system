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
    <Stack spacing={4} mt={4}>
      <Stack direction="row" alignItems="center" spacing={1}>
        <DashboardIcon color="primary" />
        <Typography variant="h4" fontWeight={700}>
          Dashboard
        </Typography>
      </Stack>

      {user && (
        <Paper
          sx={{
            p: 4,
            borderRadius: 3,
            background: "linear-gradient(135deg, rgba(102,126,234,0.1) 0%, rgba(118,75,162,0.1) 100%)",
            border: "1px solid",
            borderColor: "primary.light",
            maxWidth: 540,
          }}
        >
          <Stack spacing={2}>
            <Stack direction="row" justifyContent="space-between" alignItems="center">
              <Box>
                <Typography variant="h6" fontWeight={700}>
                  {user.name}
                </Typography>
                <Typography color="text.secondary" variant="body2">
                  {user.email}
                </Typography>
              </Box>
              <Chip
                icon={isAdmin ? <AdminPanelSettingsIcon fontSize="small" /> : <SchoolIcon fontSize="small" />}
                label={user.role}
                color={isAdmin ? "primary" : "default"}
                sx={{ fontWeight: 700, textTransform: "uppercase" }}
              />
            </Stack>

            <Divider />

            <Typography variant="body2" color="text.secondary">
              {isAdmin
                ? "You have admin access. You can create and manage exams and questions."
                : "Welcome! Browse available exams and start your learning journey."}
            </Typography>
          </Stack>
        </Paper>
      )}

      <Stack direction="row" spacing={2} flexWrap="wrap" useFlexGap>
  {isAdmin && (
    <>
      <Button
        component={Link}
        to="/exams"
        variant="contained"
        size="large"
        startIcon={<AdminPanelSettingsIcon />}
        sx={{
          borderRadius: 2,
          px: 3,
          py: 1.5,
          fontWeight: 700,
          background:
            "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        }}
      >
        Manage Exams
      </Button>
      <Button
        component={Link}
        to="/admin"
        variant="outlined"
        size="large"
        startIcon={<AssessmentIcon />}
        sx={{
          borderRadius: 2,
          px: 3,
          py: 1.5,
          fontWeight: 700,
        }}
      >
        Analytics
      </Button>
    </>
  )}

  {!isAdmin && (
    <>
      <Button
        component={Link}
        to="/exams"
        variant="contained"
        size="large"
        startIcon={<SchoolIcon />}
        sx={{ borderRadius: 2, px: 3, py: 1.5, fontWeight: 700 }}
      >
        Browse Exams
      </Button>

      <Button
        component={Link}
        to="/results"
        variant="outlined"
        size="large"
        sx={{ borderRadius: 2, px: 3, py: 1.5 }}
      >
        My Results
      </Button>
    </>
  )}

  <Button
    variant="outlined"
    color="error"
    size="large"
    onClick={handleLogout}
    disabled={isLoading}
    sx={{ borderRadius: 2, px: 3, py: 1.5 }}
  >
    {isLoading ? "Logging out..." : "Logout"}
  </Button>
</Stack>
    </Stack>
  );
}
