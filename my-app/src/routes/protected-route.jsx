import { Navigate, Outlet } from "react-router-dom";
import { useUser } from "../context/user-context";

function ProtectedRoute() {
    const { user } = useUser();

    // אם אין משתמש, אנחנו מחזירים פקודת ניווט מידית ללוגין
    if (!user) {
        return <Navigate to="/login" replace />;
    }

    // אחרת, מציגים את הדף המבוקש
    return <Outlet />;
}

export default ProtectedRoute;