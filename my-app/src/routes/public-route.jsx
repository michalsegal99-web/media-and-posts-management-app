import { Navigate, Outlet } from "react-router-dom";
import { useUser } from "../context/user-context";

function PublicRoute() {
    const { user } = useUser();
    if (user) {
        return <Navigate to={`/users/${user.id}/home`} replace />;
    }
    return <Outlet />;
}

export default PublicRoute;