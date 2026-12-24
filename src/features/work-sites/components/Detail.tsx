import { InfoField } from '../../../shared/components/InfoField';
import { LinkButton } from '../../../shared/components/LinkButton';
import { ArrowRight } from 'lucide-react';
import { useParams } from 'react-router-dom';
import { Card } from '../../../shared/components/Card';
import { ErrorState } from '../../../shared/components/ErrorState';
import { LoadingSkeleton } from '../../../shared/components/LoadingSkeleton';
import { PageHeader } from '../../../shared/components/PageHeader';
import { useWorkSite } from '../api/useGetQuery';


export function WorkSiteDetail() {
  const { id } = useParams<{ id: string }>();
  const { data, isLoading, isError, refetch } = useWorkSite(id || '');

  if (isLoading) return <LoadingSkeleton variant="detail" />;
  if (isError) return <ErrorState onRetry={() => refetch()} />;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      <PageHeader
        title={data?.name || 'موقع عمل'}
        subtitle={'تفاصيل موقع عمل — معرّف #' + id}
        breadcrumbs={[
          { label: 'لوحة التحكم', href: '/' },
          { label: 'مواقع العمل', href: '/work-sites' },
          { label: data?.name || '#' + id },
        ]}
        actions={
          <LinkButton to="/work-sites" variant="outline" size="sm"><ArrowRight size={16} /> العودة للقائمة</LinkButton>
        }
      />

      <Card title="البيانات التنظيمية">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 200px), 1fr))', gap: 'var(--space-5)' }}>
          <InfoField label="المعرّف (ID)" value={data?.id} />
            <InfoField label="الكود" value={data?.code} />
            <InfoField label="اسم موقع العمل" value={data?.name} />
            <InfoField label="معرف مركز العمل" value={data?.work_center_id} />
        </div>
      </Card>

    </div>
  );
}
