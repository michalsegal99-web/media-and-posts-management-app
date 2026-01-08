import { Link } from "react-router-dom";
import EditableField from "../shared/editable-field"; // ודאי נתיב
import '../../styles/albums/album.css';

function Album({ album, onUpdate }) {
    return (
        <Link
            to={`${album.id}`}
            className="album-link"
        >
            <div className="album-id">
                Album #{album.id}
            </div>

            <div className="album-title">
                {/* שימוש בקומפוננטת העריכה */}
                <EditableField
                    value={album.title}
                    onSave={(newTitle) => onUpdate(album.id, newTitle)}
                />
            </div>
        </Link>
    );
}

export default Album;