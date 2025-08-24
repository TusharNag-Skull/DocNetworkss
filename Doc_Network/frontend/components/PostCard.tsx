"use client";
import { ReactNode } from 'react';

export type Post = { id: number; contentText: string; imageUrl?: string | null; createdAt: string };

type PostCardProps = {
  post: Post;
  onLike?: (id: number) => void;
  footer?: ReactNode;
};

export default function PostCard({ post, onLike, footer }: PostCardProps) {
  return (
    <div className="card">
      <div className="card-body">
        <div className="text-xs text-gray-500">{new Date(post.createdAt).toLocaleString()}</div>
        <p className="whitespace-pre-wrap mt-1">{post.contentText}</p>
        {post.imageUrl ? (
          <img src={post.imageUrl} alt="post" className="mt-3 rounded-lg border" />
        ) : null}
        <div className="mt-3 flex items-center gap-2">
          {onLike && (
            <button className="btn btn-outline" onClick={() => onLike(post.id)}>Like</button>
          )}
          {footer}
        </div>
      </div>
    </div>
  );
}


