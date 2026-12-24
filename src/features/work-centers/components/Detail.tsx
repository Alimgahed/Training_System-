import { InfoField } from '../../../shared/components/InfoField';
import { LinkButton } from '../../../shared/components/LinkButton';
import { ArrowRight } from 'lucide-react';
import { useParams } from 'react-router-dom';
import { Card } from '../../../shared/components/Card';
import { ErrorState } from '../../../shared/components/ErrorState';
import { LoadingSkeleton } from '../../../shared/components/LoadingSkeleton';
import { PageHeader } from '../../../shared/components/PageHeader';
import { useWorkCenter } from '../api/useGetQuery';


export function WorkCenterDetail() {
  const { id } = useParams<{ id: string }>();
  const { data, isLoading, isError, refetch } = useWorkCenter(id || '');

  if (isLoading) return <LoadingSkeleton variant="detail" />;
  if (isError) return <ErrorState onRetry={() => refetch()} />;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      <PageHeader
        title={data?.name || 'مركز عمل'}
        subtitle={'تفاصيل مركز عمل — معرّف #' + id}
        breadcrumbs={[
          { label: 'لوحة التحكم', href: '/' },
          { label: 'مراكز العمل', href: '/work-centers' },
          { label: data?.name || '#' + id },
        ]}
        actions={
          <LinkButton to="/work-centers" variant="outline" size="sm"><ArrowRight size={16} /> العودة للقائمة</LinkButton>
        }
      />

      <Card title="البيانات التنظيمية">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 200px), 1fr))', gap: 'var(--space-5)' }}>
          <InfoField label="المعرّف (ID)" value={data?.id} />
            <InfoField label="اسم مركز العمل" value={data?.name} />
            <InfoField label="معرف المحافظة" value={data?.governorate_id} />
            <InfoField label="معرف الجهة" value={data?.organization_id} />
        </div>
      </Card>

    </div>
  );
}
