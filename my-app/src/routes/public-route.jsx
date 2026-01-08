import { Navigate, Outlet } from "react-router-dom";
import { useUser } from "../context/user-context";

function PublicRoute() {
    const { user } = useUser();

    // אם המשתמש כבר מחובר, הוא לא אמור להיות פה -> מעבירים לבית
    if (user) {
        return <Navigate to={`/users/${user.id}/home`} replace />;
    }

    // אחרת (אין משתמש), מציגים את דף הלוגין/הרשמה
    return <Outlet />;
}

export default PublicRoute;