import { useRecordSearch } from '../../../shared/hooks/useRecordSearch';
import { RecordSearchToolbar } from '../../../shared/components/RecordSearchToolbar';
import { Award,Building,CircleHelp,Link2 } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Badge } from '../../../shared/components/Badge';
import { Card } from '../../../shared/components/Card';
import { ErrorState } from '../../../shared/components/ErrorState';
import { PageHeader } from '../../../shared/components/PageHeader';
import { RecordKpis } from '../../../shared/components/RecordKpis';
import { Table } from '../../../shared/components/Table';
import { useQualifications } from '../api/useListQuery';

export function QualificationList() {
  const { data, isLoading, isError, refetch } = useQualifications();
  const navigate = useNavigate();
  const [search, setSearch] = useState('');

  const columns: import("../../../shared/components/Table").Column<NonNullable<typeof data>[number]>[] = [
    { header: 'الكود', accessor: (row) => <span style={{ fontFamily: 'monospace', color: 'var(--color-text-secondary)', fontSize: 'var(--font-size-sm)' }}>{row.code || '—'}</span> },
    { header: 'المؤهل', accessor: (row) => <span style={{ fontWeight: 600 }}>{row.name || '—'}</span> },
    { header: 'نوع المؤهل', accessor: (row) => row.qualification_type_id ? <Badge variant="neutral"># {row.qualification_type_id}</Badge> : '—' },
  ];

  const filtered = useRecordSearch(data, search);

  if (isError) return <ErrorState onRetry={() => refetch()} />;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      <PageHeader
        title="المؤهلات العلمية"
        subtitle="المؤهلات الدراسية والشهادات المعتمدة."
        breadcrumbs={[
          { label: 'لوحة التحكم', href: '/' },
          { label: 'المؤهلات العلمية' },
        ]}
      />

      <RecordKpis isLoading={isLoading} items={[
        { label: 'إجمالي المؤهلات', value: data?.length || 0, note: 'مؤهل علمي مسجل', icon: Award, tone: 'blue' },
        { label: 'مرتبطة بنوع مؤهل', value: data?.filter(item => Boolean(item.qualification_type_id)).length || 0, note: 'مرتبطة بتصنيف معرف', icon: Link2, tone: 'green' },
        { label: 'بدون نوع مؤهل', value: data?.filter(item => !item.qualification_type_id).length || 0, note: 'تحتاج تحديد التصنيف', icon: CircleHelp, tone: 'gold' },
      ]} />

      <Card className="catalog-list-card">
        <RecordSearchToolbar search={search} onSearchChange={setSearch} count={filtered.length} loading={isLoading} />
        <Table
          resetKey={search}
          data={filtered}
          columns={columns}
          isLoading={isLoading}
          showOverview={false}
          onRowClick={(row) => navigate('/qualifications/' + row.id)}
          compact
          emptyTitle={search.trim() ? 'لا توجد نتائج مطابقة' : 'لا توجد سجلات في المؤهلات العلمية'}
          emptyDescription={search.trim() ? 'جرّب اسمًا أو كودًا مختلفًا، أو امسح البحث.' : undefined}
          emptyIcon={<Building size={28} />}
        />
      </Card>
    </div>
  );
}
