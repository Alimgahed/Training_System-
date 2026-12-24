import { Button } from './Button';
import { Dialog } from './Dialog';

export function DeleteConfirmation({ open, description, pending, failed, onClose, onConfirm }: {
  open: boolean; description: string; pending: boolean; failed: boolean; onClose: () => void; onConfirm: () => void;
}) {
  return <Dialog isOpen={open} onClose={() => { if (!pending) onClose(); }} title="تأكيد الحذف" description={description}
    actions={<><Button type="button" variant="outline" disabled={pending} onClick={onClose}>إلغاء</Button><Button type="button" variant="danger" isLoading={pending} onClick={onConfirm}>تأكيد الحذف</Button></>}>
    <p>لا يمكن التراجع عن الحذف من هذه الشاشة. راجع السجل قبل المتابعة.</p>
    {failed && <p className="enterprise-mutation-error" role="alert">تعذر حذف السجل. راجع الاتصال والصلاحيات، ثم أعد المحاولة أو ألغِ العملية.</p>}
    <span role="status">{pending ? 'جارٍ حذف السجل…' : ''}</span>
  </Dialog>;
}
