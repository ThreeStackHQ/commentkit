import type { Metadata } from 'next';
import Link from 'next/link';
import {
  MessageCircle,
  Eye,
  Shield,
  Code2,
  Palette,
  ThumbsUp,
  Bell,
  Check,
  X,
  Star,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'CommentKit — Drop-In Comments Without the Tracking',
  description:
    'Privacy-first embeddable comments for your website. No ads, no tracking, no Disqus baggage. One script tag. Full control.',
  keywords: ['comments', 'embed comments', 'privacy first', 'disqus alternative', 'comment system'],
  openGraph: {
    title: 'CommentKit — Drop-In Comments Without the Tracking',
    description: 'Privacy-first embeddable comments for your website. No ads, no tracking.',
    type: 'website',
    url: 'https://commentkit.threestack.io',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CommentKit — Drop-In Comments Without the Tracking',
    description: 'Privacy-first embeddable comments for your website.',
  },
};

const features = [
  {
    icon: Eye,
    title: 'Zero Tracking',
    desc: 'No cookies, no fingerprinting, no third-party analytics. Your readers data stays with you.',
    color: 'text-violet-400',
    bg: 'bg-violet-500/10',
  },
  {
    icon: Shield,
    title: 'Built-in Moderation',
    desc: 'AI-powered spam filtering, keyword blocking, and a full moderation dashboard out of the box.',
    color: 'text-blue-400',
    bg: 'bg-blue-500/10',
  },
  {
    icon: Code2,
    title: '1-Script Setup',
    desc: 'Drop one script tag on your page. Works with any static site, CMS, or framework.',
    color: 'text-emerald-400',
    bg: 'bg-emerald-500/10',
  },
  {
    icon: Palette,
    title: 'Custom Themes',
    desc: 'Match your brand with accent colors, dark/light mode toggle, and custom fonts.',
    color: 'text-pink-400',
    bg: 'bg-pink-500/10',
  },
  {
    icon: ThumbsUp,
    title: 'Upvoting',
    desc: 'Readers can upvote the best comments to surface quality discussion to the top.',
    color: 'text-amber-400',
    bg: 'bg-amber-500/10',
  },
  {
    icon: Bell,
    title: 'Email Notifications',
    desc: 'Get instant email alerts when new comments arrive, so you never miss a reply.',
    color: 'text-cyan-400',
    bg: 'bg-cyan-500/10',
  },
];

const comparison = [
  { feature: 'No tracking / no ads', commentkit: true, disqus: false },
  { feature: 'No data selling', commentkit: true, disqus: false },
  { feature: 'AI spam filtering', commentkit: true, disqus: false },
  { feature: 'Custom themes', commentkit: true, disqus: true },
  { feature: 'Unlimited comments (Pro)', commentkit: true, disqus: false },
  { feature: 'Email notifications', commentkit: true, disqus: true },
  { feature: 'Price to go ad-free', commentkit: '$9/mo', disqus: '$11/mo+' },
];

