import { useRecordSearch } from '../../../shared/hooks/useRecordSearch';
import { RecordSearchToolbar } from '../../../shared/components/RecordSearchToolbar';
import { Building } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Badge } from '../../../shared/components/Badge';
import { Card } from '../../../shared/components/Card';
import { ErrorState } from '../../../shared/components/ErrorState';
import { PageHeader } from '../../../shared/components/PageHeader';
import { Table } from '../../../shared/components/Table';
import { useJobTypeGroups } from '../api/useListQuery';

export function JobTypeGroupList() {
  const { data, isLoading, isError, refetch } = useJobTypeGroups();
  const navigate = useNavigate();
  const [search, setSearch] = useState('');

  const columns: import("../../../shared/components/Table").Column<NonNullable<typeof data>[number]>[] = [
    { header: 'الكود', accessor: (row) => <span style={{ fontFamily: 'monospace', color: 'var(--color-text-secondary)', fontSize: 'var(--font-size-sm)' }}>{row.code || '—'}</span> },
    { header: 'اسم المجموعة', accessor: (row) => <span style={{ fontWeight: 600 }}>{row.name || '—'}</span> },
    { header: 'رقم مجموعة العمل', accessor: (row) => row.work_group_id ? <Badge variant="neutral"># {row.work_group_id}</Badge> : '—' },
  ];

  const filtered = useRecordSearch(data, search);

  if (isError) return <ErrorState onRetry={() => refetch()} />;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      <PageHeader
        title="المجموعات الوظيفية النوعية"
        subtitle="تصنيف المجموعات التخصصية والوظيفية للمهن."
        breadcrumbs={[
          { label: 'لوحة التحكم', href: '/' },
          { label: 'المجموعات الوظيفية النوعية' },
        ]}
      />

      <Card>
        <RecordSearchToolbar search={search} onSearchChange={setSearch} count={filtered.length} loading={isLoading} />
        <Table
          resetKey={search}
          data={filtered}
          columns={columns}
          isLoading={isLoading}
          onRowClick={(row) => navigate('/job-type-groups/' + row.id)}
          compact
          emptyTitle={search.trim() ? 'لا توجد نتائج مطابقة' : 'لا توجد سجلات في المجموعات الوظيفية النوعية'}
          emptyDescription={search.trim() ? 'جرّب اسمًا أو كودًا مختلفًا، أو امسح البحث.' : undefined}
          emptyIcon={<Building size={28} />}
        />
      </Card>
    </div>
  );
}
