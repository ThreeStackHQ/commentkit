'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Globe,
  MessageSquare,
  Settings,
  Plus,
  X,
  ExternalLink,
} from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

interface Site {
  id: string;
  domain: string;
  commentCount: number;
  status: 'active' | 'inactive';
  addedAt: string;
}

const MOCK_SITES: Site[] = [
  { id: '1', domain: 'myblog.com', commentCount: 847, status: 'active', addedAt: 'Jan 12, 2025' },
  { id: '2', domain: 'devlog.io', commentCount: 312, status: 'active', addedAt: 'Feb 3, 2025' },
  { id: '3', domain: 'portfolio.dev', commentCount: 94, status: 'active', addedAt: 'Feb 28, 2025' },
  { id: '4', domain: 'techblog.net', commentCount: 631, status: 'active', addedAt: 'Mar 1, 2025' },
  { id: '5', domain: 'startup.io', commentCount: 215, status: 'inactive', addedAt: 'Mar 4, 2025' },
  { id: '6', domain: 'news.co', commentCount: 1204, status: 'active', addedAt: 'Mar 5, 2025' },
];

function AddSiteModal({ onClose }: { onClose: () => void }) {
  const [domain, setDomain] = useState('');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-slate-900 border border-slate-800 rounded-xl shadow-2xl w-full max-w-md">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-800">
          <h2 className="text-white font-semibold text-lg">Add New Site</h2>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1 rounded transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1.5">
              Domain
            </label>
            <div className="relative">
              <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <Input
                placeholder="yourdomain.com"
                value={domain}
                onChange={(e) => setDomain(e.target.value)}
                className="pl-9 focus:ring-violet-500"
              />
            </div>
            <p className="text-slate-500 text-xs mt-1.5">
              Enter the root domain — subdomains are auto-included.
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1.5">
              Display Name <span className="text-slate-500">(optional)</span>
            </label>
            <Input placeholder="My Blog" className="focus:ring-violet-500" />
          </div>

          <div className="flex items-center gap-3 p-3 bg-violet-600/10 border border-violet-600/20 rounded-lg">
            <div className="w-8 h-8 bg-violet-600/20 rounded-lg flex items-center justify-center flex-shrink-0">
              <MessageSquare className="w-4 h-4 text-violet-400" />
            </div>
            <p className="text-xs text-slate-400">
              After adding your site, you&apos;ll get an embed snippet to add to your pages.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="flex gap-3 p-6 border-t border-slate-800">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2 text-sm font-medium text-slate-400 hover:text-white border border-slate-700 hover:border-slate-600 rounded-lg transition-colors"
          >
            Cancel
          </button>
          <button className="flex-1 px-4 py-2 text-sm font-medium bg-violet-600 hover:bg-violet-700 text-white rounded-lg transition-colors">
            Add Site
          </button>
        </div>
      </div>
    </div>
  );
}

export default function SitesPage() {
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      {/* Sites grid */}
      <div className="space-y-4">
        {/* Top bar */}
        <div className="flex items-center justify-between">
          <div>
            <p className="text-slate-400 text-sm">{MOCK_SITES.length} sites connected</p>
          </div>
          <button
            onClick={() => setShowModal(true)}
            className="inline-flex items-center gap-2 bg-violet-600 hover:bg-violet-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
          >
            <Plus className="w-4 h-4" />
            Add Site
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {MOCK_SITES.map((site) => (
            <Card key={site.id} className="p-5 flex flex-col gap-4">
              {/* Header */}
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Globe className="w-5 h-5 text-slate-400" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold text-sm flex items-center gap-1">
                      {site.domain}
                      <ExternalLink className="w-3 h-3 text-slate-600" />
                    </h3>
                    <p className="text-slate-500 text-xs mt-0.5">Added {site.addedAt}</p>
                  </div>
                </div>
                <span
                  className={cn(
                    'text-xs px-2 py-1 rounded-full font-medium',
                    site.status === 'active'
                      ? 'bg-emerald-500/10 text-emerald-400'
                      : 'bg-slate-700/60 text-slate-400'
                  )}
                >
                  {site.status === 'active' ? 'Active' : 'Inactive'}
                </span>
              </div>

              {/* Stats */}
              <div className="flex items-center gap-2 text-sm text-slate-400">
                <MessageSquare className="w-4 h-4" />
                <span>{site.commentCount.toLocaleString()} comments</span>
              </div>

              {/* Actions */}
              <div className="flex gap-2 pt-1">
                <Link
                  href={`/sites/${site.id}`}
                  className="flex-1 inline-flex items-center justify-center gap-2 text-xs font-medium text-slate-300 hover:text-white border border-slate-700 hover:border-slate-600 rounded-lg px-3 py-2 transition-colors"
                >
                  <Settings className="w-3.5 h-3.5" />
                  Configure
                </Link>
                <Link
                  href={`/comments?site=${site.domain}`}
                  className="flex-1 inline-flex items-center justify-center gap-2 text-xs font-medium text-violet-400 hover:text-violet-300 bg-violet-600/10 hover:bg-violet-600/20 rounded-lg px-3 py-2 transition-colors"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  Comments
                </Link>
              </div>
            </Card>
          ))}

          {/* Add site card */}
          <button
            onClick={() => setShowModal(true)}
            className="min-h-[180px] rounded-xl border border-dashed border-slate-700 hover:border-violet-600/50 flex flex-col items-center justify-center gap-2 text-slate-500 hover:text-violet-400 transition-colors group"
          >
            <div className="w-10 h-10 rounded-lg border border-dashed border-slate-700 group-hover:border-violet-600/50 flex items-center justify-center transition-colors">
              <Plus className="w-5 h-5" />
            </div>
            <span className="text-sm font-medium">Add new site</span>
          </button>
        </div>
      </div>

      {/* Modal */}
      {showModal && <AddSiteModal onClose={() => setShowModal(false)} />}
    </>
  );
}
