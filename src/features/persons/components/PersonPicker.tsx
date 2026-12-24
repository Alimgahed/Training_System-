import { useDeferredValue, useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import type { ControllerRenderProps, FieldValues, FieldPath } from 'react-hook-form';
import { Select } from '../../../shared/components/Select';
import { searchText } from '../../../shared/searchText';
import type { Person } from '../types';

const limit = 60;

export function PersonPicker<T extends FieldValues, K extends FieldPath<T>>({
  people, field, label = 'الموظف *', loading, error,
}: {
  people: Person[];
  field: ControllerRenderProps<T, K>;
  label?: string;
  loading: boolean;
  error?: string;
}) {
  const [search, setSearch] = useState('');
  const query = useDeferredValue(searchText(search));
  const options = useMemo(() => people.flatMap(person => {
    if (person.id == null) return [];
    const name = [person.name || 'موظف', person.code || '#' + person.id].join(' · ');
    return [{ value: person.id, label: name, text: searchText(name + ' ' + person.id) }];
  }), [people]);
  const selected = String(field.value ?? '');
  const large = options.length > limit;
  const matches = useMemo(() => {
    if (!large || !query) return options;
    const results = options.filter(item => item.text.includes(query));
    // An exact ID must stay reachable even if many names or codes contain it.
    const exact = results.findIndex(item => String(item.value) === query);
    if (exact >= limit) results.unshift(...results.splice(exact, 1));
    return results;
  }, [large, options, query]);
  const visible = matches.slice(0, limit);
  if (selected && !visible.some(item => String(item.value) === selected)) {
    const current = options.find(item => String(item.value) === selected);
    if (current) visible.unshift(current);
  }
  return <div className="person-picker">
    {large && <label className="picker-search">
      <Search size={16} aria-hidden="true" />
      <input type="search" aria-label={`البحث في قائمة ${label.replace(' *','')}`} placeholder="ابحث بالاسم أو الكود أو الرقم"
        disabled={loading || field.disabled} value={search} onChange={event => setSearch(event.target.value)}
        onKeyDown={event => { if (event.key === 'Enter') event.preventDefault(); }} />
    </label>}
    <Select {...field} value={selected} onChange={event => { field.onChange(event); setSearch(''); }} label={label} isLoading={loading} error={error} options={visible} />
    {large && <small role="status">{matches.length > limit
      ? `نعرض أول ${limit} من ${matches.length.toLocaleString('ar-EG')}. اكتب لتضييق النتائج.`
      : matches.length ? `${matches.length.toLocaleString('ar-EG')} نتيجة` : 'لا توجد نتائج مطابقة. جرّب كود الموظف.'}</small>}
  </div>;
}
