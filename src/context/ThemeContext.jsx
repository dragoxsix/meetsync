import { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext(null);

const THEMES = [
    { id: 'default', label: 'Neon Orange', color: '#ff6400' },
    { id: 'cyberpunk', label: 'Cyberpunk', color: '#6400ff' },
    { id: 'matrix', label: 'Matrix', color: '#00ff46' },
    { id: 'ocean', label: 'Ocean', color: '#00b4ff' },
    { id: 'crimson', label: 'Crimson', color: '#ff0050' },
];

export function ThemeProvider({ children }) {
    const [theme, setTheme] = useState(() => {
        return localStorage.getItem('meetsync-theme') || 'default';
    });

    useEffect(() => {
        const root = document.documentElement;
        if (theme === 'default') {
            root.removeAttribute('data-theme');
        } else {
            root.setAttribute('data-theme', theme);
        }
        localStorage.setItem('meetsync-theme', theme);
    }, [theme]);

    return (
        <ThemeContext.Provider value={{ theme, setTheme, THEMES }}>
            {children}
        </ThemeContext.Provider>
    );
}

export function useTheme() {
    const ctx = useContext(ThemeContext);
    if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
    return ctx;
}
