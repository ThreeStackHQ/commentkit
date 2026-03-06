import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';

export default function SettingsPage() {
  return (
    <div className="space-y-5 max-w-2xl">
      <Card className="p-6 space-y-4">
        <h2 className="text-white font-semibold">Account Settings</h2>
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-1.5">Email</label>
          <Input defaultValue="user@example.com" className="focus:ring-violet-500" />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-1.5">Display Name</label>
          <Input defaultValue="John Doe" className="focus:ring-violet-500" />
        </div>
        <div className="pt-2">
          <button className="px-4 py-2 bg-violet-600 hover:bg-violet-700 text-white text-sm font-medium rounded-lg transition-colors">
            Save Changes
          </button>
        </div>
      </Card>

      <Card className="p-6 space-y-4">
        <h2 className="text-white font-semibold">Change Password</h2>
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-1.5">Current Password</label>
          <Input type="password" placeholder="••••••••" className="focus:ring-violet-500" />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-1.5">New Password</label>
          <Input type="password" placeholder="••••••••" className="focus:ring-violet-500" />
        </div>
        <div className="pt-2">
          <button className="px-4 py-2 bg-violet-600 hover:bg-violet-700 text-white text-sm font-medium rounded-lg transition-colors">
            Update Password
          </button>
        </div>
      </Card>

      <Card className="p-6 border-rose-900/30">
        <h2 className="text-rose-400 font-semibold mb-2">Danger Zone</h2>
        <p className="text-slate-500 text-sm mb-4">Permanently delete your account and all associated data.</p>
        <button className="px-4 py-2 bg-rose-600/10 hover:bg-rose-600/20 text-rose-400 border border-rose-600/30 text-sm font-medium rounded-lg transition-colors">
          Delete Account
        </button>
      </Card>
    </div>
  );
}
