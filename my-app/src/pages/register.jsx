import { useState } from 'react'
import { useNavigate } from "react-router-dom";
import '../styles/pages.css';
import Login_signin_form from '../components/login-signin-form';
import Remote_button from '../components/remote-button';

function Register() {
    const navigate = useNavigate();
    const handleRegister = async ({ username, password }) => {
        try {
            // שולחים GET ל-json-server
            const res = await fetch(`http://localhost:3000/users?username=${username}`)
            const users = await res.json();

            if (users.length > 0) {
                alert("Username already exists");
                return;
            }

            navigate("/complete-profile", { state: { username, password } });
        } catch (err) {
            console.error(err);
            alert("Something went wrong");
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-card">
                <Login_signin_form type={"register"} onSubmit={handleRegister} />
            </div>
            <div className="auth-switch">
                <Remote_button name={"login"} />
            </div>
        </div>
    );
}
export default Register;