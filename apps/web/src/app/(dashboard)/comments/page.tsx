'use client';

import { useState } from 'react';
import {
  Search,
  ChevronLeft,
  ChevronRight,
  CheckSquare,
  Square,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Trash2,
  Clock,
  ChevronDown,
} from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

type Status = 'all' | 'pending' | 'approved' | 'spam';

interface Comment {
  id: string;
  author: string;
  initials: string;
  email: string;
  preview: string;
  site: string;
  date: string;
  status: 'pending' | 'approved' | 'spam';
}

const MOCK_COMMENTS: Comment[] = [
  { id: '1', author: 'Alice Johnson', initials: 'AJ', email: 'alice@example.com', preview: 'Great article! Really helped me understand the underlying concepts.', site: 'myblog.com', date: '2 min ago', status: 'approved' },
  { id: '2', author: 'Bob Smith', initials: 'BS', email: 'bob@devlog.io', preview: 'I disagree with this approach. Have you considered using a different algorithm?', site: 'devlog.io', date: '8 min ago', status: 'pending' },
  { id: '3', author: 'Carol White', initials: 'CW', email: 'spam123@mail.ru', preview: 'Buy cheap meds at bestpharma.xyz — click here now and save 90%!', site: 'myblog.com', date: '15 min ago', status: 'spam' },
  { id: '4', author: 'David Lee', initials: 'DL', email: 'david@portfolio.dev', preview: 'Thanks for sharing! Would love to see a follow-up post on this topic.', site: 'portfolio.dev', date: '34 min ago', status: 'approved' },
  { id: '5', author: 'Eva Martinez', initials: 'EM', email: 'eva@techblog.net', preview: 'This is exactly what I was looking for. Bookmarked for future reference!', site: 'techblog.net', date: '1 hr ago', status: 'approved' },
  { id: '6', author: 'Frank Chen', initials: 'FC', email: 'frank@devlog.io', preview: 'How does this compare to other solutions in the market?', site: 'devlog.io', date: '2 hr ago', status: 'pending' },
  { id: '7', author: 'Grace Kim', initials: 'GK', email: 'grace@startup.io', preview: 'Excellent write-up. Clear and concise. Keep it up!', site: 'startup.io', date: '3 hr ago', status: 'approved' },
  { id: '8', author: 'Henry Brown', initials: 'HB', email: 'spammer@fake.com', preview: 'FREE GIFT CARDS!!! Visit spammy-site.com/get-rich-quick now!!!', site: 'myblog.com', date: '4 hr ago', status: 'spam' },
  { id: '9', author: 'Iris Taylor', initials: 'IT', email: 'iris@news.co', preview: 'I shared this with my team. Very relevant to what we are working on.', site: 'techblog.net', date: '5 hr ago', status: 'pending' },
  { id: '10', author: 'Jake Wilson', initials: 'JW', email: 'jake@myblog.com', preview: 'Could you elaborate on the third point? I am not fully following.', site: 'myblog.com', date: '6 hr ago', status: 'approved' },
];

const SITES = ['All Sites', 'myblog.com', 'devlog.io', 'portfolio.dev', 'techblog.net', 'startup.io', 'news.co'];

const STATUS_TABS: { key: Status; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'pending', label: 'Pending' },
  { key: 'approved', label: 'Approved' },
  { key: 'spam', label: 'Spam' },
];

const statusBadge: Record<Comment['status'], { label: string; classes: string }> = {
  approved: { label: 'Approved', classes: 'bg-emerald-500/10 text-emerald-400' },
  pending: { label: 'Pending', classes: 'bg-amber-500/10 text-amber-400' },
  spam: { label: 'Spam', classes: 'bg-rose-500/10 text-rose-400' },
};

const PAGE_SIZE = 8;

