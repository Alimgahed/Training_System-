import { TrainingRecordForm } from '../../../shared/components/TrainingRecordForm';
import { zodResolver } from '@hookform/resolvers/zod';
import { useReferenceForm as useForm, useReferenceMutation } from '../../../shared/components/ReferenceEditor';
import { useNavigate } from 'react-router-dom';
import { z } from 'zod';
import { Input } from '../../../shared/components/Input';
import { Select } from '../../../shared/components/Select';

import { useWorkCenters } from '../../work-centers/api/useListQuery';

const schema = z.object({
  code: z.string().min(1, 'هذا الحقل مطلوب'),
  name: z.string().trim().min(1, 'هذا الحقل مطلوب'),
  work_center_id: z.coerce.number().int().positive('اختر قيمة من القائمة'),

});

type FormInputs = z.infer<typeof schema>;

export function WorkSiteCreate() {
  const navigate = useNavigate();
  const mutation = useReferenceMutation<FormInputs>();

  const { register, handleSubmit, formState: { errors } } = useForm<FormInputs>({
    resolver: zodResolver(schema),
  });

  const { data: datauseWorkCenters, isLoading: loadinguseWorkCenters } = useWorkCenters();

  const onSubmit = (data: FormInputs) => {
    mutation.mutate(data, { onSuccess: () => navigate('/work-sites') });
  };

  return (
    <TrainingRecordForm title="موقع العمل" backPath="/work-sites" onSubmit={handleSubmit(onSubmit)} pending={mutation.isPending} error={mutation.isError}>
        <Input
          label="الكود *"
          type="text"
          error={errors.code?.message as string}
          {...register('code')}
        />
        <Input
          label="الاسم / الوصف *"
          type="text"
          error={errors.name?.message as string}
          {...register('name')}
        />
        <Select
          label="مركز العمل *"
          error={errors.work_center_id?.message as string}
          isLoading={loadinguseWorkCenters}
          options={datauseWorkCenters?.map((item: any) => ({ value: item.id ?? "", label: item.name || item.code || String(item.id ?? "") })) || []}
          {...register('work_center_id')}
        />
    </TrainingRecordForm>
  );
}
