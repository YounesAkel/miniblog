import { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { FaTrash } from 'react-icons/fa';
import '../App.css';

const API = import.meta.env.VITE_API_BASE_URL;

export default function Home() {
  const [posts, setPosts] = useState([]);
  const [tag, setTag] = useState('');
  const [page, setPage] = useState(1);
  const pageSize = 6; // 2 rows of 3 posts
  const [total, setTotal] = useState(0);
  const tags = ['All', 'art', 'development', 'music'];

  useEffect(() => {
    const query = tag && tag !== 'All' ? `&tags=${tag}` : '';
    axios
      .get(`${API}/api/posts?status=published${query}&page=${page}&limit=${pageSize}`)
      .then(res => {
        setPosts(res.data.posts || res.data); // adapt to your backend response
        setTotal(res.data.total || res.data.length); // adapt to your backend response
      });
  }, [tag, page]);

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this post?')) return;
    try {
      await axios.delete(`${API}/api/posts/${id}`);
      setPosts(posts.filter(post => post._id !== id));
    } catch (err) {
      alert('Failed to delete post');
    }
  };

  const totalPages = Math.ceil(total / pageSize);

  return (
    <div className="container">
      <section className="hero">
        <h1>Build your hero text, sample posts, tags, and search around that need.</h1>
        <Link to="/editor">
          <button className="cta-button">✍️ Write a Post</button>
        </Link>
      </section>

      <div className="tag-filter">
        {tags.map(t => (
          <button
            key={t}
            onClick={() => { setTag(t); setPage(1); }}
            className={`tag-button ${tag === t ? 'active' : ''}`}>
            {t}
          </button>
        ))}
      </div>

      <div className="grid" style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '20px',
        marginTop: '20px'
      }}>
        {posts.map(post => (
          <div key={post._id} className="card">
            <Link to={`/post/${post.slug}`} className="card-title">
              <h2>{post.title}</h2>
            </Link>
            <div className="card-tags">
              {post.tags.map((tag, i) => (
                <span key={i} className="tag">{tag}</span>
              ))}
            </div>
            <p className="excerpt">{post.content.slice(0, 100)}...</p>
            <button
              onClick={() => handleDelete(post._id)}
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                color: 'red',
                fontSize: '1.2rem',
                marginTop: '10px'
              }}
              title="Delete Post"
            >
              <FaTrash />
            </button>
          </div>
        ))}
      </div>

      <div className="pagination" style={{ marginTop: '20px', display: 'flex', gap: '10px' }}>
        <button disabled={page === 1} onClick={() => setPage(page - 1)}>Previous</button>
        <span>Page {page} of {totalPages}</span>
        <button disabled={page === totalPages} onClick={() => setPage(page + 1)}>Next</button>
      </div>
    </div>
  );
}