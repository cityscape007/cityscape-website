/* eslint-disable no-unused-vars */
/* eslint-disable react/jsx-props-no-spreading */
import { Box, Typography } from '@mui/material';
import { makeStyles } from '@mui/styles';
import { useInView } from 'react-intersection-observer';
import Slider from 'react-slick';
import AboutUsSvg from '../../../assets/svgs/AboutUsSvg';
import BarIcon from '../../../assets/svgs/BarIcon';
import AnimatedHeader from '../../atoms/AnimatedHeader';
import AbsoluteBorderedBackground from '../AbsoluteBorderedBackGround';

const settings = {
	dots: true,
	infinite: true,
	speed: 500,
	slidesToShow: 1,
	slidesToScroll: 1,
	prevArrow: 'slick-dots slick-thumb',
	dotsClass: 'slick-dots slick-thumb',
	appendDots: (dots) => <ul style={{ bottom: '-50px' }}>{dots}</ul>,
	customPaging: (i) => <div style={{ textAlign: 'center' }}>{i + 1}</div>,
};

const useStyles = makeStyles((theme) => ({
	section: {
		position: 'relative',
		overflow: 'hidden',
		textAlign: 'center',

		'& > *': {
			position: 'relative',
			zIndex: '100',
		},
	},
}));

const AboutSection = () => {
	const classes = useStyles();
	const { ref, inView } = useInView({
		threshold: 0.25,
	});

	return (
		<section className={classes.section} ref={ref}>
			<AbsoluteBorderedBackground />
			<Box sx={{ position: 'absolute', top: '-20%', left: 10 }}>
				<AboutUsSvg />
			</Box>
			<Box sx={{ padding: (theme) => theme.spacing(15) }}>
				<Box>
					<BarIcon sx={{ display: 'block' }} />
				</Box>
				<AnimatedHeader inView={inView} label="About Our club" />
				<Box>
					<Box sx={{ width: '70%', mx: 'auto', mb: 10 }}>
						<Slider {...settings}>
							<Box>
								<Typography variant="h4" color="primary.main" fontWeight="bold" sx={{ mb: 4 }}>
									We serve the premiums
								</Typography>
								<Typography lineHeight="2rem" variant="h6">
									Cetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad
									minim veniam, quis nostrud exercitation ullamco la boris nisi ut aliquip ex ea commodo consequat. Duis
									aute irure dolor in reprehenderit quis nostrud exercitation ullamco laboris nisi ut aliquip exea. Qute
									irure dolor in reprehenderit quis nostrud\r\rexercitation ullamco laboris nisi ut aliquip ex ea commod
									ouis nostrud exerceo la boris nisi ut aliquip ex ea commodo consequat.
								</Typography>
							</Box>

							<Box>
								<Typography variant="h5" sx={{ mb: 4 }}>
									We serve the premiums
								</Typography>
								<Typography>
									Cetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad
									minim veniam, quis nostrud exercitation ullamco la boris nisi ut aliquip ex ea commodo consequat. Duis
									aute irure dolor in reprehenderit quis nostrud exercitation ullamco laboris nisi ut aliquip exea. Qute
									irure dolor in reprehenderit quis nostrud\r\rexercitation ullamco laboris nisi ut aliquip ex ea commod
									ouis nostrud exerceo la boris nisi ut aliquip ex ea commodo consequat.
								</Typography>
							</Box>
							<Box>
								<Typography variant="h5" sx={{ mb: 4 }}>
									We serve the premiums
								</Typography>
								<Typography>
									Cetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad
									minim veniam, quis nostrud exercitation ullamco la boris nisi ut aliquip ex ea commodo consequat. Duis
									aute irure dolor in reprehenderit quis nostrud exercitation ullamco laboris nisi ut aliquip exea. Qute
									irure dolor in reprehenderit quis nostrud\r\rexercitation ullamco laboris nisi ut aliquip ex ea commod
									ouis nostrud exerceo la boris nisi ut aliquip ex ea commodo consequat.
								</Typography>
							</Box>
						</Slider>
					</Box>
				</Box>
			</Box>
		</section>
	);
};

export default AboutSection;
