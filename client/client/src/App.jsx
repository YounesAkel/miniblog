import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Editor from './pages/Editor';
import Post from './pages/Post';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <Router>
      <nav className="navbar">
        <Link to="/" className="nav-link">Home</Link>
        <Link to="/editor" className="nav-link">New Post</Link>
        <Link to="/" className="nav-link">Search</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/editor" element={<Editor />} />
        <Route path="/post/:slug" element={<Post />} />
      </Routes>
      <Footer/>
    </Router>
  );
}

export default App;