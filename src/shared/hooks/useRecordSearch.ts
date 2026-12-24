import { useDeferredValue, useMemo } from 'react';

/** Index once per response; typing only scans normalized scalar field values. */
export function useRecordSearch<T extends object>(data: T[] | undefined, search: string) {
  const query = useDeferredValue(search.trim().toLocaleLowerCase('ar'));
  const index = useMemo(() => (data ?? []).map(row => ({ row, values: Object.values(row).map(value => String(value ?? '').toLocaleLowerCase('ar')) })), [data]);
  return useMemo(() => index.filter(entry => !query || entry.values.some(value => value.includes(query))).map(entry => entry.row), [index, query]);
}
