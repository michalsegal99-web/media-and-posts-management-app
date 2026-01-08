import { useUser } from '../context/user-context';
import Info from './info';
import Remote_button from './shared/remote-button'; // המלצה: שניה את השם ל-RemoteButton
import Logout_button from './logout-button'; // המלצה: שניה את השם ל-LogoutButton
import '../styles/header.css';

function Header() {
    // 1. שינוי: אנחנו לוקחים את היוזר מהקונטקסט (יותר אמין מ-URL params)
    const { user } = useUser();

    // הגנה ליתר ביטחון (למרות ש-ProtectedRoute כבר דואג לזה)
    if (!user) return null;

    return (
        <header className="app-header">
            <div className="left">
                {/* 2. שינוי: אנחנו צריכים לוודא שהכפתור מוביל ל:
                   /users/{id}/home/todos 
                   ולא סתם /users/{id}/todos
                */}
                <Remote_button name="todos" userId={user.id} />
                <Remote_button name="albums" userId={user.id} />
                <Remote_button name="posts" userId={user.id} />
            </div>

            <div className="right">
                <Logout_button />
                <Info />
                <span className="user-name">{user.name}</span>
            </div>
        </header>
    );
}

export default Header;