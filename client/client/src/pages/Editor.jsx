import { useState } from 'react';
import axios from 'axios';
import ReactMarkdown from 'react-markdown';

const API = import.meta.env.VITE_API_BASE_URL;

export default function Editor() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [tags, setTags] = useState('');

  const handleSubmit = () => {
    axios.post(`${API}/api/posts`, {
      title,
      content,
      tags: tags.split(',').map(t => t.trim()),
      status: 'published'
    }).then(() => window.location.href = '/');
  };

  return (
    <div style={{ padding: '2rem' }}>
      <h2>Create New Post</h2>
      <input
        style={{ width: '100%', marginBottom: '1rem', padding: '0.5rem' }}
        value={title}
        onChange={e => setTitle(e.target.value)}
        placeholder="Title"
      />
      <input
        style={{ width: '100%', marginBottom: '1rem', padding: '0.5rem' }}
        value={tags}
        onChange={e => setTags(e.target.value)}
        placeholder="Tags (comma separated)"
      />
      <div style={{ display: 'flex', gap: '1rem' }}>
        <textarea
          style={{ width: '50%', height: '300px', padding: '1rem' }}
          value={content}
          onChange={e => setContent(e.target.value)}
          placeholder="Markdown content..."
        />
        <div style={{ width: '50%', height: '300px', padding: '1rem', border: '1px solid #ddd', overflowY: 'auto' }}>
          <ReactMarkdown>{content}</ReactMarkdown>
        </div>
      </div>
      <button onClick={handleSubmit} style={{ marginTop: '1rem', padding: '0.5rem 1rem' }}>Publish</button>
    </div>
  );
}