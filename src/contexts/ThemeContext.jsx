import { createContext, useEffect, useMemo, useState } from 'react';

export const ThemeContext = createContext();

export const ThemeContextProvider = ({ children = null }) => {
	console.log(localStorage.getItem('mode'));
	if (localStorage.getItem('mode') == null) {
		localStorage.setItem('mode', 'dark');
	}
	const [mode, setMode] = useState(() => localStorage.getItem('mode'));

	// eslint-disable-next-line react-hooks/exhaustive-deps
	const toggleMode = () => setMode(mode === 'dark' ? 'light' : 'dark');

	useEffect(() => {
		localStorage.setItem('mode', mode);
		if (mode === 'dark') {
			document.documentElement.classList.add('dark');
		} else {
			document.documentElement.classList.remove('dark');
		}
	}, [mode]);

	// eslint-disable-next-line react/jsx-no-constructed-context-values
	const value = useMemo(() => ({ mode, toggleMode }), [mode, toggleMode]);

	return (
		<ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
	);
};
