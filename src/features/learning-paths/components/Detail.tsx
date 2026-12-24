import { InfoField } from '../../../shared/components/InfoField';
import { LinkButton } from '../../../shared/components/LinkButton';
import '../../../shared/components/training-workspace.css';
import { ArrowLeft,ArrowRight } from 'lucide-react';
import { useParams } from 'react-router-dom';
import { Badge } from '../../../shared/components/Badge';
import { Card } from '../../../shared/components/Card';
import { ErrorState } from '../../../shared/components/ErrorState';
import { LoadingSkeleton } from '../../../shared/components/LoadingSkeleton';
import { PageHeader } from '../../../shared/components/PageHeader';
import { useLearningPath } from '../api/useGetQuery';


export function LearningPathDetail() {
  const { id } = useParams<{ id: string }>();
  const { data, isLoading, isError, refetch } = useLearningPath(id || '');

  if (isLoading) return <LoadingSkeleton variant="detail" />;
  if (isError) return <ErrorState onRetry={() => refetch()} />;

  return (
    <div className="enterprise-page training-workspace training-record-detail">
      <PageHeader
        title={data?.name || 'مسار تدريبي'}
        subtitle={'تفاصيل مسار تدريبي — معرّف #' + id}
        breadcrumbs={[
          { label: 'لوحة التحكم', href: '/' },
          { label: 'الهيكل الأكاديمي' },
          { label: 'المسارات التدريبية', href: '/learning-paths' },
          { label: data?.name || '#' + id },
        ]}
        badge={<Badge variant="neutral">المستوى الأول: المسار الرئيسي</Badge>}
        actions={
          <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
            <LinkButton to="/path-grades" size="sm">عرض درجات ومراحل المسار <ArrowLeft size={16} /></LinkButton>
            <LinkButton to="/learning-paths" variant="outline" size="sm"><ArrowRight size={16} /> العودة للقائمة</LinkButton>
          </div>
        }
      />

      <Card title="بيانات المسار والمناهج">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 200px), 1fr))', gap: 'var(--space-5)' }}>
          <InfoField label="المعرّف (ID)" value={data?.id} />
            <InfoField label="كود المسار" value={data?.code} />
            <InfoField label="اسم المسار التدريبي" value={data?.name} />
            <InfoField label="معرف نوع المؤهل" value={data?.qualification_type_id} />
        </div>
      </Card>

    </div>
  );
}
