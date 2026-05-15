import { TaskIcon } from './Icons';

const SIZE = 260;
const TRACK_W = 6;
const R = (SIZE / 2) - TRACK_W - 2;
const CIRC = 2 * Math.PI * R;

type Props = { secondsLeft: number; progress: number; icon: string; isRunning: boolean; };

export function TimerCircle({ secondsLeft, progress, icon, isRunning }: Props) {
  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const ss = String(secondsLeft % 60).padStart(2, '0');
  const dashOffset = CIRC * (1 - progress);

  return (
    <div style={{ position: 'relative', width: SIZE, height: SIZE }}>

      {/* SVG ring */}
      <svg
        width={SIZE} height={SIZE}
        style={{ position: 'absolute', inset: 0, transform: 'rotate(-90deg)' }}
      >
        <defs>
          <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%"   stopColor="#4F8EF7"/>
            <stop offset="100%" stopColor="#8B5CF6"/>
          </linearGradient>
        </defs>
        {/* Track */}
        <circle cx={SIZE/2} cy={SIZE/2} r={R}
          fill="none"
          stroke="rgba(255,255,255,0.05)"
          strokeWidth={TRACK_W}
        />
        {/* Progress */}
        <circle cx={SIZE/2} cy={SIZE/2} r={R}
          fill="none"
          stroke="url(#ringGrad)"
          strokeWidth={TRACK_W}
          strokeLinecap="round"
          strokeDasharray={CIRC}
          strokeDashoffset={dashOffset}
          style={{ transition: 'stroke-dashoffset 1s cubic-bezier(0.4,0,0.2,1)' }}
        />
      </svg>

      {/* Inner face */}
      <div style={{
        position: 'absolute',
        inset: TRACK_W * 3,
        borderRadius: '50%',
        background: 'var(--bg-raised)',
        border: '1px solid var(--border)',
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        animation: isRunning ? 'timerGlow 3s ease-in-out infinite' : 'none',
      }}>
        {/* Icon */}
        <div style={{ marginBottom: 10, opacity: 0.65 }}>
          <TaskIcon icon={icon} size={32} color="rgba(255,255,255,0.8)"/>
        </div>

        {/* Time display */}
        <div style={{
          fontSize: 54,
          fontWeight: 800,
          color: '#fff',
          letterSpacing: -1,
          lineHeight: 1,
          fontVariantNumeric: 'tabular-nums',
        }}>
          {mm}<span style={{ color: 'rgba(255,255,255,0.3)', margin: '0 1px' }}>:</span>{ss}
        </div>

        {/* Live indicator */}
        {isRunning && (
          <div style={{ marginTop: 12, display: 'flex', alignItems: 'center', gap: 5 }}>
            <div style={{
              width: 5, height: 5, borderRadius: '50%',
              background: '#4F8EF7',
              animation: 'pulse 1.4s ease-in-out infinite',
            }}/>
            <span style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-tertiary)', letterSpacing: 0.5 }}>LIVE</span>
          </div>
        )}
      </div>
    </div>
  );
}
