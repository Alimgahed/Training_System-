import type { CSSProperties } from 'react';

interface LoadingSkeletonProps {
  variant?: 'table' | 'card' | 'form' | 'stat' | 'detail';
  rows?: number;
}

function Bar({ width = '100%', tall = false }: { width?: string; tall?: boolean }) {
  return <span className={`skeleton-bar ${tall ? 'skeleton-bar--tall' : ''}`} style={{ '--skeleton-width': width } as CSSProperties} />;
}
function CardPlaceholder() {
  return <div className="skeleton-card"><Bar width="40%" tall /><Bar width="70%" /><Bar width="55%" /><Bar width="85%" /></div>;
}

export function LoadingSkeleton({ variant = 'table', rows }: LoadingSkeletonProps) {
  const count = rows ?? (variant === 'stat' ? 4 : 6);
  let content;
  switch (variant) {
    case 'card': content = <CardPlaceholder />; break;
    case 'stat': content = <div className="skeleton-stats">{Array.from({ length: count }, (_, i) => <div className="skeleton-card" key={i}><Bar width="60%" /><Bar width="40%" tall /></div>)}</div>; break;
    case 'form': content = <div className="skeleton-fields">{Array.from({ length: count }, (_, i) => <div className="skeleton-field" key={i}><Bar width="40%" /><Bar tall /></div>)}</div>; break;
    case 'detail': content = <><div className="skeleton-heading"><Bar width="50%" tall /><Bar width="25%" tall /></div><div className="skeleton-fields"><CardPlaceholder /><CardPlaceholder /></div></>; break;
    default: content = <div className="skeleton-table">{Array.from({ length: count + 1 }, (_, i) => <div className="skeleton-row" key={i}><Bar /><Bar /><Bar /><Bar /></div>)}</div>;
  }
  return <div className="ui-loading-skeleton" role="status" aria-label="جارٍ تحميل البيانات"><span className="visually-hidden">جارٍ تحميل البيانات…</span><div aria-hidden="true">{content}</div></div>;
}
