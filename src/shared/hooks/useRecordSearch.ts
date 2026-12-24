import { useDeferredValue, useMemo } from 'react';
import { searchText } from '../searchText';

function fieldText(value: unknown): string {
  if (value == null) return '';
  if (typeof value !== 'object') return String(value);
  if ('name' in value || 'code' in value) return [
    'name' in value ? value.name : '', 'code' in value ? value.code : '',
  ].join(' ');
  return Array.isArray(value) ? '' : Object.values(value).map(fieldText).join(' ');
}

export function useRecordSearch<T extends object>(data: T[] | undefined, search: string) {
  const query = useDeferredValue(searchText(search));
  const searching = Boolean(query);
  const index = useMemo(() => searching ? data?.map(row =>
    searchText(Object.values(row).map(fieldText).join('\n'))
  ) : undefined, [data, searching]);
  return useMemo(() => {
    if (!data) return [];
    return index ? data.filter((_, i) => index[i].includes(query)) : data;
  }, [data, index, query]);
}
