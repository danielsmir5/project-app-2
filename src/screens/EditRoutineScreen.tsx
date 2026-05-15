import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useStore } from '../store/useStore';
import type { Routine, Task } from '../store/useStore';
import { IconTrash, IconPlus, IconChevronUp, IconChevronDown, IconX, TaskIcon, TASK_ICON_MAP, EMOJI_FOR_KEY } from '../components/Icons';

const ALL_DAYS = ['א','ב','ג','ד','ה','ו','ש'];
const ICON_KEYS = Object.keys(TASK_ICON_MAP);
const PALETTE = ['#FFF8D6','#E8F5EE','#E8F2FB','#F0EBF9','#FCE4EC','#FFF0E6'];
const PALETTE_DARK_BG = ['rgba(245,200,66,0.15)','rgba(16,185,129,0.12)','rgba(79,142,247,0.12)','rgba(139,92,246,0.12)','rgba(240,98,146,0.12)','rgba(245,158,11,0.12)'];
const PALETTE_ACCENT   = ['#F5C842','#10B981','#4F8EF7','#8B5CF6','#F472B6','#F59E0B'];

const genId = () => Math.random().toString(36).substring(2, 9);

function SectionLabel({ children }: { children: string }) {
  return <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 1, textTransform: 'uppercase', color: 'var(--text-tertiary)', marginBottom: 10, marginTop: 24 }}>{children}</div>;
}

