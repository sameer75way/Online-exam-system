import { useNavigate, Link } from "react-router-dom";
import { useRegisterMutation } from "../api/authApi";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerSchema } from "../schemas/auth.schema";
import { z } from "zod";
import { Button, TextField, Stack, Typography } from "@mui/material";
import toast from "react-hot-toast";

import { Box, Paper } from "@mui/material";

type RegisterInput = z.infer<typeof registerSchema>;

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
    maxWidth: 480,
    mx: "auto",
    boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.05)",
    border: "1px solid rgba(255,255,255,0.5)",
    backdropFilter: "blur(20px)",
    background: "rgba(255, 255, 255, 0.9)",
  },
  headerBox: { mb: 4, textAlign: "center" as const },
  title: { fontWeight: 800, mb: 1, color: "text.primary" },
  subtitle: { color: "text.secondary" },
  submitBtn: { py: 1.5, mt: 2, fontSize: "1rem" },
  linkBox: { mt: 3, textAlign: "center" as const },
  link: { color: "primary.main", textDecoration: "none", fontWeight: 600 }
};

export default function RegisterPage() {
  const navigate = useNavigate();
  const [registerUser, { isLoading }] = useRegisterMutation();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterInput>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (data: RegisterInput) => {
    try {
      await registerUser(data).unwrap();
      toast.success("Account created! Please login.");
      navigate("/login", { replace: true });
    } catch (err) {
      const msg =
        err && typeof err === "object" && "data" in err
          ? (err as { data?: { message?: string } }).data?.message
          : undefined;
      toast.error(msg ?? "Registration failed. Please try again.");
    }
  };

  return (
    <Box sx={styles.container}>
      <Paper elevation={0} sx={styles.paper}>
        <Box sx={styles.headerBox}>
          <Typography variant="h4" sx={styles.title}>
            Create an Account
          </Typography>
          <Typography variant="body1" sx={styles.subtitle}>
            Join ExamPro to start taking assessments.
          </Typography>
        </Box>

        <form onSubmit={handleSubmit(onSubmit)}>
          <Stack spacing={2.5}>
            <TextField
              label="Full Name"
              variant="outlined"
              fullWidth
              {...register("name")}
              error={!!errors.name}
              helperText={errors.name?.message}
            />
            <TextField
              label="Email Address"
              variant="outlined"
              fullWidth
              {...register("email")}
              error={!!errors.email}
              helperText={errors.email?.message}
            />
            <TextField
              label="Password"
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
              disabled={isLoading}
              sx={styles.submitBtn}
            >
              {isLoading ? "Creating account..." : "Get Started"}
            </Button>
          </Stack>

          <Box sx={styles.linkBox}>
            <Typography variant="body2" color="text.secondary">
              Already have an account?{" "}
              <Link to="/login" style={styles.link as React.CSSProperties}>
                Sign in
              </Link>
            </Typography>
          </Box>
        </form>
      </Paper>
    </Box>
  );
}