import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { HomeScreen } from './screens/HomeScreen';
import { ActiveRoutineScreen } from './screens/ActiveRoutineScreen';
import { EditRoutineScreen } from './screens/EditRoutineScreen';
import { AnalysisScreen } from './screens/AnalysisScreen';
import { ExploreScreen } from './screens/ExploreScreen';
import { useStore } from './store/useStore';
import { IconMoon, IconSearch, IconChart } from './components/Icons';

const TABS = [
  { path: '/',         Icon: IconMoon,   label: 'בית'   },
  { path: '/explore',  Icon: IconSearch, label: 'גלה'   },
  { path: '/analysis', Icon: IconChart,  label: 'ניתוח' },
];

function StatusBar() {
  const t = new Date();
  const time = t.toLocaleTimeString('he-IL', { hour: '2-digit', minute: '2-digit' });
  return (
    <div className="status-bar">
      <span className="status-time">{time}</span>
      <div className="status-icons">
        {/* Signal */}
        <svg width="18" height="12" viewBox="0 0 18 12" fill="none">
          <rect x="0"  y="9"  width="3" height="3"  rx="0.6" fill="white" opacity="0.35"/>
          <rect x="5"  y="6"  width="3" height="6"  rx="0.6" fill="white" opacity="0.55"/>
          <rect x="10" y="3"  width="3" height="9"  rx="0.6" fill="white" opacity="0.75"/>
          <rect x="15" y="0"  width="3" height="12" rx="0.6" fill="white"/>
        </svg>
        {/* WiFi */}
        <svg width="16" height="12" viewBox="0 0 16 12" fill="none">
          <path d="M8 9.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z" fill="white"/>
          <path d="M8 6C6.1 6 4.4 6.8 3.2 8l1.5 1.5A5 5 0 0 1 8 8a5 5 0 0 1 3.3 1.5L12.8 8A7 7 0 0 0 8 6z" fill="white" opacity="0.75"/>
          <path d="M8 2C4.7 2 1.7 3.4 0 5.6L1.5 7A8.5 8.5 0 0 1 8 4a8.5 8.5 0 0 1 6.5 3L16 5.6A10 10 0 0 0 8 2z" fill="white" opacity="0.45"/>
        </svg>
        {/* Battery */}
        <svg width="28" height="13" viewBox="0 0 28 13" fill="none">
          <rect x="0.5" y="0.5" width="23" height="12" rx="3.5" stroke="white" strokeOpacity="0.35"/>
          <rect x="2" y="2" width="18" height="9" rx="2" fill="white"/>
          <path d="M25 4.5v4a2.5 2.5 0 0 0 0-4z" fill="white" fillOpacity="0.4"/>
        </svg>
      </div>
    </div>
  );
}

function TabBar() {
  const navigate = useNavigate();
  const location = useLocation();
  const { activeRoutineId, isRunning } = useStore();
  if (location.pathname === '/active') return null;

  const active = TABS.find(t =>
    t.path === '/'
      ? location.pathname === '/' || location.pathname.startsWith('/edit')
      : location.pathname.startsWith(t.path)
  )?.path ?? '/';

  return (
    <div className="tab-bar">
      {TABS.map(({ path, Icon, label }) => {
        const on = active === path;
        const showDot = path === '/' && activeRoutineId && isRunning;
        return (
          <button key={path} className="tab-item" onClick={() => navigate(path)}>
            <div style={{ position: 'relative' }}>
              <Icon size={24} color={on ? '#4F8EF7' : 'rgba(255,255,255,0.3)'} strokeWidth={on ? 2.2 : 1.5}/>
              {showDot && (
                <div style={{
                  position: 'absolute', top: 0, left: -1,
                  width: 6, height: 6, borderRadius: '50%',
                  background: '#10B981',
                  boxShadow: '0 0 6px rgba(16,185,129,0.8)',
                }}/>
              )}
            </div>
            <span className={`tab-label${on ? ' active' : ''}`}>{label}</span>
          </button>
        );
      })}
    </div>
  );
}

export default function App() {
  return (
    <div className="app-shell">
      <div className="app-frame">
        <StatusBar />

        <div style={{ flex: 1, overflow: 'hidden', position: 'relative', display: 'flex', flexDirection: 'column' }}>
          <Routes>
            <Route path="/"          element={<HomeScreen />} />
            <Route path="/active"    element={<ActiveRoutineScreen />} />
            <Route path="/edit/:id"  element={<EditRoutineScreen />} />
            <Route path="/analysis"  element={<AnalysisScreen />} />
            <Route path="/explore"   element={<ExploreScreen />} />
          </Routes>
        </div>

        <TabBar />

        {/* Home indicator */}
        <div style={{ height: 26, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg-base)', flexShrink: 0 }}>
          <div style={{ width: 134, height: 5, background: 'rgba(255,255,255,0.2)', borderRadius: 3 }}/>
        </div>
      </div>
    </div>
  );
}
