import { Clock3 } from 'lucide-react';
import { useEffect, useState } from 'react';

export function PersonLoadNotice({ refreshing }: { refreshing: boolean }) {
  const [slow, setSlow] = useState(false);
  useEffect(() => {
    const timer = window.setTimeout(() => setSlow(true), 4000);
    return () => window.clearTimeout(timer);
  }, []);
  if (!slow) return null;
  return <p role="status" className="person-load-notice">
    <Clock3 size={18} aria-hidden="true" />
    {refreshing ? 'جارٍ تحديث الموظفين. يمكنك استخدام البيانات المعروضة لحين اكتمال التحديث.' :
      'تحميل الموظفين يستغرق وقتًا أطول من المعتاد. لا حاجة لإعادة تحميل الصفحة.'}
  </p>;
}
