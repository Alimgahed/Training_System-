import type { Course } from './types';

const byName = new Intl.Collator('ar');

export interface CatalogFilters { query: string; status: string; subject: string; sort: string; }

export function filterCourses(courses: readonly Course[], { query, status, subject, sort }: CatalogFilters): Course[] {
  const term = query.trim().toLocaleLowerCase('ar');
  return courses.filter(course => {
    const matchesQuery = !term || `${course.name ?? ''} ${course.id ?? ''} ${course.code ?? ''} ${course.trainer_id ?? ''}`.toLocaleLowerCase('ar').includes(term);
    const matchesStatus = status === 'all' || (status === 'planned' ? course.is_planned && !course.is_executed : status === 'executed' ? course.is_executed : !course.is_planned && !course.is_executed);
    return matchesQuery && matchesStatus && (subject === 'all' || String(course.learning_subject_id) === subject);
  }).sort((a, b) => sort === 'name' ? byName.compare(a.name ?? '', b.name ?? '') : sort === 'date' ? (a.starting_date || '9999').localeCompare(b.starting_date || '9999') : (b.id ?? 0) - (a.id ?? 0));
}
