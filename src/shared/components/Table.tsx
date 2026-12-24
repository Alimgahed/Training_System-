import { ArrowDown,ArrowUp,ArrowUpDown,BadgeCheck,CheckCircle2,CircleAlert,Database,Link2,Users,XCircle } from 'lucide-react';
import React, { useMemo, useState, useRef, useEffect } from 'react';
import { Pagination } from './Pagination';
import { EmptyState } from './EmptyState';
import { LoadingSkeleton } from './LoadingSkeleton';

const arabicCollator = new Intl.Collator('ar', { numeric: true });

export interface Column<T> {
  header: string;
  accessor: keyof T | ((row: T) => React.ReactNode);
  width?: string;
  align?: 'right' | 'center' | 'left';
  sortable?: boolean;
}

interface TableProps<T> {
  columns: Column<T>[];
  data: T[];
  isLoading?: boolean;
  onRowClick?: (row: T) => void;
  emptyTitle?: string;
  emptyDescription?: string;
  emptyIcon?: React.ReactNode;
  compact?: boolean;
  showOverview?: boolean;
  page?: number;
  onPageChange?: (page: number) => void;
  hideSinglePagePagination?: boolean;
  resetKey?: string;
}

export function Table<T extends object>({ columns, data, isLoading, onRowClick, emptyTitle, emptyDescription, emptyIcon, compact = false, showOverview = compact, page: requestedPage, onPageChange, hideSinglePagePagination = false, resetKey }: TableProps<T>) {
  const [localPage, setLocalPage] = useState(1);
  const [previousKey, setPreviousKey] = useState(resetKey);
  if (resetKey !== previousKey) {
    setPreviousKey(resetKey);
    setLocalPage(1);
  }
  const page = Number.isFinite(requestedPage) ? Math.max(1, Math.floor(requestedPage!)) : localPage;
  const setPage = (value: number) => { setLocalPage(value); onPageChange?.(value); };
  const [pageSize, setPageSize] = useState(20);
  const [sort, setSort] = useState<{ index: number; descending: boolean } | null>(null);
  const sortAccessor = sort ? columns[sort.index]?.accessor : undefined;
  const sorted = useMemo(() => {
    if (!sort) return data || [];
    const accessor = sortAccessor;
    if (!accessor || typeof accessor === 'function') return data || [];
    return [...(data || [])].sort((a, b) => {
      const left = a[accessor]; const right = b[accessor];
      const value = typeof left === 'number' && typeof right === 'number'
        ? left - right : arabicCollator.compare(String(left ?? ''), String(right ?? ''));
      return sort.descending ? -value : value;
    });
  }, [data, sortAccessor, sort]);
  const pages = Math.max(1, Math.ceil(sorted.length / pageSize));
  const currentPage = Math.min(page, pages);
  const region = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (region.current) region.current.scrollTop = 0;
  }, [currentPage, pageSize, resetKey, sort, data]);
  const visibleRows = sorted.slice((currentPage - 1) * pageSize, currentPage * pageSize);
  const overview = useMemo(() => {
    if (!showOverview || !data?.length) return [];
    const records = data as Record<string, unknown>[];
    const sample = records[0];
    const hasActiveState = typeof sample.is_active === 'boolean';
    const hasCourseState = typeof sample.is_executed === 'boolean' || typeof sample.is_planned === 'boolean';
    const codeField = Object.prototype.hasOwnProperty.call(sample, 'code');
    const relationField = Object.keys(sample).find(key => key.endsWith('_id') && key !== 'client_id' && key !== 'id');
    const metrics = [{ label: 'إجمالي السجلات', value: data.length, note: 'ضمن النتائج الحالية', icon: Database, tone: 'blue' }];

    if (hasActiveState) {
      metrics.push({ label: 'نشط', value: records.filter(row => row.is_active === true).length, note: 'حالة السجل', icon: CheckCircle2, tone: 'green' });
      metrics.push({ label: 'غير نشط', value: records.filter(row => row.is_active === false).length, note: 'حالة السجل', icon: XCircle, tone: 'gold' });
    } else if (hasCourseState) {
      metrics.push({ label: 'دورات منفذة', value: records.filter(row => row.is_executed === true).length, note: 'بحسب حالة التنفيذ', icon: CheckCircle2, tone: 'green' });
      metrics.push({ label: 'دورات مخططة', value: records.filter(row => row.is_planned === true && row.is_executed !== true).length, note: 'بحسب حالة التخطيط', icon: Users, tone: 'purple' });
    } else {
      if (codeField) {
        metrics.push({ label: 'لها كود', value: records.filter(row => Boolean(String(row.code ?? '').trim())).length, note: 'كود معرّف مسجل', icon: BadgeCheck, tone: 'green' });
        metrics.push({ label: 'بدون كود', value: records.filter(row => !String(row.code ?? '').trim()).length, note: 'تحتاج استكمال بيانات', icon: CircleAlert, tone: 'gold' });
      }
      if (relationField) {
        metrics.push({ label: 'مرتبطة بسجل', value: records.filter(row => row[relationField] !== null && row[relationField] !== undefined && row[relationField] !== '').length, note: 'ارتباط مسجل في النظام', icon: Link2, tone: 'green' });
        metrics.push({ label: 'بدون ارتباط', value: records.filter(row => row[relationField] === null || row[relationField] === undefined || row[relationField] === '').length, note: 'بحسب بيانات الموديل', icon: CircleAlert, tone: 'gold' });
      }
    }
    return metrics;
  }, [data, showOverview]);

  if (isLoading) {
    return <LoadingSkeleton variant="table" rows={6} />;
  }

  if (!data || data.length === 0) {
    return (
      <EmptyState
        icon={emptyIcon}
        title={emptyTitle || 'لا توجد بيانات'}
        description={emptyDescription || 'لم يتم العثور على أي سجلات لعرضها.'}
      />
    );
  }

  return (
    <>
    {overview.length > 0 && <section className="ui-table-overview" aria-label="ملخص النتائج">
      {overview.map(({ label, value, note, icon: Icon, tone }) => <article className={`ui-table-overview__item ui-table-overview__item--${tone}`} key={label}>
        <span className="ui-table-overview__icon"><Icon size={19} aria-hidden="true" /></span>
        <div><span className="ui-table-overview__label">{label}</span><strong>{value}</strong><small>{note}</small></div>
      </article>)}
    </section>}
    <div ref={region} tabIndex={0} role="region" aria-label="جدول النتائج، يمكن تمريره أفقياً" className={`ui-table-wrap ${compact ? 'is-compact' : ''} ${sorted.length > 10 ? 'is-long' : ''}`}>
      <table className={`ui-table ${columns.length <= 4 ? 'ui-table--narrow' : ''}`}>
        <thead>
          <tr>
            {columns.map((col, index) => (
              <th key={index} scope="col" aria-sort={sort?.index === index ? (sort.descending ? 'descending' : 'ascending') : undefined} style={{ textAlign: col.align || 'right', width: col.width }}>
                {typeof col.accessor !== 'function' && col.sortable !== false ? <button type="button" className="table-sort" onClick={() => { setSort({ index, descending: sort?.index === index ? !sort.descending : false }); setPage(1); }}>{col.header}{sort?.index === index ? (sort.descending ? <ArrowDown size={14} /> : <ArrowUp size={14} />) : <ArrowUpDown size={14} />}</button> : col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {visibleRows.map((row, rowIndex) => (
            <tr
              key={'id' in row && (typeof row.id === 'string' || typeof row.id === 'number') ? row.id : rowIndex}
              onClick={(event) => { if (!(event.target as HTMLElement).closest('a, button, input, select, textarea')) onRowClick?.(row); }}
              tabIndex={onRowClick ? 0 : undefined}
              aria-label={onRowClick ? `فتح تفاصيل ${'name' in row && row.name ? row.name : 'السجل ' + ((currentPage - 1) * pageSize + rowIndex + 1)}` : undefined}
              onKeyDown={onRowClick ? (event) => { if (event.target === event.currentTarget && (event.key === 'Enter' || event.key === ' ')) { event.preventDefault(); onRowClick(row); } } : undefined}
              className={onRowClick ? 'is-clickable' : undefined}
            >
              {columns.map((col, colIndex) => (
                <td key={colIndex} style={{ whiteSpace: col.width ? 'nowrap' : 'normal', textAlign: col.align || 'right' }}>
                  {typeof col.accessor === 'function' ? col.accessor(row) : (row[col.accessor] as React.ReactNode)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    {(!hideSinglePagePagination || pages > 1) && <Pagination total={sorted.length} page={currentPage} pageSize={pageSize} onPageChange={setPage} onPageSizeChange={size => { setPageSize(size); setPage(1); }} />}
    </>
  );
}
