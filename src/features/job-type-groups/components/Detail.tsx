import { InfoField } from '../../../shared/components/InfoField';
import { LinkButton } from '../../../shared/components/LinkButton';
import { ArrowRight } from 'lucide-react';
import { useParams } from 'react-router-dom';
import { Card } from '../../../shared/components/Card';
import { ErrorState } from '../../../shared/components/ErrorState';
import { LoadingSkeleton } from '../../../shared/components/LoadingSkeleton';
import { PageHeader } from '../../../shared/components/PageHeader';
import { useJobTypeGroup } from '../api/useGetQuery';


export function JobTypeGroupDetail() {
  const { id } = useParams<{ id: string }>();
  const { data, isLoading, isError, refetch } = useJobTypeGroup(id || '');

  if (isLoading) return <LoadingSkeleton variant="detail" />;
  if (isError) return <ErrorState onRetry={() => refetch()} />;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      <PageHeader
        title={data?.name || 'مجموعة وظيفية'}
        subtitle={'تفاصيل مجموعة وظيفية — معرّف #' + id}
        breadcrumbs={[
          { label: 'لوحة التحكم', href: '/' },
          { label: 'المجموعات الوظيفية النوعية', href: '/job-type-groups' },
          { label: data?.name || '#' + id },
        ]}
        actions={
          <LinkButton to="/job-type-groups" variant="outline" size="sm"><ArrowRight size={16} /> العودة للقائمة</LinkButton>
        }
      />

      <Card title="البيانات التنظيمية">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 200px), 1fr))', gap: 'var(--space-5)' }}>
          <InfoField label="المعرّف (ID)" value={data?.id} />
            <InfoField label="الكود" value={data?.code} />
            <InfoField label="اسم المجموعة الوظيفية" value={data?.name} />
            <InfoField label="معرف مجموعة العمل" value={data?.work_group_id} />
        </div>
      </Card>

    </div>
  );
}
