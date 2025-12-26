import { useRouter } from "next/router";
import { useContext, useEffect } from "react";
import { AuthContext } from "../../providers/AuthProvider";

function ProtectedRoute({ children }) {
  const { isAuthenticated } = useContext(AuthContext);
  const router = useRouter();

  useEffect(() => {
    if (!isAuthenticated) {
      router.replace("/auth/login");
    }else router.replace("/dashboard");
  }, [isAuthenticated, router]);

  return children;
}

export default ProtectedRoute;
