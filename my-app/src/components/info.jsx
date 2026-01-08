import { useState, useEffect } from "react";
import '../styles/info.css';
import { useUser } from "../context/user-context"; 
import { getUserById } from "../api/users"; 

function Info() {
  const [isOpen, setIsOpen] = useState(false);
  const [userInfo, setUserInfo] = useState(null);
  const [loading, setLoading] = useState(false);
  const { user } = useUser(); 

  useEffect(() => {
    async function fetchData() {
        if (!isOpen || !user?.id || userInfo) return;
        setLoading(true);
        try {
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

  // פונקציית עזר להצגת שורה בכתובת
  // היא מחברת את החלקים ומוסיפה פסיק רק אם שניהם קיימים
  const formatAddressLine = (part1, part2) => {
    // מכניסים למערך, מסננים ערכים ריקים (filter), ומחברים עם פסיק ורווח (join)
    const line = [part1, part2].filter(Boolean).join(", ");
    return line ? <p>{line}</p> : null;
  };

  return (
    <>
      <button className="info-button" onClick={() => setIsOpen(true)}>ℹ️ Info</button>

      {isOpen && (
        <div className="info-overlay">
          <div className="info-box">
            <h2>User Info</h2>

            {loading && <p>Loading data from server...</p>}

            {!loading && userInfo ? (
              <>
                {/* הצגה רק אם השדה קיים */}
                {userInfo.name && <p><b>Name:</b> {userInfo.name}</p>}
                {userInfo.username && <p><b>Username:</b> {userInfo.username}</p>}
                {userInfo.email && <p><b>Email:</b> {userInfo.email}</p>}
                {userInfo.phone && <p><b>Phone:</b> {userInfo.phone}</p>}

                {/* מציגים את קו ההפרדה והכותרת רק אם יש כתובת */}
                {userInfo.address && (
                    <>
                        <hr />
                        <h3>Address</h3>
                        {/* שימוש בפונקציית העזר שיצרנו למעלה */}
                        {formatAddressLine(userInfo.address?.street, userInfo.address?.suite)}
                        {formatAddressLine(userInfo.address?.city, userInfo.address?.zipcode)}
                    </>
                )}

                {/* מציגים את החברה רק אם האובייקט קיים */}
                {userInfo.company && (
                    <>
                        <hr />
                        <h3>Company</h3>
                        {userInfo.company.name && <p><b>Name:</b> {userInfo.company.name}</p>}
                        {userInfo.company.catchPhrase && <p><b>Catch phrase:</b> {userInfo.company.catchPhrase}</p>}
                        {userInfo.company.bs && <p><b>BS:</b> {userInfo.company.bs}</p>}
                    </>
                )}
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