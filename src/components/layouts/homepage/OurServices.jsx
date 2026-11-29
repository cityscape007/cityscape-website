/* eslint-disable react/no-unescaped-entities */
import { Box } from '@mui/material';
import { makeStyles } from '@mui/styles';
import { useInView } from 'react-intersection-observer';
import RoundSvg from '../../../assets/svgs/RoundSvg';
import AnimatedHeader from '../../atoms/AnimatedHeader';
import AbsoluteBorderedBackground from '../AbsoluteBorderedBackGround';
import ImageSqueeze from '../ImageSqueeze';

const useStyles = makeStyles((theme) => ({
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
	sevricesSection: {
		position: 'relative',
		overflow: 'hidden',
	},
}));

const OurServicesSection = () => {
	const classes = useStyles();
	const { ref, inView } = useInView({
		threshold: 1,
	});

	return (
		<Box className={classes.sevricesSection} sx={{backgroundColor :"background.default2"}}>
			<AbsoluteBorderedBackground />
			<Box
				sx={{
					position: 'absolute',
					top: '-20%',
					left: '50%',
					opacity: '0.2',
					transform: 'translateX(-50%)',
				}}
			>
				<RoundSvg />
			</Box>
			<Box
				sx={{
					padding: (theme) => ({
						xs: theme.spacing(0),
						sm: theme.spacing(18, 1, 5, 1),
					}),
					position: 'relative',
				}}
			>
				<Box sx={{textAlign: 'center',marginBottom:{xs:'50px'},marginTop:{xs:'40px'}}} ref={ref}>
					{/* <Typography variant="caption" sx={{ display: 'block' }} letterSpacing={8}>
						Get to know
					</Typography> */}

					<AnimatedHeader inView={inView} label="What We Serve for You" />
				</Box>
				<ImageSqueeze/>
				{/* <Box sx={{ display: 'flex', flexWrap: 'wrap', mx: 'auto' }}>
					<figure className="snip0016">
						<img src={Service2Image} alt="sample41" />
						<figcaption>
							<h2>
								Time spent on your <span>wellness </span> is never a waste
							</h2>
							<p>
								<h6>SO YOU CAN REST AND OUR ENERGY WILL BE RESTORED.</h6>
							</p>

							<a href="#" />
						</figcaption>
					</figure>
					<figure className="snip0016">
						<img src={Service1Image} alt="sample42" />
						<figcaption>
							<h2>
								Preserve your <span>health</span> and happiness
							</h2>
							<p>
								<h6>CAUSE AT THE END OF THE DAY YOU HAVE JUST YOURSELF.</h6>
							</p>

							<a href="#" />
						</figcaption>
					</figure>
					<figure className="snip0016">
						<img src={Service3Image} alt="sample43" />
						<figcaption>
							<h2>
								We care for your <span>mental health</span> as well{' '}
							</h2>
							<p>
								<h6>TAKE A CONSULTANCY WHENEVER YOU NEED.</h6>
							</p>

							<a href="#" />
						</figcaption>
					</figure>
					<figure className="snip0016">
						<img src={Service4Image} alt="sample41" />
						<figcaption>
							<h2>
								{/* Life is <span>Food</span>, Food is life */}
								{/* Food shared is <span>Happiness</span> multiplied.
							</h2>
							<p>
								<h6>
									HAVE A WIDE RANGE OF FOODS AND BEVERAGES JUST THE WAY YOU
									WANT.
								</h6>
							</p>

							<a href="#" />
						</figcaption>
					</figure>
					<figure className="snip0016">
						<img src={Service5Image} alt="sample41" />
						<figcaption>
							<h2>
								{/* Leave the though of your <span>kid's enjoyment</span> on us */}
								{/* Incredibly Immersive <span>Virtual Reality</span> Experiences by
								VR Zone.
							</h2>
							<p>
								<h6>
									WE HAVE ARRANGED ALL OF THE THINGS TO MAKE THE TIME BEAUTIFUL.
								</h6>
							</p>

							<a href="#" />
						</figcaption>
					</figure> */}
				{/* </Box> */}
			</Box>
		</Box>
	);
};

export default OurServicesSection;
