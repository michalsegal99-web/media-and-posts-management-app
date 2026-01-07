import { createContext, useState, useContext, useRef } from "react"; // 1. הוספת useRef

const UserContext = createContext();

export function UserProvider({ children }) {
    // ... ה-state של המשתמש ...
    const [user, setUser] = useState(() => {
        const storedUser = localStorage.getItem("currentUser");
        return storedUser ? JSON.parse(storedUser) : null;
    });

    // 2. יצירת רפרנס לזיהוי התנתקות
    const isLogoutRef = useRef(false);

    const login = (userData) => {
        setUser(userData);
        localStorage.setItem("currentUser", JSON.stringify(userData));
    };

    // 3. עדכון פונקציית ההתנתקות
    const logout = () => {
        isLogoutRef.current = true; // מסמנים שזו התנתקות יזומה
        setUser(null);
        localStorage.removeItem("currentUser");
    };

    // 4. חשיפת הרפרנס החוצה
    const value = {
        user,
        login,
        logout,
        isLogout: isLogoutRef // שולחים את הרפרנס כדי ש-ProtectedRoute יוכל לבדוק אותו
    };

    return (
        <UserContext.Provider value={value}>
            {children}
        </UserContext.Provider>
    );
}

export function useUser() {
    return useContext(UserContext);
}