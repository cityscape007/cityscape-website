/* eslint-disable no-unused-vars */
/* eslint-disable react/jsx-props-no-spreading */

import MuiTimelineItem from '@mui/lab/TimelineItem';
import { Box, Button, Typography } from '@mui/material';
import { alpha, styled } from '@mui/material/styles';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import { makeStyles, withStyles } from '@mui/styles';
import { useEffect, useState } from 'react';
import { useInView } from 'react-intersection-observer';
import Concert from '../../../assets/images/concert.jpg';
import DJImage from '../../../assets/images/concert1.jpeg';
import UpcomingEvents from '../../../assets/images/concert2.jpeg';
import RoundSvg from '../../../assets/svgs/RoundSvg';
import AnimatedHeader from '../../atoms/AnimatedHeader';

const data = [
	{
		date: '2023-01-14T06:04:05Z',
		artists: [
			{
				name: 'Rock Fest',
				desc: 'Metal Band Concerts',
				price: '550/=',
				slogan: 'Bring Energy To Your Weekend',
				time: '8:00 PM',
			},
			{
				name: 'The Artsy Lens',
				desc: 'Photography Exhibition',
				price: '700/=',
				slogan: 'Explore The Nature',
				time: '10:00 AM',
			},
			{
				name: 'Big Grill',
				desc: 'A feast with unlimited amount of grilled meat',
				price: '1450/=',
				slogan: 'You are not gonna eat less',
				time: '2:00 PM',
			},
		],
	},
	{
		date: '2023-02-23T06:04:05Z',
		artists: [
			{
				name: 'Rock Fest',
				desc: 'Metal Band Concerts',
				price: '550/=',
				slogan: 'Bring Energy To Your Weekend',
				time: '8:00 PM',
			},
			{
				name: 'The Artsy Lens',
				desc: 'Photography Exhibition',
				price: '700/=',
				slogan: 'Explore The Nature',
				time: '10:00 AM',
			},
			{
				name: 'Big Grill',
				desc: 'A feast with unlimited amount of grilled meat',
				price: '1450/=',
				slogan: 'You are not gonna eat less',
				time: '2:00 PM',
			},
		],
	},
	{
		date: '2023-03-11T06:04:05Z',
		artists: [
			{
				name: 'Rock Fest',
				desc: 'Metal Band Concerts',
				price: '550/=',
				slogan: 'Bring Energy To Your Weekend',
				time: '8:00 PM',
			},
			{
				name: 'The Artsy Lens',
				desc: 'Photography Exhibition',
				price: '700/=',
				slogan: 'Explore The Nature',
				time: '10:00 AM',
			},
		],
	},
	{
		date: '2023-04-10T06:04:05Z',
		artists: [
			{
				name: 'Rock Fest',
				desc: 'Metal Band Concerts',
				price: '550/=',
				slogan: 'Bring Energy To Your Weekend',
				time: '8:00 PM',
			},
			{
				name: 'The Artsy Lens',
				desc: 'Photography Exhibition',
				price: '700/=',
				slogan: 'Explore The Nature',
				time: '10:00 AM',
			},
			{
				name: 'Big Grill',
				desc: 'A feast with unlimited amount of grilled meat',
				price: '1450/=',
				slogan: 'You are not gonna eat less',
				time: '2:00 PM',
			},
		],
	},
];

const TimelineItem = withStyles({
	missingOppositeContent: {
		'&:before': {
			display: 'none',
		},
	},
})(MuiTimelineItem);

