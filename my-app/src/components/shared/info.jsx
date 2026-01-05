import { useState } from "react";
import '../../styles/info.css';

function Info() {
  const [isOpen, setIsOpen] = useState(false);
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <>
      <button className="info-button" onClick={() => setIsOpen(true)}>ℹ️ Info</button>

      {isOpen && (
        <div className="info-overlay">
          <div className="info-box">
            <h2>User Info</h2>
            {user ? (
              <>
                <p><b>Name:</b> {user.name}</p>
                <p><b>Username:</b> {user.username}</p>
                <p><b>Email:</b> {user.email}</p>
                <p><b>Phone:</b> {user.phone}</p>
                <p><b>Website:</b> {user.website}</p>

                <hr />

                <h3>Address</h3>
                <p>{user.address.street}, {user.address.suite}</p>
                <p>{user.address.city}, {user.address.zipcode}</p>

                <hr />

                <h3>Company</h3>
                <p><b>Name:</b> {user.company.name}</p>
                <p><b>Catch phrase:</b> {user.company.catchPhrase}</p>
                <p><b>BS:</b> {user.company.bs}</p>
              </>
            ) : (
              <p>No user data found</p>
            )}
            <button className="info-close" onClick={() => setIsOpen(false)}>Close</button>
          </div>
        </div>
      )}
    </>
  );
}

export default Info;
