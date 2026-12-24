import type { ReactNode } from 'react';

export function InfoField({ label, value }: { label: string; value: ReactNode }) {
  return <dl className="record-info-field"><dt>{label}</dt><dd><bdi>{value ?? '—'}</bdi></dd></dl>;
}
