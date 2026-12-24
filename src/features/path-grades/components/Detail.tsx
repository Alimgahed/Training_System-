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
import { Table } from '../../../shared/components/Table';
import { usePathGrade } from '../api/useGetQuery';


export function PathGradeDetail() {
  const { id } = useParams<{ id: string }>();
  const { data, isLoading, isError, refetch } = usePathGrade(id || '');

  if (isLoading) return <LoadingSkeleton variant="detail" />;
  if (isError) return <ErrorState onRetry={() => refetch()} />;

  return (
    <div className="enterprise-page training-workspace training-record-detail">
      <PageHeader
        title={data?.name || 'مرحلة مسار'}
        subtitle={'تفاصيل مرحلة مسار — معرّف #' + id}
        breadcrumbs={[
          { label: 'لوحة التحكم', href: '/' },
          { label: 'الهيكل الأكاديمي' },
          { label: 'درجات ومراحل المسارات', href: '/path-grades' },
          { label: data?.name || '#' + id },
        ]}
        badge={<Badge variant="neutral">المستوى الثاني: مرحلة المسار بالدرجة</Badge>}
        actions={
          <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
            <LinkButton to="/path-grade-subjects" size="sm">عرض مواد درجة المسار <ArrowLeft size={16} /></LinkButton>
            <LinkButton to="/path-grades" variant="outline" size="sm"><ArrowRight size={16} /> العودة للقائمة</LinkButton>
          </div>
        }
      />

      <Card title="بيانات المسار والمناهج">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 200px), 1fr))', gap: 'var(--space-5)' }}>
          <InfoField label="المعرّف (ID)" value={data?.id} />
            <InfoField label="معرف المسار التدريبي" value={data?.learning_path_id} />
            <InfoField label="معرف الدرجة الوظيفية" value={data?.grade_id} />
        </div>
      </Card>

      {data?.path_grade_subjects && data.path_grade_subjects.length > 0 && (
        <Card title="المواد التدريبية المقررة لهذه الدرجة">
          <Table
            data={data.path_grade_subjects}
            columns={[
              { header: 'الكود', accessor: (r: any) => r.code || '—' },
              { header: 'اسم المادة', accessor: (r: any) => r.name || '—' },
              { header: 'معرف المادة العامة', accessor: (r: any) => r.learning_subject_id || '—' }
            ]}
            compact
          />
        </Card>
      )}
    </div>
  );
}
