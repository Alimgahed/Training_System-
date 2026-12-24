import { TrainingRecordForm } from '../../../shared/components/TrainingRecordForm';
import { zodResolver } from '@hookform/resolvers/zod';
import { useReferenceForm as useForm, useReferenceMutation } from '../../../shared/components/ReferenceEditor';
import { useNavigate } from 'react-router-dom';
import { z } from 'zod';
import { Select } from '../../../shared/components/Select';

import { usePerformanceEvaluationItems } from '../../performance-evaluation-items/api/useListQuery';
import { usePerformanceEvaluationParticipantCategorys } from '../../performance-evaluation-participant-categories/api/useListQuery';

const schema = z.object({
  performance_evaluation_participant_category_id: z.coerce.number().int().positive('اختر قيمة من القائمة'),
  performance_evaluation_item_id: z.coerce.number().int().positive('اختر قيمة من القائمة'),

});

type FormInputs = z.infer<typeof schema>;

export function PerformanceEvaluationParticipantCategoryItemCreate() {
  const navigate = useNavigate();
  const mutation = useReferenceMutation<FormInputs>();

  const { register, handleSubmit, formState: { errors } } = useForm<FormInputs>({
    resolver: zodResolver(schema),
  });

  const { data: datausePerformanceEvaluationParticipantCategorys, isLoading: loadingusePerformanceEvaluationParticipantCategorys } = usePerformanceEvaluationParticipantCategorys();
  const { data: datausePerformanceEvaluationItems, isLoading: loadingusePerformanceEvaluationItems } = usePerformanceEvaluationItems();

  const onSubmit = (data: FormInputs) => {
    mutation.mutate(data, { onSuccess: () => navigate('/performance-evaluation-participant-category-items') });
  };

  return (
    <TrainingRecordForm title="بند تقييم المشاركين" backPath="/performance-evaluation-participant-category-items" onSubmit={handleSubmit(onSubmit)} pending={mutation.isPending} error={mutation.isError}>
        <Select
          label="فئة مشارك التقييم *"
          error={errors.performance_evaluation_participant_category_id?.message as string}
          isLoading={loadingusePerformanceEvaluationParticipantCategorys}
          options={datausePerformanceEvaluationParticipantCategorys?.map((item: any) => ({ value: item.id ?? "", label: item.name || item.code || String(item.id ?? "") })) || []}
          {...register('performance_evaluation_participant_category_id')}
        />
        <Select
          label="عنصر تقييم الأداء *"
          error={errors.performance_evaluation_item_id?.message as string}
          isLoading={loadingusePerformanceEvaluationItems}
          options={datausePerformanceEvaluationItems?.map((item: any) => ({ value: item.id ?? "", label: item.name || item.code || String(item.id ?? "") })) || []}
          {...register('performance_evaluation_item_id')}
        />
    </TrainingRecordForm>
  );
}
