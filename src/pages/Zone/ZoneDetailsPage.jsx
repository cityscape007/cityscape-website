/* eslint-disable no-unused-vars */

/* eslint-disable react/jsx-props-no-spreading */
import AddLocationIcon from '@mui/icons-material/AddLocation';
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import CallIcon from '@mui/icons-material/Call';
import EmailIcon from '@mui/icons-material/Email';
import FacebookIcon from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';
import TwitterIcon from '@mui/icons-material/Twitter';
import {
	alpha,
	Box,
	Card,
	CardMedia,
	Grid,
	IconButton,
	Stack,
	// eslint-disable-next-line prettier/prettier
	Typography
} from '@mui/material';
import { makeStyles } from '@mui/styles';
import { useEffect, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Slider from 'react-slick';
import { methods, zoneUrls } from '../../apis/urls';
import useAxios from '../../apis/useAxios';
import StyledButton from '../../components/atoms/StyledButton';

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

const settings = {
	dots: false,
	infinite: true,
	speed: 500,
	autoplaySpeed: 200,
	slidesToShow: 1,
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

const ZoneDetailsPage = () => {
	const classes = useStyles();
	const ref = useRef();
	const [zone, setZone] = useState({});
	const { loading, requestToServerWith, error: requestError } = useAxios();
	const params = useParams();
	const { id } = params;
	const [bannerUrl, setBannerUrl] = useState('');
	const navigateTo = useNavigate();
	useEffect(() => {
		console.log(id);
		const fetchData = async () => {
			const response = await requestToServerWith({
				url: `${zoneUrls.zonesdetails}/?zoneId=${id}`,
				method: methods.GET,
			});
			setZone(response?.data?.data || []);
			console.log(response?.data?.data);
			setBannerUrl(response?.data?.data?.zoneImage[0]?.imagePath || '');
		};
		fetchData();
	}, [requestToServerWith, setZone, id]);
	console.log(zone);
	const placeDetailsClick = (place) => {
		console.log(place);
		if(place.type === 'Meeting')
			navigateTo(`/CorporatePlaceDetails/${place.placeId}`);
		
		else if(place.type === 'Wellness')
			navigateTo(`/WellnessDetailsPage/${place.placeId}`);

		else if(place.type === 'Accommodation')
		navigateTo(`/AccommodationDetailsPage/${place.placeId}`);

		else if(place.type === 'Memberlounge')
		navigateTo(`/MemberLoungeDetailsPage/${place.placeId}`);


		else
			navigateTo(`/placedetails/${place.placeId}`);
	};

	return (
		<Box>
			{!loading && !requestError ? (
				<Box>
					<Slider {...settings} ref={ref}>
						{zone?.zoneImage?.map((image) => (
							<Box
								className={[classes.headerSection].join(' ')}
								sx={{
									background: `linear-gradient(0deg, rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url(${bannerUrl})`,
									backgroundSize: 'cover',
								}}
							>
								<Typography
									fontWeight="bolder"
									className={[classes.slide__slogan].join(' ')}
									sx={{
										fontSize: {
											lg: 55,
											md: 20,
											sm: 15,
											xs: 10,
										},
										textTransform: 'uppercase',
									}}
								>
									{zone.name}
								</Typography>
								<Typography
									letterSpacing={1}
									sx={{
										color: (theme) => alpha(theme.palette.primary.main, 1),
										fontSize: {
											lg: 25,
											md: 20,
											sm: 15,
											xs: 25,
										},
									}}
									// dangerouslySetInnerHTML={{
									// 	__html: zone.shortDescription,
									// }}
								>
									{zone.shortDescription}
								</Typography>

								{/* <Typography
							variant="subtitle2"
							letterSpacing={2}
							dangerouslySetInnerHTML={{
								__html: zone.longDescription,
							}}
						/> */}
							</Box>
						))}
					</Slider>

					<Box className="container">
						<Typography
							sx={{ fontSize: 10 }}
							fontSize={{
								lg: 10,
								md: 20,
								sm: 15,
								xs: 10,
							}}
						>
							{zone.title}
						</Typography>
						<Grid container columnSpacing={12}>
							<Grid item xs={12}>
								<Grid container spacing={2} sx={{ pt: 5, pb: 5 }}>
									{zone?.place
										?.filter((x) => x.isActive)
										.map((place) => (
											<Grid item xs={12} key={place.placeId}>
												<Card sx={{ display: 'flex', flexDirection: 'row' }}>
													<Grid container xs={12}>
														<Grid
															item
															xs={12}
															md={4}
															sx={{ overflow: 'hidden', width: '100%' }}
														>
															<Box
																sx={{
																	overflow: 'hidden',
																	width: '100%',
																	mt: 2,
																	ml: 2,
																	mb: 2,
																}}
															>
																<CardMedia
																	sx={{
																		objectFit: 'cover',
																		width: '100%',
																		height: '300px',
																		transition: 'transform 0.5s',
																		cursor: 'pointer',
																		'&:hover': { transform: 'scale(1.2)' },
																	}}
																	component="img"
																	height="300px"
																	image={
																		place.placeImage.find((x) => !x.isLogo)
																			?.imagePath
																	}
																	alt={place.name}
																/>
															</Box>
														</Grid>

														<Grid item xs={12} md={5} sx={{ px: 2, mt: 2 }}>
															<Typography
																fontWeight={500}
																sx={{
																	fontSize: '17pt',
																}}
															>
																{place.name}
															</Typography>
															<Grid container>
																<Grid container>
																	{place.placeCuisine.map((cuisine, i, row) => (
																		<Grid item>
																			<Stack
																				direction="row"
																				alignItems="center"
																				gap={1}
																				sx={{ pt: 2 }}
																			>
																				<Box
																					component="img"
																					src={cuisine.icon}
																					sx={{
																						objectFit: 'cover',
																						width: '20px',
																						height: '20px',
																						transition: 'transform 0.5s',
																						cursor: 'pointer',
																						fontSize: '10pt',
																						'&:hover': {
																							transform: 'scale(1.2)',
																						},
																					}}
																					alt={cuisine.icon}
																					loading="lazy"
																				/>
																				{cuisine.title}{' '}
																				{i + 1 === row.length ? '  ' : '   |  '}
																			</Stack>
																		</Grid>
																	))}
																</Grid>
															</Grid>
															<Typography
																// gutterBottom
																// variant="caption"
																// component="div"
																// className="textown"
																sx={{
																	display: '-webkit-box',
																	overflow: 'hidden',
																	WebkitBoxOrient: 'vertical',
																	WebkitLineClamp: 6,

																	fontSize: '10pt',
																	textAlign: 'justify',
																	fontWeight: 400,
																	marginTop: '30px',
																	alignSelf: 'center',
																}}
															>
																{place.shortDescription}
															</Typography>
														</Grid>
														<Grid
															item
															xs={12}
															md={3}
															sx={{ backgroundColor: '#161C24', px: 3 }}
														>
															<Box
																sx={{
																	pt: 3,
																	display: 'flex',
																	flexDirection: 'row',
																	justifyContent: 'space-between',
																}}
															>
																<StyledButton
																	onClick={() => {
																		placeDetailsClick(place);
																	}}
																>
																	<Typography sx={{whiteSpace:'nowrap'}} fontWeight={500}>
																		View details
																	</Typography>
																</StyledButton>
																<Box
																	component="img"
																	sx={{
																		height: 48,

																		maxHeight: { xs: 48, md: 48 },
																	}}
																	alt="Logo"
																	src={
																		place.placeImage.find((x) => x.isLogo)
																			?.imagePath
																	}
																/>
															</Box>

															<Stack
																direction="row"
																alignItems="center"
																gap={1}
																sx={{ pt: 2 }}
															>
																<AddLocationIcon   fontSize="small" />
																<Typography sx={{fontSize:'10pt'}}>{place.location}</Typography>
															</Stack>
															<Stack
																direction="row"
																alignItems="center"
																gap={1}
																sx={{ pt: 2 }}
															>
																<CallIcon  fontSize="small" />
																<Typography  sx={{fontSize:'10pt'}}>
																	<a href={`tel:${place.phone}`}>
																		<span>{place.phone}</span>
																	</a>
																</Typography>
															</Stack>
															<Stack
																direction="row"
																alignItems="center"
																gap={1}
																sx={{ pt: 2 }}
															>
																<EmailIcon  fontSize="small" />
																<Typography  sx={{fontSize:'10pt'}}>
																	<a href={`mailto:${place.email}`}>
																		{place.email}
																	</a>
																</Typography>
															</Stack>
															<Box sx={{ pt: 2 }}>
																<IconButton aria-label="delete" size="large">
																	<a
																		href={place.facebook}
																		target="_blank"
																		rel="noreferrer"
																	>
																		<FacebookIcon
																			style={{ color: '#4267B2' }}
																			 fontSize="small" 
																		/>
																	</a>
																</IconButton>
																<IconButton aria-label="delete" size="large">
																	<a
																		href={place.instagram}
																		target="_blank"
																		rel="noreferrer"
																	>
																		<InstagramIcon
																			style={{ color: '#F14C5B' }}
																			 fontSize="small" 
																		/>
																	</a>
																</IconButton>
																<IconButton aria-label="delete" size="large">
																	<a
																		href={place.instagram}
																		target="_blank"
																		rel="noreferrer"
																	>
																		<TwitterIcon
																		
																			style={{ color: '#00acee' }}
																			 fontSize="small" 
																		/>
																	</a>
																</IconButton>
															</Box>
														</Grid>
													</Grid>
												</Card>
											</Grid>
										))}
								</Grid>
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

export default ZoneDetailsPage;
