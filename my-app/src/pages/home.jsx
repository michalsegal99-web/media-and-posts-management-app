import { Outlet } from "react-router-dom";
import '../styles/pages.css';
import Header from '../components/header';

function Home() {
    return (
        <div className="home-layout">
            <Header />

            <main className="home-content">
                <Outlet />
            </main>
        </div>
    );
}

export default Home;