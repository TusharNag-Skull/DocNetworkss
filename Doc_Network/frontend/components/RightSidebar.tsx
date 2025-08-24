export default function RightSidebar() {
  return (
    <aside className="space-y-4">
      <div className="card">
        <div className="card-body">
          <h3 className="font-semibold">Trending</h3>
          <ul className="mt-2 text-sm list-disc list-inside text-gray-700 space-y-1">
            <li>AI in radiology</li>
            <li>Telemedicine workflows</li>
            <li>Research collaborations</li>
          </ul>
        </div>
      </div>
      <div className="card">
        <div className="card-body">
          <h3 className="font-semibold">Suggested connections</h3>
          <p className="text-sm text-gray-600">Sign in to see personalized suggestions.</p>
        </div>
      </div>
    </aside>
  );
}


