/* eslint-disable no-unused-vars */
import { useTheme } from '@emotion/react';
import { TabContext, TabPanel } from '@mui/lab';
import { Box, Drawer, Tab, Tabs } from '@mui/material';
import MuiAppBar from '@mui/material/AppBar';
import { styled } from '@mui/material/styles';
import { makeStyles } from '@mui/styles';
import React, { Suspense, useEffect, useRef, useState } from 'react';
import { matchPath, useLocation } from 'react-router-dom';
import AgreementPaper from '../../pages/Dashboard/Agreement/AgreementPaper';
import MyOffer from '../../pages/Dashboard/Offer/MyOfferList';
import PendingSubscriptionPage from '../../pages/Dashboard/PendingSubscription/PendingSubscriptionPage';
import Wallet from '../../pages/Dashboard/Wallet/Wallet';
import ProfilePage from '../../pages/Profile/ProfilePage';
import routeConfig from '../../routes';
import routes from '../../routes/routes';
import Footer from './Footer';
import Header from './Header';
import SimpleHeader from './SimpleHeader';

const drawerWidth = 300;

const Main = styled('main', { shouldForwardProp: (prop) => prop !== 'open' })(
	({ theme, open }) => ({
		minHeight: '80vh',
		flexGrow: 1,
		overflow: 'hidden',
		transition: theme.transitions.create('margin', {
			easing: theme.transitions.easing.sharp,
			duration: theme.transitions.duration.leavingScreen,
		}),
		marginLeft: `-${drawerWidth}px`,
		...(open && {
			transition: theme.transitions.create('margin', {
				easing: theme.transitions.easing.easeOut,
				duration: theme.transitions.duration.enteringScreen,
			}),
			marginLeft: 0,
		}),
	})
);

const AppBar = styled(MuiAppBar, {
	shouldForwardProp: (prop) => prop !== 'open',
})(({ theme, open }) => ({
	transition: theme.transitions.create(['margin', 'width'], {
		easing: theme.transitions.easing.sharp,
		duration: theme.transitions.duration.leavingScreen,
	}),
	...(open && {
		width: `calc(100% - ${drawerWidth}px)`,
		marginLeft: `${drawerWidth}px`,
		transition: theme.transitions.create(['margin', 'width'], {
			easing: theme.transitions.easing.easeOut,
			duration: theme.transitions.duration.enteringScreen,
		}),
	}),
}));

const DrawerHeader = styled('div')(({ theme }) => ({
	display: 'flex',
	alignItems: 'center',
	padding: theme.spacing(0, 1),
	// necessary for content to be below app bar
	...theme.mixins.toolbar,
	justifyContent: 'flex-end',
}));

const useStyles = makeStyles(() => ({
	header: {
		position: 'absolute',
		top: 0,
		left: 0,
		right: 0,
		zIndex: 100,
	},
	main: {
		position: 'relative',
		zIndex: 1,
	},
}));

const BaseLayout = (props) => {
	const [state, setState] = useState(false);
	const [tab, setTab] = useState(0);
	const [offsetHeight, setOffsetHeight] = useState(0);
	const classes = useStyles();
	const theme = useTheme();
	const headerRef = useRef();
	const { pathname } = useLocation();
	const isAdminPath = matchPath('/dashboard/*', pathname);
	const [value, setValue] = React.useState('1');
	const inputRef = useRef();

	useEffect(() => {
		typeof window !== undefined
			? window.addEventListener('scroll', scrollHandler, true)
			: null;
		return () => {
			typeof window !== undefined
				? window.removeEventListener('scroll', scrollHandler, true)
				: null;
		};
	}, []);

	useEffect(() => {
		setOffsetHeight(headerRef?.current?.offsetHeight);
	}, []);

	const [open, setOpen] = React.useState(true);

	const scrollHandler = () => {
		console.log(inputRef.current.getBoundingClientRect().top);
		setTab(inputRef.current.getBoundingClientRect().top);
	};

	const ModalHandaler = () => {
		setState(!state);
	};

	const handleDrawerOpen = () => {
		setOpen(true);
	};

	const handleDrawerClose = () => {
		setOpen(false);
	};

	const handleChange = (event, newValue) => {
		setValue(newValue);
	};

	let view = (
		<>
			<Box style={{ position: 'fixed', width: '100%', zIndex: 100 }}>
				<SimpleHeader tab={tab} handleModal={ModalHandaler} />
				<Drawer
					// sx={{
					// 	width: drawerWidth,
					// 	flexShrink: 0,
					// 	'& .MuiDrawer-paper': {
					// 		width: drawerWidth,
					// 		boxSizing: 'border-box',
					// 	},
					// }}
					variant="temporary"
					anchor="left"
					open={state}
					ModalProps={{
						keepMounted: false,
					}}
					// anchor={'left'}
					// open={state}
					 onClose={ModalHandaler}
					// variant="persistent"
				>
					<Header handleModal={ModalHandaler} />
				</Drawer>
			</Box>

			<main ref={inputRef} className={classes.main}>
				<Suspense fallback={<div>Loading...</div>}>
					<Box sx={{ '& > *': { position: 'relative', zIndex: 10 } }}>
						{routeConfig(routes)}
					</Box>
				</Suspense>
			</main>
			<Box>
				<Footer />
			</Box>
		</>
	);

	if (isAdminPath !== null) {
		view = (
			<>
				<Box style={{ position: 'fixed', width: '100%', zIndex: 100 }}>
					<SimpleHeader tab={tab} handleModal={ModalHandaler} />
					<Drawer anchor={'left'} open={state} onClose={ModalHandaler}>
						<Header handleModal={ModalHandaler} />
					</Drawer>
				</Box>
				<Box
					sx={{ width: '100%', typography: 'body1', pt: 8 }}
					className="container"
					ref={inputRef}
				>
					<TabContext value={value}>
						<Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
							<Tabs
								value={value}
								onChange={handleChange}
								variant="scrollable"
								scrollButtons
								allowScrollButtonsMobile
								aria-label="scrollable force tabs example"
							>
								<Tab label="Dashboard" value="1" />
								<Tab label="Profile" value="2" />
								<Tab label="Pending Subscriptions" value="3" />
								{/* <Tab label="Reservation" value="4" /> */}
								<Tab label="My Offer" value="4" />
								<Tab label="Membership Agreement" value="5" />
							</Tabs>
						</Box>
						<TabPanel value="1">
							<Wallet />
						</TabPanel>
						<TabPanel value="2">
							<ProfilePage />
						</TabPanel>
						<TabPanel value="3">
							<PendingSubscriptionPage />
						</TabPanel>
						{/* <TabPanel value="4">
							<MakeReserveSection />
						</TabPanel> */}
						<TabPanel value="4">
							<MyOffer />
						</TabPanel>
						<TabPanel value="5">
							<AgreementPaper />
						</TabPanel>
					</TabContext>
				</Box>
				<Box>
					<Footer />
				</Box>
			</>
		);
	}

	return view;
};

export default BaseLayout;
