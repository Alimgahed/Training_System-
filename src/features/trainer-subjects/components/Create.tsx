import { useMemo } from 'react';
import { Controller } from 'react-hook-form';
import { PersonPicker } from '../../persons/components/PersonPicker';
import { TrainingRecordForm } from '../../../shared/components/TrainingRecordForm';
import { ErrorState } from '../../../shared/components/ErrorState';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigate } from 'react-router-dom';
import { useReferenceForm, useReferenceMutation } from '../../../shared/components/ReferenceEditor';
import { Select } from '../../../shared/components/Select';
import { usePersons } from '../../persons/api/useListQuery';
import { useLearningSubjects } from '../../learning-subjects/api/useListQuery';

const schema = z.object({ person_id: z.coerce.number().int().positive('اختر المدرب'), learning_subject_id: z.coerce.number().int().positive('اختر الموضوع التدريبي') });
type Values = z.infer<typeof schema>;
export function TrainerSubjectCreate() {
  const people = usePersons();
  const subjects = useLearningSubjects();
  const navigate = useNavigate();
  const mutation = useReferenceMutation<Values>();
  const { control, register, handleSubmit, formState: { errors } } = useReferenceForm<Values>({ resolver: zodResolver(schema) });
  const trainers = useMemo(() => (people.data || []).filter(person => person.is_trainer), [people.data]);
  const submit = handleSubmit(values => mutation.mutate(values, { onSuccess: () => navigate('/trainer-subjects') }));
  return <TrainingRecordForm title="تخصص المدرب" backPath="/trainer-subjects" onSubmit={submit} pending={mutation.isPending} error={mutation.isError}>
    {people.isError && <ErrorState title="تعذر تحميل المدربين" onRetry={() => people.refetch()} />}
    {subjects.isError && <ErrorState title="تعذر تحميل الموضوعات" onRetry={() => subjects.refetch()} />}
    <Controller name="person_id" control={control} render={({ field }) =>
      <PersonPicker label="المدرب *" people={trainers} field={field} loading={people.isLoading} error={errors.person_id?.message} />
    } />
    <Select label="الموضوع التدريبي *" isLoading={subjects.isLoading} error={errors.learning_subject_id?.message} options={(subjects.data || []).map(s => ({ value: s.id ?? '', label: s.name || String(s.id) }))} {...register('learning_subject_id')} />
  </TrainingRecordForm>;
}
