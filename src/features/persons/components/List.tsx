import { searchText as normalize } from '../../../shared/searchText';
import { PersonLoadNotice } from './PersonLoadNotice';
import { X,ChevronDown,Plus,Search,UserCheck,UserRound,Users,UsersRound } from 'lucide-react';
import { useDeferredValue, useMemo } from 'react';
import { Link,useNavigate,useSearchParams } from 'react-router-dom';
import { Badge } from '../../../shared/components/Badge';
import { Button } from '../../../shared/components/Button';
import { Table } from '../../../shared/components/Table';
import { ErrorState } from '../../../shared/components/ErrorState';
import { useDepartments } from '../../departments/api/useListQuery';
import { usePersons } from '../api/useListQuery';
import type { Person } from '../types';

const emptyDepartments: NonNullable<ReturnType<typeof useDepartments>['data']> = [];
const emptyPeople: Person[] = [];
const initials = (name?: string | null) => name?.trim().split(/\s+/).slice(0, 2).map(part => part[0]).join('') || 'م';
const relationName = (relation?: { name?: string | null } | null, fallback?: string | null) => relation?.name || fallback || '—';

export function PersonList() {
  const { data, isLoading, isError, isFetching, refetch } = usePersons();
  const departmentQuery = useDepartments();
  const departments = departmentQuery.data ?? emptyDepartments;
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();
  const query = params.get('q') || '';
  const status = params.get('status') || 'all';
  const trainer = params.get('trainer') || 'all';
  const department = params.get('department') || 'all';
  const change = (key: string, value: string) => setParams(current => {
    const next = new URLSearchParams(current);
    if (value && value !== 'all') next.set(key, value); else next.delete(key);
    if (key !== 'page') next.delete('page');
    return next;
  }, { replace: true });
  const search = useDeferredValue(normalize(query.trim()));
  const people = data || emptyPeople;
  const departmentNames = useMemo(() => new Map(departments.map(item => [Number(item.id), item.name])), [departments]);
  const { active, trainers } = useMemo(() => {
    let active = 0;
    let trainers = 0;
    for (const person of people) {
      if (person.is_active) active++;
      if (person.is_trainer) trainers++;
    }
    return { active, trainers };
  }, [people]);
  const searching = Boolean(search);
  const searchText = useMemo(() => searching ? people.map(person => normalize([
    person.name, person.code, person.telephone_whatsapp, person.department?.name || departmentNames.get(Number(person.department_id)),
    person.job?.name, person.current_learning_path?.name,
  ].join(' '))) : [], [people, departmentNames, searching]);
  const filtered = Boolean(query || status !== 'all' || trainer !== 'all' || department !== 'all');
  const visiblePeople = useMemo(() => {
    if (!search && status === 'all' && trainer === 'all' && department === 'all') return people;
    return people.filter((person, index) =>
      (status === 'all' || (status === 'active' ? person.is_active : !person.is_active)) &&
      (trainer === 'all' || (trainer === 'yes' ? person.is_trainer : !person.is_trainer)) &&
      (department === 'all' || String(person.department_id || '') === department) &&
      (!search || searchText[index].includes(search))
    );
  }, [people, searchText, search, status, trainer, department]);

  const statCards = [
    { label: 'المدربين', value: trainers, note: 'من العاملين', icon: UserRound, tone: 'green' },
    { label: 'إجمالي الموظفين', value: people.length, note: 'في النظام', icon: UsersRound, tone: 'blue' },
    { label: 'نشط', value: active, note: 'يعمل حالياً', icon: UserCheck, tone: 'gold' },
    { label: 'غير نشط', value: people.length - active, note: 'من إجمالي الموظفين', icon: Users, tone: 'sky' },
  ];

  return <div className="people-page">
    <nav className="people-breadcrumb"><Link to="/">الرئيسية</Link><span>‹</span><span>الموارد البشرية</span><span>‹</span><strong>الموظفين</strong></nav>
    <header className="people-header"><div><h1>إدارة الموظفين</h1><p>عرض وتحديث بيانات الموظفين والمدربين داخل النظام</p></div></header>
    <section className="people-stats">{statCards.map(({ label, value, note, icon: Icon, tone }) => <article className={`people-stat people-stat--${tone}`} key={label}><div className="people-stat-copy"><h2>{label}</h2><strong>{isLoading ? '…' : isError && !data ? '—' : value.toLocaleString('ar-EG')}</strong><p>{note}</p></div><span className="people-stat-icon"><Icon size={25} /></span></article>)}</section>
    <section className="people-filterbar" aria-label="بحث وفلاتر الموظفين">
      <label className="people-search"><Search size={20} aria-hidden="true" /><input type="search" aria-label="البحث عن موظف" value={query} onChange={event => change('q', event.target.value)} placeholder="الاسم أو الكود أو الهاتف..." /></label>
      <label className="people-select"><span>حالة الموظف</span><select value={status} onChange={event => change('status', event.target.value)}><option value="all">الكل</option><option value="active">نشط</option><option value="inactive">غير نشط</option></select><ChevronDown size={16} /></label>
      <label className="people-select"><span>مدرب؟</span><select value={trainer} onChange={event => change('trainer', event.target.value)}><option value="all">الكل</option><option value="yes">نعم</option><option value="no">لا</option></select><ChevronDown size={16} /></label>
      <label className="people-select"><span>الإدارة</span><select value={department} onChange={event => change('department', event.target.value)}><option value="all">كل الإدارات</option>{departments.map((item) => <option key={item.id} value={item.id}>{item.name || `إدارة #${item.id}`}</option>)}</select><ChevronDown size={16} /></label>
    <div className="toolbar-create"><Link className="enterprise-link-button enterprise-link-button--primary" to="/persons/new"><Plus size={20} aria-hidden="true" />إضافة موظف جديد</Link></div></section>
    {isFetching && <PersonLoadNotice refreshing={Boolean(data)} />}
    {isError && data && <ErrorState title="تعذر تحديث الموظفين" message="نعرض آخر بيانات تم تحميلها. يمكنك إعادة المحاولة دون فقدان البحث." onRetry={() => refetch()} />}
    {isError && !data ? <ErrorState title="تعذر تحميل بيانات الموظفين" onRetry={() => refetch()} /> : <section className="people-table-card">
      <div className="people-table-top">
        <span role="status">{isLoading ? 'جارٍ تحميل الموظفين…' : <><strong>{visiblePeople.length.toLocaleString('ar-EG')}</strong> {filtered ? 'نتيجة' : 'موظف'}{isFetching && ' · جارٍ التحديث…'}</>}</span>
        {filtered && <Button variant="ghost" onClick={() => setParams(current => { const next = new URLSearchParams(current); ['q','status','trainer','department','page'].forEach(key => next.delete(key)); return next; }, {replace: true})}><X size={16} aria-hidden="true" />مسح البحث والتصفية</Button>}
        {filtered && data && <span className="people-table-total">إجمالي الموظفين {people.length.toLocaleString('ar-EG')}</span>}
      </div>
      <Table data={visiblePeople} isLoading={isLoading} onRowClick={person => { if (person.id) navigate(`/persons/${person.id}`); }}
        page={Number(params.get('page')) || 1} onPageChange={page => change('page', String(page))}
        emptyTitle={filtered ? "لا توجد نتائج مطابقة" : "لا يوجد موظفون مسجلون"} emptyDescription={filtered ? "جرّب تعديل كلمات البحث أو امسح عوامل التصفية." : "أضف موظفًا جديدًا لعرض بياناته هنا."}
        columns={[
          { header: '#', accessor: 'id', width: '70px' },
          { header: 'اسم الموظف', accessor: person => <div className="people-name"><span className="people-avatar" aria-hidden="true">{initials(person.name)}</span>{person.id ? <Link to={`/persons/${person.id}`}><strong>{person.name || 'بدون اسم'}</strong></Link> : <strong>{person.name || 'بدون اسم'}</strong>}</div> },
          { header: 'الكود', accessor: 'code' },
          { header: 'الإدارة', accessor: person => relationName(person.department, departmentNames.get(Number(person.department_id))) },
          { header: 'الوظيفة', accessor: person => relationName(person.job) },
          { header: 'المسار الحالي', accessor: person => relationName(person.current_learning_path) },
          { header: 'رقم الهاتف', accessor: person => <bdi>{person.telephone_whatsapp || '—'}</bdi> },
          { header: 'تاريخ التعاقد', accessor: person => <bdi>{person.contract_date?.slice(0, 10) || '—'}</bdi> },
          { header: 'الحالة', accessor: person => <Badge variant={person.is_active ? 'success' : 'danger'}>{person.is_active ? 'نشط' : 'غير نشط'}</Badge> },
          { header: 'مدرب؟', accessor: person => person.is_trainer ? 'نعم' : 'لا' },
          { header: 'التفاصيل', accessor: person => person.id ? <Link className="training-row-action" to={`/persons/${person.id}`}>عرض التفاصيل</Link> : '—' },
        ]} />
    </section>}
  </div>;
}
