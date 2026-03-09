import { useResetPasswordMutation } from "../api/authApi";
import { useSearchParams, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { resetPasswordSchema } from "../schemas/auth.schema";
import { z } from "zod";
import { Button, TextField, Stack, Typography } from "@mui/material";
import toast from "react-hot-toast";

import { Box, Paper } from "@mui/material";

type ResetPasswordInput = z.infer<typeof resetPasswordSchema>;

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
};

export default function ResetPasswordPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const tokenFromUrl = searchParams.get("token") ?? "";

  const [resetPassword, { isLoading, isSuccess }] = useResetPasswordMutation();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ResetPasswordInput>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: { token: tokenFromUrl },
  });

  const onSubmit = async (data: ResetPasswordInput) => {
    try {
      await resetPassword(data).unwrap();
      toast.success("Password reset! Redirecting to login...");
      setTimeout(() => navigate("/login", { replace: true }), 1500);
    } catch (err) {
      const msg =
        err && typeof err === "object" && "data" in err
          ? (err as { data?: { message?: string } }).data?.message
          : undefined;
      toast.error(msg ?? "Reset failed. Please try again.");
    }
  };

  return (
    <Box sx={styles.container}>
      <Paper elevation={0} sx={styles.paper}>
        <Box sx={styles.headerBox}>
          <Typography variant="h4" sx={styles.title}>
            Reset Password
          </Typography>
          <Typography variant="body1" sx={styles.subtitle}>
            Create a new password for your account.
          </Typography>
        </Box>

        <form onSubmit={handleSubmit(onSubmit)}>
          <Stack spacing={2.5}>
            {!tokenFromUrl && (
              <TextField
                label="Security Token (From Email)"
                variant="outlined"
                fullWidth
                {...register("token")}
                error={!!errors.token}
                helperText={errors.token?.message}
              />
            )}

            <TextField
              label="6-Digit OTP"
              variant="outlined"
              fullWidth
              {...register("otp")}
              error={!!errors.otp}
              helperText={errors.otp?.message}
              inputProps={{ maxLength: 6 }}
            />

            <TextField
              label="New Password"
              type="password"
              variant="outlined"
              fullWidth
              {...register("password")}
              error={!!errors.password}
              helperText={errors.password?.message}
            />

            <Button
              type="submit"
              variant="contained"
              size="large"
              fullWidth
              disabled={isLoading || isSuccess}
              sx={styles.submitBtn}
            >
              {isLoading ? "Resetting..." : "Reset Password"}
            </Button>
          </Stack>
        </form>
      </Paper>
    </Box>
  );
}