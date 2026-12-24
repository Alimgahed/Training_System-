import { Search } from 'lucide-react';
import { useId } from 'react';
import { Button } from './Button';
import { ReferenceActions } from './ReferenceActions';

export function RecordSearchToolbar({ search, onSearchChange, count, loading }: {
  search: string; onSearchChange: (search: string) => void; count: number; loading: boolean;
}) {
  const id = useId();
  return <div className="record-search-toolbar">
    <div className="record-search-field">
      <label htmlFor={id}>البحث في السجلات</label>
      <div><Search size={18} aria-hidden="true" /><input id={id} className="ui-input" type="search" value={search} onChange={event => onSearchChange(event.target.value)} placeholder="ابحث بالاسم أو الكود" /></div>
    </div>
    <span className="record-search-count" role="status">{loading ? 'جارٍ التحميل…' : `${count.toLocaleString('ar-EG')} سجل`}</span>
    {search && <Button type="button" variant="ghost" onClick={() => onSearchChange('')}>مسح البحث</Button>}
    <ReferenceActions placement="toolbar" />
  </div>;
}
