import { useRecordSearch } from '../../../shared/hooks/useRecordSearch';
import { RecordSearchToolbar } from '../../../shared/components/RecordSearchToolbar';
import { ClipboardList } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../../../shared/components/Card';
import { ErrorState } from '../../../shared/components/ErrorState';
import { PageHeader } from '../../../shared/components/PageHeader';
import { Table } from '../../../shared/components/Table';
import { usePerformanceEvaluationCategorys } from '../api/useListQuery';

export function PerformanceEvaluationCategoryList() {
  const { data, isLoading, isError, refetch } = usePerformanceEvaluationCategorys();
  const navigate = useNavigate();
  const [search, setSearch] = useState('');

  const columns: import("../../../shared/components/Table").Column<NonNullable<typeof data>[number]>[] = [
    { header: 'اسم فئة التقييم', accessor: (row: any) => <span style={{ fontWeight: 600 }}>{row.name || '—'}</span> },
  ];

  const filtered = useRecordSearch(data, search);

  if (isError) return <ErrorState onRetry={() => refetch()} />;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      <PageHeader
        title="فئات تقييم الأداء"
        subtitle="المحاور والفئات الرئيسية لتقييم أداء المشاركين والبرامج التدريبية."
        breadcrumbs={[
          { label: 'لوحة التحكم', href: '/' },
          { label: 'تقييم الأداء' },
          { label: 'فئات تقييم الأداء' },
        ]}
      />

      <Card>
        <RecordSearchToolbar search={search} onSearchChange={setSearch} count={filtered.length} loading={isLoading} />
        <Table
          resetKey={search}
          data={filtered}
          columns={columns}
          isLoading={isLoading}
          onRowClick={(row) => navigate('/performance-evaluation-categories/' + row.id)}
          compact
          emptyTitle={search.trim() ? 'لا توجد نتائج مطابقة' : 'لا توجد بيانات مسجلة'}
          emptyDescription={search.trim() ? 'جرّب اسمًا أو كودًا مختلفًا، أو امسح البحث.' : undefined}
          emptyIcon={<ClipboardList size={28} />}
        />
      </Card>
    </div>
  );
}
