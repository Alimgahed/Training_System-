import { TrainingRecordForm } from '../../../shared/components/TrainingRecordForm';
import { zodResolver } from '@hookform/resolvers/zod';
import { useReferenceForm as useForm, useReferenceMutation } from '../../../shared/components/ReferenceEditor';
import { useNavigate } from 'react-router-dom';
import { z } from 'zod';
import { Input } from '../../../shared/components/Input';


const schema = z.object({
  name: z.string().trim().min(1, 'هذا الحقل مطلوب'),
  minimum_score: z.preprocess(value => typeof value === 'string' && !value.trim() ? undefined : value,
    z.coerce.number({ invalid_type_error: 'أدخل الدرجة بالأرقام' })),
  maximum_score: z.preprocess(value => typeof value === 'string' && !value.trim() ? undefined : value,
    z.coerce.number({ invalid_type_error: 'أدخل الدرجة بالأرقام' })),

}).refine(data => data.minimum_score <= data.maximum_score, { message: 'الحد الأقصى يجب أن يكون أكبر من أو يساوي الحد الأدنى', path: ['maximum_score'] });

type FormInputs = z.infer<typeof schema>;

export function PerformanceEvaluationItemCreate() {
  const navigate = useNavigate();
  const mutation = useReferenceMutation<FormInputs>();

  const { register, handleSubmit, formState: { errors } } = useForm<z.input<typeof schema>, FormInputs>({
    resolver: zodResolver(schema),
  });


  const onSubmit = (data: FormInputs) => {
    mutation.mutate(data, { onSuccess: () => navigate('/performance-evaluation-items') });
  };

  return (
    <TrainingRecordForm title="معيار التقييم" backPath="/performance-evaluation-items" onSubmit={handleSubmit(onSubmit)} pending={mutation.isPending} error={mutation.isError}>
        <Input
          label="الاسم / الوصف *"
          type="text"
          error={errors.name?.message as string}
          {...register('name')}
        />
        <Input
          label="الحد الأدنى *"
          type="number"
          error={errors.minimum_score?.message as string}
          {...register('minimum_score')}
        />
        <Input
          label="الحد الأقصى *"
          type="number"
          error={errors.maximum_score?.message as string}
          {...register('maximum_score')}
        />
    </TrainingRecordForm>
  );
}
