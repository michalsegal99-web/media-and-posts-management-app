import { Outlet } from "react-router-dom"; // 1. חובה לייבא את זה
import '../styles/pages.css';
import Header from '../components/header';

function Home() {
    return (
        <div className="home-layout">
            {/* החלק הקבוע: התפריט */}
            <Header />

            {/* 2. החלק המשתנה: כאן ריאקט "יזריק" את הטודוס/פוסטים/אלבומים */}
            <main className="home-content">
                <Outlet />
            </main>
        </div>
    );
}

export default Home;