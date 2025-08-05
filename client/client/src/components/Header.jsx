export default function Header() {
  return (
       <nav className="navbar">
        <Link to="/" className="nav-link">Home</Link>
        <Link to="/editor" className="nav-link">New Post</Link>
        <Link to="/" className="nav-link">Search</Link>
      </nav>
  );
}