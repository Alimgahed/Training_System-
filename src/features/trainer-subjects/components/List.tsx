import { useRecordSearch } from '../../../shared/hooks/useRecordSearch';
import { RecordSearchToolbar } from '../../../shared/components/RecordSearchToolbar';
import { Building } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../../../shared/components/Card';
import { ErrorState } from '../../../shared/components/ErrorState';
import { PageHeader } from '../../../shared/components/PageHeader';
import { Table } from '../../../shared/components/Table';
import { useTrainerSubjects } from '../api/useListQuery';

export function TrainerSubjectList() {
  const { data, isLoading, isError, refetch } = useTrainerSubjects();
  const navigate = useNavigate();
  const [search, setSearch] = useState('');

  const columns: import("../../../shared/components/Table").Column<NonNullable<typeof data>[number]>[] = [
    { header: 'المدرب', accessor: (row) => row.person?.name || `#${row.person_id}` },
    { header: 'الموضوع التدريبي', accessor: (row) => row.learning_subject?.name || `#${row.learning_subject_id}` },
  ];

  const filtered = useRecordSearch(data, search);

  if (isError) return <ErrorState onRetry={() => refetch()} />;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      <PageHeader
        title="المواد التدريبية للمدربين"
        subtitle="تخصصات ومواد المدربين المعتمدين."
        breadcrumbs={[
          { label: 'لوحة التحكم', href: '/' },
          { label: 'المواد التدريبية للمدربين' },
        ]}
      />

      <Card>
        <RecordSearchToolbar search={search} onSearchChange={setSearch} count={filtered.length} loading={isLoading} />
        <Table
          resetKey={search}
          data={filtered}
          columns={columns}
          isLoading={isLoading}
          onRowClick={(row) => navigate('/trainer-subjects/' + row.id)}
          compact
          emptyTitle={search.trim() ? 'لا توجد نتائج مطابقة' : 'لا توجد سجلات في المواد التدريبية للمدربين'}
          emptyDescription={search.trim() ? 'جرّب اسمًا أو كودًا مختلفًا، أو امسح البحث.' : undefined}
          emptyIcon={<Building size={28} />}
        />
      </Card>
    </div>
  );
}
