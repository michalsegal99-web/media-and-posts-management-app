import { useParams } from "react-router-dom";
import Info from './info';
import Remote_button from './remote-button';
import Logout_button from '../logout-button';
import '../../styles/header.css';

function Header() {
    const { userId } = useParams();
    const user = JSON.parse(localStorage.getItem("user"));

    return (
        <header className="app-header">
            <div className="left">
                <Remote_button name="todos" userId={userId} />
                <Remote_button name="albums" userId={userId} />
                <Remote_button name="posts" userId={userId} />
            </div>

            <div className="right">
                <Logout_button />
                <Info />
                {user && <span className="user-name">{user.name}</span>}
            </div>
        </header>
    );
}

export default Header;
