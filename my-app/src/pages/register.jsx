import { useNavigate } from "react-router-dom";
import '../styles/pages.css';
import Login_signin_form from '../components/login-signin-form';
import Remote_button from '../components/shared/remote-button';
import { loginUser} from "../api/login-register";

function Register() {
  const navigate = useNavigate();

  const handleRegister = async ({ username, password }) => {
    try {
      const users = await loginUser(username);

      if (users.length > 0) {
        alert("Username already exists");
        return;
      }

      // עדיין לא שומרים בשרת!
      navigate("/complete-profile", {
        state: { username, password }
      });

    } catch (err) {
      console.error(err);
      alert("Something went wrong");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <Login_signin_form type="register" onSubmit={handleRegister} />
      </div>

      <div className="auth-switch">
        <Remote_button name="login" />
      </div>
    </div>
  );
}

export default Register;
