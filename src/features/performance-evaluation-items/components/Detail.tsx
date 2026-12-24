import { InfoField } from '../../../shared/components/InfoField';
import { LinkButton } from '../../../shared/components/LinkButton';
import { ArrowRight } from 'lucide-react';
import { useParams } from 'react-router-dom';
import { Card } from '../../../shared/components/Card';
import { ErrorState } from '../../../shared/components/ErrorState';
import { LoadingSkeleton } from '../../../shared/components/LoadingSkeleton';
import { PageHeader } from '../../../shared/components/PageHeader';
import { usePerformanceEvaluationItem } from '../api/useGetQuery';


export function PerformanceEvaluationItemDetail() {
  const { id } = useParams<{ id: string }>();
  const { data, isLoading, isError, refetch } = usePerformanceEvaluationItem(id || '');

  if (isLoading) return <LoadingSkeleton variant="detail" />;
  if (isError) return <ErrorState onRetry={() => refetch()} />;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      <PageHeader
        title={data?.name || 'عنصر تقييم #' + id}
        subtitle="سجل تفاصيل ومتابعة عنصر تقييم"
        breadcrumbs={[
          { label: 'لوحة التحكم', href: '/' },
          { label: 'معايير التقييم' },
          { label: 'عناصر ومعايير تقييم الأداء', href: '/performance-evaluation-items' },
          { label: data?.name || '#' + id },
        ]}
        actions={
          <LinkButton to="/performance-evaluation-items" variant="outline" size="sm"><ArrowRight size={16} /> العودة للقائمة</LinkButton>
        }
      />

      <Card title="بيانات السجل">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 200px), 1fr))', gap: 'var(--space-5)' }}>
          <InfoField label="المعرّف (ID)" value={data?.id} />
            <InfoField label="اسم معيار التقييم" value={data?.name} />
            <InfoField label="الحد الأدنى للدرجة" value={data?.minimum_score} />
            <InfoField label="الحد الأقصى للدرجة" value={data?.maximum_score} />
        </div>
      </Card>

    </div>
  );
}
