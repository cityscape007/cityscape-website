import { Box, Typography } from '@mui/material';
import { makeStyles } from '@mui/styles';
import { useInView } from 'react-intersection-observer';
import RoundSvg from '../../../assets/svgs/RoundSvg';
import Join from '../../../assets/svgs/undraw_join_re_w1lh.svg';
import OnlinePayments from '../../../assets/svgs/undraw_online_payments_re_y8f2.svg';
import SignIn from '../../../assets/svgs/undraw_sign_in_re_o58h.svg';
import AnimatedHeader from '../../atoms/AnimatedHeader';
import AbsoluteBorderedBackground from '../AbsoluteBorderedBackGround';

const useStyles = makeStyles((theme) => ({
	blogSection: {
		// backgroundColor: '#1D1F22',
		// padding: theme.spacing(15),
		textAlign: 'center',
		overflow: 'hidden',
		display: 'none',
	},
	card: {},
	card__button: {
		backgroundColor: 'transparent',
		border: `1px solid ${theme.palette.primary.main} !important`,
	},
	card__icon: {
		color: theme.palette.primary.main,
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

const HowToWorkSection = () => {
	const classes = useStyles();
	const { ref, inView } = useInView({
		threshold: 1,
	});

	return (
		<section className={classes.blogSection}>
			<AbsoluteBorderedBackground />
			<Box sx={{ position: 'absolute', top: '-20%', left: '50%', opacity: '0.2', transform: 'translateX(-50%)' }}>
				<RoundSvg />
			</Box>
			<Box
				sx={{
					position: 'relative',
					padding: { md: (theme) => theme.spacing(15) },
					paddingTop: (theme) => theme.spacing(3),
				}}
			>
				<Box ref={ref}>
					{/* <Typography fontStyle="italic" variant="h6" sx={{ color: (theme) => theme.palette.primary.main, mb: 2 }}>
						How it Works
					</Typography> */}

					<AnimatedHeader inView={inView} label="How it Works" />
				</Box>

				<Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 5, mx: 'auto', width: '90%', textAlign: 'center' }}>
					<Box textAlign="center" sx={{ display: 'flex', flexDirection: 'column', flex: '1 1 320px' }}>
						<Box sx={{ flex: 2, textAlign: 'center' }}>
							<img src={SignIn} alt="hello" height={250} />
						</Box>
						<Box sx={{ paddingTop: (theme) => theme.spacing(3), flex: 1, textAlign: 'center' }}>
							<Typography variant="h5">Sign In Cityscape Lifestyle</Typography>
							<Box
								sx={{
									position: 'relative',
									mt: 2,
									display: 'flex',
									justifyContent: 'flex-end',
									'&:after': {
										position: 'absolute',
										content: '""',
										width: '30%',
										height: '1px',
										top: '50%',
										transform: 'translateY(-50%)',
										left: 0,
										bgcolor: 'primary.main',
									},
								}}
							/>
						</Box>
					</Box>

					<Box textAlign="left" sx={{ display: 'flex', flexDirection: 'column', flex: '1 1 320px' }}>
						<Box sx={{ flex: 2, textAlign: 'center' }}>
							<img src={Join} alt="hello" height={250} />
						</Box>
						<Box sx={{ padding: 3, flex: 1, textAlign: 'center' }}>
							<Typography variant="h5">Choose your desire membership</Typography>
							<Box
								sx={{
									position: 'relative',
									mt: 2,
									display: 'flex',
									justifyContent: 'flex-end',
									'&:after': {
										position: 'absolute',
										content: '""',
										width: '30%',
										height: '1px',
										top: '50%',
										transform: 'translateY(-50%)',
										left: 0,
										bgcolor: 'primary.main',
									},
								}}
							/>
						</Box>
					</Box>
					<Box textAlign="left" sx={{ display: 'flex', flexDirection: 'column', flex: '1 1 320px' }}>
						<Box sx={{ flex: 2, textAlign: 'center' }}>
							<img src={OnlinePayments} alt="hello" height={250} />
						</Box>
						<Box sx={{ padding: 3, flex: 1, textAlign: 'center' }}>
							<Typography variant="h5">Payment</Typography>
							<Box
								sx={{
									position: 'relative',
									mt: 2,
									display: 'flex',
									justifyContent: 'flex-end',
									'&:after': {
										position: 'absolute',
										content: '""',
										width: '30%',
										height: '1px',
										top: '50%',
										transform: 'translateY(-50%)',
										left: 0,
										bgcolor: 'primary.main',
									},
								}}
							/>
						</Box>
					</Box>
				</Box>
			</Box>
		</section>
	);
};

export default HowToWorkSection;
