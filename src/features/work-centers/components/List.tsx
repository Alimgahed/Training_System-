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
import { useWorkCenters } from '../api/useListQuery';

export function WorkCenterList() {
  const { data, isLoading, isError, refetch } = useWorkCenters();
  const navigate = useNavigate();
  const [search, setSearch] = useState('');

  const columns: import("../../../shared/components/Table").Column<NonNullable<typeof data>[number]>[] = [
    { header: 'اسم المركز', accessor: (row) => <span style={{ fontWeight: 600 }}>{row.name || '—'}</span> },
    { header: 'رقم المحافظة', accessor: (row) => row.governorate_id || '—' },
    { header: 'رقم الجهة', accessor: (row) => row.organization_id ? <Badge variant="neutral"># {row.organization_id}</Badge> : '—' },
  ];

  const filtered = useRecordSearch(data, search);

  if (isError) return <ErrorState onRetry={() => refetch()} />;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      <PageHeader
        title="مراكز العمل"
        subtitle="المراكز الرئيسية لتوزيع ومواقع العمل."
        breadcrumbs={[
          { label: 'لوحة التحكم', href: '/' },
          { label: 'مراكز العمل' },
        ]}
      />

      <Card>
        <RecordSearchToolbar search={search} onSearchChange={setSearch} count={filtered.length} loading={isLoading} />
        <Table
          resetKey={search}
          data={filtered}
          columns={columns}
          isLoading={isLoading}
          onRowClick={(row) => navigate('/work-centers/' + row.id)}
          compact
          emptyTitle={search.trim() ? 'لا توجد نتائج مطابقة' : 'لا توجد سجلات في مراكز العمل'}
          emptyDescription={search.trim() ? 'جرّب اسمًا أو كودًا مختلفًا، أو امسح البحث.' : undefined}
          emptyIcon={<Building size={28} />}
        />
      </Card>
    </div>
  );
}
