import { Resend } from 'resend';
import type { Site, Comment } from '@commentkit/db';

let _resend: Resend | null = null;

function getResend(): Resend {
  if (!_resend) {
    _resend = new Resend(process.env.RESEND_API_KEY ?? '');
  }
  return _resend;
}

const FROM = 'CommentKit <notifications@commentkit.threestack.io>';
const APP_URL = process.env.NEXT_PUBLIC_APP_URL ?? 'https://commentkit.threestack.io';

function baseEmail(content: string): string {
  return `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<style>
  body { background: #020617; color: #e2e8f0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; margin: 0; padding: 0; }
  .container { max-width: 600px; margin: 0 auto; padding: 40px 24px; }
  .card { background: #0f172a; border: 1px solid #1e293b; border-radius: 12px; padding: 32px; }
  h1, h2 { color: #7c3aed; margin-top: 0; }
  p { color: #94a3b8; line-height: 1.6; margin: 0 0 12px; }
  a { color: #7c3aed; }
  .content-box { background: #1e293b; border-radius: 8px; padding: 16px; margin: 16px 0; color: #e2e8f0; font-size: 14px; }
  .quote-box { background: #1e293b; border-left: 3px solid #475569; border-radius: 4px; padding: 12px 16px; margin: 12px 0; color: #94a3b8; font-size: 13px; }
  .btn { display: inline-block; padding: 10px 20px; border-radius: 8px; text-decoration: none; font-weight: 600; margin: 4px 4px 4px 0; font-size: 14px; }
  .btn-primary { background: #7c3aed; color: #fff !important; }
  .btn-danger { background: #dc2626; color: #fff !important; }
  .footer { text-align: center; color: #475569; font-size: 12px; margin-top: 24px; }
</style>
</head>
<body>
<div class="container">
  <div class="card">
    ${content}
  </div>
  <div class="footer">CommentKit · Privacy-first embeddable comments</div>
</div>
</body>
</html>`;
}

export async function sendNewCommentEmail(site: Site, comment: Comment): Promise<void> {
  if (!site.notifyEmail) return;

  const resend = getResend();
  const preview = comment.content.substring(0, 300) + (comment.content.length > 300 ? '...' : '');

  const html = baseEmail(`
    <h2>💬 New comment on ${site.name}</h2>
    <p>
      <strong style="color:#e2e8f0">${comment.authorName}</strong>
      <span style="color:#64748b"> (${comment.authorEmail})</span>
      left a comment on
      <a href="${comment.pageUrl}">${comment.pageUrl}</a>
    </p>
    <div class="content-box">${preview}</div>
    <p>
      <a href="${APP_URL}/dashboard/comments?id=${comment.id}&action=approve" class="btn btn-primary">✓ Approve</a>
      <a href="${APP_URL}/dashboard/comments?id=${comment.id}&action=delete" class="btn btn-danger">✗ Delete</a>
    </p>
  `);

  await resend.emails.send({
    from: FROM,
    to: site.notifyEmail,
    subject: `New comment on ${site.name}`,
    html,
  });
}

export async function sendReplyEmail(
  parentComment: Comment,
  replyComment: Comment,
  site: Site
): Promise<void> {
  if (!parentComment.authorEmail) return;

  const resend = getResend();
  const parentPreview =
    parentComment.content.substring(0, 200) + (parentComment.content.length > 200 ? '...' : '');

  const html = baseEmail(`
    <h2>💬 Someone replied to your comment on ${site.name}</h2>
    <p><strong style="color:#e2e8f0">${replyComment.authorName}</strong> replied to your comment:</p>
    <div class="quote-box">
      <p style="font-size:11px;color:#64748b;margin:0 0 6px">Your comment:</p>
      <p style="margin:0">${parentPreview}</p>
    </div>
    <div class="content-box">${replyComment.content}</div>
    <p>
      <a href="${replyComment.pageUrl}" class="btn btn-primary">View Thread →</a>
    </p>
  `);

  await resend.emails.send({
    from: FROM,
    to: parentComment.authorEmail,
    subject: `Someone replied to your comment on ${site.name}`,
    html,
  });
}
