import { useNavigate } from "react-router-dom";
import '../styles/pages.css';
import Login_signin_form from '../components/login-signin-form';
import Remote_button from '../components/shared/remote-button';
import { loginUser } from "../api/users";
import { useUser } from "../context/user-context";

function Login() {
  const navigate = useNavigate();
  const { login } = useUser();

  const handleLogin = async ({ username, password }) => {
    try {
      const users = await loginUser(username);

      if (!users || users.length === 0) {
        alert("User not found");
        return;
      }

      const user = users[0];

      // בדיקת סיסמה (כמו שעשית)
      if (user.website !== password) {
        alert("Incorrect password");
        return;
      }

      login(user);
      navigate(`/users/${user.id}/home`);

    } catch (err) {
      console.error(err);
      alert("Something went wrong");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <Login_signin_form type="login" onSubmit={handleLogin} />
      </div>

      <div className="auth-switch">
        <Remote_button name="register" />
      </div>
    </div>
  );
}

export default Login;
