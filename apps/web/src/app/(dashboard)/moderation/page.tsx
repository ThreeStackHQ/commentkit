import { Shield, Clock, Ban } from 'lucide-react';
import { Card } from '@/components/ui/card';

const rules = [
  { id: '1', name: 'Block known spam IPs', type: 'IP Filter', status: 'active', blocked: 1203 },
  { id: '2', name: 'Flag URLs in first comment', type: 'Content', status: 'active', blocked: 87 },
  { id: '3', name: 'Hold new users for review', type: 'User', status: 'active', blocked: 344 },
  { id: '4', name: 'Block disposable email domains', type: 'Email', status: 'inactive', blocked: 56 },
];

export default function ModerationPage() {
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { label: 'Spam Blocked', value: '1,203', icon: Shield, color: 'text-violet-400', bg: 'bg-violet-500/10' },
          { label: 'Pending Review', value: '24', icon: Clock, color: 'text-amber-400', bg: 'bg-amber-500/10' },
          { label: 'IPs Banned', value: '47', icon: Ban, color: 'text-rose-400', bg: 'bg-rose-500/10' },
        ].map((s) => (
          <Card key={s.label} className="p-5">
            <div className={`w-9 h-9 rounded-lg ${s.bg} flex items-center justify-center mb-3`}>
              <s.icon className={`w-4 h-4 ${s.color}`} />
            </div>
            <div className="text-2xl font-bold text-white">{s.value}</div>
            <div className="text-sm text-slate-400 mt-1">{s.label}</div>
          </Card>
        ))}
      </div>

      <Card>
        <div className="p-5 border-b border-slate-800">
          <h2 className="text-white font-semibold">Moderation Rules</h2>
        </div>
        <div className="divide-y divide-slate-800">
          {rules.map((rule) => (
            <div key={rule.id} className="flex items-center justify-between p-4">
              <div>
                <p className="text-white text-sm font-medium">{rule.name}</p>
                <p className="text-slate-500 text-xs mt-0.5">{rule.type} · {rule.blocked} blocked</p>
              </div>
              <span className={`text-xs px-2 py-1 rounded-full ${rule.status === 'active' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-slate-700 text-slate-400'}`}>
                {rule.status}
              </span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
