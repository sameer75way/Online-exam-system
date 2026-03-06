import { Stack, Typography } from "@mui/material";

import LoginForm from "../features/auth/components/LoginForm";

export default function LoginPage() {
  return (
    <Stack maxWidth={400} mx="auto" mt={10} spacing={3}>
      <Typography variant="h4">Login</Typography>

      <LoginForm />
    </Stack>
  );
}