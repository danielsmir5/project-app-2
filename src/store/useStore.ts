import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type Task = {
  id: string;
  name: string;
  durationMinutes: number;
  icon: string;
};

export type Routine = {
  id: string;
  name: string;
  startTime: string;
  days: string[];
  tasks: Task[];
  color: string;
};

export type CompletionRecord = {
  routineId: string;
  date: string;
  startTime: string;
  durationSeconds: number;
};

type AppState = {
  routines: Routine[];
  activeRoutineId: string | null;
  activeTaskIndex: number;
  timerSecondsLeft: number;
  isRunning: boolean;
  completions: CompletionRecord[];
  sessionStartTime: number | null;

  addRoutine: (r: Routine) => void;
  updateRoutine: (r: Routine) => void;
  deleteRoutine: (id: string) => void;
  startRoutine: (id: string) => void;
  pauseTimer: () => void;
  resumeTimer: () => void;
  nextTask: () => void;
  finishRoutine: () => void;
  tickTimer: () => void;
  resetRoutine: () => void;
};

const genId = () => Math.random().toString(36).substring(2, 9);

const defaultRoutines: Routine[] = [
  {
    id: '1',
    name: 'בוקר',
    startTime: '06:00',
    days: ['א', 'ב', 'ג', 'ד', 'ה'],
    color: '#FFF8D6',
    tasks: [
      { id: 't1', name: 'קימה', durationMinutes: 5, icon: '🛏️' },
      { id: 't2', name: 'קפה בוקר', durationMinutes: 10, icon: '☕' },
      { id: 't3', name: 'מקלחת', durationMinutes: 15, icon: '🚿' },
      { id: 't4', name: 'ארוחת בוקר', durationMinutes: 15, icon: '🥗' },
      { id: 't5', name: 'קריאה', durationMinutes: 20, icon: '📚' },
    ],
  },
  {
    id: '2',
    name: 'אימון',
    startTime: '07:00',
    days: ['א', 'ג', 'ה'],
    color: '#E8F5EE',
    tasks: [
      { id: 't6', name: 'חימום', durationMinutes: 10, icon: '🔥' },
      { id: 't7', name: 'כוח', durationMinutes: 30, icon: '💪' },
      { id: 't8', name: 'קרדיו', durationMinutes: 20, icon: '🏃' },
      { id: 't9', name: 'מתיחות', durationMinutes: 10, icon: '🧘' },
    ],
  },
  {
    id: '3',
    name: 'לילה',
    startTime: '22:00',
    days: ['א', 'ב', 'ג', 'ד', 'ה', 'ו', 'ש'],
    color: '#F0EBF9',
    tasks: [
      { id: 't10', name: 'מקלחת', durationMinutes: 15, icon: '🚿' },
      { id: 't11', name: 'קריאה', durationMinutes: 30, icon: '📖' },
      { id: 't12', name: 'מדיטציה', durationMinutes: 10, icon: '🧘' },
    ],
  },
];

export const useStore = create<AppState>()(
  persist(
    (set, get) => ({
      routines: defaultRoutines,
      activeRoutineId: null,
      activeTaskIndex: 0,
      timerSecondsLeft: 0,
      isRunning: false,
      completions: [],
      sessionStartTime: null,

      addRoutine: (r) => set((s) => ({ routines: [...s.routines, r] })),
      updateRoutine: (r) =>
        set((s) => ({ routines: s.routines.map((x) => (x.id === r.id ? r : x)) })),
      deleteRoutine: (id) =>
        set((s) => ({ routines: s.routines.filter((x) => x.id !== id) })),

      startRoutine: (id) => {
        const routine = get().routines.find((r) => r.id === id);
        if (!routine?.tasks.length) return;
        set({
          activeRoutineId: id,
          activeTaskIndex: 0,
          timerSecondsLeft: routine.tasks[0].durationMinutes * 60,
          isRunning: true,
          sessionStartTime: Date.now(),
        });
      },

      pauseTimer: () => set({ isRunning: false }),
      resumeTimer: () => set({ isRunning: true }),

      nextTask: () => {
        const { activeRoutineId, activeTaskIndex, routines } = get();
        const routine = routines.find((r) => r.id === activeRoutineId);
        if (!routine) return;
        const next = activeTaskIndex + 1;
        if (next >= routine.tasks.length) {
          get().finishRoutine();
        } else {
          set({
            activeTaskIndex: next,
            timerSecondsLeft: routine.tasks[next].durationMinutes * 60,
            isRunning: true,
          });
        }
      },

      finishRoutine: () => {
        const { activeRoutineId, sessionStartTime, completions } = get();
        if (!activeRoutineId) return;
        const now = Date.now();
        const dateStr = new Date(now).toISOString().split('T')[0];
        const startStr = sessionStartTime
          ? new Date(sessionStartTime).toTimeString().slice(0, 5)
          : '';
        set({
          activeRoutineId: null,
          activeTaskIndex: 0,
          timerSecondsLeft: 0,
          isRunning: false,
          sessionStartTime: null,
          completions: [
            ...completions,
            {
              routineId: activeRoutineId,
              date: dateStr,
              startTime: startStr,
              durationSeconds: sessionStartTime
                ? Math.floor((now - sessionStartTime) / 1000)
                : 0,
            },
          ],
        });
      },

      tickTimer: () => {
        const { timerSecondsLeft, isRunning } = get();
        if (!isRunning) return;
        if (timerSecondsLeft <= 0) {
          get().nextTask();
        } else {
          set({ timerSecondsLeft: timerSecondsLeft - 1 });
        }
      },

      resetRoutine: () =>
        set({
          activeRoutineId: null,
          activeTaskIndex: 0,
          timerSecondsLeft: 0,
          isRunning: false,
          sessionStartTime: null,
        }),
    }),
    { name: 'routine-app-storage' }
  )
);
