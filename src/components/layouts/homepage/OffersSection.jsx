/* eslint-disable react/jsx-props-no-spreading */
/* eslint-disable no-unused-vars */
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import { alpha, Box, IconButton, Typography } from '@mui/material';
import { makeStyles } from '@mui/styles';
import { useRef, useState } from 'react';
import { useInView } from 'react-intersection-observer';
import Slider from 'react-slick';
import ZoneOffer from '../../../assets/images/zone1.jpeg';
import RoundSvg from '../../../assets/svgs/RoundSvg';
import AnimatedHeader from '../../atoms/AnimatedHeader';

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

const useStyles = makeStyles((theme) => ({
	section: {
		padding: theme.spacing(15, 0),
		backgroundColor: theme.palette.secondary.main,
		overflow: 'hidden',
	},
}));

const OffersSection = () => {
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
	console.log(active);
	return (
		<section className={classes.section}>
			<Box sx={{ position: 'absolute', top: '-20%', left: '50%', opacity: '0.2', transform: 'translateX(-50%)' }}>
				<RoundSvg />
			</Box>
			<Box sx={{ width: '80%', mx: 'auto', position: 'relative', color: 'white' }} ref={ref}>
				<Box sx={{ paddingLeft: '15px', textAlign: 'center' }}>
					<AnimatedHeader inView={inView} label="Offers for You" />
				</Box>
				<Slider {...settings} ref={sliderRef}>
					<Box
						sx={{ position: 'relative', overflow: 'visible' }}
						onMouseEnter={() => setActive(0)}
						onMouseLeave={() => setActive(undefined)}
					>
						<Box sx={{ overflow: 'hidden' }}>
							<img
								src="http://duruthemes.com/demo/html/cappa/demo2/img/news/1.jpg"
								alt="hello"
								width="100%"
								style={{
									transition: 'all 0.5s',
									opacity: active === 0 ? 0.5 : 0.8,
									transform: active === 0 ? 'scale(1.2)' : 'scale(1)',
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
								transform: active === 0 ? 'translateY(-50%) translateX(-50%)' : 'translateX(-50%)',
								transition: 'all 0.5s',
								p: 2,
							}}
						>
							<Typography variant="caption" letterSpacing={8} color="black">
								The Restaurants
							</Typography>
							<Typography variant="h6" fontWeight={100} letterSpacing={4} mb={2} color="black">
								40% Off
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
							<Typography variant="h6">DEC</Typography>
							<Typography variant="caption">045</Typography>
						</Box>
						{/* just a workaround for overflow issue */}
						<Box sx={{ bgcolor: 'white', p: 2, opacity: 0 }} />
						{/* just a workaround for overflow issue */}
					</Box>

					<Box
						sx={{ position: 'relative', overflow: 'visible' }}
						onMouseEnter={() => setActive(1)}
						onMouseLeave={() => setActive(undefined)}
					>
						<Box sx={{ overflow: 'hidden' }}>
							<img
								src="http://duruthemes.com/demo/html/cappa/demo2/img/news/2.jpg"
								alt="hello"
								width="100%"
								style={{
									transition: 'all 0.5s',
									opacity: active === 1 ? 0.5 : 0.8,
									transform: active === 1 ? 'scale(1.2)' : 'scale(1)',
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
								transform: active === 1 ? 'translateY(-50%) translateX(-50%)' : 'translateX(-50%)',
								transition: 'all 0.5s',
								p: 2,
							}}
						>
							<Typography variant="caption" letterSpacing={8} color="black">
								SPA
							</Typography>
							<Typography variant="h6" fontWeight={100} letterSpacing={4} mb={2} color="black">
								30% Off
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
							<Typography variant="h6">DEC</Typography>
							<Typography variant="caption">05</Typography>
						</Box>
						{/* just a workaround for overflow issue */}
						<Box sx={{ bgcolor: 'white', p: 2, opacity: 0 }} />
						{/* just a workaround for overflow issue */}
					</Box>

					<Box
						sx={{ position: 'relative', overflow: 'visible' }}
						onMouseEnter={() => setActive(2)}
						onMouseLeave={() => setActive(undefined)}
					>
						<Box sx={{ overflow: 'hidden' }}>
							<img
								src="http://duruthemes.com/demo/html/cappa/demo2/img/news/3.jpg"
								alt="hello"
								width="100%"
								style={{
									transition: 'all 0.5s',
									opacity: active === 2 ? 0.5 : 0.8,
									transform: active === 2 ? 'scale(1.2)' : 'scale(1)',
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
								transform: active === 2 ? 'translateY(-50%) translateX(-50%)' : 'translateX(-50%)',
								transition: 'all 0.5s',
								p: 2,
							}}
						>
							<Typography variant="caption" letterSpacing={8} color="black">
								Jacuzzi
							</Typography>
							<Typography variant="h6" fontWeight={100} letterSpacing={4} mb={2} color="black">
								20% Off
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
							<Typography variant="h6">DEC</Typography>
							<Typography variant="caption">06</Typography>
						</Box>
						{/* just a workaround for overflow issue */}
						<Box sx={{ bgcolor: 'white', p: 2, opacity: 0 }} />
						{/* just a workaround for overflow issue */}
					</Box>

					<Box
						sx={{ position: 'relative', overflow: 'visible' }}
						onMouseEnter={() => setActive(3)}
						onMouseLeave={() => setActive(undefined)}
					>
						<Box sx={{ overflow: 'hidden' }}>
							<img
								src="http://duruthemes.com/demo/html/cappa/demo2/img/news/4.jpg"
								alt="hello"
								width="100%"
								style={{
									transition: 'all 0.5s',
									opacity: active === 3 ? 0.5 : 0.8,
									transform: active === 3 ? 'scale(1.2)' : 'scale(1)',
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
								transform: active === 3 ? 'translateY(-50%) translateX(-50%)' : 'translateX(-50%)',
								transition: 'all 0.5s',
								p: 2,
							}}
						>
							<Typography variant="caption" letterSpacing={8} color="black">
								Gym
							</Typography>
							<Typography variant="h6" fontWeight={100} letterSpacing={4} mb={2} color="black">
								30% Off
							</Typography>
						</Box>
						<Box
							sx={{
								position: 'absolute',
								// width: '10%',
								// height: '80%',
								top: '1rem',
								left: '1rem',
								p: 1,
								border: '1px solid white',
							}}
						>
							<Typography variant="h6">DEC</Typography>
							<Typography variant="caption">04</Typography>
						</Box>
						{/* just a workaround for overflow issue */}
						<Box sx={{ bgcolor: 'white', p: 2, opacity: 0 }} />
						{/* just a workaround for overflow issue */}
					</Box>

					<Box
						sx={{ position: 'relative', overflow: 'visible' }}
						onMouseEnter={() => setActive(4)}
						onMouseLeave={() => setActive(undefined)}
					>
						<Box sx={{ overflow: 'hidden' }}>
							<img
								src={ZoneOffer}
								alt="hello"
								width="100%"
								style={{
									transition: 'all 0.5s',
									opacity: active === 4 ? 0.5 : 0.8,
									transform: active === 4 ? 'scale(1.2)' : 'scale(1)',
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
								transform: active === 4 ? 'translateY(-50%) translateX(-50%)' : 'translateX(-50%)',
								transition: 'all 0.5s',
								p: 2,
							}}
						>
							<Typography variant="caption" letterSpacing={8} color="black">
								The Theme Zones
							</Typography>
							<Typography variant="h6" fontWeight={100} letterSpacing={4} mb={2} color="black">
								30% Off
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
							<Typography variant="h6">DEC</Typography>
							<Typography variant="caption">04</Typography>
						</Box>
						{/* just a workaround for overflow issue */}
						<Box sx={{ bgcolor: 'white', p: 2, opacity: 0 }} />
						{/* just a workaround for overflow issue */}
					</Box>

					<Box
						sx={{ position: 'relative', overflow: 'visible' }}
						onMouseEnter={() => setActive(5)}
						onMouseLeave={() => setActive(undefined)}
					>
						<Box sx={{ overflow: 'hidden' }}>
							<img
								src="http://duruthemes.com/demo/html/cappa/demo2/img/news/6.jpg"
								alt="hello"
								width="100%"
								style={{
									transition: 'all 0.5s',
									opacity: active === 5 ? 0.5 : 0.8,
									transform: active === 5 ? 'scale(1.2)' : 'scale(1)',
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
								transform: active === 5 ? 'translateY(-50%) translateX(-50%)' : 'translateX(-50%)',
								transition: 'all 0.5s',
								p: 2,
							}}
						>
							<Typography variant="caption" letterSpacing={8} color="black">
								Coffee Shop
							</Typography>
							<Typography variant="h6" fontWeight={100} letterSpacing={4} mb={2} color="black">
								25% Off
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
							<Typography variant="h6">DEC</Typography>
							<Typography variant="caption">04</Typography>
						</Box>
						{/* just a workaround for overflow issue */}
						<Box sx={{ bgcolor: 'white', p: 2, opacity: 0 }} />
						{/* just a workaround for overflow issue */}
					</Box>
				</Slider>

				<IconButton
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
				</IconButton>
				<IconButton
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
				</IconButton>
			</Box>
		</section>
	);
};

export default OffersSection;
