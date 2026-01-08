import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { UserProvider } from "./context/user-context"; 

// --- דפים קיימים ---
import Login from './pages/login';
import Register from './pages/register';
import CompleteProfile from "./pages/completeProfile";
import Home from './pages/home';
import Todos from './pages/todos';
import Posts from './pages/posts';

// --- דפים חדשים לאלבומים (הוספנו את הייבוא שלהם) ---
import Albums from './pages/albums';
import AlbumDetails from './pages/album-details';

// --- רכיבי הגנה ---
import ProtectedRoute from "./components/routes/protected-route";
import PublicRoute from "./components/routes/public-route";

function App() {
  return (
    <UserProvider>
      <Router>
        <Routes>
          
          {/* --- דפים ציבוריים (לוגין/הרשמה) --- */}
          <Route path="/" element={<PublicRoute />}>
              <Route index element={<Login />} />
              <Route path="login" element={<Login />} />
              <Route path="register" element={<Register />} />
              <Route path="/complete-profile" element={<CompleteProfile />} />
          </Route>

          {/* --- דפים מוגנים (האפליקציה עצמה) --- */}
          <Route element={<ProtectedRoute />}>
             
             {/* Home משמש כ-Layout לכל הדפים הפנימיים */}
             <Route path="/users/:userId/home" element={<Home />}>
                
                <Route index element={<h2>Welcome! Select a tab.</h2>} />
                
                <Route path="todos" element={<Todos />} />
                <Route path="posts" element={<Posts />} />
                
                {/* --- הראוטים החדשים של האלבומים --- */}
                
                {/* 1. רשימת האלבומים (למשל: /users/1/home/albums) */}
                <Route path="albums" element={<Albums />} />
                
                {/* 2. פרטי אלבום ספציפי (למשל: /users/1/home/albums/5) */}
                <Route path="albums/:albumId" element={<AlbumDetails />} />

             </Route>

          </Route>

        </Routes>
      </Router>
    </UserProvider>
  );
}

export default App;