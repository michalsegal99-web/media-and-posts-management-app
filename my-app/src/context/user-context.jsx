import { createContext, useState, useEffect, useContext } from "react";

// 1. יצירת האובייקט של הקונטקסט
const UserContext = createContext();

// 2. יצירת ה-Provider (הספק)
export function UserProvider({ children }) {
    const [user, setUser] = useState(null);

    // בעת טעינת האפליקציה (פעם אחת בלבד) - נבדוק אם יש משהו ב-LocalStorage
    useEffect(() => {
        const storedUserStr = localStorage.getItem("currentUser");

        if (storedUserStr) {
            // 1. שלב ראשון: המרה ממחרוזת לאובייקט מלא
            const fullUserObj = JSON.parse(storedUserStr);

            // 2. שלב שני: בחירת השדות הספציפיים ושמירה ב-State
            setUser({
                id: fullUserObj.id,
                name: fullUserObj.name,   // או fullUserObj.userName (תלוי איך שמרת את זה במקור)
                email: fullUserObj.email
            });
        }
    }, []);

    // פונקציה להתחברות (נקרא לה מדף ה-Login)
    const login = (userData) => {
        setUser(userData);
        localStorage.setItem("currentUser", JSON.stringify(userData));
    };

    // פונקציה להתנתקות
    const logout = () => {
        setUser(null);
        localStorage.removeItem("currentUser");
    };

    // הערך שאנחנו חושפים לכל האפליקציה
    const value = {
        user,
        login,
        logout
    };

    return (
        <UserContext.Provider value={value}>
            {children}
        </UserContext.Provider>
    );
}

// 3. Custom Hook - קיצור דרך נוח לשימוש בקומפוננטות
export function useUser() {
    const context = useContext(UserContext);
    
    // אם context ריק, סימן ששכחנו לעטוף את האפליקציה ב-Provider
    if (context === undefined) {
        throw new Error("useUser must be used within a UserProvider");
    }
    
    return context;
}