const testimonials = [
  {
    quote:
      'Finally ditched Disqus after 6 years. CommentKit was a 10-minute drop-in replacement and my readers are happier now that ads are gone.',
    name: 'Marc Boucher',
    handle: '@marcbuilds',
    initials: 'MB',
  },
  {
    quote:
      'The moderation dashboard is exactly what I needed. Zero spam since switching. The AI filter just works.',
    name: 'Priya Nair',
    handle: '@priya_devlog',
    initials: 'PN',
  },
  {
    quote:
      'I was skeptical of yet another comment SaaS, but the privacy focus sold me. No cookies banner needed. Love it.',
    name: 'Tomas Grell',
    handle: '@tomasbuilds',
    initials: 'TG',
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-50">
      {/* ── NAV ── */}
      <nav className="sticky top-0 z-40 border-b border-slate-800 bg-slate-950/80 backdrop-blur">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-7 h-7 bg-violet-600 rounded-lg flex items-center justify-center">
              <MessageCircle className="w-4 h-4 text-white" />
            </div>
            <span className="text-white font-bold text-lg">CommentKit</span>
          </Link>

          {/* Links */}
          <div className="hidden md:flex items-center gap-6 text-sm text-slate-400">
            <a href="#features" className="hover:text-white transition-colors">Features</a>
            <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
            <a href="#compare" className="hover:text-white transition-colors">Compare</a>
            <Link href="/login" className="hover:text-white transition-colors">Login</Link>
          </div>

          <Link
            href="/signup"
            className="bg-violet-600 hover:bg-violet-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
          >
            Get Started Free
          </Link>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-20 pb-16 text-center">
        <div className="inline-flex items-center gap-2 text-xs font-medium text-violet-400 bg-violet-500/10 border border-violet-500/20 px-3 py-1.5 rounded-full mb-6">
          <span className="w-1.5 h-1.5 bg-violet-400 rounded-full animate-pulse" />
          No ads. No tracking. Just comments.
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight max-w-3xl mx-auto">
          Drop-In Comments{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-violet-600">
            Without the Tracking
          </span>
        </h1>

        <p className="mt-5 text-lg text-slate-400 max-w-2xl mx-auto">
          Replace Disqus in minutes. Privacy-first comments your readers will actually trust.
          One script tag. Full moderation dashboard. No ads ever.
        </p>

        <div className="flex flex-wrap gap-3 justify-center mt-8">
          <Link
            href="/signup"
            className="bg-violet-600 hover:bg-violet-700 text-white font-semibold px-6 py-3 rounded-xl text-base transition-colors"
          >
            Get Started Free
          </Link>
          <a
            href="#features"
            className="border border-slate-700 hover:border-slate-600 text-slate-300 hover:text-white font-semibold px-6 py-3 rounded-xl text-base transition-colors"
          >
            See how it works
          </a>
        </div>

        {/* Code snippet */}
        <div className="mt-12 max-w-xl mx-auto">
          <div className="rounded-xl border border-slate-800 overflow-hidden text-left shadow-2xl">
            <div className="bg-slate-900 border-b border-slate-800 px-4 py-2.5 flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-rose-500/60" />
              <span className="w-3 h-3 rounded-full bg-amber-500/60" />
              <span className="w-3 h-3 rounded-full bg-emerald-500/60" />
              <span className="ml-3 text-xs text-slate-500">index.html</span>
            </div>
            <pre className="bg-slate-950 px-5 py-4 text-sm font-mono overflow-x-auto">
              <code>
                <span className="text-slate-500">{`<!-- Drop this anywhere -->`}</span>{'\n'}
                <span className="text-violet-400">{'<script'}</span>
                {'\n'}
                {'  '}
                <span className="text-blue-400">src</span>
                <span className="text-slate-400">{'="'}</span>
                <span className="text-emerald-400">{'https://cdn.commentkit.io/widget.js'}</span>
                <span className="text-slate-400">{'"'}</span>
                {'\n'}
                {'  '}
                <span className="text-blue-400">data-site</span>
                <span className="text-slate-400">{'="'}</span>
                <span className="text-amber-400">{'yourdomain.com'}</span>
                <span className="text-slate-400">{'"'}</span>
                {'\n'}
                {'  '}
                <span className="text-blue-400">async</span>
                {'\n'}
                <span className="text-violet-400">{'></script>'}</span>
                {'\n'}
                <span className="text-violet-400">{'<div'}</span>
                {' '}
                <span className="text-blue-400">id</span>
                <span className="text-slate-400">{'="'}</span>
                <span className="text-amber-400">commentkit</span>
                <span className="text-slate-400">{'"'}</span>
                <span className="text-violet-400">{'></div>'}</span>
              </code>
            </pre>
          </div>
          <p className="text-slate-600 text-xs text-center mt-2">That&apos;s literally it.</p>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section id="features" className="max-w-6xl mx-auto px-4 sm:px-6 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-white">Everything you need, nothing you don&apos;t</h2>
          <p className="text-slate-400 mt-3 max-w-xl mx-auto">
            CommentKit ships with a full feature set — without the data-harvesting business model.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f) => (
            <div
              key={f.title}
              className="p-6 rounded-xl border border-slate-800 bg-slate-900 hover:border-slate-700 transition-colors"
            >
              <div className={`w-10 h-10 rounded-lg ${f.bg} flex items-center justify-center mb-4`}>
                <f.icon className={`w-5 h-5 ${f.color}`} />
              </div>
              <h3 className="text-white font-semibold mb-2">{f.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── PRICING ── */}
      <section id="pricing" className="max-w-6xl mx-auto px-4 sm:px-6 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-white">Simple, honest pricing</h2>
          <p className="text-slate-400 mt-3">No ads. No data selling. Just a fair monthly fee.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl mx-auto">
          {/* Free */}
          <div className="p-6 rounded-xl border border-slate-800 bg-slate-900">
            <h3 className="text-white font-bold text-xl mb-1">Free</h3>
            <div className="flex items-baseline gap-1 mb-4">
              <span className="text-4xl font-bold text-white">$0</span>
              <span className="text-slate-400">/mo</span>
            </div>
            <ul className="space-y-2.5 mb-6 text-sm">
              {['1 site', '1,000 comments/mo', 'Basic spam filter', 'CommentKit badge'].map((f) => (
                <li key={f} className="flex items-center gap-2 text-slate-300">
                  <Check className="w-4 h-4 text-violet-400 flex-shrink-0" />
                  {f}
                </li>
              ))}
            </ul>
            <Link
              href="/signup"
              className="block text-center py-2.5 border border-slate-700 hover:border-slate-600 text-slate-300 hover:text-white font-medium rounded-lg text-sm transition-colors"
            >
              Get started free
            </Link>
          </div>

          {/* Pro */}
          <div className="p-6 rounded-xl border border-violet-600/50 bg-violet-600/5 relative overflow-hidden">
            <div className="absolute top-3 right-3 text-xs font-medium bg-violet-600 text-white px-2.5 py-1 rounded-full">
              Popular
            </div>
            <h3 className="text-white font-bold text-xl mb-1">Pro</h3>
            <div className="flex items-baseline gap-1 mb-4">
              <span className="text-4xl font-bold text-white">$9</span>
              <span className="text-slate-400">/mo</span>
            </div>
            <ul className="space-y-2.5 mb-6 text-sm">
              {[
                'Unlimited sites',
                '50,000 comments/mo',
                'AI spam filtering',
                'Email notifications',
                'Custom themes',
                'No CommentKit badge',
                'Priority support',
              ].map((f) => (
                <li key={f} className="flex items-center gap-2 text-slate-300">
                  <Check className="w-4 h-4 text-violet-400 flex-shrink-0" />
                  {f}
                </li>
              ))}
            </ul>
            <Link
              href="/signup"
              className="block text-center py-2.5 bg-violet-600 hover:bg-violet-700 text-white font-medium rounded-lg text-sm transition-colors"
            >
              Start 14-day free trial
            </Link>
          </div>
        </div>
      </section>

      {/* ── COMPARE ── */}
      <section id="compare" className="max-w-6xl mx-auto px-4 sm:px-6 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-white">CommentKit vs Disqus</h2>
          <p className="text-slate-400 mt-3">Why indie devs are switching.</p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full max-w-3xl mx-auto border-collapse">
            <thead>
              <tr>
                <th className="text-left text-slate-400 text-sm font-medium py-3 px-4 w-1/2">Feature</th>
                <th className="text-center text-violet-400 text-sm font-semibold py-3 px-4">
                  <div className="flex items-center justify-center gap-1.5">
                    <MessageCircle className="w-4 h-4" />
                    CommentKit
                  </div>
                </th>
                <th className="text-center text-slate-400 text-sm font-medium py-3 px-4">Disqus</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {comparison.map((row) => (
                <tr key={row.feature} className="hover:bg-slate-900/40 transition-colors">
                  <td className="py-3 px-4 text-sm text-slate-300">{row.feature}</td>
                  <td className="py-3 px-4 text-center">
                    {typeof row.commentkit === 'boolean' ? (
                      row.commentkit ? (
                        <Check className="w-4 h-4 text-emerald-400 mx-auto" />
                      ) : (
                        <X className="w-4 h-4 text-rose-400 mx-auto" />
                      )
                    ) : (
                      <span className="text-sm text-violet-400 font-semibold">{row.commentkit}</span>
                    )}
                  </td>
                  <td className="py-3 px-4 text-center">
                    {typeof row.disqus === 'boolean' ? (
                      row.disqus ? (
                        <Check className="w-4 h-4 text-emerald-400 mx-auto" />
                      ) : (
                        <X className="w-4 h-4 text-rose-400 mx-auto" />
                      )
                    ) : (
                      <span className="text-sm text-slate-400">{row.disqus}</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-white">Loved by indie developers</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {testimonials.map((t) => (
            <div key={t.name} className="p-6 rounded-xl border border-slate-800 bg-slate-900 flex flex-col gap-4">
              <div className="flex gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-slate-300 text-sm leading-relaxed flex-1">&ldquo;{t.quote}&rdquo;</p>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-violet-600/20 flex items-center justify-center text-violet-400 text-xs font-semibold flex-shrink-0">
                  {t.initials}
                </div>
                <div>
                  <p className="text-white text-sm font-medium">{t.name}</p>
                  <p className="text-slate-500 text-xs">{t.handle}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-20">
        <div className="rounded-2xl bg-gradient-to-br from-violet-900/40 to-slate-900 border border-violet-800/30 p-10 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Ready to ditch Disqus?
          </h2>
          <p className="text-slate-400 text-lg mb-8 max-w-xl mx-auto">
            Join hundreds of indie developers who&apos;ve already switched. Get started free — no credit card required.
          </p>
          <Link
            href="/signup"
            className="inline-flex items-center gap-2 bg-violet-600 hover:bg-violet-700 text-white font-semibold px-8 py-3.5 rounded-xl text-base transition-colors"
          >
            Get Started Free
          </Link>
          <p className="text-slate-600 text-sm mt-4">Free plan forever. Pro trial for 14 days.</p>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="border-t border-slate-800 mt-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-violet-600 rounded-md flex items-center justify-center">
              <MessageCircle className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="text-white font-bold">CommentKit</span>
          </div>
          <div className="flex gap-5 text-sm text-slate-500">
            <a href="/privacy" className="hover:text-slate-300 transition-colors">Privacy</a>
            <a href="/terms" className="hover:text-slate-300 transition-colors">Terms</a>
            <a href="/docs" className="hover:text-slate-300 transition-colors">Docs</a>
            <a href="https://github.com/ThreeStackHQ/commentkit" className="hover:text-slate-300 transition-colors">GitHub</a>
          </div>
          <p className="text-slate-600 text-xs">© 2026 ThreeStack. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
