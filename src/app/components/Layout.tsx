import { useQueryClient } from '@tanstack/react-query';
import { isConnectionRefused } from '../../core/api/queryRetry';
import { Suspense,useCallback,useEffect,useState,useSyncExternalStore } from 'react';
import { Outlet,useLocation } from 'react-router-dom';
import { LoadingSkeleton } from '../../shared/components/LoadingSkeleton';
import { Header } from './Header';
import { Sidebar } from './Sidebar';
import { moduleVisual } from '../../shared/trainingVisuals';
import { ReferenceActions } from '../../shared/components/ReferenceActions';

function ConnectionNotice() {
  const cache = useQueryClient().getQueryCache();
  const subscribe = useCallback((notify: () => void) => cache.subscribe(event => {
    if (event.type === 'updated' || event.type === 'observerAdded' || event.type === 'observerRemoved' || event.type === 'removed') notify();
  }), [cache]);
  const unavailable = useSyncExternalStore(subscribe, () => cache.getAll().some(query =>
    isConnectionRefused(query.state.error) && query.isActive()
  ), () => false);
  return unavailable ? <p className="connection-notice" role="alert">
    تعذر الاتصال بخدمة البيانات. قد تكون بعض السجلات غير متاحة. استخدم زر التحديث عند عودة الخدمة.
  </p> : null;
}

export function Layout() {
  const { pathname } = useLocation();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [desktopNavOpen, setDesktopNavOpen] = useState(true);
  const [isMobile, setIsMobile] = useState(() => window.matchMedia('(max-width: 820px)').matches);
  useEffect(() => {
    const media = window.matchMedia('(max-width: 820px)');
    const update = () => { setIsMobile(media.matches); setMobileNavOpen(false); };
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);
  useEffect(() => {
    const main = document.getElementById('main-content');
    main?.scrollTo({ top: 0 });
  }, [pathname]);
  const closeNav = useCallback(() => setMobileNavOpen(false), []);
  return (
    <div className={`app-shell ${!desktopNavOpen ? 'is-sidebar-collapsed' : ''}`} data-visual={moduleVisual(pathname)}>
      <a className="skip-to-content" href="#main-content">تجاوز إلى المحتوى الرئيسي</a>
      <Sidebar isOpen={mobileNavOpen} onClose={closeNav} />
      <div className="app-main" inert={isMobile && mobileNavOpen}>
        <Header menuOpen={isMobile ? mobileNavOpen : desktopNavOpen} onMenuToggle={() => isMobile ? setMobileNavOpen((open) => !open) : setDesktopNavOpen((open) => !open)} />
        <main className="app-content" id="main-content" tabIndex={-1}>
          <div className="app-content__inner">
          <ConnectionNotice />
          {!/^\/(countries|courses|departments|documentation-types|documentations|evaluation-types|governorates|grades)\/[^/]+$/.test(pathname) && <ReferenceActions />}
          <Suspense fallback={<div className="route-loading" aria-live="polite" aria-busy="true"><LoadingSkeleton variant="detail" /></div>}><Outlet /></Suspense></div>
        </main>
      </div>
    </div>
  );
}
