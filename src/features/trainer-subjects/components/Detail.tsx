import { InfoField } from '../../../shared/components/InfoField';
import { LinkButton } from '../../../shared/components/LinkButton';
import { ArrowRight } from 'lucide-react';
import { useParams } from 'react-router-dom';
import { Card } from '../../../shared/components/Card';
import { ErrorState } from '../../../shared/components/ErrorState';
import { LoadingSkeleton } from '../../../shared/components/LoadingSkeleton';
import { PageHeader } from '../../../shared/components/PageHeader';
import { useTrainerSubject } from '../api/useGetQuery';


export function TrainerSubjectDetail() {
  const { id } = useParams<{ id: string }>();
  const { data, isLoading, isError, refetch } = useTrainerSubject(id || '');

  if (isLoading) return <LoadingSkeleton variant="detail" />;
  if (isError) return <ErrorState onRetry={() => refetch()} />;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      <PageHeader
        title={data?.name || 'مادة تدريبية'}
        subtitle={'تفاصيل مادة تدريبية — معرّف #' + id}
        breadcrumbs={[
          { label: 'لوحة التحكم', href: '/' },
          { label: 'المواد التدريبية للمدربين', href: '/trainer-subjects' },
          { label: data?.name || '#' + id },
        ]}
        actions={
          <LinkButton to="/trainer-subjects" variant="outline" size="sm"><ArrowRight size={16} /> العودة للقائمة</LinkButton>
        }
      />

      <Card title="البيانات التنظيمية">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 200px), 1fr))', gap: 'var(--space-5)' }}>
          <InfoField label="المعرّف (ID)" value={data?.id} />
            <InfoField label="المدرب" value={data?.person?.name || data?.person_id} />
            <InfoField label="الموضوع التدريبي" value={data?.learning_subject?.name || data?.learning_subject_id} />
        </div>
      </Card>

    </div>
  );
}
