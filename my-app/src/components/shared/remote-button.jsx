import { useNavigate } from "react-router-dom";
import { useUser } from "../../context/user-context";

function Remote_button({ name }) {
  const navigate = useNavigate();
  const { user } = useUser();

  const handleClick = () => {
    if (name === "login" || name === "register") {
      navigate(`/${name}`);
      return;
    }

    if (!user || !user.id) {
      console.error("Cannot navigate: User is not logged in");
      return;
    }

    navigate(`/users/${user.id}/home/${name}`);
  };

  return <button onClick={handleClick}>{name}</button>;
}

export default Remote_button;