'use client';

import { useState } from 'react';
import { useParams } from 'next/navigation';
import {
  Code2,
  Palette,
  Shield,
  Copy,
  Check,
  Plus,
  X,
  ChevronLeft,
} from 'lucide-react';
import Link from 'next/link';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

type TabKey = 'embed' | 'appearance' | 'moderation';

const TABS: { key: TabKey; label: string; icon: React.ElementType }[] = [
  { key: 'embed', label: 'Embed Code', icon: Code2 },
  { key: 'appearance', label: 'Appearance', icon: Palette },
  { key: 'moderation', label: 'Moderation', icon: Shield },
];

const SITE_DATA: Record<string, { domain: string }> = {
  '1': { domain: 'myblog.com' },
  '2': { domain: 'devlog.io' },
  '3': { domain: 'portfolio.dev' },
  '4': { domain: 'techblog.net' },
  '5': { domain: 'startup.io' },
  '6': { domain: 'news.co' },
};

function Toggle({
  checked,
  onChange,
  label,
  description,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label: string;
  description?: string;
}) {
  return (
    <div className="flex items-start justify-between gap-4">
      <div>
        <p className="text-sm text-white font-medium">{label}</p>
        {description && <p className="text-xs text-slate-500 mt-0.5">{description}</p>}
      </div>
      <button
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={cn(
          'relative inline-flex h-6 w-11 flex-shrink-0 rounded-full border-2 border-transparent transition-colors',
          checked ? 'bg-violet-600' : 'bg-slate-700'
        )}
      >
        <span
          className={cn(
            'pointer-events-none inline-block h-5 w-5 rounded-full bg-white shadow-sm transition-transform',
            checked ? 'translate-x-5' : 'translate-x-0'
          )}
        />
      </button>
    </div>
  );
}

