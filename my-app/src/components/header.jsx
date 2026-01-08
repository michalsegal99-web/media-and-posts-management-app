import { useUser } from '../context/user-context';
import Info from './info';
import Remote_button from './shared/remote-button';
import Logout_button from './logout-button';
import '../styles/header.css';

function Header() {
    const { user } = useUser();

    if (!user) return null;

    return (
        <header className="app-header">
            <div className="left">
                <Remote_button name="todos" />
                <Remote_button name="albums" />
                <Remote_button name="posts" />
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