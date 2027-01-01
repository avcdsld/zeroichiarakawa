import { notFound } from 'next/navigation';
import { isOwner } from '#/lib/auth';
import { find } from '#/lib/db';
import { Editor } from '../editor';
import { Origin } from '../origin';

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  if (!(await isOwner())) return null;
  const post = await find((await params).id);
  if (!post) notFound();
  return (
    <>
      {/* 案を差し替えたら入力欄も作り直す */}
      <Editor key={`${post.id}-${post.made?.pick}`} post={post} />
      {post.made && (
        <Origin id={post.id} made={post.made} open={!post.published_at} />
      )}
    </>
  );
}
