import { useState } from 'react'
import { useNavigate } from "react-router-dom";
import '../styles/pages.css';
import Header from '../components/header';

function Home() {
    const user = JSON.parse(localStorage.getItem("user"));

    return (
        <div>
            <Header />
        </div>
    );
}
export default Home;