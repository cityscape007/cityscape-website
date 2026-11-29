/* eslint-disable react/no-array-index-key */
/* eslint-disable react/jsx-no-undef */
/* eslint-disable jsx-a11y/iframe-has-title */
/* eslint-disable import/no-extraneous-dependencies */
/* eslint-disable jsx-a11y/no-noninteractive-element-interactions */
/* eslint-disable no-use-before-define */
/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable no-undef */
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
// eslint-disable-next-line import/no-unresolved
// import Carousel from 'react-material-ui-carousel';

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
	Container,
	Divider,
	Grid,
	IconButton,
	LinearProgress,
	Link,
	Paper,
	Stack,
	// eslint-disable-next-line prettier/prettier
	Typography
} from '@mui/material';

import LocalBarIcon from '@mui/icons-material/LocalBar';
import LocalParkingIcon from '@mui/icons-material/LocalParking';
import PoolIcon from '@mui/icons-material/Pool';
import WifiIcon from '@mui/icons-material/Wifi';
import Rating from '@mui/material/Rating';
import { styled } from '@mui/material/styles';
import { makeStyles } from '@mui/styles';
import { format } from 'date-fns';
import { useEffect, useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { useNavigate, useParams } from 'react-router-dom';
import { methods, zoneUrls } from '../../apis/urls';
import useAxios from '../../apis/useAxios';

import OffersSection from './OffersSection';
import Reserve from './Reserve';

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

const MemberLoungeDetailsPage = () => {
	const classes = useStyles();
	const [place, setPlace] = useState({});
	const [showFullAccolades, setShowFullAccolades] = useState(false);
	const { loading, requestToServerWith, error: requestError } = useAxios();
	const [placeReviewsAvg, setPlaceReviewsAvg] = useState(0);
	const navigateTo = useNavigate();
	const params = useParams();
	const [dates, setDates] = useState([null, null]);
	const [roomType, setRoomType] = useState('');
	const [adults, setAdults] = useState('');
	const [children, setChildren] = useState('');
	const handleClose = () => setOpen(false);
	const [open, setOpen] = useState(false);
	const [currentImage, setCurrentImage] = useState(0);

	const handleOpen = (index) => {
		setCurrentImage(index);
		setOpen(true);
	};
	const BackgroundImage = styled(Box)({
		backgroundImage:
			'url(https://images.unsplash.com/photo-1702814160779-4a88cfb330c7?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8bWVtYmVycyUyMGxvdW5nZXxlbnwwfHwwfHx8MA%3D%3D)',
		backgroundSize: 'cover',
		backgroundPosition: '54.79400749063671% 65.60820102512814%',
		position: 'relative',
		height: '100vh',
		width: '100%',
	});
	const Overlay = styled(Box)({
		backgroundColor: 'rgba(0, 0, 0, 0.15)',
		position: 'absolute',
		top: 0,
		left: 0,
		right: 0,
		bottom: 0,
	});

	const benefits = [
		{
			title: 'NGV Magazine',
			description: 'Subscription to NGV Magazine print and digital editions, published bi-monthly.',
			imageUrl: 'https://content.ngv.vic.gov.au/col-images/api/PUBL032081/1280',
			link: 'https://www.ngv.vic.gov.au/ngv-magazine/',
		},
		{
			title: 'NGV Design Store',
			description: 'Members receive a 10% discount at NGV design stores.',
			imageUrl: 'https://www.ngv.vic.gov.au/wp-content/uploads/2022/02/PUBL025170_SM-scaled.jpg',
			link: 'https://store.ngv.vic.gov.au/',
		},
		{
			title: 'NGV Dining',
			description: 'NGV Members receive a 10% discount at NGV dining venues.',
			imageUrl: 'https://content.ngv.vic.gov.au/col-images/api/PUBL023759/1280',
			link: 'https://www.ngv.vic.gov.au/plan-your-visit/dining/',
		},
		{
			title: 'NGV Members Lounge',
			description: 'Visit the Members Lounge at either Gallery.',
			imageUrl: 'https://www.ngv.vic.gov.au/wp-content/uploads/2024/02/NGV-Members-Lounge-Photo-Tobias-Titz.jpg',
			link: 'https://www.ngv.vic.gov.au/plan-your-visit/dining/',
		},
	];

	const handleClick = () => {
		setOpen(!open);
	};
	const images = [
		'https://plus.unsplash.com/premium_photo-1661575326617-efe8de71ca83?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8ODl8fGJlYXV0eSUyMHNwYXxlbnwwfHwwfHx8MA%3D%3D',
		'https://images.unsplash.com/photo-1630595632518-8217c0bceb8f?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NzF8fHNwYXxlbnwwfHwwfHx8MA%3D%3D',
	];

	const { id } = params;
	const [bannerUrl, setBannerUrl] = useState('');
	const { ref, inView } = useInView({
		threshold: 1,
	});

	const backgrounds = [
		'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
		'https://plus.unsplash.com/premium_photo-1661962516320-a857b0a5f40e?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8bWVtYmVycyUyMExPVU5HRSUyMFJPT018ZW58MHx8MHx8fDA%3D',
	];

	const OverlayWrapper = styled(Box)({
		position: 'relative',
		paddingTop: '90px',
		paddingBottom: '90px',
		'&::before': {
			content: '""',
			backgroundColor: 'rgba(0, 0, 0, 0.6)',
			position: 'absolute',
			top: 0,
			left: 0,
			width: '100%',
			height: '100%',
			zIndex: 1,
		},
	});

	const SectionBg = styled(Box)(({ background }) => ({
		backgroundImage: `url(${background})`,
		backgroundSize: 'cover',
		backgroundPosition: 'center',
		position: 'absolute',
		top: 0,
		left: 0,
		width: '100%',
		height: '100%',
		zIndex: 0,
	}));

	const IconBox = styled(Paper)({
		textAlign: 'center',
		border: '1px solid white',
		backgroundColor: 'rgba(0, 0, 0, 0.6)',
		padding: '20px 0',
		color: 'white',
	});

	const CounterBox = styled(Typography)({
		color: '#FFD700',
		fontWeight: 800,
		fontSize: '2rem',
	});
	const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Friday', 'Saturday', 'Sunday'];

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

								<Container sx={{ my: 5 }}>
									<Box textAlign="center" mb={5}>
										<Typography variant="h2" sx={{ animation: 'slideInUp 1s', animationDelay: '100ms' }}>
											Main Facilities
										</Typography>
									</Box>
									<Grid container spacing={4} mt={4}>
										<Grid item xl={3} md={6} sm={12}>
											<Box
												sx={{
													textAlign: 'center',
													animation: 'slideInUp 1s',
													border: 'none',
													p: 2,
												}}
											>
												<LocalParkingIcon fontSize="large" />
												<Typography variant="h3">Private Parking</Typography>
												<Typography>
													Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam.
												</Typography>
											</Box>
										</Grid>
										<Grid item xl={3} md={6} sm={12}>
											<Box sx={{ textAlign: 'center', animation: 'slideInUp 1s', p: 2 }}>
												<WifiIcon fontSize="large" />
												<Typography variant="h3">High Speed Wifi</Typography>
												<Typography>
													At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium.
												</Typography>
											</Box>
										</Grid>
										<Grid item xl={3} md={6} sm={12}>
											<Box sx={{ textAlign: 'center', animation: 'slideInUp 1s', p: 2 }}>
												<LocalBarIcon fontSize="large" />
												<Typography variant="h3">Bar & Restaurant</Typography>
												<Typography>
													Similique sunt in culpa qui officia deserunt mollitia animi, id est laborum et dolorum fuga.
												</Typography>
											</Box>
										</Grid>
										<Grid item xl={3} md={6} sm={12}>
											<Box sx={{ textAlign: 'center', animation: 'slideInUp 1s', p: 2 }}>
												<PoolIcon fontSize="large" />
												<Typography variant="h3">Swimming Pool</Typography>
												<Typography>
													Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit quo minus.
												</Typography>
											</Box>
										</Grid>
									</Grid>
								</Container>
								{/* <Box sx={{ pt: 1, pb: 5 }}>
									<Typography variant="h4" sx={{ textAlign: 'center' }}>
										{' '}
										GALLERY
									</Typography>
								</Box> */}

								<Container maxWidth="lg">
									<Box sx={{ textAlign: 'center', py: 4 }}>
										<Typography variant="h1">Member Benefits</Typography>
									</Box>
									<Grid container spacing={4}>
										{benefits.map((benefit, index) => (
											<Grid item xs={12} sm={6} md={3} key={index}>
												<Card>
													<CardMedia
														component="div"
														sx={{
															height: 0,
															paddingTop: '56.25%',
															backgroundSize: 'cover',
															backgroundPosition: 'center',
															backgroundImage: `url(${benefit.imageUrl})`,
														}}
													/>
													<CardContent>
														<Typography variant="h6">{benefit.title}</Typography>
														<Typography variant="body2">{benefit.description}</Typography>
														{benefit.link && (
															<Button
																href={benefit.link}
																variant="contained"
																color="primary"
																sx={{ mt: 2 }}
																target="_blank"
															>
																Learn More
															</Button>
														)}
													</CardContent>
												</Card>
											</Grid>
										))}
									</Grid>

									<Box sx={{ mt: 6 }}>
										<Box sx={{ position: 'relative' }}>
											<CardMedia
												component="div"
												sx={{
													height: 0,
													paddingTop: '56.25%',
													backgroundSize: 'cover',
													backgroundPosition: 'center',
													backgroundImage:
														'url(https://www.ngv.vic.gov.au/wp-content/uploads/2024/03/Members-Triennial-offer-Photo-Michael-Pham.jpg)',
												}}
											/>
											<Box
												sx={{
													position: 'absolute',
													top: '50%',
													left: '50%',
													transform: 'translate(-50%, -50%)',
													color: 'white',
													textAlign: 'center',
													p: 4,
													bgcolor: 'rgba(0, 0, 0, 0.5)',
													borderRadius: 1,
												}}
											>
												<Typography variant="h2" gutterBottom>
													Join Cityscape Lifestyle Members
													<br />
													<small>Limited-edition offer</small>
												</Typography>
												<Typography variant="body1" gutterBottom>
													New and renewing members can receive a limited-edition tote bag*, featuring artwork by Ilana
													Savdie.
												</Typography>
												<Button
													// href="https://www.ngv.vic.gov.au/membership/join/"
													variant="contained"
													color="primary"
													sx={{ mr: 2 }}
												>
													Join
												</Button>
												<Button
													// href="https://www.ngv.vic.gov.au/membership/renew/"
													variant="contained"
													color="primary"
												>
													Renew
												</Button>
												<Typography variant="caption" display="block" sx={{ mt: 2 }}>
													* One limited edition members tote bag per new and renewing membership. Offer does not include
													Digital Membership, Magna Membership or Centurian Memberships. Members tote bag to be
													collected in person at Cityscape Lifestyle Members Lounge. Available until stocks last.
												</Typography>
											</Box>
										</Box>
									</Box>
								</Container>

								<div>
									<Box textAlign="center" my={4}>
										<Typography variant="h3" color="textSecondary">
											Re-Members your best time with us
										</Typography>
									</Box>

									<Container>
										<Box mb={4}>
											<iframe
												style={{ borderRadius: '8px' }}
												src="https://open.spotify.com/embed/playlist/1mcbpfWFV8chqKd9hXXMWG?utm_source=generator"
												width="100%"
												height="352"
												frameBorder="0"
												allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
												loading="lazy"
												title="Spotify Playlist"
											/>
										</Box>
									</Container>

									<section style={{ position: 'relative', height: '100vh', color: '#fff' }}>
										<BackgroundImage>
											<Overlay />
										</BackgroundImage>
									</section>
									<br />
									<br />
								</div>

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
								{/* <Slider {...settings}>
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
								</Slider> */}

								{/* <Box sx={{ pt: 8, pb: 5 }}>
									<Typography variant="h4" sx={{ textAlign: 'center', pb: 5, fontWeight: '700' }}>
										{' '}
										MINDFULMEND UNIT
									</Typography>
									<SignatureDishSection signatureDishList={place?.placeMenu} />
								</Box> */}

								<OverlayWrapper>
									{backgrounds.map((bg, index) => (
										// eslint-disable-next-line react/no-array-index-key
										<SectionBg key={index} background={bg} />
									))}
									<Container>
										<Grid container spacing={3}>
											<Grid item xs={12} md={6}>
												<Box color="white" zIndex={2} position="relative">
													<Typography variant="h2" gutterBottom>
														Our Specialization
													</Typography>
													<Box mb={2} height={2} width={60} bgcolor="primary.main" />
													<Typography variant="h3" gutterBottom>
														Discover a hotel that defines a new dimension of luxury.
													</Typography>
													<Typography variant="body1">
														Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Mauris fermentum dictum magna. Sed
														laoreet aliquam leo. Ut tellus dolor, dapibus eget, elementum vel, cursus eleifend, elit.
														Aenean auctor wisi et urna. Aliquam erat volutpat. Duis ac turpis.
													</Typography>
													<Grid container spacing={3} mt={3}>
														<Grid item xs={4}>
															<IconBox>
																<CounterBox>
																	<span>406</span>+
																</CounterBox>
																<Typography variant="h6">International Guests</Typography>
															</IconBox>
														</Grid>
														<Grid item xs={4}>
															<IconBox>
																<CounterBox>
																	<span>132</span>+
																</CounterBox>
																<Typography variant="h6">Five stars rating</Typography>
															</IconBox>
														</Grid>
														<Grid item xs={4}>
															<IconBox>
																<CounterBox>
																	<span>207</span>+
																</CounterBox>
																<Typography variant="h6">Served Breakfast</Typography>
															</IconBox>
														</Grid>
													</Grid>
												</Box>
											</Grid>
											<Grid item xs={12} md={6}>
												<Grid container spacing={3}>
													<Grid item xs={6}>
														<IconBox>
															<Box mb={1}>
																<i className="flaticon-hotel" />
															</Box>
															<Typography variant="h4">Rooms</Typography>
														</IconBox>
													</Grid>
													<Grid item xs={6}>
														<IconBox>
															<Box mb={1}>
																<i className="flaticon-coffee-cup" />
															</Box>
															<Typography variant="h4">Restaurant</Typography>
														</IconBox>
													</Grid>
													<Grid item xs={6}>
														<IconBox>
															<Box mb={1}>
																<i className="flaticon-cheers" />
															</Box>
															<Typography variant="h4">Luxury Bars</Typography>
														</IconBox>
													</Grid>
													<Grid item xs={6}>
														<IconBox>
															<Box mb={1}>
																<i className="flaticon-seats-at-the-hall" />
															</Box>
															<Typography variant="h4">Meeting Hall</Typography>
														</IconBox>
													</Grid>
												</Grid>
											</Grid>
										</Grid>
									</Container>
								</OverlayWrapper>
								{/* <OffersSection offerList={place?.placeMenu} /> */}
								<Box sx={{ pt: 8, pb: 5 }}>
									<Typography variant="h4" sx={{ textAlign: 'center' }}>
										{' '}
										MEMBER LOUNGE OFFERS
									</Typography>
								</Box>
								<OffersSection offerList={place?.placeOffer} />
								<Box>
									<Typography variant="h4" sx={{ textAlign: 'center', py: 5 }}>
										OUR EXPERT SERVICE SERVER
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

export default MemberLoungeDetailsPage;
