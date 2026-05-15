import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../store/useStore';
import { IconPlus, IconFlame, IconPlay, IconPause, IconChevronLeft, TaskIcon } from '../components/Icons';

const ALL_DAYS = ['א','ב','ג','ד','ה','ו','ש'];

const CARD_ACCENTS = [
  { from: '#1A3A6B', to: '#2D1B69', text: '#7EB3FF' },
  { from: '#0D3D38', to: '#0F2A42', text: '#2DD4BF' },
  { from: '#3D1A00', to: '#2D1B44', text: '#F59E0B' },
  { from: '#1A0F3D', to: '#2D1B3D', text: '#A78BFA' },
  { from: '#1A0020', to: '#2D1040', text: '#F472B6' },
  { from: '#002A0D', to: '#0D2D1A', text: '#34D399' },
];

function Toggle({ on, onToggle }: { on: boolean; onToggle: () => void }) {
  return (
    <div className={`toggle-track${on ? ' on' : ''}`} onClick={e => { e.stopPropagation(); onToggle(); }}>
      <div className="toggle-thumb"/>
    </div>
  );
}

export function HomeScreen() {
  const navigate = useNavigate();
  const { routines, activeRoutineId, isRunning, startRoutine, pauseTimer, completions } = useStore();
  const [enabled, setEnabled] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(routines.map(r => [r.id, true]))
  );

  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'בוקר טוב' : hour < 17 ? 'צהריים טובים' : 'ערב טוב';

  const handlePlay = (id: string) => {
    if (activeRoutineId === id && isRunning) { pauseTimer(); }
    else { startRoutine(id); navigate('/active'); }
  };

  const toggleEnabled = (id: string) =>
    setEnabled(prev => ({ ...prev, [id]: !prev[id] }));

  return (
    <div className="screen" style={{ background: 'var(--bg-base)' }}>

      {/* ── Header ── */}
      <div style={{ padding: '20px 20px 0' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 28 }}>
          <div>
            <div style={{ fontSize: 13, color: 'var(--text-tertiary)', marginBottom: 3, fontWeight: 500 }}>{greeting}</div>
            <div style={{ fontSize: 28, fontWeight: 800, color: 'var(--text-primary)', letterSpacing: -0.8, lineHeight: 1 }}>הרוטינות שלי</div>
          </div>

          {/* Streak pill */}
          <div style={{
            display: 'flex', alignItems: 'center', gap: 6,
            background: 'rgba(245,158,11,0.1)',
            border: '1px solid rgba(245,158,11,0.2)',
            borderRadius: 'var(--r-full)', padding: '8px 14px',
          }}>
            <IconFlame size={15} color="#F59E0B" strokeWidth={2}/>
            <span style={{ fontSize: 15, fontWeight: 700, color: '#F59E0B' }}>{completions.length}</span>
          </div>
        </div>

        {/* Active session banner */}
        {activeRoutineId && (
          <div
            onClick={() => navigate('/active')}
            style={{
              marginBottom: 24,
              background: 'var(--bg-card)',
              border: '1px solid var(--border-accent)',
              borderRadius: 'var(--r-lg)',
              padding: '14px 16px',
              display: 'flex', alignItems: 'center', gap: 12,
              cursor: 'pointer',
              boxShadow: '0 4px 20px rgba(79,142,247,0.12)',
            }}
            className="anim-scale-in"
          >
            <div style={{
              width: 36, height: 36, borderRadius: 'var(--r-md)',
              background: 'var(--accent-dim)',
              border: '1px solid var(--accent-border)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexShrink: 0,
            }}>
              <div style={{ width: 10, height: 10, borderRadius: 2, background: 'var(--accent)', animation: 'pulse 1.5s ease-in-out infinite' }}/>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 1 }}>רוטינה פעילה</div>
              <div style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>הקש כדי להמשיך</div>
            </div>
            <IconChevronLeft size={18} color="var(--text-tertiary)" strokeWidth={1.8}/>
          </div>
        )}
      </div>

      {/* ── Section label ── */}
      <span className="section-label">סדר יום</span>

      {/* ── Routine cards ── */}
      <div style={{ padding: '0 16px 100px' }}>
        {routines.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px 24px' }}>
            <div style={{
              width: 72, height: 72, borderRadius: 'var(--r-xl)',
              background: 'var(--bg-card)', border: '1px solid var(--border)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              margin: '0 auto 20px', boxShadow: 'var(--shadow-md)',
            }}>
              <IconPlus size={30} color="var(--text-tertiary)" strokeWidth={1.5}/>
            </div>
            <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 8 }}>אין רוטינות עדיין</div>
            <div style={{ fontSize: 14, color: 'var(--text-tertiary)', lineHeight: 1.6 }}>
              לחץ על ＋ כדי ליצור<br/>את הרוטינה הראשונה שלך
            </div>
          </div>
        ) : (
          routines.map((r, i) => {
            const accent = CARD_ACCENTS[i % CARD_ACCENTS.length];
            const isActive = activeRoutineId === r.id;
            const isOn = enabled[r.id] ?? true;
            const totalMin = r.tasks.reduce((s, t) => s + t.durationMinutes, 0);

            return (
              <div
                key={r.id}
                className="anim-fade-up"
                style={{ animationDelay: `${i * 40}ms`, marginBottom: 12 }}
              >
                <div
                  onClick={() => navigate(`/edit/${r.id}`)}
                  style={{
                    background: isActive
                      ? `linear-gradient(145deg, ${accent.from}cc, var(--bg-card))`
                      : 'var(--bg-card)',
                    border: `1px solid ${isActive ? 'var(--border-accent)' : 'var(--border)'}`,
                    borderRadius: 'var(--r-lg)',
                    overflow: 'hidden',
                    cursor: 'pointer',
                    boxShadow: isActive ? 'var(--shadow-accent)' : 'var(--shadow-sm)',
                    transition: 'box-shadow 0.2s',
                  }}
                >
                  {/* Routine name row */}
                  <div style={{ padding: '16px 16px 0', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div>
                      <div style={{ fontSize: 17, fontWeight: 700, color: 'var(--text-primary)', letterSpacing: -0.3, marginBottom: 3 }}>
                        {r.name}
                      </div>
                      <div style={{ fontSize: 12, color: 'var(--text-tertiary)', fontWeight: 500 }}>
                        {Math.floor(totalMin / 60) > 0 ? `${Math.floor(totalMin / 60)}ש ` : ''}{totalMin % 60}ד · {r.tasks.length} משימות
                      </div>
                    </div>
                    {/* Play button */}
                    <button
                      onClick={e => { e.stopPropagation(); handlePlay(r.id); }}
                      style={{
                        width: 40, height: 40, borderRadius: 'var(--r-md)',
                        background: isActive ? 'var(--accent)' : 'var(--bg-overlay)',
                        border: `1px solid ${isActive ? 'var(--accent)' : 'var(--border)'}`,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        cursor: 'pointer', flexShrink: 0,
                        boxShadow: isActive ? '0 4px 14px rgba(79,142,247,0.4)' : 'none',
                        transition: 'all 0.2s',
                      }}
                    >
                      {isActive && isRunning
                        ? <IconPause size={16} color="#fff" strokeWidth={2.2}/>
                        : <IconPlay  size={16} color={isActive ? '#fff' : 'var(--text-secondary)'} strokeWidth={2.2}/>
                      }
                    </button>
                  </div>

                  {/* Schedule pill — Hatch-style */}
                  <div style={{ padding: '12px 16px' }}>
                    <div style={{
                      display: 'inline-flex', alignItems: 'center', gap: 10,
                      background: `linear-gradient(135deg, ${accent.from}, ${accent.to})`,
                      border: '1px solid rgba(255,255,255,0.07)',
                      borderRadius: 'var(--r-full)',
                      padding: '8px 14px',
                    }}>
                      <span style={{ fontSize: 14, fontWeight: 700, color: accent.text, fontVariantNumeric: 'tabular-nums', letterSpacing: -0.3 }}>
                        {r.startTime}
                      </span>
                      <div style={{ width: 1, height: 12, background: 'rgba(255,255,255,0.12)' }}/>
                      <div style={{ display: 'flex', gap: 4 }}>
                        {ALL_DAYS.map(d => (
                          <span key={d} style={{
                            fontSize: 11, fontWeight: r.days.includes(d) ? 700 : 400,
                            color: r.days.includes(d) ? accent.text : 'rgba(255,255,255,0.2)',
                          }}>{d}</span>
                        ))}
                      </div>
                      <div style={{ width: 1, height: 12, background: 'rgba(255,255,255,0.12)' }}/>
                      <Toggle on={isOn} onToggle={() => toggleEnabled(r.id)}/>
                    </div>
                  </div>

                  {/* Task icon strip */}
                  <div style={{
                    padding: '0 16px 14px',
                    display: 'flex', gap: 6, alignItems: 'center',
                    borderTop: '1px solid var(--border)',
                    paddingTop: 12,
                    marginTop: 4,
                  }}>
                    {r.tasks.slice(0, 5).map(t => (
                      <div key={t.id} style={{
                        width: 32, height: 32, borderRadius: 'var(--r-sm)',
                        background: 'var(--bg-overlay)',
                        border: '1px solid var(--border)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                      }}>
                        <TaskIcon icon={t.icon} size={16} color="var(--text-secondary)"/>
                      </div>
                    ))}
                    {r.tasks.length > 5 && (
                      <span style={{ fontSize: 11, color: 'var(--text-disabled)', fontWeight: 600, marginRight: 2 }}>
                        +{r.tasks.length - 5}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* ── FAB ── */}
      <button
        onClick={() => navigate('/edit/new')}
        style={{
          position: 'absolute', bottom: 88, left: 20, zIndex: 10,
          width: 52, height: 52, borderRadius: 'var(--r-full)',
          background: 'var(--accent)',
          border: 'none',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 4px 20px rgba(79,142,247,0.45)',
          cursor: 'pointer',
          transition: 'transform 0.15s, box-shadow 0.15s',
        }}
        onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.06)'; }}
        onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; }}
      >
        <IconPlus size={22} color="#fff" strokeWidth={2.5}/>
      </button>
    </div>
  );
}
