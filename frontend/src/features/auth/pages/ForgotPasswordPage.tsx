import { useForgotPasswordMutation } from "../api/authApi";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { forgotPasswordSchema } from "../schemas/auth.schema";
import { z } from "zod";
import { Button, TextField, Stack, Typography } from "@mui/material";
import toast from "react-hot-toast";

import { Box, Paper } from "@mui/material";

type ForgotPasswordInput = z.infer<typeof forgotPasswordSchema>;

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
  submitBtn: { py: 1.5, mt: 1, fontSize: "1rem" },
  linkBox: { mt: 3, textAlign: "center" as const },
  link: { color: "primary.main", textDecoration: "none", fontWeight: 600 }
};

export default function ForgotPasswordPage() {
  const [forgotPassword, { isLoading, isSuccess }] = useForgotPasswordMutation();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordInput>({
    resolver: zodResolver(forgotPasswordSchema),
  });

  const onSubmit = async (data: ForgotPasswordInput) => {
    try {
      await forgotPassword(data).unwrap();
      toast.success("Reset email sent! Check your inbox.");
    } catch (err) {
      const msg =
        err && typeof err === "object" && "data" in err
          ? (err as { data?: { message?: string } }).data?.message
          : undefined;
      toast.error(msg ?? "Something went wrong");
    }
  };

  return (
    <Box sx={styles.container}>
      <Paper elevation={0} sx={styles.paper}>
        <Box sx={styles.headerBox}>
          <Typography variant="h4" sx={styles.title}>
            Forgot Password
          </Typography>
          <Typography variant="body1" sx={styles.subtitle}>
            Enter your email to receive a secure reset link.
          </Typography>
        </Box>

        {isSuccess ? (
          <Stack spacing={3}>
            <Typography color="success.main" fontWeight={600} textAlign="center">
              Reset email sent! Check your inbox.
            </Typography>
            <Box sx={styles.linkBox}>
              <Link to="/reset-password" style={styles.link as React.CSSProperties}>
                Enter your OTP here →
              </Link>
            </Box>
          </Stack>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)}>
            <Stack spacing={2.5}>
              <TextField
                label="Email Address"
                variant="outlined"
                fullWidth
                {...register("email")}
                error={!!errors.email}
                helperText={errors.email?.message}
              />

              <Button
                type="submit"
                variant="contained"
                size="large"
                fullWidth
                disabled={isLoading}
                sx={styles.submitBtn}
              >
                {isLoading ? "Sending..." : "Send Reset Email"}
              </Button>

              <Box sx={styles.linkBox}>
                <Link to="/login" style={{ ...styles.link, fontSize: "0.875rem" } as React.CSSProperties}>
                  Back to login
                </Link>
              </Box>
            </Stack>
          </form>
        )}

        {!isSuccess && (
          <Box sx={{ mt: 2, textAlign: "center" }}>
            <Link to="/reset-password" style={{ ...styles.link, fontSize: "0.875rem" } as React.CSSProperties}>
              Already have a token?
            </Link>
          </Box>
        )}
      </Paper>
    </Box>
  );
}