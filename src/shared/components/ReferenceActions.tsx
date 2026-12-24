import { useState } from 'react';
import { Dialog } from './Dialog';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import { referenceResources } from '../../app/referenceRoutes';
import { apiClient } from '../../core/api/apiClient';
import { Button } from './Button';

export function ReferenceActions({ placement = 'page' }: { placement?: 'page' | 'toolbar' }) {
  const [confirming, setConfirming] = useState(false);
  const { pathname } = useLocation();
  const [resource, id, mode] = pathname.split('/').filter(Boolean);
  const singular = resource === 'courses' ? 'course' : resource === 'trainer-subjects' ? 'trainer-subject' : referenceResources[resource];
  const navigate = useNavigate();
  const cache = useQueryClient();
  const mutation = useMutation({
    mutationFn: () => apiClient.delete(`/${singular}/${id}`),
    onSuccess: async () => { await cache.invalidateQueries({ refetchType: 'none' }); navigate(`/${resource}`); },
  });
  if ((!id && placement !== 'toolbar') || (id && placement === 'toolbar')) return null;
  if (!singular || id === 'new' || mode || (!id && resource === 'courses')) return null;
  return <div className="reference-actions">
    {!id ? <Link className="enterprise-link-button enterprise-link-button--primary" to={`/${resource}/new`}><Plus size={17} aria-hidden="true" />إضافة سجل</Link> : <>
      <Link className="enterprise-link-button" to={`/${resource}/${id}/edit`}><Pencil size={17} aria-hidden="true" />تعديل</Link>
      <Button variant="danger" isLoading={mutation.isPending} onClick={() => setConfirming(true)}><Trash2 size={17} />حذف</Button>
    </>}
    <Dialog isOpen={confirming} onClose={() => { if (!mutation.isPending) { setConfirming(false); mutation.reset(); } }} title="تأكيد حذف السجل" description={`السجل رقم ${id}`} actions={<>
      <Button variant="outline" disabled={mutation.isPending} onClick={() => { setConfirming(false); mutation.reset(); }}>إلغاء</Button>
      <Button variant="danger" isLoading={mutation.isPending} onClick={() => mutation.mutate()}>تأكيد الحذف</Button>
    </>}>
      <p>هل تريد حذف هذا السجل نهائياً؟ لا يمكن التراجع عن هذه العملية. قد يرفض النظام الحذف إذا كان مرتبطاً ببيانات أخرى.</p>
      {mutation.isError && <p role="alert" className="enterprise-mutation-error">تعذر الحذف. قد يكون السجل مرتبطاً ببيانات أخرى أو ليست لديك الصلاحية.</p>}
      <span role="status">{mutation.isPending ? 'جارٍ حذف السجل…' : ''}</span>
    </Dialog>
  </div>;
}
