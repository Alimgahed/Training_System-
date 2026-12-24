import { useRecordSearch } from '../../../shared/hooks/useRecordSearch';
import { RecordSearchToolbar } from '../../../shared/components/RecordSearchToolbar';
import { ClipboardList } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../../../shared/components/Card';
import { ErrorState } from '../../../shared/components/ErrorState';
import { PageHeader } from '../../../shared/components/PageHeader';
import { Select } from '../../../shared/components/Select';
import { Table } from '../../../shared/components/Table';
import { useParticipantTypes } from '../../participant-types/api/useListQuery';
import { usePerformanceEvaluationCategorys } from '../../performance-evaluation-categories/api/useListQuery';
import { usePerformanceEvaluationParticipantCategoryItems } from '../api/useListQuery';

export function PerformanceEvaluationParticipantCategoryItemList() {
  const [participantType, setParticipantType] = useState('');
  const [evaluationCategory, setEvaluationCategory] = useState('');
  const { data, isLoading, isError, refetch } = usePerformanceEvaluationParticipantCategoryItems({
    participant_type_id: participantType ? Number(participantType) : undefined,
    performance_evaluation_category_id: evaluationCategory ? Number(evaluationCategory) : undefined,
  });
  const { data: participantTypes = [], isLoading: loadingTypes } = useParticipantTypes();
  const { data: evaluationCategories = [], isLoading: loadingCategories } = usePerformanceEvaluationCategorys();
  const navigate = useNavigate();
  const [search, setSearch] = useState('');

  const columns: import("../../../shared/components/Table").Column<NonNullable<typeof data>[number]>[] = [
    { header: 'فئة التقييم', accessor: (row: any) => row.performance_evaluation_participant_category?.performance_evaluation_category?.name || (row.performance_evaluation_participant_category_id !== undefined ? `فئة #${row.performance_evaluation_participant_category_id}` : '—') },
    { header: 'نوع المشارك', accessor: (row: any) => row.performance_evaluation_participant_category?.participant_type?.name || '—' },
    { header: 'بند التقييم', accessor: (row: any) => row.performance_evaluation_item?.name || (row.performance_evaluation_item_id !== undefined ? `بند #${row.performance_evaluation_item_id}` : '—') },
  ];

  const filtered = useRecordSearch(data, search);

  if (isError) return <ErrorState onRetry={() => refetch()} />;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      <PageHeader
        title="بنود فئات تقييم المشاركين"
        subtitle="عناصر التقييم التفصيلية التابعة لكل فئة مشاركين."
        breadcrumbs={[
          { label: 'لوحة التحكم', href: '/' },
          { label: 'بنود التقييم' },
          { label: 'بنود فئات تقييم المشاركين' },
        ]}
      />

      <Card>
        <div className="reference-filter-grid">
          <Select label="نوع المشارك" value={participantType} onChange={event => setParticipantType(event.target.value)} isLoading={loadingTypes} options={[{ value: '', label: 'كل الأنواع' }, ...participantTypes.map(type => ({ value: type.id ?? '', label: type.name || `نوع #${type.id}` }))]} />
          <Select label="فئة التقييم" value={evaluationCategory} onChange={event => setEvaluationCategory(event.target.value)} isLoading={loadingCategories} options={[{ value: '', label: 'كل الفئات' }, ...evaluationCategories.map(category => ({ value: category.id ?? '', label: category.name || `فئة #${category.id}` }))]} />
        </div>
        <RecordSearchToolbar search={search} onSearchChange={setSearch} count={filtered.length} loading={isLoading} />
        <Table
          resetKey={`${search}:${participantType}:${evaluationCategory}`}
          data={filtered}
          columns={columns}
          isLoading={isLoading}
          onRowClick={(row) => navigate('/performance-evaluation-participant-category-items/' + row.id)}
          compact
          emptyTitle={search.trim() ? 'لا توجد نتائج مطابقة' : 'لا توجد بيانات مسجلة'}
          emptyDescription={search.trim() ? 'جرّب اسمًا أو كودًا مختلفًا، أو امسح البحث.' : undefined}
          emptyIcon={<ClipboardList size={28} />}
        />
      </Card>
    </div>
  );
}
