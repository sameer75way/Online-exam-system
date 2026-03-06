import { useResetPasswordMutation } from "../api/authApi";
import { useSearchParams, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { resetPasswordSchema } from "../schemas/auth.schema";
import { z } from "zod";
import { Button, TextField, Stack, Typography } from "@mui/material";
import toast from "react-hot-toast";

type ResetPasswordInput = z.infer<typeof resetPasswordSchema>;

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
    <Stack spacing={2} maxWidth={400} mx="auto" mt={10}>
      <Typography variant="h5">Reset Password</Typography>

      <form onSubmit={handleSubmit(onSubmit)}>
        <Stack spacing={2}>
          {!tokenFromUrl && (
            <TextField
              label="Token"
              {...register("token")}
              error={!!errors.token}
              helperText={errors.token?.message}
            />
          )}

          <TextField
            label="OTP"
            {...register("otp")}
            error={!!errors.otp}
            helperText={errors.otp?.message}
            inputProps={{ maxLength: 6 }}
          />

          <TextField
            label="New Password"
            type="password"
            {...register("password")}
            error={!!errors.password}
            helperText={errors.password?.message}
          />

          <Button type="submit" variant="contained" disabled={isLoading || isSuccess}>
            {isLoading ? "Resetting..." : "Reset Password"}
          </Button>
        </Stack>
      </form>
    </Stack>
  );
}