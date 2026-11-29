/* eslint-disable react/jsx-props-no-spreading */
/* eslint-disable no-unused-vars */
import { Box, Grid, Typography } from '@mui/material';
import { makeStyles } from '@mui/styles';
import { useEffect, useRef, useState } from 'react';
import { methods, offerUrls } from '../../apis/urls';
import useAxios from '../../apis/useAxios';
import Slide2Image from '../../assets/images/banner.png';

const useStyles = makeStyles((theme) => ({
	section: {
		position: 'relative',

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
	className: 'slick-offers',
	autoplay: true,
	arrows: true,
	autoplaySpeed: 5000,
	infinite: true,
	speed: 1000,
	slidesToShow: 3,
	slidesToScroll: 1,
	dotsClass: 'slick-dots slick-thumb slick-quote',
	appendDots: (dots) => <ul style={{ bottom: '-50px' }}>{dots}</ul>,
	customPaging: () => (
		<Box sx={{ width: 10, height: 10, borderRadius: '50%', border: '1px solid white', overflow: 'hidden' }} />
	),
};

const OfferListPage = () => {
	const classes = useStyles();
	const [servicesList, setServicesList] = useState([]);
	const { loading, requestToServerWith, error: requestError } = useAxios();
	const [active, setActive] = useState(undefined);
	const sliderRef = useRef();
	useEffect(() => {
		// eslint-disable-next-line no-unused-vars
		const fetchData = async () => {
			const response = await requestToServerWith({
				url: offerUrls.offerList,
				method: methods.GET,
			});
			setServicesList(response?.data?.data || []);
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
				<Typography variant="h2" fontWeight="bolder" className={[classes.slide__slogan].join(' ')} sx={{ pt: 4 }}>
					All Premiums, One Place
				</Typography>
			</Box>
			<section>
				{/* row start */}
				<Grid
					direction="rows"
					container
					spacing={2}
					sx={{
						padding: (theme) => theme.spacing(10),
					}}
				>
					{servicesList.map((offer, index) => (
						<Grid item xs={12} sm={4}>
							<Box
								sx={{ position: 'relative', overflow: 'visible' }}
								onMouseEnter={() => setActive(index)}
								onMouseLeave={() => setActive(undefined)}
							>
								<Box sx={{ overflow: 'hidden' }}>
									<img
										src={offer.offerImage}
										alt="hello"
										width="100%"
										style={{
											transition: 'all 0.5s',
											opacity: active === index ? 0.5 : 0.8,
											transform: active === index ? 'scale(1.2)' : 'scale(1)',
										}}
									/>
								</Box>
								<Box
									sx={{
										position: 'absolute',
										bgcolor: 'white',
										bottom: 0,
										left: '50%',
										width: '90%',
										transform: active === index ? 'translateY(-50%) translateX(-50%)' : 'translateX(-50%)',
										transition: 'all 0.5s',
										p: 2,
									}}
								>
									<Typography variant="caption" letterSpacing={8} color="black">
										{offer.title}
									</Typography>
									{/* <Typography fontWeight={100} letterSpacing={4} mb={2} color="black">
										{offer.description}
									</Typography> */}
								</Box>
								<Box
									sx={{
										position: 'absolute',
										// width: '10%',
										top: '1rem',
										left: '1rem',
										p: 1,
										background: '#C4AC86',
										opacity: 0.9,
									}}
								>
									<Typography fontSize="12" fontWeight="bold" color="black">
										{offer.discounts}
									</Typography>
								</Box>
								{/* just a workaround for overflow issue */}
								<Box sx={{ bgcolor: 'white', opacity: 0 }} />
								{/* just a workaround for overflow issue */}
							</Box>
						</Grid>
					))}
				</Grid>
				{/* row end */}
			</section>
		</Box>
	);
};

export default OfferListPage;
