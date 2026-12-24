import { useRecordSearch } from '../../../shared/hooks/useRecordSearch';
import { RecordSearchToolbar } from '../../../shared/components/RecordSearchToolbar';
import { ClipboardList } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Badge } from '../../../shared/components/Badge';
import { Card } from '../../../shared/components/Card';
import { ErrorState } from '../../../shared/components/ErrorState';
import { PageHeader } from '../../../shared/components/PageHeader';
import { Table } from '../../../shared/components/Table';
import { usePerformanceEvaluationItems } from '../api/useListQuery';

export function PerformanceEvaluationItemList() {
  const { data, isLoading, isError, refetch } = usePerformanceEvaluationItems();
  const navigate = useNavigate();
  const [search, setSearch] = useState('');

  const columns: import("../../../shared/components/Table").Column<NonNullable<typeof data>[number]>[] = [
    { header: 'اسم المعيار / البند', accessor: (row: any) => <span style={{ fontWeight: 600 }}>{row.name || '—'}</span> },
    { header: 'الحد الأدنى للدرجة', accessor: (row: any) => row.minimum_score !== undefined ? <Badge variant="neutral"># {row.minimum_score}</Badge> : '—' },
    { header: 'الحد الأقصى للدرجة', accessor: (row: any) => row.maximum_score !== undefined ? <Badge variant="success">{row.maximum_score} درجة</Badge> : '—' },
  ];

  const filtered = useRecordSearch(data, search);

  if (isError) return <ErrorState onRetry={() => refetch()} />;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      <PageHeader
        title="عناصر ومعايير تقييم الأداء"
        subtitle="بنود التقييم المحددة مع الحدود الدنيا والقصوى للدرجات."
        breadcrumbs={[
          { label: 'لوحة التحكم', href: '/' },
          { label: 'معايير التقييم' },
          { label: 'عناصر ومعايير تقييم الأداء' },
        ]}
      />

      <Card>
        <RecordSearchToolbar search={search} onSearchChange={setSearch} count={filtered.length} loading={isLoading} />
        <Table
          resetKey={search}
          data={filtered}
          columns={columns}
          isLoading={isLoading}
          onRowClick={(row) => navigate('/performance-evaluation-items/' + row.id)}
          compact
          emptyTitle={search.trim() ? 'لا توجد نتائج مطابقة' : 'لا توجد بيانات مسجلة'}
          emptyDescription={search.trim() ? 'جرّب اسمًا أو كودًا مختلفًا، أو امسح البحث.' : undefined}
          emptyIcon={<ClipboardList size={28} />}
        />
      </Card>
    </div>
  );
}
