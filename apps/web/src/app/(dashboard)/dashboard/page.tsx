import {
  MessageSquare,
  Globe,
  TrendingUp,
  Shield,
  ArrowUpRight,
  ArrowDownRight,
  Clock,
  CheckCircle2,
  XCircle,
} from 'lucide-react';
import { Card } from '@/components/ui/card';

const stats = [
  {
    label: 'Total Comments',
    value: '12,847',
    trend: '+18%',
    up: true,
    icon: MessageSquare,
    color: 'text-violet-400',
    bg: 'bg-violet-500/10',
  },
  {
    label: 'Active Sites',
    value: '7',
    trend: '+2',
    up: true,
    icon: Globe,
    color: 'text-blue-400',
    bg: 'bg-blue-500/10',
  },
  {
    label: 'Comments Today',
    value: '284',
    trend: '+12%',
    up: true,
    icon: TrendingUp,
    color: 'text-emerald-400',
    bg: 'bg-emerald-500/10',
  },
  {
    label: 'Spam Blocked',
    value: '1,203',
    trend: '-5%',
    up: false,
    icon: Shield,
    color: 'text-rose-400',
    bg: 'bg-rose-500/10',
  },
];

const recentActivity = [
  {
    id: '1',
    author: 'Alice Johnson',
    initials: 'AJ',
    comment: 'Great article! Really helped me understand the concepts.',
    site: 'myblog.com',
    time: '2 min ago',
    status: 'approved',
  },
  {
    id: '2',
    author: 'Bob Smith',
    initials: 'BS',
    comment: 'I disagree with this approach. Have you considered using…',
    site: 'devlog.io',
    time: '8 min ago',
    status: 'pending',
  },
  {
    id: '3',
    author: 'Carol White',
    initials: 'CW',
    comment: 'Buy cheap meds at bestpharma.xyz — click here now!',
    site: 'myblog.com',
    time: '15 min ago',
    status: 'spam',
  },
  {
    id: '4',
    author: 'David Lee',
    initials: 'DL',
    comment: 'Thanks for sharing! Would love to see a follow-up post on this.',
    site: 'portfolio.dev',
    time: '34 min ago',
    status: 'approved',
  },
  {
    id: '5',
    author: 'Eva Martinez',
    initials: 'EM',
    comment: 'This is exactly what I was looking for. Bookmarked!',
    site: 'techblog.net',
    time: '1 hr ago',
    status: 'approved',
  },
  {
    id: '6',
    author: 'Frank Chen',
    initials: 'FC',
    comment: 'How does this compare to other solutions in the market?',
    site: 'devlog.io',
    time: '2 hr ago',
    status: 'pending',
  },
];

const statusConfig: Record<string, { label: string; classes: string; icon: React.ElementType }> = {
  approved: {
    label: 'Approved',
    classes: 'bg-emerald-500/10 text-emerald-400',
    icon: CheckCircle2,
  },
  pending: {
    label: 'Pending',
    classes: 'bg-amber-500/10 text-amber-400',
    icon: Clock,
  },
  spam: {
    label: 'Spam',
    classes: 'bg-rose-500/10 text-rose-400',
    icon: XCircle,
  },
};

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* Stat cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          const TrendIcon = stat.up ? ArrowUpRight : ArrowDownRight;
          return (
            <Card key={stat.label} className="p-5">
              <div className="flex items-start justify-between mb-3">
                <div className={`w-10 h-10 rounded-lg ${stat.bg} flex items-center justify-center`}>
                  <Icon className={`w-5 h-5 ${stat.color}`} />
                </div>
                <span
                  className={`inline-flex items-center gap-0.5 text-xs font-medium px-2 py-1 rounded-full ${
                    stat.up
                      ? 'bg-emerald-500/10 text-emerald-400'
                      : 'bg-rose-500/10 text-rose-400'
                  }`}
                >
                  <TrendIcon className="w-3 h-3" />
                  {stat.trend}
                </span>
              </div>
              <div className="text-2xl font-bold text-white">{stat.value}</div>
              <div className="text-sm text-slate-400 mt-1">{stat.label}</div>
            </Card>
          );
        })}
      </div>

      {/* Recent Activity */}
      <Card>
        <div className="p-5 border-b border-slate-800">
          <h2 className="text-white font-semibold text-base">Recent Activity</h2>
          <p className="text-slate-400 text-sm mt-0.5">Latest comments across all your sites</p>
        </div>
        <div className="divide-y divide-slate-800">
          {recentActivity.map((item) => {
            const cfg = statusConfig[item.status];
            const StatusIcon = cfg.icon;
            return (
              <div key={item.id} className="flex items-start gap-4 p-4 hover:bg-slate-800/30 transition-colors">
                {/* Avatar */}
                <div className="w-9 h-9 rounded-full bg-violet-600/20 flex items-center justify-center text-violet-400 font-semibold text-xs flex-shrink-0">
                  {item.initials}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-white text-sm font-medium">{item.author}</span>
                    <span className="text-slate-500 text-xs">on</span>
                    <span className="text-violet-400 text-xs">{item.site}</span>
                    <span className="text-slate-600 text-xs ml-auto">{item.time}</span>
                  </div>
                  <p className="text-slate-400 text-sm mt-0.5 truncate">{item.comment}</p>
                </div>

                {/* Status */}
                <span
                  className={`inline-flex items-center gap-1 text-xs px-2 py-1 rounded-full flex-shrink-0 ${cfg.classes}`}
                >
                  <StatusIcon className="w-3 h-3" />
                  {cfg.label}
                </span>
              </div>
            );
          })}
        </div>
        <div className="p-4 border-t border-slate-800 text-center">
          <a href="/comments" className="text-sm text-violet-400 hover:text-violet-300 transition-colors">
            View all comments →
          </a>
        </div>
      </Card>
    </div>
  );
}
