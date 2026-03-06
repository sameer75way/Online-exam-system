import { TextField } from "@mui/material";
import { FieldError, UseFormRegisterReturn } from "react-hook-form";

interface Props {
  label: string;
  type?: string;
  error?: FieldError;
  register: UseFormRegisterReturn;
}

export default function FormInput({
  label,
  type = "text",
  register,
  error,
}: Props) {
  return (
    <TextField
      label={label}
      type={type}
      error={!!error}
      helperText={error?.message}
      {...register}
      fullWidth
    />
  );
}