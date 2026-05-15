import { useNavigate } from 'react-router-dom';
import { useStore } from '../store/useStore';
import type { Routine } from '../store/useStore';
import { IconPlay } from '../components/Icons';

const TEMPLATES: Omit<Routine, 'id'>[] = [
  {
    name: 'בוקר מנצח',
    startTime: '06:30',
    days: ['א','ב','ג','ד','ה'],
    color: '#E8F5EE',
    tasks: [
      { id: 't1', name: 'מים + מתיחות', durationMinutes: 5,  icon: '🏃' },
      { id: 't2', name: 'מדיטציה',       durationMinutes: 10, icon: '🧘' },
      { id: 't3', name: 'קפה + עיתון',   durationMinutes: 15, icon: '☕' },
      { id: 't4', name: 'קריאה',          durationMinutes: 20, icon: '📚' },
    ],
  },
  {
    name: 'שגרת לילה',
    startTime: '22:00',
    days: ['א','ב','ג','ד','ה','ו','ש'],
    color: '#E8F2FB',
    tasks: [
      { id: 't1', name: 'מקלחת',         durationMinutes: 10, icon: '🚿' },
      { id: 't2', name: 'עיצוב',          durationMinutes: 5,  icon: '🛏️' },
      { id: 't3', name: 'קריאה',          durationMinutes: 20, icon: '📚' },
      { id: 't4', name: 'תכנון מחר',     durationMinutes: 5,  icon: '✏️' },
    ],
  },
  {
    name: 'אימון כוח',
    startTime: '17:00',
    days: ['א','ג','ה'],
    color: '#FCE4EC',
    tasks: [
      { id: 't1', name: 'חימום',          durationMinutes: 10, icon: '🔥' },
      { id: 't2', name: 'כוח עליון',      durationMinutes: 20, icon: '💪' },
      { id: 't3', name: 'כוח תחתון',     durationMinutes: 20, icon: '🏋️' },
      { id: 't4', name: 'קירור',          durationMinutes: 10, icon: '🧘' },
    ],
  },
  {
    name: 'מיקוד בעבודה',
    startTime: '09:00',
    days: ['א','ב','ג','ד','ה'],
    color: '#FFF0E6',
    tasks: [
      { id: 't1', name: 'סקירת משימות', durationMinutes: 10, icon: '📝' },
      { id: 't2', name: 'עבודה עמוקה',  durationMinutes: 50, icon: '💻' },
      { id: 't3', name: 'הפסקה',         durationMinutes: 10, icon: '☕' },
    ],
  },
];

const CARD_ACCENTS = [
  { from: '#1A3A6B', to: '#2D1B69', text: '#7EB3FF' },
  { from: '#0D3D38', to: '#0F2A42', text: '#2DD4BF' },
  { from: '#3D1A00', to: '#2D1B44', text: '#F59E0B' },
  { from: '#1A0F3D', to: '#2D1B3D', text: '#A78BFA' },
];

export function ExploreScreen() {
  const navigate = useNavigate();
  const { addRoutine } = useStore();

  const handleAdd = (t: Omit<Routine, 'id'>) => {
    addRoutine({ ...t, id: Math.random().toString(36).substring(2, 9) });
    navigate('/');
  };

  return (
    <div className="screen" style={{ background: 'var(--bg-base)', padding: '20px 0 60px' }}>

      <div style={{ padding: '0 20px 24px' }}>
        <div style={{ fontSize: 26, fontWeight: 800, color: 'var(--text-primary)', letterSpacing: -0.7 }}>גלה</div>
        <div style={{ fontSize: 13, color: 'var(--text-tertiary)', marginTop: 3 }}>תבניות רוטינות מומלצות</div>
      </div>

      <span className="section-label">תבניות פופולריות</span>

      <div style={{ padding: '0 16px' }}>
        {TEMPLATES.map((tmpl, i) => {
          const accent = CARD_ACCENTS[i % CARD_ACCENTS.length];
          const totalMin = tmpl.tasks.reduce((s, t) => s + t.durationMinutes, 0);
          return (
            <div key={i} className="anim-fade-up" style={{ animationDelay: `${i * 50}ms`, marginBottom: 12 }}>
              <div style={{
                background: 'var(--bg-card)', border: '1px solid var(--border)',
                borderRadius: 'var(--r-lg)', overflow: 'hidden',
              }}>
                {/* Header */}
                <div style={{
                  height: 4,
                  background: `linear-gradient(90deg, ${accent.text}55, transparent)`,
                }}/>

                <div style={{ padding: '16px 16px 14px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <div style={{ fontSize: 17, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 3 }}>{tmpl.name}</div>
                    <div style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>{totalMin} דקות · {tmpl.tasks.length} משימות</div>
                  </div>
                  <button
                    onClick={() => handleAdd(tmpl)}
                    style={{
                      height: 36, padding: '0 16px', borderRadius: 'var(--r-full)',
                      background: 'var(--bg-overlay)', border: '1px solid var(--border)',
                      display: 'flex', alignItems: 'center', gap: 6,
                      fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)',
                      cursor: 'pointer', fontFamily: 'var(--font)',
                    }}
                  >
                    <IconPlay size={12} color={accent.text} strokeWidth={2.5}/>
                    <span style={{ color: accent.text }}>הוסף</span>
                  </button>
                </div>

                {/* Tasks preview */}
                <div style={{ padding: '0 16px 16px', display: 'flex', flexDirection: 'column', gap: 6 }}>
                  {tmpl.tasks.map((t, j) => (
                    <div key={j} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 10px', background: 'var(--bg-overlay)', border: '1px solid var(--border)', borderRadius: 'var(--r-sm)' }}>
                      <span style={{ fontSize: 14 }}>{t.icon}</span>
                      <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--text-secondary)', flex: 1 }}>{t.name}</span>
                      <span style={{ fontSize: 11, color: 'var(--text-disabled)', fontWeight: 500 }}>{t.durationMinutes}ד</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
