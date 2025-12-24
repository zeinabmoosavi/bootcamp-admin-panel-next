import ProtectedRoute from "../../components/auth/ProtectedRoute";

function index() {
  return (
    <ProtectedRoute>
      <div>index</div>
    </ProtectedRoute>
  );
}

export default index;
