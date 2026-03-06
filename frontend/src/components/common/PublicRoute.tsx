import { Navigate } from "react-router-dom";
import { useAppSelector } from "../../app/hooks";

interface Props {
  children: React.ReactNode;
}

export default function PublicRoute({ children }: Props) {
  const { accessToken } = useAppSelector((state) => state.auth);

  if (accessToken) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
}