import { useStore } from '../store/useStore';
import { IconFlame, IconTrophy, IconCheck, IconChart, IconDroplet } from '../components/Icons';

function StatCard({
  icon, label, value, color, bg
}: { icon: React.ReactNode; label: string; value: string | number; color: string; bg: string }) {
  return (
    <div style={{
      flex: 1, background: 'var(--bg-card)',
      border: '1px solid var(--border)', borderRadius: 'var(--r-lg)',
      padding: '18px 16px',
    }}>
      <div style={{
        width: 38, height: 38, borderRadius: 'var(--r-md)',
        background: bg, border: `1px solid ${color}22`,
        display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 12,
      }}>{icon}</div>
      <div style={{ fontSize: 26, fontWeight: 800, color: 'var(--text-primary)', letterSpacing: -0.5, lineHeight: 1, marginBottom: 4 }}>{value}</div>
      <div style={{ fontSize: 12, color: 'var(--text-tertiary)', fontWeight: 500 }}>{label}</div>
    </div>
  );
}

export function AnalysisScreen() {
  const { completions, routines } = useStore();

  const today = new Date();
  const todayKey = today.toISOString().slice(0, 10);

  // Streak
  let streak = 0;
  const sorted = [...completions].sort((a, b) => b.date.localeCompare(a.date));
  const seenDates = [...new Set(sorted.map(c => c.date))];
  for (let i = 0; i < seenDates.length; i++) {
    const d = new Date(seenDates[i]);
    const exp = new Date(today);
    exp.setDate(exp.getDate() - i);
    if (d.toISOString().slice(0, 10) === exp.toISOString().slice(0, 10)) streak++;
    else break;
  }

  const totalCompleted = completions.length;

  // Last 30 days for mini calendar
  const days30: string[] = [];
  for (let i = 29; i >= 0; i--) {
    const d = new Date(today); d.setDate(d.getDate() - i);
    days30.push(d.toISOString().slice(0, 10));
  }
  const completedSet = new Set(completions.map(c => c.date));

  // Avg completions by hour
  const hourCounts: Record<number, number> = {};
  completions.forEach(c => {
    const h = parseInt(c.startTime?.split(':')[0] ?? '7');
    hourCounts[h] = (hourCounts[h] || 0) + 1;
  });
  const maxHour = Object.entries(hourCounts).sort((a, b) => b[1] - a[1])[0]?.[0] ?? '--';

  return (
    <div className="screen" style={{ background: 'var(--bg-base)', padding: '20px 0 60px' }}>
      {/* Header */}
      <div style={{ padding: '0 20px 24px' }}>
        <div style={{ fontSize: 26, fontWeight: 800, color: 'var(--text-primary)', letterSpacing: -0.7 }}>ניתוח נתונים</div>
        <div style={{ fontSize: 13, color: 'var(--text-tertiary)', marginTop: 3 }}>מעקב אחר הרגלים</div>
      </div>

      {/* Stats row */}
      <div style={{ padding: '0 20px', display: 'flex', gap: 12, marginBottom: 24 }}>
        <StatCard icon={<IconFlame  size={18} color="#F59E0B" strokeWidth={1.8}/>} label="רצף נוכחי"   value={`${streak}י`}  color="#F59E0B" bg="rgba(245,158,11,0.12)"/>
        <StatCard icon={<IconTrophy size={18} color="#8B5CF6" strokeWidth={1.8}/>} label="סה״כ"         value={totalCompleted} color="#8B5CF6" bg="rgba(139,92,246,0.12)"/>
      </div>

      <div style={{ padding: '0 20px', display: 'flex', gap: 12, marginBottom: 28 }}>
        <StatCard icon={<IconChart   size={18} color="#4F8EF7" strokeWidth={1.8}/>} label="שעה טובה"    value={maxHour !== '--' ? `${maxHour}:00` : '--'} color="#4F8EF7" bg="rgba(79,142,247,0.12)"/>
        <StatCard icon={<IconDroplet size={18} color="#2DD4BF" strokeWidth={1.8}/>} label="רוטינות"     value={routines.length} color="#2DD4BF" bg="rgba(45,212,191,0.12)"/>
      </div>

      {/* 30-day heatmap */}
      <span className="section-label">30 הימים האחרונים</span>
      <div style={{ padding: '0 20px', marginBottom: 28 }}>
        <div style={{
          background: 'var(--bg-card)', border: '1px solid var(--border)',
          borderRadius: 'var(--r-lg)', padding: '16px',
        }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, direction: 'ltr' }}>
            {days30.map(date => {
              const done = completedSet.has(date);
              const isToday = date === todayKey;
              return (
                <div key={date} title={date} style={{
                  width: 28, height: 28, borderRadius: 6,
                  background: done
                    ? 'linear-gradient(135deg, #4F8EF7, #8B5CF6)'
                    : 'var(--bg-overlay)',
                  border: `1px solid ${isToday ? 'rgba(79,142,247,0.5)' : done ? 'transparent' : 'var(--border)'}`,
                  boxShadow: done ? '0 2px 8px rgba(79,142,247,0.3)' : 'none',
                  transition: 'all 0.2s',
                }}/>
              );
            })}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 14 }}>
            <div style={{ width: 12, height: 12, borderRadius: 3, background: 'var(--bg-overlay)', border: '1px solid var(--border)' }}/>
            <span style={{ fontSize: 11, color: 'var(--text-disabled)' }}>ריק</span>
            <div style={{ width: 12, height: 12, borderRadius: 3, background: 'linear-gradient(135deg,#4F8EF7,#8B5CF6)', marginRight: 8 }}/>
            <span style={{ fontSize: 11, color: 'var(--text-disabled)' }}>הושלם</span>
          </div>
        </div>
      </div>

      {/* Completions list */}
      <span className="section-label">היסטוריה</span>
      <div style={{ padding: '0 20px' }}>
        {completions.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px 0' }}>
            <div style={{
              width: 60, height: 60, borderRadius: 'var(--r-xl)',
              background: 'var(--bg-card)', border: '1px solid var(--border)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 14px',
            }}>
              <IconCheck size={26} color="var(--text-disabled)" strokeWidth={1.5}/>
            </div>
            <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 6 }}>אין נתונים עדיין</div>
            <div style={{ fontSize: 13, color: 'var(--text-tertiary)' }}>השלם רוטינות כדי לראות סטטיסטיקות</div>
          </div>
        ) : (
          [...completions].reverse().slice(0, 12).map((c, i) => {
            const r = routines.find(x => x.id === c.routineId);
            return (
              <div key={i} style={{
                display: 'flex', alignItems: 'center', gap: 12,
                padding: '13px 14px', marginBottom: 8,
                background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 'var(--r-md)',
              }}>
                <div style={{
                  width: 36, height: 36, borderRadius: 'var(--r-sm)',
                  background: 'var(--green-dim)', border: '1px solid rgba(16,185,129,0.2)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                }}>
                  <IconCheck size={16} color="#10B981" strokeWidth={2.5}/>
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-primary)' }}>{r?.name ?? 'רוטינה'}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-tertiary)', marginTop: 1 }}>{c.date} · {c.startTime}</div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
