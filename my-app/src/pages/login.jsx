import { useState } from 'react'
import { useNavigate } from "react-router-dom";
import '../styles/pages.css';
import Login_signin_form from '../components/login-signin-form';
import Remote_button from '../components/remote-button';

function Login() {
    const navigate = useNavigate();
    const handleLogin = async ({ username, password }) => {
        try {
            // שולחים GET ל-json-server
            const res = await fetch(`http://localhost:3000/users?username=${username}`)
            const users = await res.json();

            if (users.length === 0) {
                alert("User not found");
                return;
            }

            const user = users[0];

            // בודקים שהסיסמה נכונה (לפי ה-website)
            if (user.website !== password) {
                alert("Incorrect password");
                return;
            }

            // אם הכל בסדר – שומרים ב-LocalStorage
            localStorage.setItem("user", JSON.stringify(user));

            // מעבירים לעמוד Home
            navigate(`/users/${user.id}/home`);
        } catch (err) {
            console.error(err);
            alert("Something went wrong");
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-card">
                <Login_signin_form type={"login"} onSubmit={handleLogin} />
            </div>
            <div className="auth-switch">
                <Remote_button name={"register"}/>
            </div>
        </div>
    );
}
export default Login;
