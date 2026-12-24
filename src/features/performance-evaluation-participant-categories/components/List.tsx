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
import { usePerformanceEvaluationParticipantCategorys } from '../api/useListQuery';

export function PerformanceEvaluationParticipantCategoryList() {
  const { data, isLoading, isError, refetch } = usePerformanceEvaluationParticipantCategorys();
  const navigate = useNavigate();
  const [search, setSearch] = useState('');

  const columns: import("../../../shared/components/Table").Column<NonNullable<typeof data>[number]>[] = [
    { header: 'رقم نوع المشارك', accessor: (row: any) => row.participant_type_id !== undefined ? <Badge variant="neutral"># {row.participant_type_id}</Badge> : '—' },
    { header: 'رقم فئة تقييم الأداء', accessor: (row: any) => row.performance_evaluation_category_id !== undefined ? <Badge variant="neutral"># {row.performance_evaluation_category_id}</Badge> : '—' },
  ];

  const filtered = useRecordSearch(data, search);

  if (isError) return <ErrorState onRetry={() => refetch()} />;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      <PageHeader
        title="ربط فئات المشاركين بتقييم الأداء"
        subtitle="تخصيص نماذج وفئات التقييم لأنواع معينة من المشاركين."
        breadcrumbs={[
          { label: 'لوحة التحكم', href: '/' },
          { label: 'ربط الفئات' },
          { label: 'ربط فئات المشاركين بتقييم الأداء' },
        ]}
      />

      <Card>
        <RecordSearchToolbar search={search} onSearchChange={setSearch} count={filtered.length} loading={isLoading} />
        <Table
          resetKey={search}
          data={filtered}
          columns={columns}
          isLoading={isLoading}
          onRowClick={(row) => navigate('/performance-evaluation-participant-categories/' + row.id)}
          compact
          emptyTitle={search.trim() ? 'لا توجد نتائج مطابقة' : 'لا توجد بيانات مسجلة'}
          emptyDescription={search.trim() ? 'جرّب اسمًا أو كودًا مختلفًا، أو امسح البحث.' : undefined}
          emptyIcon={<ClipboardList size={28} />}
        />
      </Card>
    </div>
  );
}