const useStyles = makeStyles((theme) => ({
	styledHeader: {
		position: 'relative',
		display: 'inline-block',
		padding: '0 20px 20px 20px',
		'&:before': {
			content: '""',
			position: 'absolute',
			left: 0,
			bottom: 0,
			width: '100%',
			height: '2px',
			backgroundColor: theme.palette.primary.main,
		},
		'&:after': {
			content: '""',
			position: 'absolute',
			left: '50%',
			bottom: '-5px',
			width: '7px',
			height: '7px',
			backgroundColor: theme.palette.primary.main,
			outline: `2px solid ${theme.palette.primary.main}`,
			outlineOffset: '2px',
			transform: 'rotate(45deg) translateX(-50%)',
		},
	},
	eventsSection: {
		// backgroundImage: `radial-gradient(50% 50% at 50% 50%, rgba(13, 19, 21, 0.4) 0%, #1D1F22 100%)`,
		// backgroundColor: '#1D1F22',
		overflow: 'hidden',
		backgroundRepeat: 'no-repeat',
		backgroundPosition: 'center center',
		padding: theme.spacing(10),
		backgroundSize: 'cover',
		textAlign: 'center',
		backgroundAttachment: 'fixed',
		position: 'relative',
		'&:after': {
			position: 'absolute',
			content: '""',
			backgroundImage: `url(${UpcomingEvents})`,
			backgroundColor: '#1D1F22',
			width: '100%',
			height: '100%',
			top: 0,
			bottom: 0,
			left: 0,
			right: 0,
			backgroundAttachment: 'fixed',
			backgroundSize: 'cover',
			opacity: '0.1',
		},
		'&:before': {
			position: 'absolute',
			content: '""',
			// backgroundImage: `url(${PastaImage})`,
			backgroundColor: '#1D1F22',
			width: '100%',
			height: '100%',
			top: 0,
			bottom: 0,
			left: 0,
			right: 0,
			backgroundAttachment: 'fixed',
			backgroundSize: 'cover',
			opacity: '1',
		},
		'& > *': {
			position: 'relative',
			zIndex: '100',
		},
	},

	timeline: {},
	timeline__imgbtn: {
		display: 'flex',
		justifyContent: 'flex-end',
		alignItems: 'center',
		position: 'relative',
		padding: theme.spacing(2, 0),
	},
	timeline__image: {
		width: 80,
		height: 80,
		borderRadius: '50%',
		backgroundColor: 'red',
		display: 'flex',
		justifyContent: 'center',
		alignItems: 'center',
	},
	timeline__connectorbar: {
		width: '20px',
		height: '4px',
	},
	timeline__activeDot: {
		aspectRatio: '1',
		borderRadius: '50%',
		width: '10px',
	},

	card: {},
	card__details: {
		position: 'relative',
		padding: theme.spacing(0, 5),
		backgroundColor: '#121D20',
		textAlign: 'center',
		overflow: 'hidden',
		flex: 1,
	},
	card__details__slogan: {
		position: 'absolute',
		left: '0',
		right: '0',
		top: '50%',
		transform: 'translatey(-50%)',
		opacity: '1',
		fontWeight: 'bold',
	},
	card__details__priceTag: {
		position: 'absolute',
		width: '15rem',
		height: '15rem',
		padding: theme.spacing(4),
		backgroundColor: theme.palette.secondary.dark,
		borderRadius: '50%',
		top: '70%',
		left: '50%',
		transform: 'translateX(-50%)',
	},
}));

const StyledTabs = styled((props) => (
	<Tabs {...props} TabIndicatorProps={{ children: <span className="MuiTabs-indicatorSpan" /> }} />
))({
	'& .MuiTabs-indicator': {
		display: 'flex',
		justifyContent: 'center',
		backgroundColor: 'transparent',
	},
	'& .MuiTabs-indicatorSpan': {
		backgroundColor: 'transparent',
	},
});

const StyledTab = styled((props) => <Tab disableRipple {...props} />)(({ theme }) => ({
	textTransform: 'none',
	fontWeight: 'bold',
	fontSize: theme.typography.pxToRem(15),
	marginRight: theme.spacing(1),
	color: 'rgba(255, 255, 255, 0.5)',
	'&.Mui-selected': {
		color: '#fff',
		backgroundColor: alpha(theme.palette.primary.main, 0.5),
	},
	'&.Mui-focusVisible': {
		backgroundColor: 'white',
	},
}));

const TabPanel = (props) => {
	const { children, value, index, ...other } = props;

	return (
		<div
			role="tabpanel"
			hidden={value !== index}
			id={`simple-tabpanel-${index}`}
			aria-labelledby={`simple-tab-${index}`}
			{...other}
		>
			{value === index && <Box sx={{ p: 3 }}>{children}</Box>}
		</div>
	);
};