function EmbedTab({ domain }: { domain: string }) {
  const [copied, setCopied] = useState(false);
  const [origins, setOrigins] = useState([domain]);
  const [newOrigin, setNewOrigin] = useState('');

  const snippet = `<script
  src="https://cdn.commentkit.io/widget.js"
  data-site="${domain}"
  async
></script>
<div id="commentkit"></div>`;

  const copy = () => {
    navigator.clipboard.writeText(snippet).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const addOrigin = () => {
    if (newOrigin.trim() && !origins.includes(newOrigin.trim())) {
      setOrigins((prev) => [...prev, newOrigin.trim()]);
      setNewOrigin('');
    }
  };

  return (
    <div className="space-y-6">
      {/* Script snippet */}
      <div>
        <h3 className="text-sm font-medium text-white mb-3">Embed Script</h3>
        <div className="relative rounded-lg overflow-hidden border border-slate-700">
          <div className="flex items-center justify-between px-4 py-2 bg-slate-800 border-b border-slate-700">
            <span className="text-xs text-slate-500 font-mono">HTML</span>
            <button
              onClick={copy}
              className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-emerald-400">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  Copy
                </>
              )}
            </button>
          </div>
          <pre className="p-4 text-sm text-slate-300 font-mono overflow-x-auto bg-slate-950 whitespace-pre">
            {snippet}
          </pre>
        </div>
        <p className="text-slate-500 text-xs mt-2">
          Paste this snippet just before the closing <code className="text-violet-400">&lt;/body&gt;</code> tag on any page where you want comments.
        </p>
      </div>

      {/* Allowed origins */}
      <div>
        <h3 className="text-sm font-medium text-white mb-1">Allowed Origins</h3>
        <p className="text-slate-500 text-xs mb-3">
          Only requests from these origins are accepted. Add any subdomains separately.
        </p>
        <div className="space-y-2">
          {origins.map((origin) => (
            <div
              key={origin}
              className="flex items-center justify-between bg-slate-800 border border-slate-700 rounded-lg px-3 py-2"
            >
              <span className="text-sm text-slate-300 font-mono">{origin}</span>
              <button
                onClick={() => setOrigins((prev) => prev.filter((o) => o !== origin))}
                className="text-slate-500 hover:text-rose-400 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ))}
          <div className="flex gap-2">
            <Input
              placeholder="another-domain.com"
              value={newOrigin}
              onChange={(e) => setNewOrigin(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && addOrigin()}
              className="flex-1 focus:ring-violet-500"
            />
            <button
              onClick={addOrigin}
              className="inline-flex items-center gap-1 bg-slate-800 border border-slate-700 hover:border-slate-600 text-slate-300 hover:text-white text-sm px-3 py-2 rounded-lg transition-colors"
            >
              <Plus className="w-4 h-4" />
              Add
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function AppearanceTab() {
  const [accentColor, setAccentColor] = useState('#7c3aed');
  const [placeholder, setPlaceholder] = useState('Leave a comment…');
  const [darkMode, setDarkMode] = useState(true);
  const [showAvatars, setShowAvatars] = useState(true);
  const [upvoting, setUpvoting] = useState(true);

  return (
    <div className="space-y-6">
      {/* Accent color */}
      <div>
        <label className="block text-sm font-medium text-white mb-2">Accent Color</label>
        <div className="flex items-center gap-3">
          <input
            type="color"
            value={accentColor}
            onChange={(e) => setAccentColor(e.target.value)}
            className="w-10 h-10 rounded-lg cursor-pointer border border-slate-700 bg-slate-900"
          />
          <Input
            value={accentColor}
            onChange={(e) => setAccentColor(e.target.value)}
            className="font-mono w-32 focus:ring-violet-500"
          />
          <div
            className="w-10 h-10 rounded-lg border border-slate-700 flex-shrink-0"
            style={{ backgroundColor: accentColor }}
          />
        </div>
      </div>

      {/* Placeholder */}
      <div>
        <label className="block text-sm font-medium text-white mb-2">Comment Placeholder Text</label>
        <Input
          value={placeholder}
          onChange={(e) => setPlaceholder(e.target.value)}
          className="focus:ring-violet-500"
        />
      </div>

      {/* Toggles */}
      <div className="space-y-4 divide-y divide-slate-800">
        <Toggle
          checked={darkMode}
          onChange={setDarkMode}
          label="Dark Mode"
          description="Show the comment widget in dark mode by default"
        />
        <div className="pt-4">
          <Toggle
            checked={showAvatars}
            onChange={setShowAvatars}
            label="Show Avatars"
            description="Display commenter avatar next to comments"
          />
        </div>
        <div className="pt-4">
          <Toggle
            checked={upvoting}
            onChange={setUpvoting}
            label="Enable Upvoting"
            description="Allow visitors to upvote comments they like"
          />
        </div>
      </div>
    </div>
  );
}

function ModerationTab() {
  const [autoApprove, setAutoApprove] = useState(false);
  const [emailNotify, setEmailNotify] = useState(true);
  const [spamSensitivity, setSpamSensitivity] = useState(2);
  const [blockedWords, setBlockedWords] = useState(['casino', 'crypto pump', 'click here']);
  const [newWord, setNewWord] = useState('');

  const addWord = () => {
    if (newWord.trim() && !blockedWords.includes(newWord.trim().toLowerCase())) {
      setBlockedWords((prev) => [...prev, newWord.trim().toLowerCase()]);
      setNewWord('');
    }
  };

  const levels = ['Low', 'Medium', 'High'];

  return (
    <div className="space-y-6">
      {/* Spam sensitivity */}
      <div>
        <label className="block text-sm font-medium text-white mb-2">
          Spam Sensitivity
          <span className="ml-2 text-xs text-violet-400 font-normal">{levels[spamSensitivity]}</span>
        </label>
        <p className="text-slate-500 text-xs mb-3">
          Higher sensitivity catches more spam but may produce false positives.
        </p>
        <input
          type="range"
          min={0}
          max={2}
          value={spamSensitivity}
          onChange={(e) => setSpamSensitivity(Number(e.target.value))}
          className="w-full accent-violet-600"
        />
        <div className="flex justify-between text-xs text-slate-500 mt-1">
          <span>Low</span>
          <span>Medium</span>
          <span>High</span>
        </div>
      </div>

      {/* Toggles */}
      <div className="space-y-4 divide-y divide-slate-800">
        <Toggle
          checked={autoApprove}
          onChange={setAutoApprove}
          label="Auto-approve Comments"
          description="Publish comments immediately without manual review (not recommended)"
        />
        <div className="pt-4">
          <Toggle
            checked={emailNotify}
            onChange={setEmailNotify}
            label="Email Notifications"
            description="Get notified when new comments are pending review"
          />
        </div>
      </div>

      {/* Blocked words */}
      <div>
        <h3 className="text-sm font-medium text-white mb-1">Blocked Words</h3>
        <p className="text-slate-500 text-xs mb-3">
          Comments containing these words are automatically flagged as spam.
        </p>
        <div className="flex flex-wrap gap-2 mb-3">
          {blockedWords.map((word) => (
            <span
              key={word}
              className="inline-flex items-center gap-1.5 bg-rose-500/10 text-rose-400 text-xs px-3 py-1 rounded-full"
            >
              {word}
              <button
                onClick={() => setBlockedWords((prev) => prev.filter((w) => w !== word))}
                className="hover:text-rose-300 transition-colors"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          ))}
        </div>
        <div className="flex gap-2">
          <Input
            placeholder="Add blocked word…"
            value={newWord}
            onChange={(e) => setNewWord(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && addWord()}
            className="flex-1 focus:ring-violet-500"
          />
          <button
            onClick={addWord}
            className="inline-flex items-center gap-1 bg-slate-800 border border-slate-700 hover:border-slate-600 text-slate-300 hover:text-white text-sm px-3 py-2 rounded-lg transition-colors"
          >
            <Plus className="w-4 h-4" />
            Add
          </button>
        </div>
      </div>
    </div>
  );
}

export default function SiteConfigPage() {
  const params = useParams();
  const id = typeof params.id === 'string' ? params.id : '1';
  const site = SITE_DATA[id] ?? { domain: `site-${id}.com` };
  const [activeTab, setActiveTab] = useState<TabKey>('embed');
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="space-y-5 max-w-3xl">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm">
        <Link href="/sites" className="text-slate-400 hover:text-white flex items-center gap-1 transition-colors">
          <ChevronLeft className="w-4 h-4" />
          Sites
        </Link>
        <span className="text-slate-600">/</span>
        <span className="text-white font-medium">{site.domain}</span>
      </div>

      <Card>
        {/* Tabs */}
        <div className="flex border-b border-slate-800 px-2 pt-2">
          {TABS.map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              onClick={() => setActiveTab(key)}
              className={cn(
                'flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors -mb-px',
                activeTab === key
                  ? 'border-violet-500 text-violet-400'
                  : 'border-transparent text-slate-400 hover:text-white hover:border-slate-600'
              )}
            >
              <Icon className="w-4 h-4" />
              {label}
            </button>
          ))}
        </div>

        {/* Tab content */}
        <div className="p-6">
          {activeTab === 'embed' && <EmbedTab domain={site.domain} />}
          {activeTab === 'appearance' && <AppearanceTab />}
          {activeTab === 'moderation' && <ModerationTab />}
        </div>

        {/* Save */}
        <div className="border-t border-slate-800 px-6 py-4 flex items-center justify-end gap-3">
          <button
            onClick={handleSave}
            className={cn(
              'inline-flex items-center gap-2 px-5 py-2 text-sm font-medium rounded-lg transition-colors',
              saved
                ? 'bg-emerald-600 text-white'
                : 'bg-violet-600 hover:bg-violet-700 text-white'
            )}
          >
            {saved ? (
              <>
                <Check className="w-4 h-4" />
                Saved!
              </>
            ) : (
              'Save Changes'
            )}
          </button>
        </div>
      </Card>
    </div>
  );
}
