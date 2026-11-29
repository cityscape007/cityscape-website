/* eslint-disable no-unused-vars */
/* eslint-disable react/jsx-props-no-spreading */
import AddLocationIcon from '@mui/icons-material/AddLocation';
import {
	alpha,
	Box,
	Card,
	CardContent,
	Divider,
	Grid,
	Stack,
	// eslint-disable-next-line prettier/prettier
	Typography
} from '@mui/material';
import { makeStyles } from '@mui/styles';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Slider from 'react-slick';
import { methods, zoneUrls } from '../../apis/urls';
import useAxios from '../../apis/useAxios';
import Slide2Image from '../../assets/images/banner.png';

import StyledButton from '../../components/atoms/StyledButton';

const useStyles = makeStyles((theme) => ({
	section: {
		position: 'relative',
		padding: theme.spacing(10, 10),
	},
	headerSection: {
		backgroundSize: 'cover',
		padding: theme.spacing(20, 10),
		textAlign: 'center',
	},
}));

const settings = {
	dots: false,
	infinite: true,
	speed: 300,
	slidesToShow: 2,
	slidesToScroll: 2,
	loopIfEqual: false,
	centerMode: true,
	vertical: false,
	dotsClass: 'slick-dots slick-thumb',
	appendDots: (dots) => <ul style={{ bottom: '-50px' }}>{dots}</ul>,
	customPaging: (i) => <div style={{ textAlign: 'center' }}>{i + 1}</div>,
};

const ZoneListPage = () => {
	const classes = useStyles();
	const [zoneList, setZoneList] = useState([]);
	const { loading, requestToServerWith, error: requestError } = useAxios();
	const navigateTo = useNavigate();

	const zoneDetailsClick = (zone) => {
		navigateTo(`/zonedetails/${zone.zoneId}`);
	};
	const placeDetailsClick = (place) => {
		console.log(place);
		navigateTo(`/placedetails/${place.placeId}`);
	};

	useEffect(() => {
		// eslint-disable-next-line no-unused-vars
		const fetchData = async () => {
			const response = await requestToServerWith({
				url: zoneUrls.zonelist,
				method: methods.GET,
			});
			setZoneList(response?.data?.data || []);
		};
		fetchData();
	}, [requestToServerWith]);

	return (
		<Box>
			<Box
				className={[classes.headerSection].join(' ')}
				sx={{
					background: `linear-gradient(0deg, rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url(${Slide2Image})`,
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
							md: 20,
							sm: 15,
							xs: 10,
						},
						textTransform: 'uppercase',
					}}
				>
					All Premiums, One Place
				</Typography>
			</Box>
			<section className={classes.section}>
				{/* row start */}

				{zoneList
					.sort((a, b) => a.serial - b.serial)
					.map((zone, index) => (
						<Grid container direction="row" alignItems="stretch" key={zone.zoneId}>
							<Grid item xl={12} order={{ md: index % 2, lg: index % 2 }}>
								<Box sx={{ overflow: 'hidden', height: '100%' }}>
									<Box
										onClick={() => zoneDetailsClick(zone)}
										component="img"
										sx={{
											objectFit: 'cover',
											width: '100%',
											height: '100%',
											transition: 'transform 0.5s',
											cursor: 'pointer',
											'&:hover': { transform: 'scale(1.2)' },
										}}
										src={zone.zoneImage[0]?.imagePath}
										alt="test"
									/>
								</Box>
							</Grid>
							<Grid item xs={12}>
								<Box
									sx={{
										bgcolor: (theme) => alpha(theme.palette.secondary.light, 0.5),
										p: 4,
										display: 'flex',
										flexDirection: 'column',
										justifyContent: 'center',
										gap: 0,
										height: '100%',
									}}
								>
									<Typography
										variant="caption"
										letterSpacing={3}
										sx={{
											color: (theme) => alpha(theme.palette.primary.main, 0.5),
										}}
									>
										{zone.shortDescription}
									</Typography>
									<Typography variant="h3" letterSpacing={2}>
										{zone.name}
									</Typography>
									<Typography variant="caption" sx={{ pt: 2, pb: 2 }} letterSpacing={2}>
										{zone.longDescription}
									</Typography>
									<Slider {...settings} sx={{ pb: 2 }}>
										{zone.place.map((place) => (
											<Grid
												direction="row"
												alignItems="stretch"
												key={place.placeId}
												container
												spacing={2}
												sx={{ cursor: 'pointer', display: 'flex' }}
											>
												<Grid
													item
													xs={12}
													onClick={() => {
														placeDetailsClick(place);
													}}
												>
													<Card>
														<Box
															component="img"
															src={place.placeImage[0]?.imagePath}
															sx={{
																objectFit: 'cover',
																width: '100%',
																height: '150px',
																transition: 'transform 0.5s',
																cursor: 'pointer',
																'&:hover': { transform: 'scale(1.2)' },
															}}
															alt={place.title}
															loading="lazy"
														/>
														<CardContent>
															<Typography
																letterSpacing={1}
																gutterBottom
																variant="h4"
																component="div"
																sx={{ cursor: 'pointer', fontSize: '23px !important' }}
															>
																{place.name}
															</Typography>

															<Grid container>
																{place.placeCuisine?.map((cuisine, i, row) => (
																	<Grid item>
																		<Stack direction="row" alignItems="center" gap={1} sx={{ pt: 1 }}>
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
																				<Typography variant="caption" gutterBottom letterSpacing={2}>
																					{cuisine.title} {i + 1 === row.length ? '  ' : '   |  '}
																				</Typography>
																			</Typography>
																		</Stack>
																	</Grid>
																))}
															</Grid>

															<Divider light />
															<Stack direction="row" alignItems="center" gap={1} sx={{ pt: 2 }}>
																<AddLocationIcon />
																<Typography variant="caption" letterSpacing={2}>
																	{place.location}
																</Typography>
															</Stack>
														</CardContent>
													</Card>
												</Grid>
											</Grid>
										))}
									</Slider>
									<Box sx={{ pt: 2 }} />
									<StyledButton
										onClick={() => {
											zoneDetailsClick(zone);
										}}
										sx={{ width: 'fit-content' }}
									>
										View details
									</StyledButton>
								</Box>
							</Grid>
						</Grid>
					))}

				{/* row end */}
			</section>
		</Box>
	);
};

export default ZoneListPage;
