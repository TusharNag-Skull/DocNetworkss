"use client";
import { Dispatch, SetStateAction } from 'react';

type FeedComposerProps = {
  text: string;
  setText: Dispatch<SetStateAction<string>>;
  onPost: () => void;
  onCancel?: () => void;
};

export default function FeedComposer({ text, setText, onPost, onCancel }: FeedComposerProps) {
  return (
    <div className="card">
      <div className="card-body space-y-3">
        <textarea
          className="textarea"
          placeholder="Share something with your network..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <div className="flex items-center justify-end gap-2">
          {onCancel && (
            <button className="btn btn-outline" onClick={onCancel}>Cancel</button>
          )}
          <button className="btn btn-primary" onClick={onPost}>Post</button>
        </div>
      </div>
    </div>
  );
}


