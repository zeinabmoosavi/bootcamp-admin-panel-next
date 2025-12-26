import DashboardPage from "../../components/adminPanel/DashboardPage";
import ProtectedRoute from "../../components/auth/ProtectedRoute";

function index() {
  return (
    <ProtectedRoute>
      <DashboardPage />
    </ProtectedRoute>
  );
}

export default index;
