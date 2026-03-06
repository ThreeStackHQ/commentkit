import { Avatar } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

interface Board {
  id: string;
  name: string;
  slug: string;
  commentCount: number;
}

const mockBoards: Board[] = [
  { id: '1', name: 'My Blog', slug: 'my-blog', commentCount: 42 },
  { id: '2', name: 'Product Feedback', slug: 'product-feedback', commentCount: 17 },
];

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-slate-950">
      <header className="border-b border-slate-800 bg-slate-900/50 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <span className="text-emerald-500 font-bold text-xl">CommentKit</span>
          <Avatar name="User" />
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white">Comment Boards</h1>
            <p className="text-slate-400 mt-1">
              Manage your embeddable comment sections
            </p>
          </div>
          <Button>+ New Board</Button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {mockBoards.map((board) => (
            <Card key={board.id} className="p-6 space-y-4">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-semibold text-white">{board.name}</h3>
                  <p className="text-xs text-slate-500 mt-1">/{board.slug}</p>
                </div>
                <span className="text-xs text-emerald-500 bg-emerald-500/10 px-2 py-1 rounded-full">
                  active
                </span>
              </div>
              <div className="text-sm text-slate-400">
                {board.commentCount} comments
              </div>
              <div className="flex gap-2 pt-2">
                <Button variant="outline" size="sm" className="flex-1">
                  Settings
                </Button>
                <Button variant="outline" size="sm" className="flex-1">
                  Embed
                </Button>
              </div>
            </Card>
          ))}

          <Card className="p-6 border-dashed flex items-center justify-center cursor-pointer hover:border-emerald-500/50 transition-colors group">
            <div className="text-center">
              <div className="text-4xl text-slate-600 group-hover:text-emerald-500 transition-colors mb-2">
                +
              </div>
              <p className="text-slate-500 group-hover:text-slate-400 text-sm">
                Create new board
              </p>
            </div>
          </Card>
        </div>
      </main>
    </div>
  );
}
