'use client';
import React, { useRef, useState } from 'react';
export const MdxPre = ({ children, className }: React.ComponentPropsWithoutRef<'pre'>) => {
  const ref = useRef<HTMLPreElement>(null);
  const [label, setLabel] = useState('복사');
  const code = React.Children.toArray(children)[0];
  const name = React.isValidElement<{ className?: string }>(code) ? code.props.className : '';
  const lang = (className || name || '').match(/language-([\w-]+)/)?.[1];
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(ref.current?.textContent || '');
      setLabel('복사했어요');
    } catch {
      setLabel('직접 골라 주세요');
    }
    setTimeout(() => setLabel('복사'), 1600);
  };
  return (
    <div className="code">
      <div className="cap">
        <span>{lang || '그림'}</span>
        {lang && (
          <button type="button" aria-live="polite" onClick={copy}>
            {label}
          </button>
        )}
      </div>
      <pre ref={ref} tabIndex={0}>
        {children}
      </pre>
    </div>
  );
};
