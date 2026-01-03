import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import '../styles/pages.css';

function CompleteProfile() {
  const location = useLocation();
  const navigate = useNavigate();
  const { username, password } = location.state || {};

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [street, setStreet] = useState("");
  const [suite, setSuite] = useState("");
  const [city, setCity] = useState("");
  const [zipcode, setZipcode] = useState("");
  const [phone, setPhone] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [catchPhrase, setCatchPhrase] = useState("");
  const [bs, setBs] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!username || !password) {
      alert("Missing registration data");
      navigate("/register");
      return;
    }

    const newUser = {
      // json-server יוסיף id אוטומטית
      name: fullName,
      username: username,
      email: email,
      address: {
        street,
        suite,
        city,
        zipcode,
        geo: { lat: "", lng: "" } // ניתן להשאיר ריקים
      },
      phone,
      website: password, // משתמש ב-password
      company: {
        name: companyName,
        catchPhrase,
        bs
      }
    };

    try {
      const res = await fetch("http://localhost:3001/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newUser)
      });

      const savedUser = await res.json();

      // שמירת המשתמש ב-LocalStorage והעברה לעמוד Home
      localStorage.setItem("user", JSON.stringify(savedUser));
      navigate("/home");

    } catch (err) {
      console.error(err);
      alert("Error saving user");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <form onSubmit={handleSubmit} className="auth-form">
          <h2>Complete Your Profile</h2>
          <p className="auth-subtitle">Fill in your details to finish registration</p>

          <div className="form-group">
            <label htmlFor="fullName">Full Name</label>
            <input
              id="fullName"
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
              placeholder="Enter your full name"
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="Enter your email"
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="street">Street</label>
              <input id="street" type="text" value={street} onChange={(e) => setStreet(e.target.value)} placeholder="Street address" />
            </div>
            <div className="form-group">
              <label htmlFor="suite">Suite</label>
              <input id="suite" type="text" value={suite} onChange={(e) => setSuite(e.target.value)} placeholder="Suite/Apt" />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="city">City</label>
              <input id="city" type="text" value={city} onChange={(e) => setCity(e.target.value)} placeholder="City" />
            </div>
            <div className="form-group">
              <label htmlFor="zipcode">Zipcode</label>
              <input id="zipcode" type="text" value={zipcode} onChange={(e) => setZipcode(e.target.value)} placeholder="Zipcode" />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="phone">Phone</label>
            <input id="phone" type="text" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Phone number" />
          </div>

          <div className="form-group">
            <label htmlFor="companyName">Company Name</label>
            <input id="companyName" type="text" value={companyName} onChange={(e) => setCompanyName(e.target.value)} placeholder="Company name" />
          </div>

          <div className="form-group">
            <label htmlFor="catchPhrase">Catch Phrase</label>
            <input id="catchPhrase" type="text" value={catchPhrase} onChange={(e) => setCatchPhrase(e.target.value)} placeholder="Company catch phrase" />
          </div>

          <div className="form-group">
            <label htmlFor="bs">Business Focus</label>
            <input id="bs" type="text" value={bs} onChange={(e) => setBs(e.target.value)} placeholder="Business focus" />
          </div>

          <button type="submit" className="auth-button">Complete Registration</button>
        </form>
      </div>
    </div>
  );
}

export default CompleteProfile;
