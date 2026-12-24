import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';

interface PaginationProps {
  total: number;
  page: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
}

function PageJump({ current, pages, go }: { current: number; pages: number; go: (page: number) => void }) {
  const [draft, setDraft] = useState(String(current));
  const target = Number(draft);
  const valid = /^\d+$/.test(draft) && Number.isInteger(target) && target >= 1 && target <= pages;
  return <div className="page-jump">
    <label><span>صفحة</span> <input inputMode="numeric" aria-label="رقم الصفحة" value={draft}
      aria-invalid={!valid} onFocus={event => event.target.select()}
      onChange={event => setDraft(event.target.value.replace(/[٠-٩]/g, digit => String(digit.charCodeAt(0) - 1632)))}
      onKeyDown={event => {
        if (event.key === 'Escape') setDraft(String(current));
        if (event.key === 'Enter') {
          event.preventDefault();
          if (valid) go(target);
        }
      }} /> من {pages}</label>
    <button type="button" disabled={!valid || target === current} onClick={() => go(target)}>انتقال</button>
  </div>;
}

export function Pagination({ total, page, pageSize, onPageChange, onPageSizeChange }: PaginationProps) {
  const pages = Math.max(1, Math.ceil(total / pageSize));
  const current = Math.min(Math.max(1, page), pages);
  return <nav className="table-pagination" aria-label="صفحات الجدول">
    <span aria-live="polite"><bdi dir="ltr">{total ? (current - 1) * pageSize + 1 : 0}–{Math.min(current * pageSize, total)}</bdi> من {total}</span>
    <label>صفوف الصفحة <select value={pageSize} onChange={event => onPageSizeChange(Number(event.target.value))}>{[10, 20, 50, 100].map(size => <option key={size} value={size}>{size}</option>)}</select></label>
    {pages > 1 && <div className="page-controls">
      <button type="button" aria-label="الصفحة السابقة" disabled={current === 1} onClick={() => onPageChange(current - 1)}><ChevronRight size={18} aria-hidden="true" /></button>
      {pages > 5 ? <PageJump key={current + '-' + pages} current={current} pages={pages} go={onPageChange} /> : <span>صفحة {current} من {pages}</span>}
      <button type="button" aria-label="الصفحة التالية" disabled={current === pages} onClick={() => onPageChange(current + 1)}><ChevronLeft size={18} aria-hidden="true" /></button>
    </div>}
  </nav>;
}
