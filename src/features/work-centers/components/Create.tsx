import { TrainingRecordForm } from '../../../shared/components/TrainingRecordForm';
import { zodResolver } from '@hookform/resolvers/zod';
import { useReferenceForm as useForm, useReferenceMutation } from '../../../shared/components/ReferenceEditor';
import { useNavigate } from 'react-router-dom';
import { z } from 'zod';
import { Input } from '../../../shared/components/Input';
import { Select } from '../../../shared/components/Select';

import { useGovernorates } from '../../governorates/api/useListQuery';
import { useOrganizations } from '../../organizations/api/useListQuery';

const schema = z.object({
  name: z.string().trim().min(1, 'هذا الحقل مطلوب'),
  governorate_id: z.coerce.number().int().positive('اختر قيمة من القائمة'),
  organization_id: z.coerce.number().int().positive('اختر قيمة من القائمة'),

});

type FormInputs = z.infer<typeof schema>;

export function WorkCenterCreate() {
  const navigate = useNavigate();
  const mutation = useReferenceMutation<FormInputs>();

  const { register, handleSubmit, formState: { errors } } = useForm<FormInputs>({
    resolver: zodResolver(schema),
  });

  const { data: datauseGovernorates, isLoading: loadinguseGovernorates } = useGovernorates();
  const { data: datauseOrganizations, isLoading: loadinguseOrganizations } = useOrganizations();

  const onSubmit = (data: FormInputs) => {
    mutation.mutate(data, { onSuccess: () => navigate('/work-centers') });
  };

  return (
    <TrainingRecordForm title="مركز العمل" backPath="/work-centers" onSubmit={handleSubmit(onSubmit)} pending={mutation.isPending} error={mutation.isError}>
        <Input
          label="الاسم / الوصف *"
          type="text"
          error={errors.name?.message as string}
          {...register('name')}
        />
        <Select
          label="المحافظة *"
          error={errors.governorate_id?.message as string}
          isLoading={loadinguseGovernorates}
          options={datauseGovernorates?.map((item: any) => ({ value: item.id ?? "", label: item.name || item.code || String(item.id ?? "") })) || []}
          {...register('governorate_id')}
        />
        <Select
          label="الجهة *"
          error={errors.organization_id?.message as string}
          isLoading={loadinguseOrganizations}
          options={datauseOrganizations?.map((item: any) => ({ value: item.id ?? "", label: item.name || item.code || String(item.id ?? "") })) || []}
          {...register('organization_id')}
        />
    </TrainingRecordForm>
  );
}
