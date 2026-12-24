import { searchText } from '../../shared/searchText';
import { useQueryClient } from '@tanstack/react-query';
import { LogOut,Menu,RotateCw,Search,X } from 'lucide-react';
import { useEffect,useMemo,useRef,useState } from 'react';
import { Link,useLocation,useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../core/store/useAuthStore';
import { menuGroups } from './Sidebar';

const navItems = menuGroups.flatMap((section) => section.path
  ? [{ name: section.title, path: section.path }]
  : section.items || []).map(item => ({ ...item, text: searchText(item.name) }));
const shortcuts = ['/', '/persons', '/courses', '/course-sessions', '/documentations'];

interface HeaderProps { menuOpen?: boolean; onMenuToggle?: () => void; }

export function Header({ onMenuToggle, menuOpen }: HeaderProps) {
  const username = useAuthStore((state) => state.username);
  const logout = useAuthStore((state) => state.logout);
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const searchRegion = useRef<HTMLDivElement>(null);
  const [refreshing, setRefreshing] = useState(false);
  const searchTrigger = useRef<HTMLButtonElement>(null);
  const closeSearch = () => { setSearch(''); setSearchOpen(false); searchTrigger.current?.focus(); };
  const searchInput = useRef<HTMLInputElement>(null);
  const [search, setSearch] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  useEffect(() => {
    if (searchOpen) searchInput.current?.focus();
  }, [searchOpen]);
  useEffect(() => {
    const close = (event: PointerEvent) => {
      if (!searchRegion.current?.contains(event.target as Node)) setSearchOpen(false);
    };
    const shortcut = (event: KeyboardEvent) => {
      if (!(event.ctrlKey || event.metaKey) || event.code !== 'KeyK' || event.altKey ||
          searchRegion.current?.closest('[inert]') || document.querySelector('[aria-modal="true"]')) return;
      event.preventDefault();
      setSearchOpen(true);
      searchInput.current?.select();
    };
    document.addEventListener('keydown', shortcut);
    document.addEventListener('pointerdown', close);
    return () => {
      document.removeEventListener('keydown', shortcut);
      document.removeEventListener('pointerdown', close);
    };
  }, []);
  const activePage = navItems.find((item) => item.path === pathname || (item.path !== '/' && pathname.startsWith(`${item.path}/`)));
  const pageName = activePage?.name || 'لوحة التحكم';
  const action = pathname.endsWith('/new') ? 'إضافة' : pathname.endsWith('/edit') ? 'تعديل' :
    activePage && pathname !== activePage.path ? 'تفاصيل' : '';
  useEffect(() => {
    document.title = [action, pageName, 'منصة إدارة التدريب'].filter(Boolean).join(' · ');
    return () => { document.title = 'منصة إدارة التدريب | مياه المنيا'; };
  }, [pageName, action]);
  const matches = useMemo(() => {
    const query = searchText(search);
    if (!query) return navItems.filter(item => shortcuts.includes(item.path) && item.path !== pathname);
    return navItems.filter(item => item.text.includes(query))
      .sort((a, b) => a.text.indexOf(query) - b.text.indexOf(query));
  }, [search, pathname]);
  const goToFirstMatch = () => {
    if (matches[0]) { searchInput.current?.blur(); navigate(matches[0].path); setSearch(''); setSearchOpen(false); }
  };

  return <header className="app-header">
    <div className="app-header__primary">
      <button className="app-header__menu" onClick={onMenuToggle} aria-label={menuOpen ? 'إغلاق القائمة الرئيسية' : 'فتح القائمة الرئيسية'} aria-controls="primary-navigation" aria-expanded={menuOpen}><Menu size={22} /></button>
      <div className="app-header__titles"><strong>{pageName}</strong><span>{action || 'نظام الموارد والتدريب'}</span></div>
    </div>
    <div className="app-header__tools">
      <div ref={searchRegion} onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setSearchOpen(false); }} onKeyDown={event => {
        if (event.key === 'Escape') { event.preventDefault(); closeSearch(); }
        if (!['ArrowDown', 'ArrowUp'].includes(event.key)) return;
        const links = Array.from(event.currentTarget.querySelectorAll<HTMLAnchorElement>('.global-search__results a'));
        if (!links.length) return;
        event.preventDefault();
        const index = links.indexOf(document.activeElement as HTMLAnchorElement);
        const next = index < 0 ? (event.key === 'ArrowDown' ? 0 : links.length - 1) : (index + (event.key === 'ArrowDown' ? 1 : -1) + links.length) % links.length;
        links[next]?.focus();
      }} className={`global-search ${searchOpen ? 'is-open' : ''}`}>
        <button ref={searchTrigger} type="button" aria-label="فتح البحث" aria-keyshortcuts="Control+k Meta+k" aria-expanded={searchOpen} aria-controls="navigation-search-results" onClick={() => { setSearchOpen(true); searchInput.current?.focus(); }}><Search size={18} aria-hidden="true" /></button>
        <input ref={searchInput} aria-label="البحث في شاشات النظام" placeholder="ابحث عن شاشة..." value={search} onChange={(event) => { setSearch(event.target.value); setSearchOpen(true); }} onFocus={() => setSearchOpen(true)} onKeyDown={(event) => { if (event.key === 'Enter' && !event.nativeEvent.isComposing) goToFirstMatch(); }} />
        {!searchOpen && <kbd dir="ltr">Ctrl K</kbd>}
        {searchOpen && <button type="button" aria-label="إغلاق البحث" onClick={closeSearch}><X size={16} /></button>}
        {searchOpen && matches.length > 0 && <div id="navigation-search-results" className="global-search__results" aria-label="نتائج البحث"><small>{search.trim() ? `نتائج البحث (${matches.length})` : 'وصول سريع'}</small>{matches.map((item) => <Link key={item.path} to={item.path} onClick={() => { setSearch(''); setSearchOpen(false); }}><span>{item.name}</span><span aria-hidden="true">←</span></Link>)}</div>}
        {searchOpen && search.trim() && matches.length === 0 && <div id="navigation-search-results" className="global-search__results" role="status">لا توجد شاشة مطابقة. جرّب اسماً آخر.</div>}
      </div>
      <button className="app-header__icon-button" aria-label="تحديث بيانات الشاشة" title="تحديث البيانات" disabled={refreshing} aria-busy={refreshing} onClick={async () => { setRefreshing(true); try { await queryClient.refetchQueries({ type: 'active' }, { cancelRefetch: false }); } finally { setRefreshing(false); } }}><RotateCw size={19} /></button>
      <span className="app-header__divider" />
      <div className="app-user"><span className="app-user__avatar" aria-hidden="true">{username?.slice(0, 2).toUpperCase() || 'م'}</span><span className="app-user__copy"><strong>{username || 'المستخدم'}</strong><small>حساب النظام</small></span></div>
      <button className="app-header__icon-button app-header__logout" aria-label="تسجيل الخروج" title="تسجيل الخروج" onClick={logout}><LogOut size={18} /></button>
    </div>
  </header>;
}
