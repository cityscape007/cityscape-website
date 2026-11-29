/* eslint-disable jsx-a11y/img-redundant-alt */
/* eslint-disable react/jsx-no-bind */
/* eslint-disable react/self-closing-comp */
/* eslint-disable react/button-has-type */
/* eslint-disable jsx-a11y/media-has-caption */
/* eslint-disable no-unused-vars */
/* eslint-disable react/jsx-props-no-spreading */
// import WifiCalling3OutlinedIcon from '@mui/icons-material/WifiCalling3Outlined';
import VolumeMuteIcon from '@mui/icons-material/VolumeMute';
import VolumeUpIcon from '@mui/icons-material/VolumeUp';
import { alpha, Box, Button, IconButton, Typography } from '@mui/material';
import { makeStyles } from '@mui/styles';
import { motion } from 'framer-motion';
import { useMemo, useRef, useState } from 'react';
import Slider from 'react-slick';

const dotsView = (dots) => (
	<div>
		<Box sx={{ flex: 1, backgroundColor: 'white', width: '0.025rem' }} />
		<Box
			component="ul"
			sx={{
				display: 'flex',
				flexDirection: 'column',
				padding: 0,
				// color: (theme) => alpha(theme.palette.primary.light, 1),
				color: 'white',
				'& > li': {
					py: 1,
				},
			}}
		>
			{dots}
		</Box>
		<Box sx={{ flex: 1, backgroundColor: 'white', width: '0.025rem' }} />
	</div>
);

const customPagination = (i) => <a>{i + 1}</a>;

const useStyles = makeStyles((theme) => ({
	slide: {
		display: 'flex !important',
		flexDirection: 'column',
		justifyContent: 'center',
		alignItems: 'center',
		// padding: theme.spacing(30, 10, 10, 10),
		textAlign: 'center',
		height: '100vh',
	},
	viewportHeader: {
		position: 'relative',
		height: '100vh',

		display: 'flex',
		alignItems: 'center',
		flexDirection: 'column',
		textAlign: 'center',
		justifyContent: 'center',
	},

	slide__slogan: {
		letterSpacing: '0.35rem !important',
		// fontSize: '6.875rem !important',
		// fontFamily: 'open_sanscondensed !important',
	},
	'slide__slogan--logo': {
		display: 'inline !important',
		position: 'absolute',
		top: '50%',
		transformOrigin: 'center left',
	},
}));

