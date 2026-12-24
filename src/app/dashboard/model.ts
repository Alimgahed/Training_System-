import type { Course } from '../../features/courses/types';
import type { CourseSession } from '../../features/course-sessions/types';

const dateFormatter = new Intl.DateTimeFormat('ar-EG', { dateStyle: 'medium' });
const timeFormatter = new Intl.DateTimeFormat('ar-EG', { hour: '2-digit', minute: '2-digit' });
export const dayKey = (date: Date) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
export function dateLabel(value?: string) {
  if (!value) return 'موعد غير محدد';
  const date = new Date(`${value.slice(0, 10)}T12:00:00`);
  return Number.isNaN(date.getTime()) ? 'موعد غير محدد' : dateFormatter.format(date);
}
export function timeLabel(value?: string) {
  if (!value) return 'وقت غير محدد';
  const date = new Date(`2000-01-01T${value}`);
  return Number.isNaN(date.getTime()) ? 'وقت غير محدد' : timeFormatter.format(date);
}
// Keep only the six displayed rows, preserving input order for equal IDs.
export function recentRecords<T extends { id?: number }>(records: readonly T[]) {
  const latest: T[] = [];
  for (const record of records) {
    const id = Number(record.id || 0);
    if (latest.length === 6 && id <= Number(latest[5].id || 0)) continue;
    let index = latest.length;
    while (index && Number(latest[index - 1].id || 0) < id) index--;
    latest.splice(index, 0, record);
    if (latest.length > 6) latest.pop();
  }
  return latest;
}

export function sessionsToday(sessions: CourseSession[], today: string) {
  return sessions.filter(session => String(session.session_date || '').slice(0, 10) === today)
    .sort((a, b) => String(a.start_time || '99').localeCompare(String(b.start_time || '99')));
}

export function upcomingPlanned(planned: Course[], today: string) {
  return planned.filter(course => !course.is_executed && (!course.starting_date || course.starting_date.slice(0, 10) >= today))
    .sort((a, b) => (a.starting_date || '9999').localeCompare(b.starting_date || '9999')).slice(0, 5);
}
