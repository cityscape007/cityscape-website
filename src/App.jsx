import { CssBaseline } from '@mui/material';
import { BrowserRouter } from 'react-router-dom';
import 'slick-carousel/slick/slick-theme.css';
import 'slick-carousel/slick/slick.css';
import BaseLayout from './components/layouts/BaseLayout';
import { AuthProvider } from './contexts/AuthContext';
import { ErrorProvider } from './contexts/ErrorContext';
import { LoadingProvider } from './contexts/LoadingContext';
import { ThemeContextProvider } from './contexts/ThemeContext';
import CustomThemeProvider from './themes';

const App = () => (
	<>
		{/* prettier-ignore */}
		<ThemeContextProvider>
			<CustomThemeProvider>
				<LoadingProvider>
					<ErrorProvider>
						<AuthProvider>
							<CssBaseline />
							<BrowserRouter>
								<BaseLayout/>
							</BrowserRouter>
						</AuthProvider>
					</ErrorProvider>
				</LoadingProvider>
			</CustomThemeProvider>
		</ThemeContextProvider>
	</>
);

export default App;
