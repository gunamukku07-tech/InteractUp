import React, { createContext, useCallback, useContext, useEffect } from 'react';

export type PastelThemeMode = 'pastel';

interface ThemeContextValue {
  theme: PastelThemeMode;
  isBreeze: boolean;
  toggleTheme: () => void;
  setTheme: (theme: PastelThemeMode) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', 'pastel');
    document.documentElement.classList.remove('dark');
    try {
      localStorage.removeItem('interactup_theme_mode_v1');
    } catch {
      // Ignore storage errors
    }
  }, []);

  const setTheme = useCallback(() => {}, []);
  const toggleTheme = useCallback(() => {}, []);

  return (
    <ThemeContext.Provider
      value={{
        theme: 'pastel',
        isBreeze: false,
        toggleTheme,
        setTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used inside a ThemeProvider');
  }
  return ctx;
}

export const ThemeSwitch: React.FC<{ compact?: boolean }> = () => null;
