import LoginPage from "../../components/auth/LoginPage";
import ProtectedRoute from "../../components/auth/ProtectedRoute";
function login() {
  return (
    <ProtectedRoute>
      <LoginPage />
    </ProtectedRoute>
  );
}

export default login;
