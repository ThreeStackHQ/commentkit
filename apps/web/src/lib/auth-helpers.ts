import { auth } from '@/auth';
import { db, workspaces, eq } from '@commentkit/db';

export async function getSessionUser() {
  const session = await auth();
  if (!session?.user) return null;
  const user = session.user as { id: string; email: string; name: string };
  if (!user.id) return null;
  return user;
}

export async function getUserWorkspace(userId: string) {
  const [workspace] = await db
    .select()
    .from(workspaces)
    .where(eq(workspaces.ownerId, userId))
    .limit(1);
  return workspace ?? null;
}
