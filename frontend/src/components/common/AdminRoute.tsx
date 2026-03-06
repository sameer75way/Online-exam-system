import { Navigate } from "react-router-dom";
import { useAppSelector } from "../../app/hooks";

interface Props {
  children: React.ReactNode;
}

export default function AdminRoute({ children }: Props) {
  const { accessToken, user } = useAppSelector((state) => state.auth);

  if (!accessToken) {
    return <Navigate to="/login" replace />;
  }

  if (user?.role !== "ADMIN") {
    return <Navigate to="/dashboard" replace />;
  }

  return <>{children}</>;
}
