import { Clip } from './ui/Clip';
import { MdxImage } from './ui/MdxImage';
import { MdxPre } from './ui/MdxPre';
import { Shot } from './ui/Shot';
const Flow = ({ steps }: { steps: string }) => (
  <div className="flow">
    <ol>
      {steps.split('；').map((entry, i) => {
        const [title, body] = entry.split('|');
        return (
          <li key={title} style={{ '--i': i } as React.CSSProperties}>
            <b>{title}</b>
            <span>{body}</span>
          </li>
        );
      })}
    </ol>
  </div>
);
const Table = (props: React.ComponentPropsWithoutRef<'table'>) => (
  <div className="scroll">
    <table {...props} />
  </div>
);
export const MDXComponents = { img: MdxImage, pre: MdxPre, table: Table, Clip, Flow, Shot };
