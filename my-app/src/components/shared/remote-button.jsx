import { useNavigate } from "react-router-dom";

function Remote_button({ name, userId }) {
  const navigate = useNavigate();

  const handleClick = () => {
    // כפתורי התחברות / רישום
    if (name === "login" || name === "register") {
      navigate(`/${name}`);
      return;
    }

    // כפתורי משתמש (חייבים userId)
    if (!userId) {
      console.error("userId is missing for user route");
      return;
    }

    // --- התיקון כאן ---
    // הוספנו את /home/ לנתיב כדי שיתאים ל-App.jsx
    navigate(`/users/${userId}/home/${name}`);
  };

  return <button onClick={handleClick}>{name}</button>;
}

export default Remote_button;