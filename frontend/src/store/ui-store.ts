import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import { STORAGE_KEYS } from '@/constants/storage-keys';

/**
 * Application-chrome state: the bits of UI that live outside any single route
 * and must survive navigation.
 *
 * Zustand rather than React context because this state is read by deeply
 * nested, unrelated components (header, sidebar, command palette). A context
 * re-renders its entire subtree on every change; a Zustand selector re-renders
 * only the components that read the field that actually changed.
 *
 * Server state does not belong here — that is TanStack Query's job. Mixing the
 * two is the most common way a client store turns into an unmaintainable
 * cache with no invalidation story.
 */

interface UiState {
  /** Collapses the dashboard sidebar to icons only. */
  isSidebarCollapsed: boolean;
  /** Controls the mobile navigation drawer. */
  isMobileNavOpen: boolean;
  /** Controls the global command palette. */
  isCommandPaletteOpen: boolean;
}

interface UiActions {
  toggleSidebar: () => void;
  setSidebarCollapsed: (collapsed: boolean) => void;
  setMobileNavOpen: (open: boolean) => void;
  setCommandPaletteOpen: (open: boolean) => void;
}

export type UiStore = UiState & UiActions;

const initialState: UiState = {
  isSidebarCollapsed: false,
  isMobileNavOpen: false,
  isCommandPaletteOpen: false,
};

export const useUiStore = create<UiStore>()(
  persist(
    (set) => ({
      ...initialState,

      toggleSidebar: () =>
        set((state) => ({ isSidebarCollapsed: !state.isSidebarCollapsed })),

      setSidebarCollapsed: (collapsed) => set({ isSidebarCollapsed: collapsed }),

      setMobileNavOpen: (open) => set({ isMobileNavOpen: open }),

      setCommandPaletteOpen: (open) => set({ isCommandPaletteOpen: open }),
    }),
    {
      name: STORAGE_KEYS.uiPreferences,
      storage: createJSONStorage(() => localStorage),
      // Only the durable preference is persisted. Restoring a half-open drawer
      // or command palette after a refresh would be surprising, not helpful.
      partialize: (state) => ({ isSidebarCollapsed: state.isSidebarCollapsed }),
    },
  ),
);
