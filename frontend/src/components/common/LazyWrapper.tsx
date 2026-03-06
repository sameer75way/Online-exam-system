import { Suspense, ReactNode } from "react";

interface LazyWrapperProps {
  children: ReactNode;
}

export default function LazyWrapper({ children }: LazyWrapperProps) {
  return (
    <Suspense fallback={<div style={{ display: "flex", justifyContent: "center", marginTop: 80 }}>Loading...</div>}>
      {children}
    </Suspense>
  );
}
