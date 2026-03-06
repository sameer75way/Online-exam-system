import { useForgotPasswordMutation } from "../api/authApi";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { forgotPasswordSchema } from "../schemas/auth.schema";
import { z } from "zod";
import { Button, TextField, Stack, Typography } from "@mui/material";
import toast from "react-hot-toast";

type ForgotPasswordInput = z.infer<typeof forgotPasswordSchema>;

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
    <Stack spacing={3} maxWidth={400} mx="auto" mt={10}>
      <Typography variant="h5">Forgot Password</Typography>

      {isSuccess ? (
        <Stack spacing={2}>
          <Typography color="success.main" fontWeight={600}>
            Reset email sent! Check your inbox.
          </Typography>
          <Link to="/reset-password" style={{ fontSize: "0.875rem" }}>
            Enter your OTP here →
          </Link>
        </Stack>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)}>
          <Stack spacing={2}>
            <TextField
              label="Email"
              {...register("email")}
              error={!!errors.email}
              helperText={errors.email?.message}
            />

            <Button type="submit" variant="contained" disabled={isLoading}>
              {isLoading ? "Sending..." : "Send Reset Email"}
            </Button>

            <Stack direction="row" justifyContent="center">
              <Link to="/login" style={{ fontSize: "0.875rem" }}>
                Back to login
              </Link>
            </Stack>
          </Stack>
        </form>
      )}

      {!isSuccess && (
        <Stack direction="row" justifyContent="center">
          <Link to="/reset-password" style={{ fontSize: "0.875rem" }}>
            Already have a token?
          </Link>
        </Stack>
      )}
    </Stack>
  );
}