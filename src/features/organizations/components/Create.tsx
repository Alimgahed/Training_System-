import { TrainingRecordForm } from '../../../shared/components/TrainingRecordForm';
import { zodResolver } from '@hookform/resolvers/zod';
import { useReferenceForm as useForm, useReferenceMutation } from '../../../shared/components/ReferenceEditor';
import { useNavigate } from 'react-router-dom';
import { z } from 'zod';
import { Input } from '../../../shared/components/Input';
import { Select } from '../../../shared/components/Select';

import { useGovernorates } from '../../governorates/api/useListQuery';
import { useOrganizationTypes } from '../../organization-types/api/useListQuery';

const schema = z.object({
  name: z.string().trim().min(1, 'هذا الحقل مطلوب'),
  code: z.string().min(1, 'هذا الحقل مطلوب'),
  address: z.string().min(1, 'هذا الحقل مطلوب'),
  organization_type_id: z.coerce.number().int().positive('اختر قيمة من القائمة'),
  governorate_id: z.coerce.number().int().positive('اختر قيمة من القائمة'),

});

type FormInputs = z.infer<typeof schema>;

export function OrganizationCreate() {
  const navigate = useNavigate();
  const mutation = useReferenceMutation<FormInputs>();

  const { register, handleSubmit, formState: { errors } } = useForm<FormInputs>({
    resolver: zodResolver(schema),
  });

  const { data: datauseOrganizationTypes, isLoading: loadinguseOrganizationTypes } = useOrganizationTypes();
  const { data: datauseGovernorates, isLoading: loadinguseGovernorates } = useGovernorates();

  const onSubmit = (data: FormInputs) => {
    mutation.mutate(data, { onSuccess: () => navigate('/organizations') });
  };

  return (
    <TrainingRecordForm title="الجهة" backPath="/organizations" onSubmit={handleSubmit(onSubmit)} pending={mutation.isPending} error={mutation.isError}>
        <Input
          label="الاسم / الوصف *"
          type="text"
          error={errors.name?.message as string}
          {...register('name')}
        />
        <Input
          label="الكود *"
          type="text"
          error={errors.code?.message as string}
          {...register('code')}
        />
        <Input
          label="العنوان *"
          type="text"
          error={errors.address?.message as string}
          {...register('address')}
        />
        <Select
          label="نوع الجهة *"
          error={errors.organization_type_id?.message as string}
          isLoading={loadinguseOrganizationTypes}
          options={datauseOrganizationTypes?.map((item: any) => ({ value: item.id ?? "", label: item.name || item.code || String(item.id ?? "") })) || []}
          {...register('organization_type_id')}
        />
        <Select
          label="المحافظة *"
          error={errors.governorate_id?.message as string}
          isLoading={loadinguseGovernorates}
          options={datauseGovernorates?.map((item: any) => ({ value: item.id ?? "", label: item.name || item.code || String(item.id ?? "") })) || []}
          {...register('governorate_id')}
        />
    </TrainingRecordForm>
  );
}
