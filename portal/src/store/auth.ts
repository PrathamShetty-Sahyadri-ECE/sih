import { create } from 'zustand';

export type UserRole = 'staff' | 'engineer' | 'admin';

type AuthState = {
  employeeId: string | null;
  role: UserRole | null;
  isLocked: boolean;
  failedAttempts: Record<string, number>;
  failedLog: { employeeId: string; timestamp: string }[];
  login: (employeeId: string, password: string, role: UserRole) => boolean;
  logout: () => void;
  unlock: (employeeId: string) => void;
};

const validUsers: Record<string, { password: string; role: UserRole }> = {
  '1001': { password: 'pass123', role: 'staff' },
  '2001': { password: 'eng123', role: 'engineer' },
  '9001': { password: 'admin123', role: 'admin' },
};

export const useAuth = create<AuthState>((set, get) => ({
  employeeId: null,
  role: null,
  isLocked: false,
  failedAttempts: {},
  failedLog: [
    { employeeId: '1001', timestamp: new Date(Date.now() - 86400000).toISOString() },
    { employeeId: '2001', timestamp: new Date(Date.now() - 3600000).toISOString() },
  ],
  login: (employeeId, password, role) => {
    const currentAttempts = get().failedAttempts[employeeId] || 0;
    if (currentAttempts >= 5) {
      set({ isLocked: true });
      return false;
    }

    const user = validUsers[employeeId];
    const ok = user && user.password === password && user.role === role;
    if (ok) {
      set({ employeeId, role, isLocked: false });
      return true;
    }

    const nextAttempts = currentAttempts + 1;
    const newLog = [
      { employeeId, timestamp: new Date().toISOString() },
      ...get().failedLog,
    ];
    set((state) => ({
      failedAttempts: { ...state.failedAttempts, [employeeId]: nextAttempts },
      isLocked: nextAttempts >= 5,
      failedLog: newLog,
    }));
    return false;
  },
  logout: () => set({ employeeId: null, role: null }),
  unlock: (employeeId) =>
    set((state) => {
      const { [employeeId]: _, ...rest } = state.failedAttempts;
      return { failedAttempts: rest, isLocked: false } as Partial<AuthState> as AuthState;
    }),
}));

