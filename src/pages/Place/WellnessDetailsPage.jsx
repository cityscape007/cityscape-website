/* eslint-disable react/no-unknown-property */
/* eslint-disable no-unused-vars */
/* eslint-disable react/jsx-props-no-spreading */
import AddLocationIcon from '@mui/icons-material/AddLocation';
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import CallIcon from '@mui/icons-material/Call';
import EmailIcon from '@mui/icons-material/Email';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import FacebookIcon from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';
import StarRateIcon from '@mui/icons-material/StarRate';
import TwitterIcon from '@mui/icons-material/Twitter';

import {
	Accordion,
	AccordionDetails,
	AccordionSummary,
	Alert,
	Avatar,
	Box,
	Button,
	Card,
	CardActionArea,
	CardContent,
	CardMedia,
	Divider,
	Grid,
	IconButton,
	LinearProgress,
	Link,
	Paper,
	Stack,
	Table,
	TableBody,
	TableCell,
	TableContainer,
	TableHead,
	TableRow,
	// eslint-disable-next-line prettier/prettier
	Typography
} from '@mui/material';

import Rating from '@mui/material/Rating';
import { styled } from '@mui/material/styles';
import { makeStyles } from '@mui/styles';
import { format } from 'date-fns';
import { useEffect, useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { useNavigate, useParams } from 'react-router-dom';
import Slider from 'react-slick';
import { methods, zoneUrls } from '../../apis/urls';
import useAxios from '../../apis/useAxios';
import MenuSection from '../../components/layouts/homepage/MenuSection';

import OffersSection from './OffersSection';
import Reserve from './Reserve';
import SignatureDishSection from './SignatureDishSection';

const useStyles = makeStyles((theme) => ({
	section: {
		position: 'relative',
		padding: theme.spacing(10, 10),
		// background: 'red',
	},
	headerSection: {
		backgroundSize: 'cover',
		padding: theme.spacing(20, 10),
		textAlign: 'center',
		// position: 'relative',
	},
}));

const SampleNextArrow = (props) => {
	const { className, style, onClick } = props;
	return (
		<ArrowForwardIosIcon
			className={className}
			sx={{
				...style,
				display: 'block',
				color: 'black',
				background: 'white',
				opacity: 0.2,
				height: '40px',
				width: '40px',
				padding: '10px',
				borderRadius: '30px',
				'&:hover': {
					opacity: 1,
					background: 'transparent',
					color: 'white',
				},
			}}
			onClick={onClick}
		/>
	);
};

const SamplePrevArrow = (props) => {
	const { className, style, onClick } = props;
	return (
		<ArrowBackIosNewIcon
			className={className}
			sx={{
				...style,
				display: 'block',
				color: 'black',
				background: 'white',
				opacity: 0.2,
				height: '40px',
				width: '40px',
				padding: '10px',
				borderRadius: '30px',
				marginLeft: '32px',
				'&:hover': {
					opacity: 1,
					background: 'transparent',
					color: 'white',
				},
			}}
			onClick={onClick}
		/>
	);
};

const settings = {
	dots: false,
	infinite: true,
	speed: 300,
	slidesToShow: 3,
	slidesToScroll: 1,
	responsive: [
		{
			breakpoint: 1024,
			settings: {
				slidesToShow: 3,
				slidesToScroll: 3,
				infinite: true,
				dots: true,
			},
		},
		{
			breakpoint: 600,
			settings: {
				slidesToShow: 2,
				slidesToScroll: 2,
			},
		},
		{
			breakpoint: 480,
			settings: {
				slidesToShow: 1,
				slidesToScroll: 1,
			},
		},
	],
	loopIfEqual: false,
	verticalSwiping: true,
	centerMode: true,
	dotsClass: 'slick-dots slick-thumb',
	appendDots: (dots) => <ul style={{ bottom: '-50px' }}>{dots}</ul>,
	customPaging: (i) => <div style={{ textAlign: 'center' }}>{i + 1}</div>,
	nextArrow: <SampleNextArrow />,
	prevArrow: <SamplePrevArrow />,
};
const placeChefSettings = {
	dots: false,
	infinite: true,
	speed: 300,
	slidesToShow: 2,
	slidesToScroll: 1,
	loopIfEqual: false,
	verticalSwiping: true,
	centerMode: true,
	dotsClass: 'slick-dots slick-thumb',
	appendDots: (dots) => <ul style={{ bottom: '-50px' }}>{dots}</ul>,
	customPaging: (i) => <div style={{ textAlign: 'center' }}>{i + 1}</div>,
	nextArrow: <SampleNextArrow />,
	prevArrow: <SamplePrevArrow />,
};

const StyledRating = styled(Rating)({
	'& .MuiRating-iconFilled': {
		color: '#ff6d75',
	},
	'& .MuiRating-iconHover': {
		color: '#ff3d47',
	},
});

const WellnessDetailsPage = () => {
	const classes = useStyles();
	const [place, setPlace] = useState({});
	const [showFullAccolades, setShowFullAccolades] = useState(false);
	const { loading, requestToServerWith, error: requestError } = useAxios();
	const [placeReviewsAvg, setPlaceReviewsAvg] = useState(0);
	const navigateTo = useNavigate();
	const params = useParams();

	const { id } = params;
	const [bannerUrl, setBannerUrl] = useState('');
	const { ref, inView } = useInView({
		threshold: 1,
	});

	const events = [
		{
			time: '8:00 am',
			day: 'Monday',
			name: 'Gentle Flow',
			instructor: 'Paul Hill',
		},
		{
			time: '8:00 am',
			day: 'Tuesday',
			name: 'Meditation',
			instructor: 'Jane Brown',
		},
		{
			time: '8:00 am',
			day: 'Wednesday',
			name: 'Pranayama',
			instructor: 'Daniel Craig',
		},
		{
			time: '8:00 am',
			day: 'Saturday',
			name: 'Restorative',
			instructor: 'David Richards',
		},
		{
			time: '9:00 am',
			day: 'Monday',
			name: 'Dynamic Move',
			instructor: 'Logan Park',
		},
		{
			time: '9:00 am',
			day: 'Wednesday',
			name: 'Body Union',
			instructor: 'Mariam Ness',
		},
		{
			time: '9:00 am',
			day: 'Friday',
			name: 'Breath Exercises',
			instructor: 'Lila Rhodes',
		},
		{
			time: '9:00 am',
			day: 'Saturday',
			name: 'Gentle Flow',
			instructor: 'Paul Hill',
		},
		{
			time: '9:00 am',
			day: 'Sunday',
			name: 'Flow Agility',
			instructor: 'Katharine Barnes',
		},
		{
			time: '10:00 am',
			day: 'Monday',
			name: 'Restorative',
			instructor: 'David Richards',
		},
		{
			time: '10:00 am',
			day: 'Tuesday',
			name: 'Breath Exercises',
			instructor: 'Lila Rhodes',
		},
		{
			time: '10:00 am',
			day: 'Wednesday',
			name: 'Samadhi',
			instructor: 'Marion Miller',
		},
		{
			time: '10:00 am',
			day: 'Sunday',
			name: 'Meditation',
			instructor: 'Jane Brown',
		},
		{
			time: '11:00 am',
			day: 'Tuesday',
			name: 'Flow Agility',
			instructor: 'Katharine Barnes',
		},
		{
			time: '11:00 am',
			day: 'Friday',
			name: 'Dynamic Move',
			instructor: 'Logan Park',
		},
		{
			time: '11:00 am',
			day: 'Saturday',
			name: 'Dynamic Move',
			instructor: 'Logan Park',
		},
		{
			time: '12:00 pm',
			day: 'Friday',
			name: 'Dharana',
			instructor: 'Adrian Holmes',
		},
		{
			time: '12:00 pm',
			day: 'Sunday',
			name: 'Meditation',
			instructor: 'Jane Brown',
		},
		{
			time: '1:00 pm',
			day: 'Wednesday',
			name: 'Pranayama',
			instructor: 'Daniel Craig',
		},
		{
			time: '1:00 pm',
			day: 'Saturday',
			name: 'Pranayama',
			instructor: 'Daniel Craig',
		},
		{
			time: '2:00 pm',
			day: 'Monday',
			name: 'Bikram Yoga',
			instructor: 'Jesse Willis',
		},
	];
	const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Friday', 'Saturday', 'Sunday'];
	const services = [
		{
			category: 'DJ Yoga Trainer',
			title: 'Ardha Chakrasana',
			image: 'https://yoge-demo.pbminfotech.com/demo2/wp-content/uploads/sites/3/2023/08/service-img-07.jpg',
			link: 'https://yoge-demo.pbminfotech.com/demo2/service/ardha-chakrasana/',
			icon: 'https://yoge-demo.pbminfotech.com/demo2/wp-content/uploads/sites/3/2023/10/favicon.png',
		},
		{
			category: 'Mantra Yoga Trainer',
			title: 'Baddha Konasana',
			image: 'https://yoge-demo.pbminfotech.com/demo2/wp-content/uploads/sites/3/2023/08/service-img-06.jpg',
			link: 'https://yoge-demo.pbminfotech.com/demo2/service/baddha-konasana/',
			icon: 'https://yoge-demo.pbminfotech.com/demo2/wp-content/uploads/sites/3/2023/10/favicon.png',
		},
		{
			category: 'DJ Yoga Trainer',
			title: 'Ashtanga Namaskara',
			image: 'https://yoge-demo.pbminfotech.com/demo2/wp-content/uploads/sites/3/2023/08/service-img-03.jpg',
			link: 'https://yoge-demo.pbminfotech.com/demo2/service/ashtanga-namaskara/',
			icon: 'https://yoge-demo.pbminfotech.com/demo2/wp-content/uploads/sites/3/2023/10/favicon.png',
		},
		{
			category: 'Astanga Yoga Trainer',
			title: 'Urdhva Hastasana',
			image: 'https://yoge-demo.pbminfotech.com/demo2/wp-content/uploads/sites/3/2023/08/service-img-04.jpg',
			link: 'https://yoge-demo.pbminfotech.com/demo2/service/urdhva-hastasana/',
			icon: 'https://yoge-demo.pbminfotech.com/demo2/wp-content/uploads/sites/3/2023/10/favicon.png',
		},
		{
			category: 'Astanga Yoga Trainer',
			title: 'Ardha Uttanasana',
			image: 'https://yoge-demo.pbminfotech.com/demo2/wp-content/uploads/sites/3/2023/08/service-img-05.jpg',
			link: 'https://yoge-demo.pbminfotech.com/demo2/service/ardha-uttanasana/',
			icon: 'https://yoge-demo.pbminfotech.com/demo2/wp-content/uploads/sites/3/2023/10/favicon.png',
		},
		{
			category: 'DJ Yoga Trainer',
			title: 'Viparita Virabhadrasana',
			image: 'https://yoge-demo.pbminfotech.com/demo2/wp-content/uploads/sites/3/2023/08/service-img-09.jpg',
			link: 'https://yoge-demo.pbminfotech.com/demo2/service/viparita-virabhadrasana/',
			icon: 'https://yoge-demo.pbminfotech.com/demo2/wp-content/uploads/sites/3/2023/10/favicon.png',
		},
	];

	const [expanded, setExpanded] = useState('panel1');

	const handleChange = (panel) => (event, newExpanded) => {
		setExpanded(newExpanded ? panel : false);
	};
	useEffect(() => {
		console.log(id);
		const fetchData = async () => {
			const response = await requestToServerWith({
				url: `${zoneUrls.placedetails}/?placeId=${id}`,
				method: methods.GET,
			});
			const placeData = response.data.data;
			setPlace(placeData || []);
			let total = 0;
			// eslint-disable-next-line no-plusplus
			for (let i = 0; i < placeData.placeReview.length; i++) {
				total += placeData.placeReview[i].rating;
			}
			const avg = total / placeData.placeReview.length;
			setPlaceReviewsAvg(avg);
			console.log(response?.data?.data);
			setBannerUrl(response?.data?.data?.placeImage.filter((x) => x.isFeatured)[0]?.imagePath || '');
		};
		fetchData();
	}, [requestToServerWith, setPlace, id]);
	console.log(place);
	return (
		<Box>
			{!loading && !requestError ? (
				<Box>
					<Box
						className={[classes.headerSection].join(' ')}
						sx={{
							background: `linear-gradient(0deg, rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url(${bannerUrl})`,
							backgroundSize: 'cover',
						}}
					>
						<Typography
							variant="h2"
							fontWeight="bolder"
							className={[classes.slide__slogan].join(' ')}
							sx={{
								pt: 4,
								fontSize: {
									lg: 65,
									md: 30,
									sm: 25,
									xs: 20,
								},
								textTransform: 'uppercase',
							}}
						>
							{place?.placeDetail?.name}
						</Typography>
					</Box>
					<Box className="container">
						<Typography variant="h3" component="h3">
							{place.title}
						</Typography>
						<Grid container>
							<Grid item xs={12} md={8} sx={{ pr: 2 }}>
								<Box>
									<Box sx={{ pt: 5 }}>
										<Typography variant="h2"> {place?.placeDetail?.name}</Typography>
									</Box>
									<Grid container>
										{place.placeCuisine?.map((cuisine, i, row) => (
											<Grid item>
												<Stack direction="row" alignItems="center" gap={1} sx={{ pt: 2 }}>
													<Box
														component="img"
														src={cuisine.icon}
														sx={{
															objectFit: 'cover',
															width: '28px',
															height: '28px',
															transition: 'transform 0.5s',
															cursor: 'pointer',
															'&:hover': { transform: 'scale(1.2)' },
														}}
														alt={cuisine.icon}
														loading="lazy"
													/>
													<Typography variant="subtitle2">
														<Typography variant="caption" gutterBottom sx={{ fontSize: 14 }}>
															{cuisine.title} {i + 1 === row.length ? '  ' : '   |  '}
														</Typography>
													</Typography>
												</Stack>
											</Grid>
										))}
									</Grid>
									<Paper elevation={0} sx={{ pt: 3 }}>
										<Alert severity="error" sx={{ pb: 2 }}>
											<Typography variant="h6">Notice</Typography>
											{place.placeNotification?.map((notification, i, row) => (
												<Box>
													<Typography
														variant="subtitle1"
														dangerouslySetInnerHTML={{
															__html: notification.title,
														}}
													/>
													<Typography
														variant="caption"
														letterSpacing={1}
														dangerouslySetInnerHTML={{
															__html: notification.shortDescription,
														}}
													/>
												</Box>
											))}
										</Alert>
									</Paper>

									<Box sx={{ pt: 3, pb: 4 }}>
										<Typography
											variant="subtitle1"
											dangerouslySetInnerHTML={{
												__html: place.placeDetail?.shortDescription,
											}}
										/>
									</Box>
									<Card
										sx={{
											display: 'flex',
											flexDirection: 'column',
											alignItems: 'center',
											pt: 1,
											pb: 1,
											backgroundColor: (theme) => `${theme.palette.primary.main} !important`,
										}}
									>
										<Grid container xs={12}>
											<Grid
												xs={1}
												sx={{
													display: 'flex',
													flexDirection: 'row',
													alignItems: 'center',
													alignContent: 'center',
												}}
											>
												<img src="./Mughlai%20cuisine.webp" alt="ss" height={50} />
											</Grid>
											<Grid item xs={11}>
												<Card sx={{ px: 5, py: 5, mr: 1 }}>
													<Grid container xs={12}>
														<Grid item xs={9}>
															<Typography variant="h6" component="h6">
																Earn 10% instant Reward Dollars
															</Typography>
															<Typography variant="subtitle2">
																Redeem them with your Cityscape Lifestyle Rewards membership
															</Typography>
														</Grid>
														<Grid
															item
															xs={3}
															sx={{
																display: 'flex',
																flexDirection: 'row',
																alignItems: 'center',
																alignContent: 'center',
															}}
														>
															<Button
																type="submit"
																variant="contained"
																className={classes.button}
																onClick={() => navigateTo(`/login`)}
															>
																sign up
															</Button>
														</Grid>
													</Grid>
												</Card>
											</Grid>
										</Grid>
									</Card>
									<Box sx={{ pt: 4 }}>
										<Typography
											className="textown"
											variant="body2"
											align="justify"
											letterSpacing={1}
											dangerouslySetInnerHTML={{
												__html: place.placeDetail?.longDescription,
											}}
										/>
									</Box>
									<Box sx={{ pt: 3 }}>
										<Box
											ref={ref}
											sx={{
												display: 'flex',
												justifyContent: 'center',
												alignItems: 'center',
											}}
										>
											<Typography variant="h5">Accolades</Typography>
										</Box>

										{place.placeAward?.slice(0, 2).map((award, i, row) => (
											<Grid container sx={{ pt: 3 }}>
												<Grid item>
													<Avatar
														alt="Remy Sharp"
														src={award.imagePath}
														sx={{
															width: { xs: 48, sm: 64 },
															height: { xs: 48, sm: 64 },
														}}
													/>
												</Grid>
												<Grid item sx={{ pl: 3 }}>
													<Typography
														variant="h6"
														sx={{
															wordWrap: 'break-word',
															width: { xs: '15rem', sm: '30rem' },
														}}
													>
														{award.title}
													</Typography>
													<Typography
														variant="caption"
														gutterBottom
														sx={{
															fontSize: 14,
															wordWrap: 'break-word',
															width: { xs: '15rem', sm: '30rem' },
														}}
													>
														{award.shortDescription}
													</Typography>
												</Grid>
											</Grid>
										))}
									</Box>
									<Box
										style={
											{
												// visibility: !showFullAccolades ? 'hidden' : 'visible',
												// transition: 'all 2s ease-out',
												// display: showFullAccolades ? 'block' : 'display:none',
											}
										}
									>
										{showFullAccolades ? (
											place.placeAward?.slice(2).map((award, i, row) => (
												<Grid container sx={{ pt: 3 }}>
													<Grid item>
														<Avatar alt="Remy Sharp" src={award.imagePath} sx={{ width: 64, height: 64 }} />
													</Grid>
													<Grid item sx={{ pl: 3 }}>
														<Typography variant="h6">{award.title}</Typography>
														<Typography variant="caption" gutterBottom sx={{ fontSize: 14 }}>
															{award.shortDescription}
														</Typography>
													</Grid>
												</Grid>
											))
										) : (
											<Box />
										)}
									</Box>
									{place.placeAward?.length > 2 && (
										<Box sx={{ pt: 3 }}>
											<Link
												component="button"
												onClick={() => {
													setShowFullAccolades(!showFullAccolades);
												}}
											>
												View {showFullAccolades ? 'Less' : 'More'}
											</Link>
										</Box>
									)}
								</Box>
								<Box>
									<Box
										ref={ref}
										sx={{
											display: 'flex',
											justifyContent: 'center',
											alignItems: 'center',
											pb: 3,
											pt: 3,
										}}
									>
										<Typography variant="h5">Amenities</Typography>
									</Box>
									<div class="grid grid-flow-row text-neutral-600 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
										{place.placeAmenities?.map((amenities, i, row) => (
											<div className=" rounded  bg-gray-100  text-center align-middle justify-center  dark:bg-gray-600  pt-4">
												<img
													class="  grayscale  hover:grayscale-0 object-center	mx-auto invert hover:invert-0"
													src={amenities.logoUrl}
													alt="ss"
													width="42px"
												/>

												<p class="text-sm mb-4 font-normal leading-relaxed text-gray-800 dark:text-gray-100 pt-1">
													{amenities.title}
												</p>
											</div>
										))}
									</div>
								</Box>
							</Grid>
							<Grid item xs={12} md={4}>
								<Box sx={{ pt: 5 }}>
									<Reserve placeTable={place.placeTable} />
								</Box>
								<Box sx={{ pt: 5, pl: 3 }}>
									<Box sx={{ pt: 1 }}>
										<Stack direction="row" alignItems="center" gap={1}>
											<AddLocationIcon
												sx={{
													color: (theme) => ` ${theme.palette.primary.main}`,
												}}
											/>

											<Typography
												variant="h5"
												sx={{
													color: (theme) => ` ${theme.palette.primary.main}`,
												}}
											>
												Location
											</Typography>
										</Stack>
										<Typography variant="subtitle2" sx={{ pt: 3 }}>
											{place.placeDetail?.location}
										</Typography>
									</Box>
									<Box sx={{ pt: 3 }}>
										<Typography
											variant="h5"
											sx={{
												color: (theme) => ` ${theme.palette.primary.main}`,
											}}
										>
											Operating Hours
										</Typography>
										{place.placeOperatingHours?.map((hour, i, row) => (
											<Grid container sx={{ pt: 3 }}>
												<Grid item xs={6}>
													<Typography variant="subtitle2">{hour.day}</Typography>
												</Grid>
												<Grid item xs={6}>
													<Typography variant="subtitle2">
														{format(new Date(hour.startTime), 'hh:mm a')} - {format(new Date(hour.endTime), 'hh:mm a')}
													</Typography>
												</Grid>
											</Grid>
										))}
									</Box>
									<Box sx={{ pt: 3 }}>
										<Typography
											variant="h5"
											sx={{
												color: (theme) => ` ${theme.palette.primary.main}`,
											}}
										>
											{' '}
											Contact Us
										</Typography>
										<Stack direction="row" alignItems="center" gap={1} sx={{ pt: 2 }}>
											<CallIcon />
											<Typography variant="subtitle2">
												<a href={`tel:${place.placeDetail?.phone}`}>
													<span sx={{ color: 'white' }}>{place.placeDetail?.phone}</span>
												</a>
											</Typography>
										</Stack>
										<Stack direction="row" alignItems="center" gap={1} sx={{ pt: 2 }}>
											<EmailIcon />
											<Typography variant="subtitle2">
												<a href={`mailto:${place.placeDetail?.email}`}>{place.placeDetail?.email}</a>
											</Typography>
										</Stack>
									</Box>
									<Box sx={{ pt: 3 }}>
										<Typography
											variant="h5"
											sx={{
												color: (theme) => ` ${theme.palette.primary.main}`,
											}}
										>
											{' '}
											Follow us
										</Typography>

										<IconButton aria-label="delete" size="large">
											<a href={place.placeDetail?.facebook} target="_blank" rel="noreferrer">
												<FacebookIcon style={{ color: '#4267B2' }} fontSize="large" />
											</a>
										</IconButton>
										<IconButton aria-label="delete" size="large">
											<a href={place.placeDetail?.instagram} target="_blank" rel="noreferrer">
												<InstagramIcon style={{ color: '#F14C5B' }} fontSize="large" />
											</a>
										</IconButton>
										<IconButton aria-label="delete" size="large">
											<a href={place.placeDetail?.instagram} target="_blank" rel="noreferrer">
												<TwitterIcon style={{ color: '#00acee' }} fontSize="large" />
											</a>
										</IconButton>
									</Box>
								</Box>
							</Grid>
						</Grid>
						<br />
						<br />

						<Grid>
							<TableContainer component={Paper}>
								<br />

								<Typography variant="h4" sx={{ textAlign: 'center' }}>
									{' '}
									Wellness Events Calendar
								</Typography>
								<br />
								<br />
								<Table>
									<TableHead>
										<TableRow>
											<TableCell />
											{daysOfWeek.map((day) => (
												<TableCell key={day}>
													<Typography variant="h6">{day}</Typography>
												</TableCell>
											))}
										</TableRow>
									</TableHead>
									<TableBody>
										{events.map((event, index) => (
											// eslint-disable-next-line react/no-array-index-key
											<TableRow key={index}>
												<TableCell>
													<Typography>{event.time}</Typography>
												</TableCell>
												{daysOfWeek.map((day) => (
													<TableCell key={day}>
														{event.day === day && (
															<div>
																<Typography variant="h6">{event.name}</Typography>
																<Typography variant="subtitle2">{event.instructor}</Typography>
															</div>
														)}
													</TableCell>
												))}
											</TableRow>
										))}
									</TableBody>
								</Table>
							</TableContainer>
						</Grid>
						<br />
						<br />

						<Grid container columnSpacing={12}>
							<Grid item xs={12}>
								{/* <Box sx={{ pt: 5, pb: 10 }}>
									<Typography variant="h4" sx={{ textAlign: 'center' }}>
										{' '}
										WELLNESS HEALTY MENU
									</Typography>
									<br />
									<MenuSection menuList={place?.placeMenu} />
								</Box> */}

								{/* <Grid container spacing={4} sx={{ pt: 5 }}>
									{place?.place?.map((place22) => (
										<Grid item xs={4}>
											<Card sx={{}}>
												<CardActionArea>
													<CardMedia
														sx={{
															objectFit: 'cover',
															width: '100%',
															height: '250px',
															transition: 'transform 0.5s',
															cursor: 'pointer',
															'&:hover': { transform: 'scale(1.2)' },
														}}
														component="img"
														height="250px"
														image={place.placeImage[0]?.imagePath}
														alt={place.name}
													/>
													<CardContent>
														<Typography gutterBottom variant="h5" component="div">
															{place.name}
														</Typography>
														<Stack direction="row" alignItems="center" gap={1} sx={{ pt: 2 }}>
															<RestaurantIcon sx={{ pl: 0 }} />
															{place.placeCuisine.map((cuisine, i, row) => (
																<Typography variant="caption" gutterBottom>
																	{cuisine.title} {i + 1 === row.length ? '  ' : '   |  '}
																</Typography>
															))}
														</Stack>
														<Divider light sx={{ py: 2 }} />
														<Stack direction="row" alignItems="center" gap={1} sx={{ pt: 2 }}>
															<AddLocationIcon />
															<Typography variant="subtitle2">{place.location}</Typography>
														</Stack>
													</CardContent>
												</CardActionArea>
											</Card>
										</Grid>
									))}
								</Grid> */}

								<Box>
									<Box textAlign="center" mb={4}>
										<Typography variant="h6">Our Service</Typography>
										<Typography variant="h4">Our main Service</Typography>
									</Box>
									<Grid container spacing={4}>
										{services.map((service, index) => (
											// eslint-disable-next-line react/no-array-index-key
											<Grid item xs={12} sm={6} md={4} key={index}>
												<Card>
													<CardMedia component="img" alt={service.title} height="300" image={service.image} />
													<CardContent>
														<Typography gutterBottom variant="h5" component="div">
															{service.title}
														</Typography>
														<Typography variant="body2" color="text.secondary">
															{service.category}
														</Typography>
														{service.icon && (
															<Box mt={2}>
																<img src={service.icon} alt="" width="24" height="24" />
															</Box>
														)}
														{service.iconClass && (
															<Box mt={2}>
																<i className={service.iconClass} />
															</Box>
														)}
													</CardContent>
													<Button
														size="small"
														href={service.link}
														target="_blank"
														rel="noopener noreferrer"
														variant="contained"
														color="primary"
													>
														Learn More
													</Button>
												</Card>
											</Grid>
										))}
									</Grid>
								</Box>
								<Box sx={{ pt: 1, pb: 5 }}>
									<Typography variant="h4" sx={{ textAlign: 'center' }}>
										{' '}
										GALLERY
									</Typography>
								</Box>

								{/* <Slider {...settings}>
									{place?.placeImage
										?.filter((element, index) => index % 2 === 1)
										?.map((image) => (
											<Box sx={{ overflow: 'hidden', height: '100%' }}>
												<Box
													component="img"
													src={image.imagePath}
													sx={{
														objectFit: 'cover',
														width: '100%',
														height: '350px',
														transition: 'transform 0.5s',
														cursor: 'pointer',
														'&:hover': { transform: 'scale(1.2)' },
													}}
													alt={image.imagePath}
													loading="lazy"
												/>
											</Box>
										))}
								</Slider> */}
								<Slider {...settings}>
									{place?.placeImage?.map((image) => (
										<Box sx={{ overflow: 'hidden', height: '100%' }}>
											<Box
												component="img"
												src={image.imagePath}
												sx={{
													objectFit: 'cover',
													width: '100%',
													height: '350px',
													transition: 'transform 0.5s',
													cursor: 'pointer',
													'&:hover': { transform: 'scale(1.2)' },
												}}
												alt={image.imagePath}
												loading="lazy"
											/>
										</Box>
									))}
								</Slider>

								<Box sx={{ pt: 8, pb: 5 }}>
									<Typography variant="h4" sx={{ textAlign: 'center', pb: 5, fontWeight: '700' }}>
										{' '}
										MINDFULMEND UNIT
									</Typography>
									<SignatureDishSection signatureDishList={place?.placeMenu} />
								</Box>
								{/* <OffersSection offerList={place?.placeMenu} /> */}
								<Box sx={{ pt: 8, pb: 5 }}>
									<Typography variant="h4" sx={{ textAlign: 'center' }}>
										{' '}
										WELLNESS OFFERS
									</Typography>
								</Box>
								<OffersSection offerList={place?.placeOffer} />
								<Box>
									<Typography variant="h4" sx={{ textAlign: 'center', py: 5 }}>
										MEET THE INSTRUCTOR
									</Typography>
									<Grid container spacing={4} sx={{ pt: 2, pb: 3 }}>
										{place?.placeChef?.map((chef) => (
											<Grid item xs={12} md={4}>
												<Card>
													<CardActionArea>
														<Box sx={{ overflow: 'hidden', height: '100%' }}>
															<CardMedia
																component="img"
																sx={{
																	objectFit: 'cover',
																	width: '100%',
																	height: '400px',
																	transition: 'transform 0.5s',
																	cursor: 'pointer',
																	'&:hover': { transform: 'scale(1.2)' },
																}}
																image={chef.profilePhoto}
																alt={chef.name}
															/>
														</Box>
														<CardContent>
															<Typography gutterBottom variant="h5" component="div">
																{chef.name}
															</Typography>
															<Typography variant="body2" color="text.secondary">
																{chef.shortDescription}
															</Typography>
														</CardContent>
													</CardActionArea>
												</Card>
											</Grid>
										))}
									</Grid>
								</Box>
								<Box sx={{ py: 5 }}>
									<Typography variant="h4" sx={{ textAlign: 'center', pb: 2 }}>
										{' '}
										FAQ
									</Typography>
									{place?.placeFaq?.map((faq) => (
										<Accordion expanded={expanded === faq.placeFaqId} onChange={handleChange(faq.placeFaqId)}>
											<AccordionSummary
												aria-controls="panel1d-content"
												id="panel1d-header"
												expandIcon={<ExpandMoreIcon />}
											>
												<Typography>{faq.question}</Typography>
											</AccordionSummary>
											<AccordionDetails>
												<Typography>{faq.answer}</Typography>
											</AccordionDetails>
										</Accordion>
									))}
								</Box>
								<box sx={{ py: 5 }}>
									<Typography variant="h4" sx={{ textAlign: 'center', pb: 2 }}>
										{' '}
										CUSTOMER REVIEWS
									</Typography>
									<Grid container spacing={4}>
										<Grid item xs={12} md={4}>
											<Box sx={{ textAlign: 'center' }}>
												<Typography variant="h4" sx={{ textAlign: 'center' }}>
													{placeReviewsAvg || 0}
												</Typography>
												<Rating name="half-rating" value={placeReviewsAvg} precision={0.01} readOnly />

												<Typography variant="h6" sx={{ textAlign: 'center' }}>
													{' '}
													{place?.placeReview?.length} Reviews
												</Typography>
											</Box>
										</Grid>
										<Grid item xs={12} md={4}>
											<Box
												sx={{
													display: 'flex',
													alignItems: 'center',
												}}
											>
												<Box
													sx={{
														mr: 1,
														display: 'flex',
														alignItems: 'center',
													}}
												>
													5 <StarRateIcon />
												</Box>
												<LinearProgress color="inherit" />
												<Box sx={{ width: '60%' }}>
													<LinearProgress
														variant="determinate"
														value={
															// eslint-disable-next-line no-unsafe-optional-chaining
															(place?.placeReview?.filter((x) => x.rating === 5).length / place?.placeReview?.length) *
															100
														}
													/>
												</Box>

												<Typography variant="subtitle1" sx={{ ml: 1 }}>
													{place?.placeReview?.filter((x) => x.rating === 5).length} Reviews
												</Typography>
											</Box>
											<Box
												sx={{
													display: 'flex',
													alignItems: 'center',
												}}
											>
												<Box
													sx={{
														mr: 1,
														display: 'flex',
														alignItems: 'center',
													}}
												>
													4 <StarRateIcon />
												</Box>
												<LinearProgress color="inherit" />
												<Box sx={{ width: '60%' }}>
													<LinearProgress
														variant="determinate"
														value={
															// eslint-disable-next-line no-unsafe-optional-chaining
															(place?.placeReview?.filter((x) => x.rating === 4).length / place?.placeReview?.length) *
															100
														}
													/>
												</Box>

												<Typography variant="subtitle1" sx={{ ml: 1 }}>
													{place?.placeReview?.filter((x) => x.rating === 4).length} Reviews
												</Typography>
											</Box>
											<Box
												sx={{
													display: 'flex',
													alignItems: 'center',
												}}
											>
												<Box
													sx={{
														mr: 1,
														display: 'flex',
														alignItems: 'center',
													}}
												>
													3 <StarRateIcon />
												</Box>
												<LinearProgress color="inherit" />
												<Box sx={{ width: '60%' }}>
													<LinearProgress
														variant="determinate"
														value={
															// eslint-disable-next-line no-unsafe-optional-chaining
															(place?.placeReview?.filter((x) => x.rating === 3).length / place?.placeReview?.length) *
															100
														}
													/>
												</Box>

												<Typography variant="subtitle1" sx={{ ml: 1 }}>
													{place?.placeReview?.filter((x) => x.rating === 3).length} Reviews
												</Typography>
											</Box>
											<Box
												sx={{
													display: 'flex',
													alignItems: 'center',
												}}
											>
												<Box
													sx={{
														mr: 1,
														display: 'flex',
														alignItems: 'center',
													}}
												>
													2 <StarRateIcon />
												</Box>
												<LinearProgress color="inherit" />
												<Box sx={{ width: '60%' }}>
													<LinearProgress
														variant="determinate"
														value={
															// eslint-disable-next-line no-unsafe-optional-chaining
															(place?.placeReview?.filter((x) => x.rating === 2).length / place?.placeReview?.length) *
															100
														}
													/>
												</Box>

												<Typography variant="subtitle1" sx={{ ml: 1 }}>
													{place?.placeReview?.filter((x) => x.rating === 2).length} Reviews
												</Typography>
											</Box>
											<Box
												sx={{
													display: 'flex',
													alignItems: 'center',
												}}
											>
												<Box
													sx={{
														mr: 1,
														display: 'flex',
														alignItems: 'center',
													}}
												>
													1 <StarRateIcon />
												</Box>
												<LinearProgress color="inherit" />
												<Box sx={{ width: '60%' }}>
													<LinearProgress
														variant="determinate"
														value={
															// eslint-disable-next-line no-unsafe-optional-chaining
															(place?.placeReview?.filter((x) => x.rating === 1).length / place?.placeReview?.length) *
															100
														}
													/>
												</Box>

												<Typography variant="subtitle1" sx={{ ml: 1 }}>
													{place?.placeReview?.filter((x) => x.rating === 1).length} Reviews
												</Typography>
											</Box>
										</Grid>
										<Grid item xs={12} md={4}>
											<Box
												sx={{
													textAlign: 'center',
													display: 'flex',
													direction: 'row',
												}}
											>
												<Grid container spacing={1}>
													<Grid item xs={12}>
														<Typography variant="caption" sx={{ fontWeight: 'bold' }}>
															Share your thoughts on this place
														</Typography>
													</Grid>
													<Grid item xs={12}>
														<Button type="submit" variant="contained" className={classes.button}>
															Write a Review
														</Button>
													</Grid>
												</Grid>
											</Box>
										</Grid>
									</Grid>
									<Grid container spacing={1} sx={{ pt: 5 }}>
										{place?.placeReview?.map((review) => (
											<Card
												sx={{
													width: '100%',
												}}
											>
												<Grid item xs={12} key={review.id} sx={{ padding: (theme) => theme.spacing(2) }}>
													<Box
														sx={{
															display: 'flex',
															alignItems: 'center',
															direction: 'row',
														}}
													>
														<Grid
															container
															spacing={1}
															sx={{
																display: 'flex',
																alignItems: 'center',
																direction: 'row',
															}}
														>
															<Grid
																item
																xs={12}
																md={3}
																sx={{
																	display: 'flex',
																	alignItems: 'center',
																	direction: 'row',
																	pl: 2,
																}}
															>
																<Box sx={{ pl: { xs: 0, md: 2 } }}>
																	<Avatar alt={review.reviewBy} src="/static/images/avatar/1.jpg" />
																</Box>

																<Typography variant="body1" sx={{ textAlign: 'center', pl: 1, pr: 1 }}>
																	{review.reviewBy}
																</Typography>
															</Grid>

															<Grid item xs={12} md={9} container>
																<Grid item xs={12} sx={{ pb: 1, pt: 2 }}>
																	<Typography variant="h5">{review.review}</Typography>
																</Grid>
																<Grid
																	item
																	xs={12}
																	sx={{
																		display: 'flex',
																		alignItems: 'center',
																		pb: 1,
																	}}
																>
																	<Rating name="half-rating" defaultValue={review.rating} precision={0.5} readOnly />

																	<Typography variant="body2" sx={{ textAlign: 'center', pl: 1 }}>
																		{format(new Date(review.setOn), 'LLLL dd,yyyy')}
																	</Typography>
																</Grid>
																<Grid item xs={12} sx={{ pb: 2 }}>
																	<Typography variant="caption">{review.shortDescription}</Typography>
																</Grid>
															</Grid>
														</Grid>
													</Box>
												</Grid>
												<Divider light />
											</Card>
										))}
									</Grid>
								</box>

								{/* <Box sx={{ py: 5 }}>
								<Typography variant="h6" color="primary">
									Features:
								</Typography>
								{place?.features?.map((feature) => (
									<ListItem>
										<ListItemIcon>
											<CheckIcon sx={{ color: 'primary.main', height: 20 }} />
										</ListItemIcon>
										<Typography variant="body2" color="'primary.main">
											{feature.title}
										</Typography>
									</ListItem>
								))}
								<Typography variant="h6" color="primary">
									Facilities:
								</Typography>
								{place?.facility?.map((facility) => (
									<ListItem>
										<ListItemIcon>
											<CheckIcon sx={{ color: 'primary.main', height: 20 }} />
										</ListItemIcon>
										<Typography variant="body2" color="'primary.main">
											{facility.title} for {facility?.membership[0].title} members
										</Typography>
									</ListItem>
								))}
							</Box> */}
							</Grid>
						</Grid>
					</Box>
				</Box>
			) : (
				<Box> </Box>
			)}
		</Box>
	);
};

export default WellnessDetailsPage;
