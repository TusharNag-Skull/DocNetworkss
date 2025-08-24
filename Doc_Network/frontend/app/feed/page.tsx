"use client";
import { useEffect, useState } from 'react';
import { api } from '../../lib/api';
import FeedComposer from '../../components/FeedComposer';
import PostCard, { Post } from '../../components/PostCard';
import LeftSidebar from '../../components/LeftSidebar';
import RightSidebar from '../../components/RightSidebar';

export default function FeedPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [text, setText] = useState('');
  const [authed, setAuthed] = useState(false);
  const [showComposer, setShowComposer] = useState(true);

  async function load() {
    const token = localStorage.getItem('token');
    if (!token) {
      setAuthed(false);
      return;
    }
    setAuthed(true);
    const res = await api.get('/api/posts');
    setPosts(res.data.posts);
  }

  useEffect(() => {
    load();
  }, []);

  async function createPost() {
    const token = localStorage.getItem('token');
    if (!token || !text.trim()) return;
    await api.post('/api/posts', { contentText: text });
    setText('');
    setShowComposer(false);
    load();
  }

  async function like(postId: number) {
    const token = localStorage.getItem('token');
    if (!token) return;
    await api.post(`/api/posts/${postId}/like`);
    load();
  }

  return (
    <main>
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        <div className="hidden md:block md:col-span-3">
          <LeftSidebar />
        </div>
        <div className="md:col-span-6 space-y-4">
          <h1 className="text-2xl font-semibold">Feed</h1>
          {!authed ? (
            <div className="card">
              <div className="card-body flex items-center justify-between">
                <p className="text-gray-600">Please log in to create a post.</p>
                <a className="btn btn-primary" href="/auth/login">Login</a>
              </div>
            </div>
          ) : (
            showComposer && (
              <FeedComposer text={text} setText={setText} onPost={createPost} onCancel={() => setShowComposer(false)} />
            )
          )}

          <div className="space-y-4">
            {posts.map((p) => (
              <PostCard key={p.id} post={p} onLike={like} />
            ))}
          </div>
        </div>
        <div className="hidden md:block md:col-span-3">
          <RightSidebar />
        </div>
      </div>
    </main>
  );
}