export default function CommentsPage() {
  const [selectedSite, setSelectedSite] = useState('All Sites');
  const [activeStatus, setActiveStatus] = useState<Status>('all');
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [page, setPage] = useState(1);

  const filtered = MOCK_COMMENTS.filter((c) => {
    if (selectedSite !== 'All Sites' && c.site !== selectedSite) return false;
    if (activeStatus !== 'all' && c.status !== activeStatus) return false;
    if (search && !c.author.toLowerCase().includes(search.toLowerCase()) && !c.preview.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const toggleSelect = (id: string) => {
    const next = new Set(selected);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setSelected(next);
  };

  const toggleAll = () => {
    if (selected.size === paginated.length) {
      setSelected(new Set());
    } else {
      setSelected(new Set(paginated.map((c) => c.id)));
    }
  };

  const allSelected = paginated.length > 0 && selected.size === paginated.length;

  return (
    <div className="space-y-4">
      {/* Filter bar */}
      <div className="flex flex-wrap items-center gap-3">
        {/* Site dropdown */}
        <div className="relative">
          <select
            value={selectedSite}
            onChange={(e) => { setSelectedSite(e.target.value); setPage(1); }}
            className="appearance-none bg-slate-900 border border-slate-700 text-white text-sm rounded-lg px-3 py-2 pr-8 focus:outline-none focus:ring-2 focus:ring-violet-500"
          >
            {SITES.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
          <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
        </div>

        {/* Status tabs */}
        <div className="flex bg-slate-900 border border-slate-800 rounded-lg p-1 gap-1">
          {STATUS_TABS.map(({ key, label }) => (
            <button
              key={key}
              onClick={() => { setActiveStatus(key); setPage(1); setSelected(new Set()); }}
              className={cn(
                'px-3 py-1.5 rounded-md text-sm font-medium transition-colors',
                activeStatus === key
                  ? 'bg-violet-600 text-white'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
              )}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative flex-1 min-w-48">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <Input
            placeholder="Search comments..."
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            className="pl-9 focus:ring-violet-500"
          />
        </div>
      </div>

      {/* Bulk action bar */}
      {selected.size > 0 && (
        <div className="flex items-center gap-3 px-4 py-3 bg-violet-600/10 border border-violet-600/30 rounded-lg">
          <span className="text-sm text-violet-300 font-medium">{selected.size} selected</span>
          <div className="flex gap-2 ml-2">
            <button className="inline-flex items-center gap-1.5 text-xs bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20 px-3 py-1.5 rounded-md transition-colors">
              <CheckCircle2 className="w-3.5 h-3.5" /> Approve
            </button>
            <button className="inline-flex items-center gap-1.5 text-xs bg-rose-500/10 text-rose-400 hover:bg-rose-500/20 px-3 py-1.5 rounded-md transition-colors">
              <XCircle className="w-3.5 h-3.5" /> Reject
            </button>
            <button className="inline-flex items-center gap-1.5 text-xs bg-amber-500/10 text-amber-400 hover:bg-amber-500/20 px-3 py-1.5 rounded-md transition-colors">
              <AlertTriangle className="w-3.5 h-3.5" /> Spam
            </button>
            <button className="inline-flex items-center gap-1.5 text-xs bg-slate-700/60 text-slate-400 hover:bg-slate-700 px-3 py-1.5 rounded-md transition-colors">
              <Trash2 className="w-3.5 h-3.5" /> Delete
            </button>
          </div>
          <button
            className="ml-auto text-slate-500 hover:text-slate-300 text-xs"
            onClick={() => setSelected(new Set())}
          >
            Clear
          </button>
        </div>
      )}

      {/* Table */}
      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-800">
                <th className="w-12 px-4 py-3 text-left">
                  <button onClick={toggleAll} className="text-slate-400 hover:text-white">
                    {allSelected ? (
                      <CheckSquare className="w-4 h-4 text-violet-400" />
                    ) : (
                      <Square className="w-4 h-4" />
                    )}
                  </button>
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">Author</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">Comment</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider hidden md:table-cell">Site</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider hidden lg:table-cell">Date</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">Status</th>
                <th className="px-4 py-3 text-right text-xs font-medium text-slate-400 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {paginated.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-4 py-10 text-center text-slate-500 text-sm">
                    No comments match your filters.
                  </td>
                </tr>
              ) : (
                paginated.map((comment) => {
                  const badge = statusBadge[comment.status];
                  const isSelected = selected.has(comment.id);
                  return (
                    <tr
                      key={comment.id}
                      className={cn(
                        'hover:bg-slate-800/30 transition-colors',
                        isSelected && 'bg-violet-600/5'
                      )}
                    >
                      {/* Checkbox */}
                      <td className="px-4 py-3">
                        <button onClick={() => toggleSelect(comment.id)} className="text-slate-400 hover:text-white">
                          {isSelected ? (
                            <CheckSquare className="w-4 h-4 text-violet-400" />
                          ) : (
                            <Square className="w-4 h-4" />
                          )}
                        </button>
                      </td>

                      {/* Author */}
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-full bg-violet-600/20 flex items-center justify-center text-violet-400 text-xs font-semibold flex-shrink-0">
                            {comment.initials}
                          </div>
                          <div className="min-w-0">
                            <p className="text-white text-sm font-medium truncate max-w-[120px]">{comment.author}</p>
                            <p className="text-slate-500 text-xs truncate max-w-[120px]">{comment.email}</p>
                          </div>
                        </div>
                      </td>

                      {/* Preview */}
                      <td className="px-4 py-3 max-w-xs">
                        <p className="text-slate-300 text-sm truncate">{comment.preview}</p>
                      </td>

                      {/* Site */}
                      <td className="px-4 py-3 hidden md:table-cell">
                        <span className="text-violet-400 text-xs font-mono">{comment.site}</span>
                      </td>

                      {/* Date */}
                      <td className="px-4 py-3 hidden lg:table-cell">
                        <span className="text-slate-500 text-xs flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {comment.date}
                        </span>
                      </td>

                      {/* Status */}
                      <td className="px-4 py-3">
                        <span className={`inline-block text-xs px-2 py-1 rounded-full ${badge.classes}`}>
                          {badge.label}
                        </span>
                      </td>

                      {/* Actions */}
                      <td className="px-4 py-3 text-right">
                        <div className="flex items-center justify-end gap-1">
                          <button title="Approve" className="p-1.5 text-slate-500 hover:text-emerald-400 hover:bg-emerald-500/10 rounded transition-colors">
                            <CheckCircle2 className="w-4 h-4" />
                          </button>
                          <button title="Reject" className="p-1.5 text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 rounded transition-colors">
                            <XCircle className="w-4 h-4" />
                          </button>
                          <button title="Mark as Spam" className="p-1.5 text-slate-500 hover:text-amber-400 hover:bg-amber-500/10 rounded transition-colors">
                            <AlertTriangle className="w-4 h-4" />
                          </button>
                          <button title="Delete" className="p-1.5 text-slate-500 hover:text-rose-500 hover:bg-rose-500/10 rounded transition-colors">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="border-t border-slate-800 px-4 py-3 flex items-center justify-between">
          <p className="text-slate-500 text-sm">
            Showing {filtered.length === 0 ? 0 : (page - 1) * PAGE_SIZE + 1}–{Math.min(page * PAGE_SIZE, filtered.length)} of {filtered.length} comments
          </p>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded disabled:opacity-40 disabled:pointer-events-none transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="text-sm text-slate-400">{page} / {Math.max(1, totalPages)}</span>
            <button
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page >= totalPages}
              className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded disabled:opacity-40 disabled:pointer-events-none transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </Card>
    </div>
  );
}
