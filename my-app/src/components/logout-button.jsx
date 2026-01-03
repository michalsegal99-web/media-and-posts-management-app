import { useState } from 'react'
import { useNavigate } from "react-router-dom";

function Logout_button() {
    const navigate = useNavigate();
    function handleLogout() {
        localStorage.removeItem("user");
        navigate("/login");
    }

    return (
        <button onClick={handleLogout}>log out</button>
    )

}

export default Logout_button;