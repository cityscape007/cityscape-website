/* eslint-disable jsx-a11y/alt-text */
import { Box, Button, Typography } from '@mui/material';
import { makeStyles } from '@mui/styles';
import { useInView } from 'react-intersection-observer';
import Gallery1 from '../../../assets/images/eat.jpg';
import Gallery2 from '../../../assets/images/spaday.jpg';
import Gallery4 from '../../../assets/images/vrgaming.jpg';
import Gallery3 from '../../../assets/images/yogasession.jpg';
import TridentSvg from '../../../assets/svgs/TridentSvg';
import AnimatedHeader from '../../atoms/AnimatedHeader';
import AbsoluteBorderedBackground from '../AbsoluteBorderedBackGround';

const useStyles = makeStyles((theme) => ({
	galleryGrid: {
		display: 'grid',
		gridTemplateColumns: '1fr 1fr 1fr 1fr',
		gap: '20px',
	},

	styledHeader: {
		position: 'relative',
		display: 'inline-block',
		padding: '0 20px 20px 20px',
		'&:before': {
			content: '""',
			position: 'absolute',
			left: 0,
			bottom: 0,
			width: '100%',
			height: '2px',
			backgroundColor: theme.palette.primary.main,
		},
		'&:after': {
			content: '""',
			position: 'absolute',
			left: '50%',
			bottom: '-5px',
			width: '7px',
			height: '7px',
			backgroundColor: theme.palette.primary.main,
			outline: `2px solid ${theme.palette.primary.main}`,
			outlineOffset: '2px',
			transform: 'rotate(45deg) translateX(-50%)',
		},
	},

	button: {
		color: '#fff !important',
		backgroundImage: `linear-gradient(90deg, #121D20 0%,#121D20 50%,${theme.palette.primary.main} 50%,${theme.palette.primary.main} 100%)`,
		backgroundSize: '200%',
		transition: 'background-position .3s cubic-bezier(.47, .1, 1, .63), color .2s linear !important',
		transitionDelay: '0.0s, 0.15s !important',
		borderRadius: '0 !important',
		padding: `${theme.spacing(1, 3)} !important`,
		// outline: `1px solid ${theme.palette.primary.main} !important`,
		outlineOffset: '10px',
		'&:hover': {
			color: '#272838 !important',
			backgroundPosition: '-100% 100%',
		},
	},
	button__container: {
		margin: theme.spacing(5, 0),
		border: `1px solid ${theme.palette.primary.main}`,
		display: 'inline-block',
		padding: theme.spacing(1),
	},
}));

const Gallery = () => {
	const classes = useStyles();
	const { ref, inView } = useInView({
		threshold: 0.5,
	});

	return (
		<section style={{ position: 'relative' }} ref={ref}>
			<AbsoluteBorderedBackground />
			<Box sx={{ position: 'absolute', top: 0, opacity: 0.4 }}>
				<TridentSvg />
			</Box>
			<Box sx={{ position: 'absolute', bottom: 0, right: 0, transform: 'rotate(180deg)', opacity: 0.4 }}>
				<TridentSvg />
			</Box>
			<Box sx={{ padding: (theme) => theme.spacing(15), position: 'relative' }}>
				<Box sx={{ p: 2, textAlign: 'center', width: '90%', mx: 'auto' }}>
					<Typography
						fontStyle="italic"
						fontWeight="bold"
						variant="h6"
						sx={{ color: (theme) => theme.palette.primary.main, mb: 2 }}
					/>
					<AnimatedHeader inView={inView} label="Photo Wall" />

					<Box className={classes.galleryGrid}>
						<Box
							sx={{
								gridColumn: { xs: '1 / -1', sm: '1 / span 2' },
								bgcolor: 'red',
								gridRow: '1 / span 2',
								overflow: 'hidden',
							}}
						>
							<Box
								component="img"
								src={Gallery1}
								sx={{
									objectFit: 'cover',
									width: '100%',
									height: '100%',
									transition: 'all 0.5s',
									cursor: 'pointer',
									'&:hover': {
										transform: 'scale(1.2)',
									},
								}}
							/>
						</Box>
						<Box
							sx={{
								gridColumn: { xs: '1 / -1', sm: '3 / span 1' },
								bgcolor: 'blue',
								gridRow: '1 / span 2',
								overflow: 'hidden',
							}}
						>
							<Box
								component="img"
								src={Gallery2}
								sx={{
									objectFit: 'cover',
									width: '100%',
									height: '100%',
									transition: 'all 0.5s',
									cursor: 'pointer',
									'&:hover': {
										transform: 'scale(1.2)',
									},
								}}
							/>{' '}
						</Box>
						<Box sx={{ gridColumn: { xs: '1 / -1', sm: '4 / -1' }, bgcolor: 'white', overflow: 'hidden' }}>
							<Box
								component="img"
								src={Gallery3}
								sx={{
									objectFit: 'cover',
									width: '100%',
									height: '100%',
									transition: 'all 0.5s',
									cursor: 'pointer',
									'&:hover': {
										transform: 'scale(1.2)',
									},
								}}
							/>
						</Box>
						<Box sx={{ gridColumn: { xs: '1 / -1', sm: '4 / -1' }, bgcolor: 'gray', overflow: 'hidden' }}>
							<Box
								component="img"
								src={Gallery4}
								sx={{
									objectFit: 'cover',
									width: '100%',
									height: '100%',
									transition: 'all 0.5s',
									cursor: 'pointer',
									'&:hover': {
										transform: 'scale(1.2)',
									},
								}}
							/>
						</Box>
					</Box>

					<Box className={classes.button__container}>
						<Button className={classes.button}>View All Gallery</Button>
					</Box>
				</Box>
			</Box>
		</section>
	);
};

export default Gallery;
