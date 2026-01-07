import { useState, useEffect } from "react";
import '../../styles/info.css';

// 1. ייבוא ההוק של המשתמש (כדי לדעת מי מחובר)
import { useUser } from "../../context/user-context"; 
// 2. ייבוא הקריאה לשרת (ודאי שהנתיב נכון לקובץ שבו שמרת את הפונקציות)
import { getUserById } from "../../api/users"; 

function Info() {
  const [isOpen, setIsOpen] = useState(false);
  
  // State לנתונים שיגיעו מהשרת
  const [userInfo, setUserInfo] = useState(null);
  const [loading, setLoading] = useState(false);

  // שליפת המזהה של המשתמש הנוכחי מהקונטקסט
  const { user } = useUser(); 

  // שימוש ב-useEffect שירוץ רק כשפותחים את החלונית (isOpen משתנה ל-true)
  useEffect(() => {
    async function fetchData() {
        // אם החלונית סגורה, או שאין משתמש, או שכבר הבאנו מידע - לא עושים כלום
        if (!isOpen || !user?.id || userInfo) return;

        setLoading(true);
        try {
            // קריאה לשרת לפי ה-ID
            const data = await getUserById(user.id);
            setUserInfo(data);
        } catch (err) {
            console.error("Failed to fetch user info:", err);
        } finally {
            setLoading(false);
        }
    }

    fetchData();
  }, [isOpen, user, userInfo]);

  return (
    <>
      <button className="info-button" onClick={() => setIsOpen(true)}>ℹ️ Info</button>

      {isOpen && (
        <div className="info-overlay">
          <div className="info-box">
            <h2>User Info</h2>

            {loading && <p>Loading data from server...</p>}

            {/* מציגים את המידע רק אם הטעינה הסתיימה ויש נתונים */}
            {!loading && userInfo ? (
              <>
                <p><b>Name:</b> {userInfo.name}</p>
                <p><b>Username:</b> {userInfo.username}</p>
                <p><b>Email:</b> {userInfo.email}</p>
                <p><b>Phone:</b> {userInfo.phone}</p>

                <hr />

                {/* בדיקת תקינות (Optional Chaining) למקרה שאין כתובת */}
                <h3>Address</h3>
                <p>{userInfo.address?.street}, {userInfo.address?.suite}</p>
                <p>{userInfo.address?.city}, {userInfo.address?.zipcode}</p>

                <hr />

                <h3>Company</h3>
                <p><b>Name:</b> {userInfo.company?.name}</p>
                <p><b>Catch phrase:</b> {userInfo.company?.catchPhrase}</p>
                <p><b>BS:</b> {userInfo.company?.bs}</p>
              </>
            ) : (
               !loading && <p>No user data found</p>
            )}
            
            <button className="info-close" onClick={() => setIsOpen(false)}>Close</button>
          </div>
        </div>
      )}
    </>
  );
}

export default Info;