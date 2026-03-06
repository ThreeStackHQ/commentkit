import { Check, CreditCard } from 'lucide-react';
import { Card } from '@/components/ui/card';

const plans = [
  {
    name: 'Free',
    price: '$0',
    period: '/mo',
    current: false,
    features: ['1 site', '1,000 comments/mo', 'Basic moderation', 'CommentKit badge'],
  },
  {
    name: 'Pro',
    price: '$9',
    period: '/mo',
    current: true,
    features: ['Unlimited sites', '50,000 comments/mo', 'AI spam filtering', 'Email notifications', 'Custom themes', 'No badge', 'Priority support'],
  },
];

export default function BillingPage() {
  return (
    <div className="space-y-5 max-w-3xl">
      <Card className="p-5">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-9 h-9 bg-violet-600/20 rounded-lg flex items-center justify-center">
            <CreditCard className="w-4 h-4 text-violet-400" />
          </div>
          <div>
            <p className="text-white font-semibold">Current Plan: Pro</p>
            <p className="text-slate-500 text-sm">Next billing: April 6, 2026 · $9.00</p>
          </div>
        </div>
        <button className="text-sm text-rose-400 hover:text-rose-300 transition-colors">
          Cancel subscription
        </button>
      </Card>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {plans.map((plan) => (
          <Card
            key={plan.name}
            className={plan.current ? 'border-violet-600/50 ring-1 ring-violet-600/30' : ''}
          >
            <div className="p-5 space-y-4">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-white font-bold text-lg">{plan.name}</h3>
                  <div className="flex items-baseline gap-0.5 mt-1">
                    <span className="text-2xl font-bold text-white">{plan.price}</span>
                    <span className="text-slate-400 text-sm">{plan.period}</span>
                  </div>
                </div>
                {plan.current && (
                  <span className="text-xs px-2.5 py-1 bg-violet-600 text-white rounded-full font-medium">
                    Current
                  </span>
                )}
              </div>
              <ul className="space-y-2">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-slate-300">
                    <Check className="w-4 h-4 text-violet-400 flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              {!plan.current && (
                <button className="w-full py-2 text-sm font-medium border border-slate-700 hover:border-slate-600 text-slate-300 hover:text-white rounded-lg transition-colors">
                  Downgrade
                </button>
              )}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
