import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../store/useStore';
import { TimerCircle } from '../components/TimerCircle';
import { IconX, IconPlay, IconPause, IconSkipForward, TaskIcon } from '../components/Icons';

export function ActiveRoutineScreen() {
  const navigate = useNavigate();
  const { routines, activeRoutineId, activeTaskIndex, timerSecondsLeft, isRunning,
    pauseTimer, resumeTimer, nextTask, finishRoutine, tickTimer, resetRoutine } = useStore();

  const interval = useRef<number | null>(null);
  const routine = routines.find(r => r.id === activeRoutineId);
  const task = routine?.tasks[activeTaskIndex];

  useEffect(() => {
    if (isRunning) {
      interval.current = window.setInterval(tickTimer, 1000);
    } else {
      if (interval.current) clearInterval(interval.current);
    }
    return () => { if (interval.current) clearInterval(interval.current); };
  }, [isRunning]);

  const handleStop = () => { if (confirm('לעצור את הרוטינה?')) { resetRoutine(); navigate('/'); } };
  const handleFinish = () => { finishRoutine(); navigate('/'); };

  if (!routine || !task) {
    return (
      <div style={{ background: 'var(--bg-base)', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 32 }}>
        <div style={{ fontSize: 17, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 24 }}>אין רוטינה פעילה</div>
        <button className="btn-primary" style={{ width: 160 }} onClick={() => navigate('/')}>חזור לבית</button>
      </div>
    );
  }

  const totalSec = task.durationMinutes * 60;
  const progress = totalSec > 0 ? 1 - timerSecondsLeft / totalSec : 0;
  const overallPct = activeTaskIndex / routine.tasks.length;
  const isLast = activeTaskIndex === routine.tasks.length - 1;
  const nextTask_ = routine.tasks[activeTaskIndex + 1];

  return (
    <div style={{
      height: '100%', display: 'flex', flexDirection: 'column',
      background: 'var(--bg-base)', position: 'relative', overflow: 'hidden',
    }}>
      {/* Subtle gradient wash */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: '45%',
        background: 'radial-gradient(ellipse 80% 60% at 50% -5%, rgba(79,142,247,0.1) 0%, transparent 100%)',
        pointerEvents: 'none',
      }}/>

      {/* ── Nav ── */}
      <div style={{ padding: '16px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexShrink: 0, position: 'relative' }}>
        <button
          onClick={handleStop}
          style={{
            width: 36, height: 36, borderRadius: 'var(--r-sm)',
            background: 'var(--bg-card)', border: '1px solid var(--border)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
          }}
        >
          <IconX size={15} color="var(--text-secondary)" strokeWidth={2.2}/>
        </button>

        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--text-primary)' }}>{routine.name}</div>
          <div style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>{activeTaskIndex + 1} מתוך {routine.tasks.length}</div>
        </div>

        <div style={{ width: 36 }}/>
      </div>

      {/* ── Overall progress bar ── */}
      <div style={{ padding: '0 20px 20px', flexShrink: 0 }}>
        <div style={{ height: 3, background: 'var(--border)', borderRadius: 2, overflow: 'hidden' }}>
          <div style={{
            height: '100%', borderRadius: 2,
            background: 'linear-gradient(90deg, #4F8EF7, #8B5CF6)',
            width: `${overallPct * 100}%`,
            transition: 'width 0.6s cubic-bezier(0.4,0,0.2,1)',
          }}/>
        </div>
      </div>

      {/* ── Timer ── */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '0 20px', overflowY: 'auto', position: 'relative' }}>

        <TimerCircle secondsLeft={timerSecondsLeft} progress={progress} icon={task.icon} isRunning={isRunning}/>

        {/* Task name */}
        <div style={{ marginTop: 24, marginBottom: 6, textAlign: 'center' }}>
          <div style={{ fontSize: 22, fontWeight: 800, color: 'var(--text-primary)', letterSpacing: -0.5 }}>{task.name}</div>
          <div style={{ fontSize: 13, color: 'var(--text-tertiary)', marginTop: 3 }}>{task.durationMinutes} דקות</div>
        </div>

        {/* Dot progress */}
        <div style={{ display: 'flex', gap: 6, marginTop: 16, marginBottom: 28, direction: 'ltr' }}>
          {routine.tasks.map((_, i) => (
            <div key={i} style={{
              height: 5, borderRadius: 3,
              width: i === activeTaskIndex ? 20 : 5,
              background: i < activeTaskIndex
                ? '#10B981'
                : i === activeTaskIndex
                ? '#4F8EF7'
                : 'var(--border)',
              transition: 'all 0.35s cubic-bezier(0.4,0,0.2,1)',
            }}/>
          ))}
        </div>

        {/* Controls */}
        <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 24 }}>
          <button
            onClick={isRunning ? pauseTimer : resumeTimer}
            style={{
              width: 54, height: 54, borderRadius: 'var(--r-lg)',
              background: 'var(--bg-card)', border: '1px solid var(--border)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
              transition: 'all 0.15s',
            }}
          >
            {isRunning
              ? <IconPause size={20} color="var(--text-secondary)" strokeWidth={2}/>
              : <IconPlay  size={20} color="var(--text-secondary)" strokeWidth={2}/>
            }
          </button>

          <button
            onClick={isLast ? handleFinish : nextTask}
            style={{
              flex: 1, height: 54, borderRadius: 'var(--r-lg)',
              background: 'var(--accent)',
              border: 'none',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
              cursor: 'pointer',
              boxShadow: '0 4px 16px rgba(79,142,247,0.4)',
              fontSize: 15, fontWeight: 700, color: '#fff',
              fontFamily: 'var(--font)',
              transition: 'all 0.15s',
            }}
          >
            {isLast ? 'סיים' : 'הבא'}
            <IconSkipForward size={17} color="#fff" strokeWidth={2.2}/>
          </button>
        </div>

        {/* Next up card */}
        {nextTask_ && (
          <div style={{
            width: '100%',
            background: 'var(--bg-card)',
            border: '1px solid var(--border)',
            borderRadius: 'var(--r-md)',
            padding: '14px 16px',
            marginBottom: 8,
          }}>
            <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: 1, color: 'var(--text-disabled)', textTransform: 'uppercase', marginBottom: 10 }}>הבא בתור</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{
                width: 38, height: 38, borderRadius: 'var(--r-sm)',
                background: 'var(--bg-overlay)', border: '1px solid var(--border)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <TaskIcon icon={nextTask_.icon} size={18} color="var(--text-secondary)"/>
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-primary)' }}>{nextTask_.name}</div>
                <div style={{ fontSize: 12, color: 'var(--text-tertiary)', marginTop: 2 }}>{nextTask_.durationMinutes} דקות</div>
              </div>
            </div>
          </div>
        )}

        {isLast && (
          <div style={{
            width: '100%', background: 'var(--green-dim)', border: '1px solid rgba(16,185,129,0.2)',
            borderRadius: 'var(--r-md)', padding: '12px 16px', textAlign: 'center', marginBottom: 8,
          }}>
            <span style={{ fontSize: 13, fontWeight: 600, color: '#10B981' }}>זאת המשימה האחרונה 🎉</span>
          </div>
        )}
      </div>

      {/* ── Bottom CTA ── */}
      <div style={{ padding: '12px 20px 8px', flexShrink: 0, background: 'var(--bg-base)', borderTop: '1px solid var(--border)' }}>
        <button
          className="btn-primary"
          onClick={isLast ? handleFinish : nextTask}
        >
          {isLast ? 'סיים רוטינה' : 'המשימה הבאה'}
        </button>
      </div>
    </div>
  );
}
