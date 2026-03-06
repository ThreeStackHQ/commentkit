import Link from 'next/link';

const features = [
  { title: 'Privacy-first', desc: 'No tracking pixels, no ad targeting' },
  { title: 'Embeddable', desc: 'One script tag. Works everywhere.' },
  { title: '$9/mo flat', desc: 'Unlimited comments, unlimited sites' },
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-slate-950 flex flex-col items-center justify-center px-4">
      <div className="max-w-4xl w-full text-center space-y-8">
        <div className="space-y-4">
          <span className="inline-block px-3 py-1 text-xs font-medium bg-emerald-500/10 text-emerald-400 rounded-full border border-emerald-500/20">
            Privacy-First Comments
          </span>
          <h1 className="text-5xl font-bold tracking-tight text-white">
            Comments that respect
            <span className="text-emerald-500"> your users</span>
          </h1>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Drop-in comment system for any website. No ads, no tracking, no
            Disqus. Just clean, fast comments at $9/month.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/signup"
            className="px-8 py-3 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold rounded-lg transition-colors"
          >
            Start for free
          </Link>
          <Link
            href="/login"
            className="px-8 py-3 border border-slate-700 hover:border-slate-600 text-slate-300 hover:text-white font-semibold rounded-lg transition-colors"
          >
            Sign in
          </Link>
        </div>

        <div className="grid grid-cols-3 gap-6 pt-8">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="p-6 rounded-xl bg-slate-900 border border-slate-800 text-left"
            >
              <h3 className="font-semibold text-white mb-2">{feature.title}</h3>
              <p className="text-sm text-slate-400">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
