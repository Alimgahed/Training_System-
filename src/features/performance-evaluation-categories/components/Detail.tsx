import { InfoField } from '../../../shared/components/InfoField';
import { LinkButton } from '../../../shared/components/LinkButton';
import { ArrowRight } from 'lucide-react';
import { useParams } from 'react-router-dom';
import { Card } from '../../../shared/components/Card';
import { ErrorState } from '../../../shared/components/ErrorState';
import { LoadingSkeleton } from '../../../shared/components/LoadingSkeleton';
import { PageHeader } from '../../../shared/components/PageHeader';
import { usePerformanceEvaluationCategory } from '../api/useGetQuery';


export function PerformanceEvaluationCategoryDetail() {
  const { id } = useParams<{ id: string }>();
  const { data, isLoading, isError, refetch } = usePerformanceEvaluationCategory(id || '');

  if (isLoading) return <LoadingSkeleton variant="detail" />;
  if (isError) return <ErrorState onRetry={() => refetch()} />;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      <PageHeader
        title={data?.name || 'فئة تقييم أداء #' + id}
        subtitle="سجل تفاصيل ومتابعة فئة تقييم أداء"
        breadcrumbs={[
          { label: 'لوحة التحكم', href: '/' },
          { label: 'تقييم الأداء' },
          { label: 'فئات تقييم الأداء', href: '/performance-evaluation-categories' },
          { label: data?.name || '#' + id },
        ]}
        actions={
          <LinkButton to="/performance-evaluation-categories" variant="outline" size="sm"><ArrowRight size={16} /> العودة للقائمة</LinkButton>
        }
      />

      <Card title="بيانات السجل">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 200px), 1fr))', gap: 'var(--space-5)' }}>
          <InfoField label="المعرّف (ID)" value={data?.id} />
            <InfoField label="اسم فئة التقييم" value={data?.name} />
        </div>
      </Card>

    </div>
  );
}
