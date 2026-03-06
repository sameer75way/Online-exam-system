import { Typography, Button, Stack } from "@mui/material";
import { Link } from "react-router-dom";

export default function LandingPage() {
  return (
    <Stack spacing={3} alignItems="center" mt={10}>
      <Typography variant="h3">Online Exam System</Typography>

      <Typography variant="body1">
        Secure platform for online quizzes and examinations
      </Typography>

      <Button component={Link} to="/login" variant="contained">
        Login
      </Button>
    </Stack>
  );
}