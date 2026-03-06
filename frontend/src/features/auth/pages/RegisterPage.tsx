import { useNavigate, Link } from "react-router-dom";
import { useRegisterMutation } from "../api/authApi";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerSchema } from "../schemas/auth.schema";
import { z } from "zod";
import { Button, TextField, Stack, Typography } from "@mui/material";
import toast from "react-hot-toast";

type RegisterInput = z.infer<typeof registerSchema>;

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
    <Stack spacing={3} maxWidth={400} mx="auto" mt={10}>
      <Typography variant="h4">Register</Typography>

      <form onSubmit={handleSubmit(onSubmit)}>
        <Stack spacing={2}>
          <TextField
            label="Name"
            {...register("name")}
            error={!!errors.name}
            helperText={errors.name?.message}
          />
          <TextField
            label="Email"
            {...register("email")}
            error={!!errors.email}
            helperText={errors.email?.message}
          />
          <TextField
            label="Password"
            type="password"
            {...register("password")}
            error={!!errors.password}
            helperText={errors.password?.message}
          />

          <Button type="submit" variant="contained" disabled={isLoading}>
            {isLoading ? "Registering..." : "Register"}
          </Button>

          <Stack direction="row" spacing={1} justifyContent="center">
            <Typography variant="body2">Already have an account?</Typography>
            <Link to="/login" style={{ fontSize: "0.875rem" }}>Login</Link>
          </Stack>
        </Stack>
      </form>
    </Stack>
  );
}