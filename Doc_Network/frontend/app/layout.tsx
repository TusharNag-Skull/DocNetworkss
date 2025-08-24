import './globals.css';
import type { ReactNode } from 'react';

function Wordmark() {
  return (
    <span className="font-extrabold tracking-tight">
      <span className="text-brand-700">DOC</span>
      <span className="text-gray-900">Network</span>
    </span>
  );
}

function Navbar() {
  return (
    <header className="sticky top-0 z-30 bg-white/80 backdrop-blur border-b">
      <div className="mx-auto max-w-6xl px-4 h-14 flex items-center justify-between">
        <a href="/" className="inline-flex items-center gap-2">
          <Wordmark />
        </a>
        <nav className="flex items-center gap-4 text-sm">
          <a href="/feed" className="hover:text-brand-700">Feed</a>
          <a href="/connections" className="hover:text-brand-700">Connections</a>
          <a href="/profile" className="hover:text-brand-700">Profile</a>
        </nav>
      </div>
    </header>
  );
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-50 text-gray-900">
        <Navbar />
        <div className="mx-auto max-w-6xl px-4 py-6">{children}</div>
      </body>
    </html>
  );
}