export function EditRoutineScreen() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { routines, addRoutine, updateRoutine, deleteRoutine } = useStore();
  const existing = id !== 'new' ? routines.find(r => r.id === id) : undefined;

  const [name, setName] = useState(existing?.name ?? '');
  const [startTime, setStartTime] = useState(existing?.startTime ?? '07:00');
  const [days, setDays] = useState<string[]>(existing?.days ?? ['א','ב','ג','ד','ה']);
  const [tasks, setTasks] = useState<Task[]>(existing?.tasks ?? []);
  const [colorIdx, setColorIdx] = useState(() => {
    if (!existing) return 0;
    return PALETTE.indexOf(existing.color);
  });
  const [showAdd, setShowAdd] = useState(false);
  const [newName, setNewName] = useState('');
  const [newDur, setNewDur] = useState('10');
  const [newIconKey, setNewIconKey] = useState('book');

  const toggleDay = (d: string) =>
    setDays(p => p.includes(d) ? p.filter(x => x !== d) : [...p, d]);

  const addTask = () => {
    if (!newName.trim()) return;
    const emoji = EMOJI_FOR_KEY[newIconKey] ?? '📚';
    setTasks([...tasks, { id: genId(), name: newName.trim(), durationMinutes: parseInt(newDur) || 10, icon: emoji }]);
    setNewName(''); setNewDur('10'); setNewIconKey('book'); setShowAdd(false);
  };

  const handleSave = () => {
    if (!name.trim()) { alert('הכנס שם לרוטינה'); return; }
    if (!tasks.length) { alert('הוסף לפחות משימה אחת'); return; }
    const r: Routine = { id: existing?.id ?? genId(), name: name.trim(), startTime, days, tasks, color: PALETTE[colorIdx] ?? PALETTE[0] };
    existing ? updateRoutine(r) : addRoutine(r);
    navigate('/');
  };

  const handleDelete = () => {
    if (confirm(`למחוק את "${name}"?`)) { deleteRoutine(id!); navigate('/'); }
  };

  const moveUp   = (i: number) => { if (i === 0) return; const a = [...tasks]; [a[i-1], a[i]] = [a[i], a[i-1]]; setTasks(a); };
  const moveDown = (i: number) => { if (i === tasks.length - 1) return; const a = [...tasks]; [a[i], a[i+1]] = [a[i+1], a[i]]; setTasks(a); };

  const totalMin = tasks.reduce((s, t) => s + t.durationMinutes, 0);
  const accentColor = PALETTE_ACCENT[colorIdx] ?? '#4F8EF7';

  return (
    <div className="screen" style={{ background: 'var(--bg-base)' }}>

      {/* ── Nav ── */}
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        padding: '18px 20px 16px',
        borderBottom: '1px solid var(--border)',
      }}>
        <button onClick={() => navigate('/')} style={{ background: 'none', border: 'none', fontSize: 14, color: 'var(--text-secondary)', cursor: 'pointer', fontFamily: 'var(--font)', fontWeight: 500 }}>
          ביטול
        </button>
        <span style={{ fontSize: 16, fontWeight: 700, color: 'var(--text-primary)' }}>
          {existing ? 'עריכת רוטינה' : 'רוטינה חדשה'}
        </span>
        <button onClick={handleSave} style={{ background: 'none', border: 'none', fontSize: 14, color: accentColor, cursor: 'pointer', fontFamily: 'var(--font)', fontWeight: 700 }}>
          שמור
        </button>
      </div>

      <div style={{ padding: '0 20px 60px' }}>
        <SectionLabel>שם הרוטינה</SectionLabel>
        <input value={name} onChange={e => setName(e.target.value)} placeholder="למשל: בוקר, אימון, לילה..."/>

        {/* Color swatches */}
        <SectionLabel>צבע</SectionLabel>
        <div style={{ display: 'flex', gap: 10 }}>
          {PALETTE_ACCENT.map((col, i) => (
            <div
              key={i} onClick={() => setColorIdx(i)}
              style={{
                width: 32, height: 32, borderRadius: '50%',
                background: PALETTE_DARK_BG[i],
                border: `2px solid ${colorIdx === i ? col : 'var(--border)'}`,
                cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                transition: 'transform 0.15s, border-color 0.15s',
                transform: colorIdx === i ? 'scale(1.15)' : 'scale(1)',
              }}
            >
              <div style={{ width: 10, height: 10, borderRadius: '50%', background: col }}/>
            </div>
          ))}
        </div>

        <SectionLabel>שעת התחלה</SectionLabel>
        <input value={startTime} onChange={e => setStartTime(e.target.value)} placeholder="07:00" style={{ width: 120 }}/>

        <SectionLabel>ימים</SectionLabel>
        <div style={{ display: 'flex', gap: 8 }}>
          {ALL_DAYS.map(d => (
            <button key={d} onClick={() => toggleDay(d)} style={{
              width: 36, height: 36, borderRadius: 'var(--r-full)', cursor: 'pointer',
              background: days.includes(d) ? accentColor : 'var(--bg-card)',
              color: days.includes(d) ? '#fff' : 'var(--text-tertiary)',
              border: `1px solid ${days.includes(d) ? accentColor : 'var(--border)'}`,
              fontSize: 13, fontWeight: 700, fontFamily: 'var(--font)',
              transition: 'all 0.15s',
            }}>{d}</button>
          ))}
        </div>

        {/* Tasks */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 24, marginBottom: 10 }}>
          <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: 1, textTransform: 'uppercase', color: 'var(--text-tertiary)' }}>משימות</span>
          <span style={{ fontSize: 12, color: 'var(--text-disabled)', fontWeight: 500 }}>
            {Math.floor(totalMin/60) > 0 ? `${Math.floor(totalMin/60)}ש ` : ''}{totalMin % 60}ד סה״כ
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {tasks.map((t, i) => (
            <div key={t.id} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              {/* Reorder */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <button onClick={() => moveUp(i)} disabled={i === 0} style={{
                  width: 26, height: 24, borderRadius: 6, background: 'var(--bg-card)',
                  border: '1px solid var(--border)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  opacity: i === 0 ? 0.3 : 1,
                }}>
                  <IconChevronUp size={13} color="var(--text-secondary)" strokeWidth={2.5}/>
                </button>
                <button onClick={() => moveDown(i)} disabled={i === tasks.length - 1} style={{
                  width: 26, height: 24, borderRadius: 6, background: 'var(--bg-card)',
                  border: '1px solid var(--border)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  opacity: i === tasks.length - 1 ? 0.3 : 1,
                }}>
                  <IconChevronDown size={13} color="var(--text-secondary)" strokeWidth={2.5}/>
                </button>
              </div>

              {/* Task row */}
              <div style={{
                flex: 1, background: 'var(--bg-card)', border: '1px solid var(--border)',
                borderRadius: 'var(--r-md)', padding: '11px 14px',
                display: 'flex', alignItems: 'center', gap: 12,
              }}>
                <div style={{
                  width: 36, height: 36, borderRadius: 'var(--r-sm)',
                  background: 'var(--bg-overlay)', border: '1px solid var(--border)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                }}>
                  <TaskIcon icon={t.icon} size={18} color="var(--text-secondary)"/>
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{t.name}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-tertiary)', marginTop: 1 }}>{t.durationMinutes} דקות</div>
                </div>
                <button onClick={() => setTasks(tasks.filter(x => x.id !== t.id))} style={{
                  width: 28, height: 28, borderRadius: 'var(--r-sm)',
                  background: 'var(--bg-overlay)', border: '1px solid var(--border)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', flexShrink: 0,
                }}>
                  <IconX size={12} color="var(--text-tertiary)" strokeWidth={2.5}/>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Add task button */}
        <button onClick={() => setShowAdd(true)} style={{
          width: '100%', padding: '13px 0', marginTop: 10,
          background: 'none', border: '1.5px dashed var(--border)',
          borderRadius: 'var(--r-md)', cursor: 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
          fontFamily: 'var(--font)', fontSize: 14, fontWeight: 600, color: 'var(--text-tertiary)',
          transition: 'border-color 0.15s',
        }}>
          <IconPlus size={16} color="var(--text-tertiary)" strokeWidth={2.5}/>
          הוסף משימה
        </button>

        {existing && (
          <button onClick={handleDelete} style={{
            width: '100%', marginTop: 32, padding: '14px 0',
            background: 'var(--red-dim)', border: '1px solid rgba(239,68,68,0.18)',
            borderRadius: 'var(--r-md)', cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
            fontFamily: 'var(--font)', fontSize: 14, fontWeight: 600, color: 'var(--red)',
          }}>
            <IconTrash size={15} color="var(--red)" strokeWidth={1.8}/>
            מחק רוטינה
          </button>
        )}
      </div>

      {/* ── Add Task Sheet ── */}
      {showAdd && (
        <div className="modal-overlay anim-slide-up" onClick={() => setShowAdd(false)}>
          <div className="modal-sheet" onClick={e => e.stopPropagation()}>
            <div className="modal-sheet-header"><div className="modal-handle"/></div>

            <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 20, paddingRight: 4 }}>משימה חדשה</div>

            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 1, textTransform: 'uppercase', color: 'var(--text-tertiary)', marginBottom: 8 }}>שם</div>
            <input value={newName} onChange={e => setNewName(e.target.value)} placeholder="למשל: קריאה, מקלחת..." autoFocus style={{ marginBottom: 16 }}/>

            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 1, textTransform: 'uppercase', color: 'var(--text-tertiary)', marginBottom: 8 }}>משך (דקות)</div>
            <input value={newDur} onChange={e => setNewDur(e.target.value)} type="number" min={1} style={{ width: 100, marginBottom: 16 }}/>

            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 1, textTransform: 'uppercase', color: 'var(--text-tertiary)', marginBottom: 12 }}>אייקון</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 24 }}>
              {ICON_KEYS.map(key => {
                const Comp = TASK_ICON_MAP[key];
                const on = newIconKey === key;
                return (
                  <button key={key} onClick={() => setNewIconKey(key)} style={{
                    width: 44, height: 44, borderRadius: 'var(--r-sm)', cursor: 'pointer',
                    background: on ? 'rgba(79,142,247,0.15)' : 'var(--bg-overlay)',
                    border: `1.5px solid ${on ? 'rgba(79,142,247,0.5)' : 'var(--border)'}`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    transition: 'all 0.12s',
                  }}>
                    <Comp size={20} color={on ? '#4F8EF7' : 'var(--text-secondary)'} strokeWidth={1.7}/>
                  </button>
                );
              })}
            </div>

            <button className="btn-primary" onClick={addTask}>הוסף משימה</button>
          </div>
        </div>
      )}
    </div>
  );
}
