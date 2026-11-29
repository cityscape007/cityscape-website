// eslint-disable-next-line prettier/prettier
import {
	Button,
	Grid,
	Link,
	Menu,
	MenuItem
} from '@material-ui/core';
import CloseIcon from '@mui/icons-material/Close';
import { Typography } from '@mui/material';
import { styled } from '@mui/material/styles';
import Switch from '@mui/material/Switch';
// import DashboardIcon from '@mui/icons-material/Dashboard';
// import NavigationIcon from '@mui/icons-material/Navigation';
import React from 'react';
import { Link as RouterLink } from 'react-router-dom';
import appIcon from '../../assets/images/cityscapelifestyle_logo.png';
import useAuthToken from '../../hooks/useAuthToken';
import useTheme from '../../hooks/useTheme';
import { removeAuthToken } from '../../reducers/AuthReducer';
import Theme from '../atoms/Theme';
import { leftSideMenu } from './menuItems';

const settings = [
	// { name: 'Dashboard', url: '/dashboard' },
	{ name: 'Reservation', url: '/reservation' },
	// { name: 'KYC', url: '/kyc' },
];

const Header = (props) => {
	const { state: isAuthenticated, dispatch: authDispatcher } = useAuthToken();
	const { mode, toggleMode } = useTheme();
	const [windowSize, setWindowSize] = React.useState(1000);

	React.useEffect(() => {
		setWindowSize(window.innerWidth);
		window.addEventListener('resize', () => setWindowSize(window.innerWidth));
	}, []);
	console.log(mode);
	const MaterialUISwitch = styled(Switch)(({ theme }) => ({
		width: 62,
		height: 34,
		padding: 7,
		'& .MuiSwitch-switchBase': {
			margin: 1,
			padding: 0,
			transform: 'translateX(6px)',
			'&.Mui-checked': {
				color: '#fff',
				transform: 'translateX(22px)',
				'& .MuiSwitch-thumb:before': {
					backgroundImage: `url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" height="20" width="20" viewBox="0 0 20 20"><path fill="${encodeURIComponent(
						'#fff'
					)}" d="M4.2 2.5l-.7 1.8-1.8.7 1.8.7.7 1.8.6-1.8L6.7 5l-1.9-.7-.6-1.8zm15 8.3a6.7 6.7 0 11-6.6-6.6 5.8 5.8 0 006.6 6.6z"/></svg>')`,
				},
				'& + .MuiSwitch-track': {
					opacity: 1,
					backgroundColor:
						theme.palette.mode === 'dark' ? '#8796A5' : '#aab4be',
				},
			},
		},
		'& .MuiSwitch-thumb': {
			backgroundColor: theme.palette.mode === 'dark' ? '#003892' : '#001e3c',
			width: 32,
			height: 32,
			'&:before': {
				content: "''",
				position: 'absolute',
				width: '100%',
				height: '100%',
				left: 0,
				top: 0,
				backgroundRepeat: 'no-repeat',
				backgroundPosition: 'center',
				backgroundImage: `url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" height="20" width="20" viewBox="0 0 20 20"><path fill="${encodeURIComponent(
					'#fff'
				)}" d="M9.305 1.667V3.75h1.389V1.667h-1.39zm-4.707 1.95l-.982.982L5.09 6.072l.982-.982-1.473-1.473zm10.802 0L13.927 5.09l.982.982 1.473-1.473-.982-.982zM10 5.139a4.872 4.872 0 00-4.862 4.86A4.872 4.872 0 0010 14.862 4.872 4.872 0 0014.86 10 4.872 4.872 0 0010 5.139zm0 1.389A3.462 3.462 0 0113.471 10a3.462 3.462 0 01-3.473 3.472A3.462 3.462 0 016.527 10 3.462 3.462 0 0110 6.528zM1.665 9.305v1.39h2.083v-1.39H1.666zm14.583 0v1.39h2.084v-1.39h-2.084zM5.09 13.928L3.616 15.4l.982.982 1.473-1.473-.982-.982zm9.82 0l-.982.982 1.473 1.473.982-.982-1.473-1.473zM9.305 16.25v2.083h1.389V16.25h-1.39z"/></svg>')`,
			},
		},
		'& .MuiSwitch-track': {
			opacity: 1,
			backgroundColor: theme.palette.mode === 'dark' ? '#8796A5' : '#aab4be',
			borderRadius: 20 / 2,
		},
	}));

	const defaultUserImgUrl =
		localStorage.getItem('userImg') ||
		'./png-transparent-profile-logo-computer-icons-user-user-blue-heroes-logo-thumbnail.png';

	if (!localStorage.getItem('accessToken')) {
		authDispatcher(removeAuthToken());
	}

	const logout = () => {
		console.log('logout');
		// authDispatcher(removeAuthToken());
		// localStorage.removeItem('certificate');
		localStorage.clear();
		window.location = '/';
	};

	const femmecubatorLogo = (
		<Link href="/">
			<img
				src={appIcon}
				alt="sds"
				width={windowSize > 900 ? 240 : 200}
				height={windowSize > 900 ? 55 : 45}
				style={{
					marginBottom: '50px',
					marginRight: `${windowSize > 900 ? '60px' : '0px'}`,
				}}
			/>
		</Link>
	);

	const getMenuButtons = () =>
		leftSideMenu.map(({ title, href }) => (
			<Button
				style={{
					marginLeft: '0px',
					padding: 10,
					fontStyle: 'normal',
					fontSize: '12px',
					letterSpacing: '1.25px',
				}}
				{...{
					key: title,
					color: 'inherit',
					to: href,
					component: RouterLink,
					// className: menuButton,
				}}
				className="left-side-menu"
				onClick={props.modalHandle}
			>
				<Typography
					variant="p"
					sx={{
						fontSize: `${windowSize > 900 ? '12pt' : '10pt'}`,
						color: 'text.primary',
						fontWeight: 400,
						transition: 'all 500ms ease',
						transformOrigin: 'left',
						'&:hover': {
							transform: 'scale(1.3)',
						},
					}}
				>
					{title}
				</Typography>
			</Button>
		));

	const displayDesktop = () => (
		<div
			//className={toolbar}
			style={{
				flex: 'display',
				flexDirection: 'column',
				width: '100%',
				marginTop: '10px',
			}}
		>
			<Grid style={{ marginTop: '20px', marginBottom: '15px' }} container>
				<Grid item xs={6} md={10}>
					<Theme></Theme>
					{/* <MaterialUISwitch onClick={toggleMode} /> */}
				</Grid>
				<Grid item xs={6} md={2} style={{ alignSelf: 'end' }}>
					<CloseIcon
						onClick={props.handleModal}
						sx={{
							alignSelf: 'end',
							color: 'primary.basic',
							fontSize: 35,
							'&:hover': {
								transform: 'rotate(90deg)',
								transition: 'transform 500ms',
							},
							transform: 'rotate(0deg)',
							transition: 'transform 500ms',
						}}
					/>
				</Grid>
			</Grid>

			{/* <Box
				sx={{
					width: '100%',
					flex: 'display',
					flexDirection: 'row',
					justifyContent: 'space-around',
				}}
			>
				<Box sx={{ width: '10%' }}>
					<MaterialUISwitch onClick={() => {}} />
				</Box>

				<CloseIcon
					onClick={props.handleModal}
					sx={{
						width: '40%',
						color: 'primary.basic',
						fontSize: 35,
						'&:hover': {
							transform: 'rotate(90deg)',
							transition: 'transform 500ms',
						},
						transform: 'rotate(0deg)',
						transition: 'transform 500ms',
					}}
				/>
			</Box> */}
			{femmecubatorLogo}
			<div
				style={{
					display: 'flex ',
					flexDirection: 'column ',
					alignItems: 'start ',
					paddingLeft: '30px',
					position: 'relative ',
					justifyContent: 'start ',

				}}
			>
				{getMenuButtons()}
				{/* {isAuthenticated && (
					<Tooltip title="OPEN YOUR PROFILE">
						<IconButton sx={{ p: 0 }}>
							<Avatar alt="" src={defaultUserImgUrl} />
						</IconButton>
					</Tooltip>
				)} */}

				<Menu>
					{settings.map((setting) => (
						<MenuItem key={setting} onClick={props.handleDrawerClose}>
							<Link href={setting.url} onClick={props.handleDrawerClose}>
								<Typography
									variant="h6"
									sx={{ color: 'primary.basic', fontWeight: 400 }}
									onClick={props.handleModal}
								>
									{setting.name}
								</Typography>
							</Link>
						</MenuItem>
					))}
				</Menu>

				{!isAuthenticated && (
					<Button
						href="/registration"
						style={{
							alignSelf: 'start',
							color: '#fff',
							padding: 10,
							fontStyle: 'normal',
							fontSize: '12px',
							letterSpacing: '1.25px',
							fontWeight: '500',
						}}
						className="left-side-menu"
					>
						<Typography
							variant="p"
							sx={{
								fontSize: `${windowSize > 900 ? '12pt' : '10pt'}`,
								color: 'primary.basic',
								fontWeight: 400,
								transition: 'all 500ms ease',
								transformOrigin: 'left',
								'&:hover': {
									transform: 'scale(1.3)',
								},
							}}
						>
							Registration
						</Typography>
					</Button>
				)}

				{!isAuthenticated && (
					<Button
						className="left-side-menu"
						href="/login"
						style={{
							//marginLeft: '-60px',
							alignSelf: 'start',
							color: '#fff',
							padding: 10,
							fontStyle: 'normal',
							fontSize: '12px',
							letterSpacing: '1.25px',
							fontWeight: '500',
						}}
					>
						<Typography
							variant="p"
							sx={{
								fontSize: `${windowSize > 900 ? '12pt' : '10pt'}`,
								color: 'primary.basic',
								fontWeight: 400,
								transition: 'all 500ms ease',
								transformOrigin: 'left',
								'&:hover': {
									transform: 'scale(1.3)',
								},
							}}
						>
							Login
						</Typography>
					</Button>
				)}
			</div>
		</div>
	);
	return displayDesktop();
};
export default Header;
