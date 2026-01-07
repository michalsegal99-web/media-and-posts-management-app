import { Outlet } from "react-router-dom"; // 1. חובה לייבא את זה
import '../styles/pages.css';
import Header from '../components/shared/header';

function Home() {
    return (
        <div className="home-layout">
            {/* החלק הקבוע: התפריט */}
            <Header />

            {/* 2. החלק המשתנה: כאן ריאקט "יזריק" את הטודוס/פוסטים/אלבומים */}
            <main className="home-content" style={{ padding: "20px" }}>
                <Outlet />
            </main>
        </div>
    );
}

export default Home;