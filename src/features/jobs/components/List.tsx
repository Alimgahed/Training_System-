import { useRecordSearch } from '../../../shared/hooks/useRecordSearch';
import { RecordSearchToolbar } from '../../../shared/components/RecordSearchToolbar';
import { BadgeCheck,BriefcaseBusiness,CircleAlert,Database } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../../../shared/components/Card';
import { ErrorState } from '../../../shared/components/ErrorState';
import { PageHeader } from '../../../shared/components/PageHeader';
import { RecordKpis } from '../../../shared/components/RecordKpis';
import { Table } from '../../../shared/components/Table';
import { useJobs } from '../api/useListQuery';

export function JobList() {
  const { data, isLoading, isError, refetch } = useJobs();
  const navigate = useNavigate();
  const [search, setSearch] = useState('');

  const columns: import("../../../shared/components/Table").Column<NonNullable<typeof data>[number]>[] = [
    { header: 'الكود', accessor: (row) => <span style={{ fontFamily: 'monospace', color: 'var(--color-text-secondary)', fontSize: 'var(--font-size-sm)' }}>{row.code || '—'}</span> },
    { header: 'الاسم', accessor: (row) => <span style={{ fontWeight: 600 }}>{row.name || '—'}</span> },
  ];

  const filtered = useRecordSearch(data, search);

  if (isError) return <ErrorState onRetry={() => refetch()} />;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      <PageHeader
        title="الوظائف"
        subtitle="قائمة المسميات الوظيفية المعتمدة."
        breadcrumbs={[
          { label: 'لوحة التحكم', href: '/' },
          { label: 'الوظائف' },
        ]}
      />

      <RecordKpis isLoading={isLoading} items={[
        { label: 'إجمالي الوظائف', value: data?.length || 0, note: 'مسمى وظيفي مسجل', icon: BriefcaseBusiness, tone: 'blue' },
        { label: 'بكود وظيفي', value: data?.filter(item => String(item.code ?? '').trim().length > 0).length || 0, note: 'لها كود معرّف', icon: BadgeCheck, tone: 'green' },
        { label: 'بدون كود', value: data?.filter(item => String(item.code ?? '').trim().length === 0).length || 0, note: 'تحتاج استكمال بيانات', icon: CircleAlert, tone: 'gold' },
      ]} />

      <Card className="catalog-list-card">
        <RecordSearchToolbar search={search} onSearchChange={setSearch} count={filtered.length} loading={isLoading} />
        <Table
          resetKey={search}
          data={filtered}
          columns={columns}
          isLoading={isLoading}
          showOverview={false}
          onRowClick={(row) => navigate('/jobs/' + row.id)}
          compact
          emptyTitle={search.trim() ? 'لا توجد نتائج مطابقة' : 'لا توجد الوظائف'}
          emptyDescription={search.trim() ? 'جرّب اسمًا أو كودًا مختلفًا، أو امسح البحث.' : undefined}
          emptyIcon={<Database size={28} />}
        />
      </Card>
    </div>
  );
}
