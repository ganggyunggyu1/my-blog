import { cn } from '@/shared';
import { MdxImage } from '@/shared/ui/mdx-components/ui/MdxImage';

type ShotProps = {
  src: string;
  alt: string;
  narrow?: boolean;
  children?: React.ReactNode;
};

export const Shot = ({ src, alt, narrow, children }: ShotProps) => (
  <figure className={cn('fig', narrow && 'fig-narrow')}>
    <MdxImage src={src} alt={alt} className={cn('my-0')} />
    {children && <figcaption>{children}</figcaption>}
  </figure>
);
