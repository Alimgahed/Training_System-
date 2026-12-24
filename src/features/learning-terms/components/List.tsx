import { useRecordSearch } from '../../../shared/hooks/useRecordSearch';
import { RecordSearchToolbar } from '../../../shared/components/RecordSearchToolbar';
import { Database } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../../../shared/components/Card';
import { ErrorState } from '../../../shared/components/ErrorState';
import { PageHeader } from '../../../shared/components/PageHeader';
import { Table } from '../../../shared/components/Table';
import { useLearningTerms } from '../api/useListQuery';

export function LearningTermList() {
  const { data, isLoading, isError, refetch } = useLearningTerms();
  const navigate = useNavigate();
  const [search, setSearch] = useState('');

  const columns: import("../../../shared/components/Table").Column<NonNullable<typeof data>[number]>[] = [
    { header: 'الاسم', accessor: (row) => <span style={{ fontWeight: 600 }}>{row.name || '—'}</span> },
  ];

  const filtered = useRecordSearch(data, search);

  if (isError) return <ErrorState onRetry={() => refetch()} />;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      <PageHeader
        title="الفصول التدريبية"
        subtitle="الفصول والتراكيب الزمنية للبرامج التدريبية."
        breadcrumbs={[
          { label: 'لوحة التحكم', href: '/' },
          { label: 'الفصول التدريبية' },
        ]}
      />

      <Card>
        <RecordSearchToolbar search={search} onSearchChange={setSearch} count={filtered.length} loading={isLoading} />
        <Table
          resetKey={search}
          data={filtered}
          columns={columns}
          isLoading={isLoading}
          onRowClick={(row) => navigate('/learning-terms/' + row.id)}
          compact
          emptyTitle={search.trim() ? 'لا توجد نتائج مطابقة' : 'لا توجد الفصول التدريبية'}
          emptyDescription={search.trim() ? 'جرّب اسمًا أو كودًا مختلفًا، أو امسح البحث.' : undefined}
          emptyIcon={<Database size={28} />}
        />
      </Card>
    </div>
  );
}
