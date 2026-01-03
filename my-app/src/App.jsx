import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from './pages/login';
import Register from './pages/register';
import CompleteProfile from "./pages/completeProfile";
import Home from './pages/home';
import Todos from './pages/todos';
import Albums from './pages/albums';
import Posts from './pages/posts';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/complete-profile" element={<CompleteProfile />} />

        {/* דפים עם userId */}
        <Route path="/users/:userId/home" element={<Home />} />
        <Route path="/users/:userId/todos" element={<Todos />} />
        <Route path="/users/:userId/albums" element={<Albums />} />
        <Route path="/users/:userId/posts" element={<Posts />} />
      </Routes>
    </Router>
  );
}

export default App;
