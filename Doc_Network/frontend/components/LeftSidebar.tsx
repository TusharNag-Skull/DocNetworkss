export default function LeftSidebar() {
  return (
    <aside className="space-y-4">
      <div className="card">
        <div className="card-body">
          <h3 className="font-semibold">Your profile</h3>
          <p className="text-sm text-gray-600">Complete your profile to get better recommendations.</p>
        </div>
      </div>
      <div className="card">
        <div className="card-body">
          <h3 className="font-semibold">Quick links</h3>
          <ul className="mt-2 text-sm space-y-1">
            <li><a className="hover:text-brand-700" href="/profile">Edit profile</a></li>
            <li><a className="hover:text-brand-700" href="/connections">My connections</a></li>
          </ul>
        </div>
      </div>
    </aside>
  );
}


