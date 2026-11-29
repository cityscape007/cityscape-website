/* eslint-disable react/jsx-props-no-spreading */
/* eslint-disable no-unused-vars */
import { Box, Typography } from '@mui/material';
import { makeStyles } from '@mui/styles';
import { format } from 'date-fns';
import { useRef, useState } from 'react';
import { useInView } from 'react-intersection-observer';
import Slider from 'react-slick';
import RoundSvg from '../../assets/svgs/RoundSvg';

const settings = {
	mobileFirst: true,
	className: 'slick-offers',
	autoplay: true,
	arrows: true,
	autoplaySpeed: 5000,
	infinite: true,
	speed: 1000,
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
	dotsClass: 'slick-dots slick-thumb slick-quote',
	appendDots: (dots) => <ul style={{ bottom: '-50px' }}>{dots}</ul>,
	customPaging: () => (
		<Box sx={{ width: 10, height: 10, borderRadius: '50%', border: '1px solid white', overflow: 'hidden' }} />
	),
};

const useStyles = makeStyles((theme) => ({
	section: {
		padding: theme.spacing(15, 0),
		backgroundColor: theme.palette.secondary.main,
		overflow: 'hidden',
	},
}));

const OffersSection = ({ offerList }) => {
	const { ref, inView } = useInView({
		threshold: 0.25,
	});
	const [active, setActive] = useState(undefined);
	const sliderRef = useRef();
	const classes = useStyles();
	const next = () => {
		ref.current.slickNext();
	};
	const previous = () => {
		ref.current.slickPrev();
	};
	console.log(offerList);
	return (
		<section>
			<Box sx={{ position: 'absolute', top: '-20%', left: '50%', opacity: '0.2', transform: 'translateX(-50%)' }}>
				<RoundSvg />
			</Box>
			<Box sx={{ width: '100%', mx: 'auto', position: 'relative', color: 'white' }} ref={ref}>
				<Slider {...settings} ref={sliderRef}>
					{offerList?.map((offer, index) => (
						<Box
							sx={{ position: 'relative', overflow: 'visible' }}
							onMouseEnter={() => setActive(index)}
							onMouseLeave={() => setActive(undefined)}
						>
							<Box sx={{ overflow: 'hidden' }}>
								<img
									src={offer.imagePath}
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
								<Typography variant="h6" fontWeight={100} letterSpacing={4} mb={2} color="black">
									{offer.shortDescription}
								</Typography>
							</Box>
							<Box
								sx={{
									position: 'absolute',
									// width: '10%',
									top: '1rem',
									left: '1rem',
									p: 1,
									border: '1px solid white',
								}}
							>
								<Typography variant="h6"> {format(new Date(offer.endTime), 'dd-MMM')}</Typography>
								<Typography variant="caption"> {offer.shortDescription}</Typography>
							</Box>
							{/* just a workaround for overflow issue */}
							<Box sx={{ bgcolor: 'white', p: 2, opacity: 0 }} />
							{/* just a workaround for overflow issue */}
						</Box>
					))}
				</Slider>

				{/* <IconButton
					onClick={previous}
					sx={{
						position: 'absolute',
						left: '2rem',
						top: '50%',
						transform: 'translateY(-50%)',
						bgcolor: (theme) => alpha(theme.palette.primary.light, 0.2),
						border: (theme) => `1px solid ${theme.palette.text.primary}`,
						p: 2,
						transition: 'all 0.5s',
						':hover': {
							bgcolor: (theme) => alpha(theme.palette.primary.light, 0.8),
						},
					}}
				>
					<ArrowBackIosNewIcon sx={{}} />
				</IconButton> */}
				{/* <IconButton
					onClick={next}
					sx={{
						position: 'absolute',
						right: '2rem',
						top: '50%',
						transform: 'translateY(-50%)',
						bgcolor: (theme) => alpha(theme.palette.primary.light, 0.2),
						border: '1px solid white',
						p: 2,
						transition: 'all 0.5s',
						':hover': {
							bgcolor: (theme) => alpha(theme.palette.primary.light, 0.8),
						},
					}}
				>
					<ArrowForwardIosIcon sx={{}} />
				</IconButton> */}
			</Box>
		</section>
	);
};

export default OffersSection;
