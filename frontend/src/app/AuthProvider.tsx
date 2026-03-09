import { ReactNode } from "react";
import { useAppSelector } from "./hooks";
import { useGetCurrentUserQuery } from "../features/auth/api/authApi";
import { Box, CircularProgress } from "@mui/material";

interface Props {
  children: ReactNode;
}

export default function AuthProvider({ children }: Props) {
  const { accessToken } = useAppSelector((state) => state.auth);
  
  const { isLoading } = useGetCurrentUserQuery(undefined, {
    skip: !accessToken,
  });

  if (isLoading) {
    return (
      <Box
        sx={{
          display: "flex",
          height: "100vh",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  return <>{children}</>;
}
