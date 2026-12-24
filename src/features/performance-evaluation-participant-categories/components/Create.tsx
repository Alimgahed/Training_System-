import { TrainingRecordForm } from '../../../shared/components/TrainingRecordForm';
import { zodResolver } from '@hookform/resolvers/zod';
import { useReferenceForm as useForm, useReferenceMutation } from '../../../shared/components/ReferenceEditor';
import { useNavigate } from 'react-router-dom';
import { z } from 'zod';
import { Select } from '../../../shared/components/Select';

import { useParticipantTypes } from '../../participant-types/api/useListQuery';
import { usePerformanceEvaluationCategorys } from '../../performance-evaluation-categories/api/useListQuery';

const schema = z.object({
  participant_type_id: z.coerce.number().int().positive('اختر قيمة من القائمة'),
  performance_evaluation_category_id: z.coerce.number().int().positive('اختر قيمة من القائمة'),

});

type FormInputs = z.infer<typeof schema>;

export function PerformanceEvaluationParticipantCategoryCreate() {
  const navigate = useNavigate();
  const mutation = useReferenceMutation<FormInputs>();

  const { register, handleSubmit, formState: { errors } } = useForm<FormInputs>({
    resolver: zodResolver(schema),
  });

  const { data: datauseParticipantTypes, isLoading: loadinguseParticipantTypes } = useParticipantTypes();
  const { data: datausePerformanceEvaluationCategorys, isLoading: loadingusePerformanceEvaluationCategorys } = usePerformanceEvaluationCategorys();

  const onSubmit = (data: FormInputs) => {
    mutation.mutate(data, { onSuccess: () => navigate('/performance-evaluation-participant-categories') });
  };

  return (
    <TrainingRecordForm title="فئة تقييم المشاركين" backPath="/performance-evaluation-participant-categories" onSubmit={handleSubmit(onSubmit)} pending={mutation.isPending} error={mutation.isError}>
        <Select
          label="نوع المشارك *"
          error={errors.participant_type_id?.message as string}
          isLoading={loadinguseParticipantTypes}
          options={datauseParticipantTypes?.map((item: any) => ({ value: item.id ?? "", label: item.name || item.code || String(item.id ?? "") })) || []}
          {...register('participant_type_id')}
        />
        <Select
          label="فئة تقييم الأداء *"
          error={errors.performance_evaluation_category_id?.message as string}
          isLoading={loadingusePerformanceEvaluationCategorys}
          options={datausePerformanceEvaluationCategorys?.map((item: any) => ({ value: item.id ?? "", label: item.name || item.code || String(item.id ?? "") })) || []}
          {...register('performance_evaluation_category_id')}
        />
    </TrainingRecordForm>
  );
}
