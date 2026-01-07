import { useEffect } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import { useUser } from "../../context/user-context";

function ProtectedRoute() {
    const { user, isLogout } = useUser(); // שולפים גם את isLogout
    const navigate = useNavigate();

    useEffect(() => {
        // אם אין משתמש
        if (!user) {
            // בדיקה: האם זו התנתקות יזומה?
            if (isLogout.current) {
                // כן - זו התנתקות. 
                // א. נאפס את הדגל לפעם הבאה
                isLogout.current = false;
                // ב. נעבור ללוגין בשקט (בלי אלרט)
                navigate("/login", { replace: true });
                return; 
            }

            // אם הגענו לפה - סימן שהמשתמש סתם לא מחובר או פג תוקף
            alert("אינך מורשה לגשת לדף זה. עליך להתחבר תחילה.");
            navigate("/login", { replace: true });
        }
    }, [user, navigate, isLogout]);

    if (!user) return null;

    return <Outlet />;
}

export default ProtectedRoute;