const BannerSection = () => {
	const classes = useStyles();
	const ref = useRef();
	const targetDivRef = useRef(null);
	function scrollToDiv() {
		targetDivRef.current.scrollIntoView({ behavior: 'smooth' });
	}

	const [animate, setAnimate] = useState(true);


	const [mutedVideo, setMutedVideo] = useState(true);

	const settings = useMemo(
		() => ({
			dots: true,
			speed: 1000,
			autoplaySpeed: 10000,
			// autoplay: true,
			fade: true,
			arrows: false,
			adaptiveHeight: true,
			pauseOnHover: false,
			// cssEase: 'cubic-bezier(0.165, 0.840, 0.440, 1.000)',
			afterChange: () => {
				console.log('after');
				setAnimate(true);
			},
			beforeChange: () => {
				console.log('before');
				setAnimate(false);
			},
			slidesToShow: 1,
			slidesToScroll: 1,
			// nextArrow: <SampleNextArrow />,
			// prevArrow: <SamplePrevArrow />,
			dotsClass: 'slick-dots slick-thumb slick-banner',
			appendDots: dotsView,
			customPaging: customPagination,
			responsive: [
				{
					breakpoint: 480,
					settings: {
						dots: false,
						draggable: true,
					},
				},
			],
		}),
		[]
	);

	const next = () => {
		ref.current.slickNext();
	};
	const previous = () => {
		ref.current.slickPrev();
	};


	// console.log(animate);

	return (
		<Box sx={{ backgroundColor: 'background.default1', height: { sm: '100vh', xs: '100vh' } }}>
			<Slider {...settings} ref={ref}>
				<Box className={classes.slide}>
					<motion.div
						animate={animate ? { y: 0, opacity: 1 } : { y: '100%', opacity: 0 }}
						transition={animate ? { duration: 1, delay: 1 } : { duration: 0 }}
					/>
					<video
						autoPlay
						muted={mutedVideo}
						loop

						id="myVideo"
						style={{
							objectFit: 'cover',
							width: '100vw',
							height: '100vh',
							position: 'fixed',
							aspectRatio: 16 / 9,
							top: '0',
							left: '0',
						}}
					>
						{/* <source
							src="./Cityscape Lifestyle AV for Website.mp4"
							type="video/mp4"
						/> */}
						{/* <source src="./sailboat-in-the-ocean-white-sailing-yacht-in-the-middle-of-the-boundless-ocean-aeri-SBV-336072042-HD.mp4" type="video/mp4" /> */}
						<source src="./Lifestyle Glimpse at a Glance with Sound.mp4" type="video/mp4" />
					</video>

					<header className={classes.viewportHeader} style={{ top: '-46%' }}>
						{/* <h1 className='text-sm un'>	CITYSCAPE LIFESTYLE</h1> */}
						{/* <Typography
							width="80%"
							variant="h2"
							fontWeight="200"
							color="text.white"
							className={[classes.slide__slogan, 'stroke-text'].join(' ')}
							sx={{fontFamily:'-apple-system'}}
						>
							CITYSCAPE LIFESTYLE
						</Typography> */}

						{/* <Typography sx={{ letterSpacing: '0.20rem', textAlign: 'center', mx: 'auto' }} width="50%">
							Bangladesh’s first ever high-end lifestyle brand, serving luxury for all.
						</Typography> */}
						<Box sx={{ display: 'flex' }}>
							<img src='./only_logo.png' alt="images" width={90} style={{ padding: '7px' }} ></img>


							<Typography variant='h5' sx={{ display: { sm: 'block', xs: 'none' } }} className='text-5xl font-extralight text-white'>CITYSCAPE LIFESTYLE</Typography>
							{/* <Typography variant='h6' sx={{ position: 'absolute', top: '42%', display: { sm: 'none', xs: 'block' } }} className='text-5xl'>CITYSCAPE</Typography>
						<Typography variant='h6' sx={{ position: 'absolute', top: '48%', display: { sm: 'none', xs: 'block' } }} className='text-5xl'>LIFESTYLE</Typography> */}
							{/* <Box sx={{ display: { sm: 'block', xs: 'none' } }}>
							<p className='text-xl font-extralight text-white'>Embrace the Extraordinary, Discover a Lifestyle Beyond Imagination.</p>
						</Box> */}
							{/* <Box sx={{ position: 'absolute', top: '55%', display: { sm: 'none', xs: 'block' } }}>
							<p className='text-lg font-light '>Elevate Your Lifestyle Experience.</p>
						</Box> */}
						</Box>



						<motion.div
							animate={
								animate ? { y: 0, opacity: 1 } : { y: '100px', opacity: 0 }
							}
							transition={animate ? { duration: 1 } : { duration: 0 }}
						>
							{/* <StyledButton sx={{ zIndex: '10000', mt: 10 }}>Get Started</StyledButton> */}
						</motion.div>




					</header>
					<IconButton aria-label="fingerprint" color="000" style={{
						zIndex: '10000',
						position: 'absolute',
						left: '100px',
						bottom: '100px',
						width: '150px',
						height: '150px',


					}}

						onClick={() => { console.log('onClick'); setMutedVideo(!mutedVideo); }}
					>
						{mutedVideo ? <VolumeMuteIcon /> : <VolumeUpIcon />}
					</IconButton>
				</Box>



			</Slider>
			{/* <Box
				sx={{
					opacity: '0.5',
					display: 'flex',
					position: 'absolute',
					left: '1rem',
					top: { sm: '60%' },
					bottom: { xs: '10%' },
					transformOrigin: 'top left',
					transform: { xs: 'rotate(0deg)', sm: 'rotate(-90deg)' },
					alignItems: 'center',
					gap: 2,
				}}
			>
				<Box
					component={motion.div}
					sx={{
						// bgcolor: (theme) => alpha(theme.palette.primary.light, 0.2),
						border: (theme) => `1px solid ${theme.palette.text.primary}`,
						// p: 2,
						borderRadius: '50%',
						width: 60,
						height: 60,
						display: 'flex',
						marginTop: '-150px',
						justifyContent: 'center',
						alignItems: 'center',
					}}
				>
					<WifiCalling3OutlinedIcon />
				</Box>
				<Box>
					<Typography
						sx={{
							marginTop: '-100px',
							fontWeight: 600,
						}}
					>
						RESERVATION
					</Typography>
					<Typography color="primary.main" sx={{ fontSize: 20,fontWeight: 600, }}>
						+880 1324-249067
					</Typography>
				</Box>
			</Box> */}
			<Box
				sx={{
					position: 'absolute',
					bottom: '4rem',
					right: 0,
					textAlign: 'center',
					mx: 'auto',
					width: '100%',
					display: { xs: 'none', sm: 'flex' },
					justifyContent: 'center',
					gap: 2,
					marginBottom: '40px'
				}}
			>

				{/* <IconButton
					onClick={previous}
					sx={{
						bgcolor: (theme) => alpha(theme.palette.primary.light, 0.2),
						p: 2,
						transition: 'all 0.5s',
						':hover': {
							transform: 'scale(0.9)',
							bgcolor: (theme) => alpha(theme.palette.primary.light, 0.8),
						},
					}}
				>
					<ArrowBackIosNewIcon sx={{ fontSize: '10px' }} />
				</IconButton> */}
				{/* <IconButton
					onClick={next}
					sx={{
						bgcolor: (theme) => alpha(theme.palette.primary.light, 0.2),
						p: 2,
						transition: 'all 0.5s',
						':hover': {
							transform: 'scale(0.9)',
							bgcolor: (theme) => alpha(theme.palette.primary.light, 0.8),
						},
					}}
				>
					<ArrowForwardIosIcon sx={{ fontSize: '10px' }} />
				</IconButton> */}
				<Button
					onClick={scrollToDiv}
					ref={targetDivRef}
					sx={{
						bgcolor: (theme) => alpha(theme.palette.primary.light),
						p: 2,
						transition: 'all 0.5s',
						':hover': {
							transform: 'scale(0.9)',
							bgcolor: (theme) => alpha(theme.palette.primary.light, 0.4),
						},
					}}

				>
					<img src='	https://www.ourhabitas.com/wp-content/themes/habitas-theme/img/icon-arrow-circle.svg' alt="Scroll bottom"></img>
				</Button>
			</Box>
		</Box>
	);
};

export default BannerSection;