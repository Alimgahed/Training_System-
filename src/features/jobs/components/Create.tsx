import { TrainingRecordForm } from '../../../shared/components/TrainingRecordForm';
import { zodResolver } from '@hookform/resolvers/zod';
import { useReferenceForm as useForm, useReferenceMutation } from '../../../shared/components/ReferenceEditor';
import { useNavigate } from 'react-router-dom';
import { z } from 'zod';
import { Input } from '../../../shared/components/Input';


const schema = z.object({
  code: z.preprocess(value => typeof value === 'string' && !value.trim() ? undefined : value,
    z.coerce.number({ invalid_type_error: 'أدخل الكود بالأرقام' }).int('الكود يجب أن يكون رقماً صحيحاً')),
  name: z.string().trim().min(1, 'هذا الحقل مطلوب'),

});

type FormInputs = z.infer<typeof schema>;

export function JobCreate() {
  const navigate = useNavigate();
  const mutation = useReferenceMutation<FormInputs>();

  const { register, handleSubmit, formState: { errors } } = useForm<z.input<typeof schema>, FormInputs>({
    resolver: zodResolver(schema),
  });


  const onSubmit = (data: FormInputs) => {
    mutation.mutate(data, { onSuccess: () => navigate('/jobs') });
  };

  return (
    <TrainingRecordForm title="الوظيفة" backPath="/jobs" onSubmit={handleSubmit(onSubmit)} pending={mutation.isPending} error={mutation.isError}>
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
    </TrainingRecordForm>
  );
}
