import { useEffect, useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import { useUser } from "../../context/user-context";

function PublicRoute() {
    const { user } = useUser();
    const navigate = useNavigate();

    // הטריק: בודקים את מצב המשתמש *ברגע הטעינה הראשונית* של הקומפוננטה.
    // אם הוא היה מחובר כבר בהתחלה -> הוא מנסה להיכנס ל-URL ידנית -> נציג אלרט.
    // אם הוא לא היה מחובר בהתחלה (ועכשיו כן) -> הוא הרגע עשה לוגין -> לא נציג אלרט.
    const [wasLoggedInOnMount] = useState(!!user);

    useEffect(() => {
        if (user) {
            // התניה: מציגים התראה רק אם המשתמש היה מחובר כבר בכניסה לדף
            if (wasLoggedInOnMount) {
                alert("הנך מחובר למערכת. אין אפשרות לגשת לדף התחברות.");
            }
            
            // בשני המקרים (גם לוגין וגם חסימה) מעבירים לדף הבית
            navigate(`/users/${user.id}/home`, { replace: true });
        }
    }, [user, navigate, wasLoggedInOnMount]);

    // אם יש משתמש, מסתירים את התוכן עד למעבר
    if (user) {
        return null;
    }

    return <Outlet />;
}

export default PublicRoute;