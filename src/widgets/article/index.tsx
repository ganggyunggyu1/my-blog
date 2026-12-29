import { compileMDX } from 'next-mdx-remote/rsc';
import rehypePrism from 'rehype-prism-plus';
import rehypeSlug from 'rehype-slug';
import remarkGfm from 'remark-gfm';
import Link from 'next/link';
import { MDXComponents } from '@/shared/ui/mdx-components';
import { TableOfContents, type Heading } from '@/features/table-of-contents';
type Node = { tagName?: string; properties?: { id?: string }; children?: Node[]; value?: string };
const getText = (node: Node): string => node.value || node.children?.map(getText).join('') || '';
type Props = {
  title: string;
  subtitle: string;
  source: string;
  portfolio?: boolean;
  meta?: React.ReactNode;
  children?: React.ReactNode;
  next?: { title: string; slug: string };
};
export const Article = async ({ title, subtitle, source, portfolio, meta, children, next }: Props) => {
  const items: Heading[] = [];
  const collect = () => (tree: Node) => {
    for (const node of tree.children || []) {
      const id = node.properties?.id;
      if (node.tagName === 'h2' && id) items.push({ id, text: getText(node) });
    }
  };
  const { content } = await compileMDX({
    source: source.replace(/^\s*# [^\n]+\n/, ''),
    components: { ...MDXComponents, h1: 'h2' },
    options: {
      mdxOptions: {
        remarkPlugins: [[remarkGfm, { singleTilde: false }]],
        rehypePlugins: [rehypeSlug, collect, [rehypePrism, { ignoreMissing: true }]],
      },
    },
  });
  const base = portfolio ? '/portfolio' : '/posts';
  return (
    <div className="wrap">
      <article className="read">
        <header>
          <Link className="go back" href={base}>
            {portfolio ? '만든 것' : '글'} 모두 보기
          </Link>
          <div>
            <h1>{title}</h1>
            <p>{subtitle}</p>
          </div>
        </header>
        {meta}
        <TableOfContents items={items} />
        <div className="prose">
          {children}
          {content}
        </div>
      </article>
      {next && (
        <Link className="next" href={base + '/' + next.slug}>
          <span className="small">{portfolio ? '다음으로 볼 것' : '이어서 읽을 글'}</span>
          <b>{next.title}</b>
        </Link>
      )}
    </div>
  );
};
