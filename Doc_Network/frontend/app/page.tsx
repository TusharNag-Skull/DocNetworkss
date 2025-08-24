export default function HomePage() {
  return (
    <main>
      <section className="relative overflow-hidden rounded-2xl gradient-hero border">
        <div className="px-8 py-20 text-center">
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight mb-4"><span className="text-gradient">DOCNetwork</span></h1>
          <p className="text-gray-700 max-w-2xl mx-auto">Professional networking for doctors — verified profiles, case discussions, and meaningful connections.</p>
          <div className="mt-8 flex items-center justify-center gap-3">
            <a className="btn btn-primary" href="/auth/signup">Get started</a>
            <a className="btn btn-outline" href="/auth/login">I already have an account</a>
          </div>
        </div>
      </section>

      <section className="grid md:grid-cols-3 gap-6 mt-10">
        {[
          { title: 'Verified Profiles', desc: 'Trust built on real credentials.' },
          { title: 'Professional Feed', desc: 'Share articles and case insights.' },
          { title: 'Smart Connections', desc: 'Find peers by specialty and location.' },
        ].map((f) => (
          <div key={f.title} className="card">
            <div className="card-body">
              <h3 className="font-semibold text-lg mb-1">{f.title}</h3>
              <p className="text-gray-600 text-sm">{f.desc}</p>
            </div>
          </div>
        ))}
      </section>
    </main>
  );
}


