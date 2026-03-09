import { Stack, Button, Typography } from "@mui/material";
import { useForm } from "react-hook-form";
import { useNavigate, Link } from "react-router-dom";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema } from "../schemas/auth.schema";
import { z } from "zod";
import toast from "react-hot-toast";
import { useLoginMutation } from "../api/authApi";
import { useAppDispatch } from "../../../app/hooks";
import { setCredentials } from "../authSlice";
import FormInput from "../../../components/forms/FormInput";
import { Box } from "@mui/material";

type LoginInput = z.infer<typeof loginSchema>;

const styles = {
  submitBtn: { py: 1.5, mt: 1, fontSize: "1rem" },
  linkBox: { mt: 3, textAlign: "center" as const },
  rootLink: { mt: 1, textAlign: "center" as const },
  link: { color: "primary.main", textDecoration: "none", fontWeight: 600 }
};

export default function LoginForm() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [login, { isLoading }] = useLoginMutation();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginInput) => {
    try {
      const result = await login(data).unwrap();
      dispatch(setCredentials({ accessToken: result.accessToken, user: result.user }));
      toast.success(`Welcome back, ${result.user.name}!`);
      navigate("/dashboard", { replace: true });
    } catch (err) {
      const msg =
        err && typeof err === "object" && "data" in err
          ? (err as { data?: { message?: string } }).data?.message
          : undefined;
      toast.error(msg ?? "Login failed. Please check your credentials.");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Stack spacing={2.5}>
        <FormInput label="Email Address" register={register("email")} error={errors.email} />
        <FormInput
          label="Password"
          type="password"
          register={register("password")}
          error={errors.password}
        />

        <Button
          type="submit"
          variant="contained"
          size="large"
          fullWidth
          disabled={isLoading}
          sx={styles.submitBtn}
        >
          {isLoading ? "Signing in..." : "Sign In"}
        </Button>

        <Box sx={styles.linkBox}>
          <Typography variant="body2" color="text.secondary">
            Don't have an account?{" "}
            <Link to="/register" style={styles.link as React.CSSProperties}>
              Create one here
            </Link>
          </Typography>
        </Box>

        <Box sx={styles.rootLink}>
          <Link to="/forgot-password" style={{ ...styles.link, fontSize: "0.875rem" } as React.CSSProperties}>
            Forgot your password?
          </Link>
        </Box>
      </Stack>
    </form>
  );
}