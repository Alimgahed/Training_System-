import { InfoField } from '../../../shared/components/InfoField';
import { LinkButton } from '../../../shared/components/LinkButton';
import '../../../shared/components/training-workspace.css';
import { ArrowRight } from 'lucide-react';
import { useParams } from 'react-router-dom';
import { Card } from '../../../shared/components/Card';
import { ErrorState } from '../../../shared/components/ErrorState';
import { LoadingSkeleton } from '../../../shared/components/LoadingSkeleton';
import { PageHeader } from '../../../shared/components/PageHeader';
import { useLearningSubject } from '../api/useGetQuery';


export function LearningSubjectDetail() {
  const { id } = useParams<{ id: string }>();
  const { data, isLoading, isError, refetch } = useLearningSubject(id || '');

  if (isLoading) return <LoadingSkeleton variant="detail" />;
  if (isError) return <ErrorState onRetry={() => refetch()} />;

  return (
    <div className="enterprise-page training-workspace training-record-detail">
      <PageHeader
        title={data?.name || 'موضوع تدريبي'}
        subtitle={'تفاصيل موضوع تدريبي — معرّف #' + id}
        breadcrumbs={[
          { label: 'لوحة التحكم', href: '/' },
          { label: 'المواضيع التدريبية', href: '/learning-subjects' },
          { label: data?.name || '#' + id },
        ]}
        actions={
          <LinkButton to="/learning-subjects" variant="outline" size="sm"><ArrowRight size={16} /> العودة للقائمة</LinkButton>
        }
      />

      <Card title="البيانات الأساسية">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 200px), 1fr))', gap: 'var(--space-5)' }}>
          <InfoField label="المعرّف (ID)" value={data?.id} />
            <InfoField label="الاسم" value={data?.name} />
        </div>
      </Card>

    </div>
  );
}
