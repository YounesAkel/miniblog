import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import ReactMarkdown from 'react-markdown';

const API = import.meta.env.VITE_API_BASE_URL;

export default function Post() {
  const { slug } = useParams();
  const [post, setPost] = useState(null);

  useEffect(() => {
    axios.get(`${API}/api/posts/${slug}`).then(res => setPost(res.data));
  }, [slug]);

  if (!post) return <p>Loading...</p>;

  return (
    <div style={{ padding: '2rem' }}>
      <h1>{post.title}</h1>
      <ReactMarkdown>{post.content}</ReactMarkdown>
    </div>
  );
}
