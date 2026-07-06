export type TabKey = 'home' | 'search' | 'saved' | 'profile'

interface TabBarProps {
  active: TabKey
  onSelect: (tab: TabKey) => void
}

const TABS: { key: TabKey; icon: string; label: string }[] = [
  { key: 'home', icon: '⌂', label: 'Home' },
  { key: 'search', icon: '🔍', label: 'Search' },
  { key: 'saved', icon: '♡', label: 'Saved' },
  { key: 'profile', icon: '👤', label: 'Profile' },
]

export function TabBar({ active, onSelect }: TabBarProps) {
  return (
    <>
      <div className="tabbar">
        {TABS.map((tab) => (
          <button
            key={tab.key}
            type="button"
            className={`tab${active === tab.key ? ' active' : ''}`}
            aria-current={active === tab.key ? 'page' : undefined}
            onClick={() => onSelect(tab.key)}
          >
            <span className="ic">{tab.icon}</span>
            {tab.label}
          </button>
        ))}
      </div>
      <div className="homedot" />
    </>
  )
}
