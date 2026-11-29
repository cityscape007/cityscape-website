import { Box, Tab, Tabs, Typography } from '@mui/material';
import { makeStyles } from '@mui/styles';
import PropTypes from 'prop-types';
import { useState } from 'react';
import Slide1Image from '../../assets/gifs/banner_1.gif';
import OfferList from '../Dashboard/Offer/OfferList';
import StoreItems from './parts/StoreItems';
// const style = {};

const useStyles = makeStyles((theme) => ({
	icon: {
		fill: `${theme.palette.primary.main} !important`,
		borderRadius: 0,
	},
	color: {
		color: `${theme.palette.primary.main} !important`,
	},

	headerSection: {
		background: `url(${Slide1Image}) no-repeat`,
		backgroundSize: 'cover',
		padding: theme.spacing(20, 10),
		textAlign: 'center',
		// position: 'relative',
	},
	regFormSection: {
		padding: theme.spacing(20, 10),
		backgroundColor: '#1D1F22',
	},
	button: {
		color: '#fff !important',
		backgroundImage: `linear-gradient(90deg, #121D20 0%,#121D20 50%,${theme.palette.primary.main} 50%,${theme.palette.primary.main} 100%)`,
		backgroundSize: '200%',
		transition: 'background-position .3s cubic-bezier(.47, .1, 1, .63), color .2s linear !important',
		transitionDelay: '0.0s, 0.15s !important',
		borderRadius: '0 !important',
		padding: `${theme.spacing(0.5, 3)} !important`,
		'&:hover': {
			color: '#272838 !important',
			backgroundPosition: '-100% 100%',
		},
	},
	button__container: {
		border: `1px solid ${theme.palette.primary.main}`,
		display: 'inline-block',
		padding: theme.spacing(0.5),
	},
	modal: {
		position: 'absolute',
		top: '50%',
		left: '50%',
		transform: 'translate(-50%, -50%)',
		width: 400,
		backgroundColor: '#121D20',
		border: '2px solid #000',
		boxShadow: 24,
		padding: theme.spacing(4),
		textAlign: 'center',
	},
}));

const TabPanel = (props) => {
	const { children, value, index, ...other } = props;

	return (
		<div
			role="tabpanel"
			hidden={value !== index}
			id={`vertical-tabpanel-${index}`}
			aria-labelledby={`vertical-tab-${index}`}
			style={{ width: '100%' }}
			// eslint-disable-next-line react/jsx-props-no-spreading
			{...other}
		>
			{value === index && (
				<Box sx={{ p: 3 }}>
					<Typography>{children}</Typography>
				</Box>
			)}
		</div>
	);
};

TabPanel.propTypes = {
	// eslint-disable-next-line react/require-default-props
	children: PropTypes.node,
	index: PropTypes.number.isRequired,
	value: PropTypes.number.isRequired,
};
const StorePage = () => {
	const classes = useStyles();

	// const [value, setValue] = useState(1);
	const [tabIndex, settabIndex] = useState(0);
	const onTabChanged = (event, newValue) => {
		settabIndex(newValue);
	};

	return (
		<>
			<section className={classes.headerSection}>
				<Typography variant="h2" fontWeight="bolder" className={[classes.slide__slogan].join(' ')} sx={{ pt: 4 }}>
					Start your journey
				</Typography>
				<Typography
					variant="subtitle1"
					fontWeight="bolder"
					className={[classes.slide__slogan].join(' ')}
					sx={{ pt: 4 }}
				>
					Membership options below
				</Typography>
			</section>
			<Box textAlign="center" sx={{ pt: 4 }}>
				<Typography variant="subtitle1" fontWeight="bolder" className={[classes.slide__slogan].join(' ')}>
					Ready to begin?
				</Typography>
				<Typography variant="h3" fontWeight="bolder" className={[classes.slide__slogan].join(' ')} sx={{ pt: 4 }}>
					Choose a path that feels right for you
				</Typography>
				<Box
					sx={{
						pt: 4,
						display: 'flex',
						justifyContent: 'flex-end',
						alignItems: 'flex-end',
					}}
				/>
			</Box>
			{/* <Box
				className="container"
				sx={{
					pt: 4,
					display: 'flex',
					justifyContent: 'flex-end',
					alignItems: 'flex-end',
				}}
			>
				<Button variant="outlined" href="/create-services" sx={{ display: 'none' }}>
					Create Your own Service
				</Button>
			</Box> */}
			<TabPanel value={1} index={1}>
				<Box>
					<Box>
						<Tabs value={tabIndex} onChange={onTabChanged} aria-label="Vertical tabs example" centered>
							<Tab label="Default" />
							<Tab label="Marketplace" />
						</Tabs>
					</Box>
					<TabPanel value={tabIndex} index={0}>
						<StoreItems />
					</TabPanel>

					<TabPanel value={tabIndex} index={1}>
						<OfferList />
					</TabPanel>
				</Box>
			</TabPanel>
		</>
	);
};

export default StorePage;
