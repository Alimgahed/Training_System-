import { InfoField } from '../../../shared/components/InfoField';
import { LinkButton } from '../../../shared/components/LinkButton';
import '../../../shared/components/training-workspace.css';
import { ArrowRight } from 'lucide-react';
import { useParams } from 'react-router-dom';
import { Badge } from '../../../shared/components/Badge';
import { Card } from '../../../shared/components/Card';
import { ErrorState } from '../../../shared/components/ErrorState';
import { LoadingSkeleton } from '../../../shared/components/LoadingSkeleton';
import { PageHeader } from '../../../shared/components/PageHeader';
import { usePathGradeSubjectTerm } from '../api/useGetQuery';


export function PathGradeSubjectTermDetail() {
  const { id } = useParams<{ id: string }>();
  const { data, isLoading, isError, refetch } = usePathGradeSubjectTerm(id || '');

  if (isLoading) return <LoadingSkeleton variant="detail" />;
  if (isError) return <ErrorState onRetry={() => refetch()} />;

  return (
    <div className="enterprise-page training-workspace training-record-detail">
      <PageHeader
        title={data?.path_grade_subject?.learning_subject?.name || data?.path_grade_subject?.name || 'مادة فصل'}
        subtitle={'تفاصيل مادة فصل — معرّف #' + id}
        breadcrumbs={[
          { label: 'لوحة التحكم', href: '/' },
          { label: 'الهيكل الأكاديمي' },
          { label: 'مواد الفصول التدريبية', href: '/path-grade-subject-terms' },
          { label: data?.name || '#' + id },
        ]}
        badge={<Badge variant="neutral">المستوى الرابع: ترم المادة</Badge>}
        actions={
          <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
            
            <LinkButton to="/path-grade-subject-terms" variant="outline" size="sm"><ArrowRight size={16} /> العودة للقائمة</LinkButton>
          </div>
        }
      />

      <Card title="بيانات المسار والمناهج">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 200px), 1fr))', gap: 'var(--space-5)' }}>
            <InfoField label="المعرّف (ID)" value={data?.id} />
            <InfoField label="الكود" value={data?.code} />
            <InfoField label="المسار التدريبي" value={data?.path_grade_subject?.path_grade?.learning_path?.name} />
            <InfoField label="الدرجة الوظيفية" value={data?.path_grade_subject?.path_grade?.grade?.name} />
            <InfoField label="المادة التدريبية" value={data?.path_grade_subject?.learning_subject?.name || data?.path_grade_subject?.name} />
            <InfoField label="معرف مادة مرحلة المسار" value={data?.path_grade_subjects_id} />
            <InfoField label="الفصل التدريبي (الترم)" value={data?.term?.name || data?.term_id} />
            <InfoField label="ملاحظات" value={data?.notes} />
        </div>
      </Card>

    </div>
  );
}
