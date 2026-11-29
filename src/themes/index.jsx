import {
	createTheme,
	responsiveFontSizes,
	ThemeProvider
} from '@mui/material/styles';
import { useMemo } from 'react';
// import OpenSansCondBold from '../fonts/OpenSans-CondBold-webfont.woff';
// import OpenSansCondLight from '../fonts/OpenSans-CondLight-webfont.woff';
// import OpenSansCondLightItalic from '../fonts/OpenSans-CondLightItalic-webfont.woff';
import useTheme from '../hooks/useTheme';

const lightMode = {
	root: {},
	primary: {
		main: '#D48B68',
		dark: '#9C7C57',
		light: '#C4AC86',
	},
	secondary: {
		main: '#fff', //white
	},
	text: {
		primary: '#000',
		main: '#D48B68',
		dark: '#C7633B',
		light: '#F09571',
		white: '#fff',
		black: '#000',
	},
	background: {
		default1: '#fff',
		default2: '#faf3ef',
		default3: '#fcf9f7',
		
		//white
	},
	opacity_background: {
		primary: '#a1a1a1',
	},
	contrastThreshold: 3,
};

const darkMode = {
	root: {},
	primary: {
		main: '#D48B68',
		dark: '#C7633B',
		light: '#F09571',
		basic: 'white',
	},
	secondary: {
		main: '#161C24',
	},
	text: {
		// primary: '#f3f6f9',
		// secondary: '#969696',
		primary: '#fff',
		black: '#000',
		white: '#fff',
	},
	background: {
		default1: '#1D1F22',
		default2: '#292c30',
		default3: '#17181b',
	},
	opacity_background: {
		primary: '#2b2b2b',
	},
};

const getDesignsFromMode = (mode) => ({
	palette: {
		mode,
		...(mode === 'light' ? lightMode : darkMode),
	},
});

const CustomThemeProvider = ({ children }) => {
	const { mode } = useTheme();

	const themeObj = useMemo(
		() => ({
			...getDesignsFromMode(mode),
			typography: {
				// fontSize: 90,
				fontFamily: [
					// 'sans-serif',
					'Inter',
					'Montserrat',
					'Lato',
					'Poppins',
					'-apple-system',
					'Noto Sans',
					// 'Monospace',

					// 'open_sanscondensed',
					// '"Segoe UI"',
					// 'Roboto',
					// '"Helvetica Neue"',
					// 'Arial',
					'sans-serif',
					'"Apple Color Emoji"',
					'"Segoe UI Emoji"',
					'"Segoe UI Symbol"',
				].join(','),
				h3: {
					fontWeight: 100,
					// letterSpacing: 4,
				},
				h4: {
					letterSpacing: 4,
					fontWeight: 100,
				},
				h6: {
					letterSpacing: 4,
					fontWeight: 100,
				},
			},
		}),
		[mode]
	);

	let theme = createTheme(themeObj);
	theme = createTheme(theme, {
		// components: {
		// 	// === Host your own custom font like so ===
		// 	// MuiCssBaseline: {
		// 	// 	styleOverrides: `
		// 	// @font-face {
		// 	// 	font-family: 'open_sanscondensed';
		// 	// 	src: url(${OpenSansCondLight}) format('woff');
		// 	// 	font-weight: normal;
		// 	// 	font-style: normal;
		// 	// }
		// 	// @font-face {
		// 	// 	font-family: 'open_sanscondensed';
		// 	// 	src: url(${OpenSansCondLightItalic}) format('woff');
		// 	// 	font-weight: normal;
		// 	// 	font-style: italic;
		// 	// }
		// 	// @font-face {
		// 	// 	font-family: 'open_sanscondensed';
		// 	// 	src: url(${OpenSansCondBold}) format('woff');
		// 	// 	font-weight: bold;
		// 	// 	font-style: normal;
		// 	// }
		// 	// `,
		// 	// },
		// 	MuiTextField: {
		// 		styleOverrides: {
		// 			root: {
		// 				'& label.Mui-focused': {
		// 					color: theme.palette.secondary.main,
		// 				},
		// 				'&:hover fieldset': {
		// 					borderColor: theme.palette.secondary.main,
		// 				},
		// 				'&.Mui-focused fieldset': {
		// 					borderColor: theme.palette.secondary.main,
		// 				},
		// 				'& .MuiOutlinedInput-root': {
		// 					'& label': {
		// 						color: theme.palette.secondary.main,
		// 					},
		// 					'&:hover fieldset': {
		// 						borderColor: theme.palette.secondary.main,
		// 					},
		// 					'&.Mui-focused fieldset': {
		// 						borderColor: theme.palette.secondary.main,
		// 					},
		// 				},
		// 			},
		// 		},
		// 	},
		// MuiSelect: {
		// 	styleOverrides: {
		// 		root: {
		// 			'&:hover fieldset': {
		// 				borderColor: '#C4AC86 !important',
		// 			},
		// 			'&.Mui-focused fieldset': {
		// 				borderColor: '#C4AC86 !important',
		// 			},
		// 		},
		// 	},
		// },
		// },
	});

	theme = responsiveFontSizes(theme);

	return <ThemeProvider theme={theme}>{children}</ThemeProvider>;
};

export default CustomThemeProvider;
