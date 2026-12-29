import { notFound } from 'next/navigation';
import { getPostBySlug, getPostSlugs, getAllPosts } from '@/entities/post';
import { Article } from '@/widgets/article';
type Props = { params: Promise<{ slug: string }> };
export const generateStaticParams = () => getPostSlugs().map((slug) => ({ slug }));
export const generateMetadata = async ({ params }: Props) => {
  const post = getPostBySlug((await params).slug);
  return { title: post?.title + ' | 강경규', description: post?.excerpt };
};
const PostPage = async ({ params }: Props) => {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();
  const posts = getAllPosts();
  const next = posts[(posts.findIndex((p) => p.slug === slug) + 1) % posts.length];
  const { title, date, kind, readingTime, content } = post;
  return (
    <Article
      title={title}
      subtitle={date.replaceAll('-', '.') + ', ' + kind + ', 읽는 데 ' + readingTime + '분'}
      source={content}
      next={next}
    />
  );
};
export default PostPage;
