import type { Routine } from '../store/useStore';
import { TaskIcon, IconBell, IconClock } from './Icons';

const ALL_DAYS = ['א','ב','ג','ד','ה','ו','ש'];
const ACCENTS = ['#F5C842','#4CAF7D','#3DBFC7','#9B7ED4','#F06292','#FF8C42'];
const COLOR_MAP = ['#FFF8D6','#E8F5EE','#E8F2FB','#F0EBF9','#FCE4EC','#FFF0E6'];

type Props = { routine: Routine; isActive: boolean; onPlay: () => void; onPress: () => void; };

function PlayIcon({ active }: { active: boolean }) {
  if (active) return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
      <rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/>
    </svg>
  );
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="5 3 19 12 5 21 5 3"/>
    </svg>
  );
}

export function RoutineCard({ routine, isActive, onPlay, onPress }: Props) {
  const totalMin = routine.tasks.reduce((s, t) => s + t.durationMinutes, 0);
  const h = Math.floor(totalMin / 60);
  const m = totalMin % 60;
  const dur = h > 0 ? `${h}ש ${m}ד` : `${m}ד`;

  const idx = COLOR_MAP.indexOf(routine.color);
  const accent = ACCENTS[idx >= 0 ? idx : 0];

  return (
    <div
      onClick={onPress}
      style={{
        background: '#132840',
        borderRadius: 22,
        padding: '18px 18px 16px',
        marginBottom: 12,
        border: `1px solid ${isActive ? 'rgba(61,191,199,0.45)' : 'rgba(255,255,255,0.05)'}`,
        cursor: 'pointer',
        boxShadow: isActive ? '0 4px 24px rgba(61,191,199,0.15)' : '0 2px 12px rgba(0,0,0,0.25)',
        position: 'relative', overflow: 'hidden',
        transition: 'transform 0.15s, box-shadow 0.15s',
      }}
      onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; }}
      onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; }}
    >
      {/* Accent glow */}
      <div style={{ position:'absolute', top:-24, left:-24, width:72, height:72, borderRadius:'50%', background:accent, opacity:0.08, filter:'blur(18px)', pointerEvents:'none' }}/>
      {/* Active glow */}
      {isActive && <div style={{ position:'absolute', inset:0, background:'linear-gradient(135deg, rgba(61,191,199,0.07) 0%, transparent 60%)', pointerEvents:'none' }}/>}

      {/* Top */}
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:14 }}>
        <div style={{ flex:1 }}>
          <div style={{ display:'flex', alignItems:'center', gap:7, marginBottom:7 }}>
            <IconBell size={12} color="rgba(255,255,255,0.35)" strokeWidth={1.8} />
            <span style={{ fontSize:12, color:'rgba(255,255,255,0.4)' }}>{routine.startTime}</span>
            <span style={{ fontSize:10, color:'rgba(255,255,255,0.18)' }}>·</span>
            <div style={{ display:'flex', gap:3 }}>
              {ALL_DAYS.map(d => (
                <span key={d} style={{
                  fontSize:11,
                  color: routine.days.includes(d) ? 'rgba(255,255,255,0.75)' : 'rgba(255,255,255,0.18)',
                  fontWeight: routine.days.includes(d) ? 700 : 400,
                }}>{d}</span>
              ))}
            </div>
          </div>
          <div style={{ fontSize:20, fontWeight:800, color:'#fff', marginBottom:5, letterSpacing:-0.3 }}>{routine.name}</div>
          <div style={{ display:'flex', alignItems:'center', gap:5 }}>
            <IconClock size={12} color="rgba(255,255,255,0.35)" strokeWidth={1.8} />
            <span style={{ fontSize:12, color:'rgba(255,255,255,0.35)' }}>{dur}</span>
          </div>
        </div>

        <button
          onClick={e => { e.stopPropagation(); onPlay(); }}
          style={{
            width:44, height:44, borderRadius:'50%', border:'none', cursor:'pointer',
            background: isActive ? 'linear-gradient(135deg, #3DBFC7, #2A9EA6)' : 'rgba(255,255,255,0.07)',
            color: isActive ? '#fff' : 'rgba(255,255,255,0.6)',
            display:'flex', alignItems:'center', justifyContent:'center',
            boxShadow: isActive ? '0 4px 14px rgba(61,191,199,0.4)' : 'none',
            transition:'all 0.2s', flexShrink:0,
          }}
        >
          <PlayIcon active={isActive} />
        </button>
      </div>

      {/* Task icons */}
      <div style={{ display:'flex', gap:8, alignItems:'center' }}>
        {routine.tasks.slice(0,4).map((t, i) => (
          <div key={t.id} style={{
            width:36, height:36, borderRadius:11,
            background:'rgba(255,255,255,0.05)',
            border:'1px solid rgba(255,255,255,0.07)',
            display:'flex', alignItems:'center', justifyContent:'center',
            color:'rgba(255,255,255,0.6)',
          }}>
            <TaskIcon icon={t.icon} size={18} color="rgba(255,255,255,0.65)" />
          </div>
        ))}
        {routine.tasks.length > 4 && (
          <div style={{ width:36, height:36, borderRadius:11, background:'rgba(255,255,255,0.04)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:11, fontWeight:700, color:'rgba(255,255,255,0.35)' }}>
            +{routine.tasks.length-4}
          </div>
        )}
        <div style={{ flex:1, display:'flex', justifyContent:'flex-end' }}>
          <div style={{ width:3, height:32, borderRadius:2, background:accent, opacity:0.7 }}/>
        </div>
      </div>
    </div>
  );
}
