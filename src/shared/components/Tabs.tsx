import React,{ useId } from 'react';

interface Tab {
  id: string;
  label: string;
  icon?: React.ReactNode;
  count?: number;
}

interface TabsProps {
  tabs: Tab[];
  activeTab: string;
  onTabChange: (tabId: string) => void;
  children: React.ReactNode;
}

export const Tabs: React.FC<TabsProps> = ({ tabs, activeTab, onTabChange, children }) => {
  const tabPrefix = useId();
  const handleTabKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, currentIndex: number) => {
    let nextIndex: number | undefined;
    // Tabs follow RTL reading order: ArrowLeft advances to the next tab.
    if (event.key === 'ArrowLeft') nextIndex = (currentIndex + 1) % tabs.length;
    if (event.key === 'ArrowRight') nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
    if (event.key === 'Home') nextIndex = 0;
    if (event.key === 'End') nextIndex = tabs.length - 1;
    if (nextIndex === undefined || tabs.length === 0) return;
    event.preventDefault();
    const nextTab = tabs[nextIndex];
    onTabChange(nextTab.id);
    document.getElementById(`${tabPrefix}-tab-${nextTab.id}`)?.focus();
  };

  return (
    <div>
      <div role="tablist" aria-label="أقسام المحتوى" aria-orientation="horizontal" className="ui-tab-list">
        {tabs.map((tab, index) => {
          const isActive = tab.id === activeTab;
          return (
            <button
              type="button"
              key={tab.id}
              id={`${tabPrefix}-tab-${tab.id}`}
              role="tab"
              aria-selected={isActive}
              aria-controls={`${tabPrefix}-panel`}
              tabIndex={isActive ? 0 : -1}
              onClick={() => onTabChange(tab.id)}
              onKeyDown={(event) => handleTabKeyDown(event, index)}
              className="ui-tab"
            >
              <span aria-hidden="true">{tab.icon}</span>
              {tab.label}
              {tab.count !== undefined && (
                <span className="ui-tab-count">
                  {tab.count}
                </span>
              )}
            </button>
          );
        })}
      </div>
      <div id={`${tabPrefix}-panel`} role="tabpanel" aria-labelledby={`${tabPrefix}-tab-${activeTab}`} tabIndex={0} className="ui-tab-panel">
        {children}
      </div>
    </div>
  );
};
