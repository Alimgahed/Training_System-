import { useRecordSearch } from '../../../shared/hooks/useRecordSearch';
import { RecordSearchToolbar } from '../../../shared/components/RecordSearchToolbar';
import { Database } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../../../shared/components/Card';
import { ErrorState } from '../../../shared/components/ErrorState';
import { PageHeader } from '../../../shared/components/PageHeader';
import { Table } from '../../../shared/components/Table';
import { useWorkGroups } from '../api/useListQuery';

export function WorkGroupList() {
  const { data, isLoading, isError, refetch } = useWorkGroups();
  const navigate = useNavigate();
  const [search, setSearch] = useState('');

  const columns: import("../../../shared/components/Table").Column<NonNullable<typeof data>[number]>[] = [
    { header: 'الكود', accessor: (row) => <span style={{ fontFamily: 'monospace', color: 'var(--color-text-secondary)', fontSize: 'var(--font-size-sm)' }}>{row.code || '—'}</span> },
    { header: 'الاسم', accessor: (row) => <span style={{ fontWeight: 600 }}>{row.name || '—'}</span> },
  ];

  const filtered = useRecordSearch(data, search);

  if (isError) return <ErrorState onRetry={() => refetch()} />;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      <PageHeader
        title="مجموعات العمل"
        subtitle="مجموعات العمل التنظيمية."
        breadcrumbs={[
          { label: 'لوحة التحكم', href: '/' },
          { label: 'مجموعات العمل' },
        ]}
      />

      <Card>
        <RecordSearchToolbar search={search} onSearchChange={setSearch} count={filtered.length} loading={isLoading} />
        <Table
          resetKey={search}
          data={filtered}
          columns={columns}
          isLoading={isLoading}
          onRowClick={(row) => navigate('/work-groups/' + row.id)}
          compact
          emptyTitle={search.trim() ? 'لا توجد نتائج مطابقة' : 'لا توجد مجموعات العمل'}
          emptyDescription={search.trim() ? 'جرّب اسمًا أو كودًا مختلفًا، أو امسح البحث.' : undefined}
          emptyIcon={<Database size={28} />}
        />
      </Card>
    </div>
  );
}
