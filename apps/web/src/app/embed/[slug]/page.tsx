interface EmbedPageProps {
  params: { slug: string };
}

export default function EmbedPage({ params }: EmbedPageProps) {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 p-4">
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="border-b border-slate-200 dark:border-slate-800 pb-4">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
            Comments
          </h2>
          <p className="text-xs text-slate-500 mt-1">Board: {params.slug}</p>
        </div>

        {/* Comment form */}
        <div className="space-y-3">
          <textarea
            placeholder="Write a comment..."
            className="w-full p-3 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white placeholder:text-slate-400 resize-none focus:outline-none focus:ring-2 focus:ring-emerald-500"
            rows={3}
          />
          <button className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white text-sm font-medium rounded-lg transition-colors">
            Post comment
          </button>
        </div>

        {/* Comments list */}
        <div className="space-y-4">
          <p className="text-slate-400 text-sm text-center py-8">
            No comments yet. Be the first!
          </p>
        </div>

        <div className="border-t border-slate-200 dark:border-slate-800 pt-3 text-center">
          <p className="text-xs text-slate-500">
            Powered by{' '}
            <a
              href="https://commentkit.threestack.io"
              className="text-emerald-500 hover:underline"
            >
              CommentKit
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
