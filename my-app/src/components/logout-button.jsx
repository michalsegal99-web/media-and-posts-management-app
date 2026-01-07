import { useState } from 'react'
import { useNavigate } from "react-router-dom";
import { useUser } from '../context/user-context';

function Logout_button() {
    const navigate = useNavigate();
    const { logout } = useUser();

    function handleLogout() {
        logout();
        navigate("/login");
    }

    return (
        <button onClick={handleLogout}>log out</button>
    )

}

export default Logout_button;