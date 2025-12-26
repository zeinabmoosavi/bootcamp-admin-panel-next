import ProtectedRoute from "../../components/auth/ProtectedRoute";
import RegistrationPage from "../../components/auth/RegistrationPage";
export default function register() {
  return (
    <ProtectedRoute>
      <RegistrationPage />
    </ProtectedRoute>
  );
}
