/* eslint-disable react/button-has-type */
/* eslint-disable jsx-a11y/iframe-has-title */
/* eslint-disable react/no-unknown-property */
/* eslint-disable no-unused-vars */
/* eslint-disable react/jsx-props-no-spreading */
import AddLocationIcon from '@mui/icons-material/AddLocation';
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import FacebookIcon from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';
import TwitterIcon from '@mui/icons-material/Twitter';

import RestaurantIcon from '@mui/icons-material/Restaurant';

import {
	Avatar,
	Box,
	Card,
	CardActionArea,
	CardContent,
	CardMedia,
	Divider,
	Grid,
	Link,
	Stack,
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
				opacity: 0.5,
				height: '40px',
				width: '40px',
				padding: '10px',
				borderRadius: '30px',
				'&:hover': {
					opacity: 0.7,
					background: 'white',
					color: 'black',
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
				opacity: 0.5,
				height: '40px',
				width: '40px',
				padding: '10px',
				borderRadius: '30px',
				marginLeft: '32px',
				'&:hover': {
					opacity: 0.7,
					background: 'white',
					color: 'black',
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
	slidesToShow: 1,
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
	centerMode: false,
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

const CorporatePlaceDetailsPage = () => {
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

	const [expanded, setExpanded] = useState('panel1');

	const handleChange = (panel) => (event, newExpanded) => {
		// eslint-disable-next-line no-alert
		// alert(panel);
		setExpanded(expanded === panel ? null : panel);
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
					<Box>
						<div className="container">
							<Grid container>
								<Grid item xs={12} md={8} sx={{ pr: 2 }}>
									<Box>
										<Box sx={{ pt: 5 }}>
											{/* <Typography variant="h2"> {place?.placeDetail?.name}</Typography> */}
											<p className="py-4 text-4xl font-bold">
												{' '}
												{place?.placeDetail?.name}
											</p>
										</Box>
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
										<Grid container>
											{place.placeCuisine?.map((cuisine, i, row) => (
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
															<Typography
																variant="caption"
																gutterBottom
																sx={{ fontSize: 14 }}
															>
																{cuisine.title}{' '}
																{i + 1 === row.length ? '  ' : '   |  '}
															</Typography>
														</Typography>
													</Stack>
												</Grid>
											))}
										</Grid>

										<Box sx={{ pt: 3, pb: 4 }}>
											<Typography
												variant="subtitle1"
												dangerouslySetInnerHTML={{
													__html: place.placeDetail?.shortDescription,
												}}
											/>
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
										<p className="text-3xl mb-4 font-bold gap-4 pt-5">
											Amenities
										</p>
										<div class="grid grid-flow-row text-neutral-600 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
											{place.placeAmenities?.map((amenities, i, row) => (
												<div className=" rounded  bg-gray-100  text-center align-middle justify-center  dark:bg-gray-600  pt-4">
													<img
														class="  grayscale  hover:grayscale-0 object-center	mx-auto"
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
										{/* <button>View {showFullAccolades ? 'Less' : 'More'}</button> */}
									</Box>
									<Box sx={{ pt: 4 }}>
										<Typography
											variant="subtitle1"
											dangerouslySetInnerHTML={{
												__html: place.placeDetail?.longDescription,
											}}
										/>
									</Box>
								</Grid>

								<Grid item xs={12} md={4}>
									<Box sx={{ pt: 5 }}>
										<Reserve placeTable={place.placeTable} />
									</Box>
									<Box sx={{ pt: 5, pl: 3 }}>
										<Box sx={{ pt: 1 }}>
											<Stack direction="row" alignItems="center" gap={1}>
												<AddLocationIcon />

												<Typography variant="h5">Location</Typography>
											</Stack>
											<Typography variant="subtitle2" sx={{ pt: 3 }}>
												{place.placeDetail?.location}
											</Typography>
										</Box>
										<Box sx={{ pt: 3 }}>
											<Typography variant="h5">Operating Hours</Typography>
											{place.placeOperatingHours?.map((hour, i, row) => (
												<Grid container sx={{ pt: 3 }}>
													<Grid item xs={6}>
														<Typography variant="subtitle2">
															{hour.day}
														</Typography>
													</Grid>
													<Grid item xs={6}>
														<Typography variant="subtitle2">
															{format(new Date(hour.startTime), 'hh:mm a')} -{' '}
															{format(new Date(hour.endTime), 'hh:mm a')}
														</Typography>
													</Grid>
												</Grid>
											))}
										</Box>
										<Box sx={{ pt: 3 }}>
											<p className="text-2xl font-semibold pb-3">Contact Us</p>
											<div class="flex flex-row gap-x-2 pb-3">
												<div>
													<svg
														xmlns="http://www.w3.org/2000/svg"
														fill="none"
														viewBox="0 0 24 24"
														strokeWidth={1.5}
														stroke="currentColor"
														className="w-6 h-6"
													>
														<path
															strokeLinecap="round"
															strokeLinejoin="round"
															d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"
														/>
													</svg>
												</div>
												<div> {place.placeDetail?.phone}</div>
											</div>

											<div class="flex flex-row gap-x-2 pb-3 ">
												<div>
													<svg
														xmlns="http://www.w3.org/2000/svg"
														fill="none"
														viewBox="0 0 24 24"
														strokeWidth={1.5}
														stroke="currentColor"
														className="w-6 h-6"
													>
														<path
															strokeLinecap="round"
															strokeLinejoin="round"
															d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
														/>
													</svg>
												</div>
												<div> {place.placeDetail?.email}</div>
											</div>
										</Box>
										<Box sx={{ pt: 3 }}>
											<p className="font-medium	 text-2xl pb-3"> Follow us</p>

											<a
												href={place.placeDetail?.facebook}
												target="_blank"
												rel="noreferrer"
												className="px-2"
											>
												<FacebookIcon
													style={{ color: '#4267B2' }}
													fontSize="large"
												/>
											</a>

											<a
												href={place.placeDetail?.instagram}
												target="_blank"
												rel="noreferrer"
												className="px-2"
											>
												<InstagramIcon
													style={{ color: '#F14C5B' }}
													fontSize="large"
												/>
											</a>

											<a
												href={place.placeDetail?.instagram}
												target="_blank"
												rel="noreferrer"
											>
												<TwitterIcon
													style={{ color: '#00acee' }}
													fontSize="large"
												/>
											</a>
										</Box>
									</Box>
								</Grid>
							</Grid>
						</div>
						<Grid columnSpacing={12} className=" pt-2 mt-3 mb-2">
							<div className="bg-gray-100 dark:bg-zinc-900">
								<div className="container ">
									<h4 className="py-4 text-2xl font-semibold">Location</h4>
									<p className="py-2 text-lg font-semibold">
										{place.placeDetail?.location}
									</p>

									<div>
										<iframe
											className="w-100"
											src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3650.9974838588596!2d90.41368216498198!3d23.783103934573234!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755c79e94897477%3A0xb848c79de468c222!2sCityscape%20International%20Limited!5e0!3m2!1sen!2sbd!4v1683433374221!5m2!1sen!2sbd"
											height="450"
											width="100%"
											allowfullscreen=""
											loading="lazy"
											referrerpolicy="no-referrer-when-downgrade"
										/>
									</div>
								</div>
							</div>
							<Grid item xs={12}>
								<Grid container spacing={4} sx={{ pt: 5 }}>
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
														<Typography
															gutterBottom
															variant="h5"
															component="div"
														>
															{place.name}
														</Typography>
														<Stack
															direction="row"
															alignItems="center"
															gap={1}
															sx={{ pt: 2 }}
														>
															<RestaurantIcon sx={{ pl: 0 }} />
															{place.placeCuisine.map((cuisine, i, row) => (
																<Typography variant="caption" gutterBottom>
																	{cuisine.title}{' '}
																	{i + 1 === row.length ? '  ' : '   |  '}
																</Typography>
															))}
														</Stack>
														<Divider light sx={{ py: 2 }} />
														<Stack
															direction="row"
															alignItems="center"
															gap={1}
															sx={{ pt: 2 }}
														>
															<AddLocationIcon />
															<Typography variant="subtitle2">
																{place.location}
															</Typography>
														</Stack>
													</CardContent>
												</CardActionArea>
											</Card>
										</Grid>
									))}
								</Grid>

								<section class="">
									<div class=" px-6 py-10 mx-auto bg-white dark:bg-black">
										<div class="container">
											<h1 class="text-2xl font-semibold text-gray-800 lg:text-3xl dark:text-white">
												FAQs
											</h1>
											<hr class="my-6 border-gray-200 dark:border-gray-700" />
											{place?.placeFaq?.map((faq) => (
												<div>
													<div>
														<button
															className="flex items-center focus:outline-none"
															onClick={handleChange(faq.placeFaqId)}
														>
															{expanded !== faq.placeFaqId ? (
																<svg
																	xmlns="http://www.w3.org/2000/svg"
																	fill="none"
																	viewBox="0 0 24 24"
																	strokeWidth={1.5}
																	stroke="currentColor"
																	className="w-6 h-6"
																>
																	<path
																		strokeLinecap="round"
																		strokeLinejoin="round"
																		d="M12 4.5v15m7.5-7.5h-15"
																	/>
																</svg>
															) : (
																<svg
																	xmlns="http://www.w3.org/2000/svg"
																	fill="none"
																	viewBox="0 0 24 24"
																	strokeWidth={1.5}
																	stroke="currentColor"
																	className="w-6 h-6"
																>
																	<path
																		strokeLinecap="round"
																		strokeLinejoin="round"
																		d="M19.5 12h-15"
																	/>
																</svg>
															)}

															<h1 className="mx-4 text-xl text-gray-700 dark:text-white">
																{faq.question}
															</h1>
														</button>
														{expanded === faq.placeFaqId ? (
															<div class="flex mt-8 md:mx-10">
																<span class="border border-gray-950" />

																<p class="max-w-3xl px-4 text-gray-500 dark:text-gray-300">
																	{faq.answer}
																</p>
															</div>
														) : null}
													</div>

													<hr class="my-8 border-gray-200 dark:border-gray-700" />
												</div>
											))}
										</div>
									</div>
								</section>
								<box sx={{ py: 5 }}>
									<div className=" pt-5 bg-gray-100 dark:bg-zinc-900">
										<div className="container">
											<h4 className="font-sans text-3xl font-semibold">
												What people are saying
											</h4>
											<div className="flex py-3">
												<div class="grid grid-cols-3 divide-x">
													<div className="px-1">
														<Rating
															name="half-rating"
															value={placeReviewsAvg}
															precision={0.01}
															readOnly
															size="small"
														/>{' '}
														<span className="pl-2 text-1xl">
															{placeReviewsAvg || 0} out of 5
														</span>
													</div>
													<div className="px-2">
														<span className="pl-2 text-1xl ">
															{place?.placeReview?.length} Reviews
														</span>
													</div>
												</div>
											</div>
											<Grid container>
												<div className="divide-y ">
													{place?.placeReview?.map((review, index) => (
														<div className="py-5">
															<article>
																<div class="flex items-center mb-4 space-x-4">
																	<Avatar
																		alt={review.reviewBy}
																		src="/static/images/avatar/1.jpg"
																	/>
																	<div class="space-y-1 font-medium dark:text-gray-200">
																		<p>{review.reviewBy}</p>
																	</div>
																</div>
																<div class="flex items-center mb-1">
																	<Rating
																		name="half-rating"
																		defaultValue={review.rating}
																		precision={0.5}
																		readOnly
																		size="small"
																	/>
																	<h3 class="ml-2 text-sm font-semibold text-gray-900 dark:text-gray-300">
																		{review.review}
																	</h3>
																</div>
																<footer class="mb-5 text-sm text-gray-800 dark:text-gray-400">
																	<p>
																		Reviewed on{' '}
																		<time datetime="2017-03-03 19:00">
																			{' '}
																			{format(
																				new Date(review.setOn),
																				'LLLL dd,yyyy'
																			)}
																		</time>
																	</p>
																</footer>
																<p class="mb-2 text-gray-700 dark:text-gray-400">
																	{review.shortDescription}
																</p>

																<aside>
																	<p class="mt-1 text-xs text-gray-500 dark:text-gray-400">
																		{index * 5 + 20 + 3} people found this
																		helpful
																	</p>
																	<div class="flex items-center mt-3 space-x-3 divide-x divide-gray-200 dark:divide-gray-600">
																		<a
																			href="#"
																			class="text-gray-900 bg-white border border-gray-300 focus:outline-none hover:bg-gray-100 focus:ring-4 focus:ring-gray-200 font-medium rounded-lg text-xs px-2 py-1.5 dark:bg-gray-800 dark:text-white dark:border-gray-600 dark:hover:bg-gray-700 dark:hover:border-gray-600 dark:focus:ring-gray-700"
																		>
																			Helpful
																		</a>
																		<a
																			href="#"
																			class="pl-4 text-sm font-medium text-blue-600 hover:underline dark:text-blue-500"
																		>
																			Report abuse
																		</a>
																	</div>
																</aside>
															</article>
														</div>
													))}
												</div>
											</Grid>
										</div>
									</div>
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

export default CorporatePlaceDetailsPage;