const UpacomingEvents = () => {
	const classes = useStyles();
	const { ref, inView } = useInView({
		threshold: 0.3,
	});
	const [value, setValue] = useState(0);
	const [selectedData, setSelectedData] = useState({});

	useEffect(() => {
		setValue(0);
		setSelectedData(data[0].artists[0]);
	}, []);

	const handleChange = (event, newValue) => {
		setValue(newValue);
		setSelectedData(data[newValue].artists[0]);
	};

	return (
		<Box className={classes.eventsSection} ref={ref}>
			<Box sx={{ position: 'absolute', top: '-20%', left: '50%', opacity: '0.2', transform: 'translateX(-50%)' }}>
				<RoundSvg />
			</Box>
			{/* <Typography
				fontStyle="italic"
				fontWeight="bold"
				variant="h6"
				sx={{ color: (theme) => theme.palette.primary.main, mb: 2 }}
			>
				Events
			</Typography> */}
			<AnimatedHeader inView={inView} label="Upcoming Events" />

			<StyledTabs centered value={value} onChange={handleChange} aria-label="styled tabs example">
				{data?.map((el) => (
					<StyledTab
						label={`${new Date(el.date).getDate()} ${new Date(el.date).toLocaleString('en-US', { month: 'short' })}`}
						key={el.date}
					/>
				))}
			</StyledTabs>
			<Box sx={{ padding: (theme) => theme.spacing(2, 10) }}>
				{data?.map((el, i) => (
					<TabPanel value={value} index={i}>
						<Box
							sx={{
								display: 'flex',

								// height: '20rem',
							}}
						>
							<Box
								sx={{
									width: '100%',
									display: 'flex',
									gap: 2,
									alignItems: 'center',
									justifyContent: 'center',
									flexWrap: 'wrap',
								}}
							>
								<Box
									sx={{
										display: 'flex',
										flexDirection: { xs: 'row', sm: 'column' },
										overflowY: { xs: 'scroll' },
										maxHeight: '20rem',
									}}
								>
									{el.artists.map((artist) => (
										<Box sx={{ display: 'flex' }} className={classes.timeline}>
											<Box className={classes.timeline__imgbtn}>
												<Button onClick={() => setSelectedData(artist)}>
													<img
														alt="name"
														src={DJImage}
														className={classes.timeline__image}
														style={{
															outline: artist.name === selectedData?.name ? '4px solid #C4AC86' : 'none',
															objectFit: 'cover',
														}}
													/>
												</Button>
												<Box
													className={classes.timeline__connectorbar}
													sx={{
														display: { xs: 'none', sm: 'block' },
														backgroundColor: artist.name === selectedData?.name ? alpha('#ffffff', 0.1) : 'transparent',
													}}
												/>
											</Box>
											<Box sx={{ display: { xs: 'none', sm: 'flex' }, flexDirection: 'column', alignItems: 'center' }}>
												<Box sx={{ flex: 1, width: '2px', bgcolor: alpha('#ffffff', 0.1) }} />
												<Box
													className={classes.timeline__activeDot}
													sx={{
														outline: (theme) => `5px solid ${alpha(theme.palette.primary.main, 0.1)}`,
														backgroundColor: (theme) =>
															artist.name === selectedData?.name ? 'primary.main' : `#4D4246`,
													}}
												/>
												<Box sx={{ flex: 1, width: '2px', bgcolor: alpha('#ffffff', 0.1) }} />
											</Box>
										</Box>
									))}
								</Box>
								<Box sx={{ display: 'flex', flex: '1 1 400px', flexWrap: 'wrap' }} className={classes.card}>
									<Box className={classes.card__details} sx={{ flex: 5 }}>
										<Box sx={{ position: 'relative', textAlign: 'center' }}>
											<Typography variant="h1" sx={{ opacity: '0.1', fontWeight: 'bold' }}>
												{`${new Date(el.date).getDate()} ${new Date(el.date).toLocaleString('en-US', {
													month: 'short',
												})}`}
											</Typography>
											<Typography variant="h4" fontWeight="bold" className={classes.card__details__slogan}>
												{selectedData?.slogan}
											</Typography>
										</Box>

										<Typography variant="h6">{selectedData?.desc}</Typography>

										<Typography variant="h6" sx={{ py: 4 }}>
											START AT {selectedData?.time}
										</Typography>

										<Box className={classes.card__details__priceTag}>
											<Typography variant="h4" fontWeight="bold">
												{selectedData?.price}
											</Typography>
											<Typography variant="h4">Entrance</Typography>
										</Box>
									</Box>
									<Box
										sx={{
											flex: '1 1 320px',
											background: `url(${Concert}) no-repeat`,
											aspectRatio: '1/1',
											backgroundSize: 'cover',
											overflow: 'hidden',
										}}
									>
										{/* <Box
											component="img"
											src={DJImage}
											alt="DJ"
											sx={{
												display: 'block',
												width: '100%',
												height: '100%',
												objectFit: 'cover',
												position: 'relative',
												'&:before': {
													content: '""',
													position: 'absolute',
													inset: 0,
													bgcolor: '#fff',
												},
											}}
										/> */}
									</Box>
									{/* <p>Hello</p> */}
								</Box>
								<Box />
							</Box>
						</Box>
					</TabPanel>
				))}
			</Box>
		</Box>
	);
};

export default UpacomingEvents;
