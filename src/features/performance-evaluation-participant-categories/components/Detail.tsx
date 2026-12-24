import { InfoField } from '../../../shared/components/InfoField';
import { LinkButton } from '../../../shared/components/LinkButton';
import { ArrowRight } from 'lucide-react';
import { useParams } from 'react-router-dom';
import { Card } from '../../../shared/components/Card';
import { ErrorState } from '../../../shared/components/ErrorState';
import { LoadingSkeleton } from '../../../shared/components/LoadingSkeleton';
import { PageHeader } from '../../../shared/components/PageHeader';
import { Table } from '../../../shared/components/Table';
import { usePerformanceEvaluationParticipantCategory } from '../api/useGetQuery';


export function PerformanceEvaluationParticipantCategoryDetail() {
  const { id } = useParams<{ id: string }>();
  const { data, isLoading, isError, refetch } = usePerformanceEvaluationParticipantCategory(id || '');

  if (isLoading) return <LoadingSkeleton variant="detail" />;
  if (isError) return <ErrorState onRetry={() => refetch()} />;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      <PageHeader
        title={data?.name || 'فئة مشارك التقييم #' + id}
        subtitle="سجل تفاصيل ومتابعة فئة مشارك التقييم"
        breadcrumbs={[
          { label: 'لوحة التحكم', href: '/' },
          { label: 'ربط الفئات' },
          { label: 'ربط فئات المشاركين بتقييم الأداء', href: '/performance-evaluation-participant-categories' },
          { label: data?.name || '#' + id },
        ]}
        actions={
          <LinkButton to="/performance-evaluation-participant-categories" variant="outline" size="sm"><ArrowRight size={16} /> العودة للقائمة</LinkButton>
        }
      />

      <Card title="بيانات السجل">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 200px), 1fr))', gap: 'var(--space-5)' }}>
          <InfoField label="المعرّف (ID)" value={data?.id} />
            <InfoField label="معرف نوع المشارك" value={data?.participant_type_id} />
            <InfoField label="معرف فئة تقييم الأداء" value={data?.performance_evaluation_category_id} />
        </div>
      </Card>

      {data?.items && data.items.length > 0 && (
        <Card title="عناصر التقييم المرتبطة بهذه الفئة">
          <Table
            data={data.items}
            columns={[
              { header: 'معرف عنصر التقييم', accessor: (r: any) => r.performance_evaluation_item_id !== undefined ? String(r.performance_evaluation_item_id) : '—' }
            ]}
            compact
          />
        </Card>
      )}
    </div>
  );
}
